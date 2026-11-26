const mockPageResult = jest.fn();
// What awaiting the query chain itself resolves to — the read by id that
// fetches the posts a page reposts or quotes.
const mockLookupResult = jest.fn();
const mockQueries = [];

jest.mock('../../../supabaseClient', () => ({
    supabase: {
        from: jest.fn(() => {
            const state = { select: '', filters: {} };
            mockQueries.push(state);
            const chain = {
                then: (resolve, reject) => Promise.resolve(mockLookupResult(state)).then(resolve, reject),
            };
            ['eq', 'is', 'in', 'not', 'order', 'ilike'].forEach((method) => {
                chain[method] = jest.fn((...args) => {
                    state.filters[method] = args;
                    return chain;
                });
            });
            chain.select = jest.fn((selectArg) => {
                state.select = selectArg;
                return chain;
            });
            chain.range = jest.fn(() => mockPageResult(state.select));
            chain.single = jest.fn(() => mockPageResult(state.select));
            return chain;
        }),
    },
}));

const { socialApiService } = require('./index');

const PROFILES_DENIED = { data: null, count: 0, error: { code: '42501', message: 'permission denied for table profiles' } };

const pageOf = (...data) => ({ data, count: data.length, error: null });
const found = (...data) => ({ data, error: null });

describe('socialApiService profile-embed fallback', () => {
    beforeEach(() => {
        mockPageResult.mockReset();
        mockLookupResult.mockReset();
        mockQueries.length = 0;
    });

    test('retries the timeline without profiles when the anon role is denied', async () => {
        mockPageResult.mockImplementation((selectArg) => (
            selectArg.includes('author:profiles')
                ? PROFILES_DENIED
                : pageOf({ id: 'p1', content: 'hello' })
        ));

        const page = await socialApiService.getTimeline({ mode: 'home', userId: 'dev-admin', page: 1, limit: 20 });

        expect(mockPageResult).toHaveBeenCalledTimes(2);
        expect(page.total).toBe(1);
        expect(page.data[0].id).toBe('p1');
    });

    test('non-permission errors still surface', async () => {
        mockPageResult.mockReturnValue({ data: null, count: 0, error: { code: 'XX000', message: 'boom' } });

        let caught = null;
        await socialApiService.getTimeline({ mode: 'hot', userId: 'dev-admin' }).catch((e) => { caught = e; });

        expect(caught).toEqual({ code: 'XX000', message: 'boom' });
        expect(mockPageResult).toHaveBeenCalledTimes(1);
    });

    test('following mode skips the query entirely for a non-UUID user id', async () => {
        const page = await socialApiService.getTimeline({ mode: 'following', userId: 'dev-admin' });

        expect(page.data).toEqual([]);
        expect(mockPageResult).not.toHaveBeenCalled();
    });
});

describe('socialApiService reposted and quoted posts', () => {
    let warn;

    beforeEach(() => {
        mockPageResult.mockReset();
        mockLookupResult.mockReset();
        mockQueries.length = 0;
        warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
    });

    afterEach(() => warn.mockRestore());

    test('never asks the API to join social_posts to itself', async () => {
        mockPageResult.mockReturnValue(pageOf({ id: 'p1', content: 'hello' }));

        await socialApiService.getTimeline({ mode: 'boards', page: 1, limit: 20 });

        // Such a join answers with "the posts that repost this one": an array,
        // of the wrong rows. It came back as [] for every post on the feed.
        expect(mockQueries[0].select).not.toMatch(/social_posts!/);
    });

    test('a plain post carries null for both, not an empty array', async () => {
        mockPageResult.mockReturnValue(pageOf({ id: 'p1', content: 'hello', repost_of_id: null, quoted_post_id: null }));

        const page = await socialApiService.getTimeline({ mode: 'boards', page: 1, limit: 20 });

        expect(page.data[0].reposted_post).toBeNull();
        expect(page.data[0].quoted_post).toBeNull();
        expect(mockQueries).toHaveLength(1);
    });

    test('a repost and a quote each carry the post they point at, read by id', async () => {
        mockPageResult.mockReturnValue(pageOf(
            { id: 'r1', content: '', repost_of_id: 'p1' },
            { id: 'q1', content: 'on the contrary', quoted_post_id: 'p2' },
            { id: 'p1', content: 'the original' },
        ));
        mockLookupResult.mockReturnValue(found(
            { id: 'p1', content: 'the original' },
            { id: 'p2', content: 'the quoted' },
        ));

        const page = await socialApiService.getTimeline({ mode: 'boards', page: 1, limit: 20 });

        expect(mockQueries).toHaveLength(2);
        expect(mockQueries[1].filters.in).toEqual(['id', ['p1', 'p2']]);
        expect(mockQueries[1].select).toBe(mockQueries[0].select);
        expect(page.data[0].reposted_post).toEqual({ id: 'p1', content: 'the original' });
        expect(page.data[1].quoted_post).toEqual({ id: 'p2', content: 'the quoted' });
    });

    test('a post whose original cannot be read still comes back, as itself', async () => {
        mockPageResult.mockReturnValue(pageOf({ id: 'r1', content: '', repost_of_id: 'gone' }));
        mockLookupResult.mockReturnValue({ data: null, error: { message: 'boom' } });

        const page = await socialApiService.getTimeline({ mode: 'boards', page: 1, limit: 20 });

        expect(page.data).toEqual([{ id: 'r1', content: '', repost_of_id: 'gone', reposted_post: null, quoted_post: null }]);
        expect(warn).toHaveBeenCalledWith('Failed to load reposted and quoted posts:', { message: 'boom' });
    });

    test('a single post is resolved the same way', async () => {
        mockPageResult.mockReturnValue(found({ id: 'q1', content: 'on the contrary', quoted_post_id: 'p2' }));
        mockLookupResult.mockReturnValue(found({ id: 'p2', content: 'the quoted' }));

        const post = await socialApiService.getPost('q1', { includeProfiles: false });

        expect(post.quoted_post).toEqual({ id: 'p2', content: 'the quoted' });
        expect(post.reposted_post).toBeNull();
    });
});
