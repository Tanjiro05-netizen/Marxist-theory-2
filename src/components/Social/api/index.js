import { supabase } from '../../../supabaseClient'

export const SOCIAL_PROFILE_SELECT = [
  'id',
  'username',
  'avatar_url',
  'ideology',
  'is_certified',
  'follower_count',
  'following_count',
].join(', ')

/* A post can point at two other posts — the one it reposts and the one it
   quotes — but those cannot be embedded here. Each is a foreign key from
   social_posts to itself, and the API only joins such a key one way round:
   "the posts that repost this one", an array of the wrong rows. They are read
   by id in a second query instead; see resolvePostReferences. */
const SOCIAL_POST_SELECT = `
  *,
  author:profiles!author_id(${SOCIAL_PROFILE_SELECT})
`

const PUBLIC_BOARD_POST_SELECT = '*'

const normalizePage = ({ data, count, page, limit }) => ({
  data: data || [],
  page,
  total: count || 0,
  totalPages: Math.ceil((count || 0) / limit),
})

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

const isProfilesPermissionError = (error) => Boolean(error)
  && error.code === '42501'
  && `${error.message || ''}`.includes('permission denied for table profiles')

// profiles is granted only to authenticated (20260303170000 hardening), while
// the localhost dev-auth bypass queries with the anon role. Retry those reads
// once with the profiles-free select so local dev renders the feed (posts show
// "Someone" identities) instead of a permission error. The result names the
// select that answered, so a follow-up read of the same rows can use it too.
const readWithProfilesFallback = async (runWithSelect) => {
  const first = await runWithSelect(SOCIAL_POST_SELECT)
  if (!isProfilesPermissionError(first.error)) return { ...first, select: SOCIAL_POST_SELECT }
  console.warn('Supabase denied the profiles embed; retrying without profile data.')
  return { ...(await runWithSelect(PUBLIC_BOARD_POST_SELECT)), select: PUBLIC_BOARD_POST_SELECT }
}

/* Attach reposted_post and quoted_post: an object when the pointed-at post can
   be read, null when there is nothing to point at or it cannot be. Never an
   array — consumers test these for truthiness. */
const resolvePostReferences = async (rows, select) => {
  const posts = (Array.isArray(rows) ? rows : [rows]).filter(Boolean)
  const referencedIds = [...new Set(
    posts.flatMap((post) => [post.repost_of_id, post.quoted_post_id]).filter(Boolean)
  )]
  const byId = new Map()

  if (referencedIds.length) {
    const { data, error } = await supabase
      .from('social_posts')
      .select(select)
      .in('id', referencedIds)

    // Context, not the post itself: if the lookup fails the posts still render.
    if (error) console.warn('Failed to load reposted and quoted posts:', error)
    for (const post of data || []) byId.set(post.id, post)
  }

  return posts.map((post) => ({
    ...post,
    reposted_post: byId.get(post.repost_of_id) || null,
    quoted_post: byId.get(post.quoted_post_id) || null,
  }))
}

const resolvePostReference = async (post, select) => (await resolvePostReferences(post, select))[0] || null

const ignoreDuplicate = (error) => {
  if (!error) return
  if (error.code === '23505') return
  throw error
}

const getUserId = async () => {
  const userId = (await supabase.auth.getUser()).data?.user?.id
  if (!userId) throw new Error('Not authenticated')
  return userId
}

const applyTopicFilter = (query, topic) => {
  const normalizedTopic = `${topic || ''}`.trim().replace(/^#/, '')
  if (!normalizedTopic) return query
  return query.ilike('content', `%#${normalizedTopic}%`)
}

const applyTimelineMode = async (query, { mode, boardSlug, userId, sortBy, topic }) => {
  let nextQuery = query.eq('is_deleted', false)

  if (boardSlug || mode === 'boards') {
    if (boardSlug) nextQuery = nextQuery.eq('board_slug', boardSlug)
    nextQuery = nextQuery.is('parent_id', null)
    return { query: nextQuery.order('bump_at', { ascending: false }) }
  }

  if (mode === 'following') {
    // A non-UUID id (e.g. the localhost dev-auth user) can never match rows;
    // skip the round trip so the tab renders its empty state, not a 22P02.
    if (!UUID_RE.test(userId || '')) return { empty: true }
    const followingIds = await socialApiService.getFollowingIds(userId)
    if (!followingIds.length) return { empty: true }
    return {
      query: applyTopicFilter(nextQuery
        .in('author_id', followingIds)
        .eq('is_anonymous', false)
        .is('board_slug', null)
        .is('parent_id', null), topic)
        .order('created_at', { ascending: false }),
    }
  }

  if (mode === 'hot') {
    return {
      query: applyTopicFilter(nextQuery
        .is('board_slug', null)
        .is('parent_id', null), topic)
        .order(sortBy || 'like_count', { ascending: false })
        .order('created_at', { ascending: false }),
    }
  }

  return {
    query: applyTopicFilter(nextQuery
      .eq('is_anonymous', false)
      .is('board_slug', null)
      .is('parent_id', null), topic)
      .order(sortBy || 'created_at', { ascending: false }),
  }
}

export const socialApiService = {
  async getTimeline({ mode = 'home', boardSlug = null, page = 1, limit = 20, userId = null, sortBy = null, topic = null } = {}) {
    if (mode !== 'boards' && !userId) {
      return normalizePage({ data: [], count: 0, page, limit })
    }

    const wantsProfiles = mode !== 'boards' || Boolean(userId)
    const from = (page - 1) * limit
    const to = from + limit - 1

    const run = async (select) => {
      const query = supabase
        .from('social_posts')
        .select(select, { count: 'exact' })

      const modeQuery = await applyTimelineMode(query, { mode, boardSlug, userId, sortBy, topic })
      if (modeQuery.empty) return { empty: true }
      return modeQuery.query.range(from, to)
    }

    const result = wantsProfiles
      ? await readWithProfilesFallback(run)
      : { ...(await run(PUBLIC_BOARD_POST_SELECT)), select: PUBLIC_BOARD_POST_SELECT }
    if (result.empty) return normalizePage({ data: [], count: 0, page, limit })
    if (result.error) throw result.error
    return normalizePage({
      data: await resolvePostReferences(result.data, result.select),
      count: result.count,
      page,
      limit,
    })
  },

  async getPost(postId, { includeProfiles = true } = {}) {
    const run = (select) => supabase
      .from('social_posts')
      .select(select)
      .eq('id', postId)
      .single()

    const { data, error, select } = includeProfiles
      ? await readWithProfilesFallback(run)
      : { ...(await run(PUBLIC_BOARD_POST_SELECT)), select: PUBLIC_BOARD_POST_SELECT }

    if (error) throw error
    return resolvePostReference(data, select)
  },

  async getThread(rootId, { includeProfiles = true } = {}) {
    const run = (select) => supabase
      .from('social_posts')
      .select(select)
      .eq('root_id', rootId)
      .eq('is_deleted', false)
      .order('created_at', { ascending: true })

    const { data, error, select } = includeProfiles
      ? await readWithProfilesFallback(run)
      : { ...(await run(PUBLIC_BOARD_POST_SELECT)), select: PUBLIC_BOARD_POST_SELECT }

    if (error) throw error
    return resolvePostReferences(data, select)
  },

  async createPost(postData, userId) {
    const boardSlug = postData.boardSlug || null
    const isBoardPost = Boolean(boardSlug)
    const authorId = userId || (isBoardPost ? null : await getUserId())
    const isAnonymous = isBoardPost && Boolean(postData.isAnonymous || !authorId)
    const select = authorId ? SOCIAL_POST_SELECT : PUBLIC_BOARD_POST_SELECT

    const { data, error } = await supabase
      .from('social_posts')
      .insert({
        author_id: authorId,
        content: postData.content?.trim() || '',
        title: postData.title?.trim() || null,
        board_slug: boardSlug,
        parent_id: postData.parentId || null,
        quoted_post_id: postData.quotedPostId || null,
        repost_of_id: postData.repostOfId || null,
        is_anonymous: isAnonymous,
        anonymous_name: isAnonymous ? (postData.anonymousName?.trim() || 'Anonymous') : null,
        visibility: isBoardPost ? 'public' : (postData.visibility || 'public'),
      })
      .select(select)
      .single()

    if (error) throw error
    return resolvePostReference(data, select)
  },

  async likePost(postId) {
    const userId = await getUserId()
    const { error } = await supabase
      .from('social_post_likes')
      .insert({ user_id: userId, post_id: postId })
    ignoreDuplicate(error)
  },

  async unlikePost(postId) {
    const userId = await getUserId()
    const { error } = await supabase
      .from('social_post_likes')
      .delete()
      .eq('user_id', userId)
      .eq('post_id', postId)
    if (error) throw error
  },

  async getUserLikeIds(userId, postIds = []) {
    if (!userId) return []
    let query = supabase
      .from('social_post_likes')
      .select('post_id')
      .eq('user_id', userId)

    if (postIds.length) query = query.in('post_id', postIds)

    const { data, error } = await query
    if (error) throw error
    return (data || []).map((item) => item.post_id)
  },

  async repostPost(postId) {
    const userId = await getUserId()
    const { data, error } = await supabase
      .from('social_posts')
      .insert({ author_id: userId, content: '', repost_of_id: postId })
      .select(SOCIAL_POST_SELECT)
      .single()

    ignoreDuplicate(error)
    return resolvePostReference(data, SOCIAL_POST_SELECT)
  },

  async unrepostPost(postId) {
    const userId = await getUserId()
    const { error } = await supabase
      .from('social_posts')
      .delete()
      .eq('author_id', userId)
      .eq('repost_of_id', postId)
    if (error) throw error
  },

  async getUserRepostIds(userId, postIds = []) {
    if (!userId) return []
    let query = supabase
      .from('social_posts')
      .select('repost_of_id')
      .eq('author_id', userId)
      .not('repost_of_id', 'is', null)

    if (postIds.length) query = query.in('repost_of_id', postIds)

    const { data, error } = await query
    if (error) throw error
    return (data || []).map((item) => item.repost_of_id).filter(Boolean)
  },

  async followUser(targetUserId) {
    const userId = await getUserId()
    const { error } = await supabase
      .from('social_follows')
      .insert({ follower_id: userId, following_id: targetUserId })
    ignoreDuplicate(error)
  },

  async unfollowUser(targetUserId) {
    const userId = await getUserId()
    const { error } = await supabase
      .from('social_follows')
      .delete()
      .eq('follower_id', userId)
      .eq('following_id', targetUserId)
    if (error) throw error
  },

  async isFollowing(targetUserId) {
    const userId = await getUserId()
    const { data, error } = await supabase
      .from('social_follows')
      .select('following_id')
      .eq('follower_id', userId)
      .eq('following_id', targetUserId)
      .maybeSingle()

    if (error) throw error
    return Boolean(data)
  },

  async getFollowingIds(userId) {
    if (!userId) return []
    const { data, error } = await supabase
      .from('social_follows')
      .select('following_id')
      .eq('follower_id', userId)

    if (error) throw error
    return (data || []).map((row) => row.following_id)
  },

  async getFollowers(userId) {
    const { data, error } = await supabase
      .from('social_follows')
      .select(`created_at, follower:profiles!follower_id(${SOCIAL_PROFILE_SELECT})`)
      .eq('following_id', userId)
      .order('created_at', { ascending: false })

    if (error) throw error
    return (data || []).map((row) => ({ ...row.follower, followed_at: row.created_at })).filter(Boolean)
  },

  async getFollowing(userId) {
    const { data, error } = await supabase
      .from('social_follows')
      .select(`created_at, following:profiles!following_id(${SOCIAL_PROFILE_SELECT})`)
      .eq('follower_id', userId)
      .order('created_at', { ascending: false })

    if (error) throw error
    return (data || []).map((row) => ({ ...row.following, followed_at: row.created_at })).filter(Boolean)
  },

  async getSuggestedUsers(userId, limit = 5) {
    const followingIds = userId ? await this.getFollowingIds(userId) : []
    const excluded = new Set([userId, ...followingIds].filter(Boolean))

    const { data, error } = await supabase
      .from('profiles')
      .select(SOCIAL_PROFILE_SELECT)
      .not('username', 'is', null)
      .order('follower_count', { ascending: false })
      .limit(limit + excluded.size + 8)

    if (error) throw error
    return (data || [])
      .filter((profile) => profile?.id && !excluded.has(profile.id))
      .slice(0, limit)
  },

  async getNotifications(userId, { limit = 30 } = {}) {
    const { data, error } = await supabase
      .from('social_notifications')
      .select(`*, source_user:profiles!source_user_id(${SOCIAL_PROFILE_SELECT})`)
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .limit(limit)

    if (error) throw error
    return data || []
  },

  async getUnreadCount(userId) {
    const { count, error } = await supabase
      .from('social_notifications')
      .select('*', { count: 'exact', head: true })
      .eq('user_id', userId)
      .eq('is_read', false)

    if (error) throw error
    return count || 0
  },

  async markNotificationRead(notificationId) {
    const { error } = await supabase
      .from('social_notifications')
      .update({ is_read: true })
      .eq('id', notificationId)
    if (error) throw error
  },

  async markAllNotificationsRead(userId) {
    const { error } = await supabase
      .from('social_notifications')
      .update({ is_read: true })
      .eq('user_id', userId)
      .eq('is_read', false)
    if (error) throw error
  },

  async deleteNotification(notificationId) {
    const { error } = await supabase
      .from('social_notifications')
      .delete()
      .eq('id', notificationId)
    if (error) throw error
  },

  async clearAllNotifications(userId) {
    const { error } = await supabase
      .from('social_notifications')
      .delete()
      .eq('user_id', userId)
    if (error) throw error
  },

  async reportPost(postId, reason, details = null) {
    const userId = await getUserId()
    const { error } = await supabase
      .from('social_reports')
      .insert({ reporter_id: userId, post_id: postId, reason, details })
    ignoreDuplicate(error)
  },
}

export default socialApiService
