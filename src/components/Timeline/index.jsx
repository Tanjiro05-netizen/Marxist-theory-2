import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { ChevronDown, ExternalLink, MapPin, X, Calendar, Tag, ArrowRight } from 'lucide-react';
import { supabase } from '../../supabaseClient';
import { lockPageScroll } from '../../utils/scrollLock';
import * as s from './Timeline.css.ts';

const CATEGORY_LABELS = {
    biography: 'Biography',
    academic: 'Academic',
    publication: 'Publication',
    organization: 'Organization',
    historical: 'Historical',
    revolution: 'Revolution',
    war: 'War',
    economic: 'Economic',
};

const MONTHS = [
    '', 'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December',
];

function formatDate(year, month, day) {
    let parts = [];
    if (month) parts.push(MONTHS[month]);
    if (day) parts.push(`${day},`);
    parts.push(String(year));
    return parts.join(' ');
}

function formatDayLabel(month, day) {
    return [MONTHS[month], day].filter(Boolean).join(' ');
}

function extractWikiTitle(url) {
    if (!url) return null;
    try {
        const u = new URL(url);
        const path = u.pathname;
        const match = path.match(/\/wiki\/(.+)/);
        if (!match) return null;
        return decodeURIComponent(match[1]).split('#')[0];
    } catch { return null; }
}

const wikiThumbCache = new Map(); // rawTitle -> url | null

async function fetchWikiThumbBatch(rawTitles) {
    const out = new Map();
    const missing = [...new Set(rawTitles.filter((t) => t && !wikiThumbCache.has(t)))];

    const CHUNK = 45;
    await Promise.all(
        Array.from({ length: Math.ceil(missing.length / CHUNK) }, (_, idx) => {
            const slice = missing.slice(idx * CHUNK, (idx + 1) * CHUNK);
            const apiUrl =
                'https://en.wikipedia.org/w/api.php?action=query&prop=pageimages&pithumbsize=640&redirects=1&format=json&origin=*&titles=' +
                encodeURIComponent(slice.join('|'));

            return fetch(apiUrl)
                .then((res) => (res.ok ? res.json() : null))
                .then((json) => {
                    const query = json?.query;
                    if (!query) return;

                    const normMap = new Map();
                    for (const n of query.normalized || []) normMap.set(n.from, n.to);

                    const redirMap = new Map();
                    for (const r of query.redirects || []) redirMap.set(r.from, r.to);

                    const thumbByTitle = new Map();
                    for (const page of Object.values(query.pages || {})) {
                        if (page?.title && page?.thumbnail?.source) {
                            thumbByTitle.set(page.title, page.thumbnail.source);
                        }
                    }

                    for (const raw of slice) {
                        const normalized = normMap.get(raw) || raw;
                        const finalTitle = redirMap.get(normalized) || normalized;
                        wikiThumbCache.set(raw, thumbByTitle.get(finalTitle) || null);
                    }
                })
                .catch(() => {
                    /* network error: leave uncached so a retry can succeed */
                });
        })
    );

    for (const t of rawTitles) {
        if (wikiThumbCache.has(t)) out.set(t, wikiThumbCache.get(t));
    }
    return out;
}

const Timeline = () => {
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeEvent, setActiveEvent] = useState(null);
    const [expandedEvent, setExpandedEvent] = useState(null);
    const [filter, setFilter] = useState('all');
    const [isScrolled, setIsScrolled] = useState(false);
    const [thumbs, setThumbs] = useState({});
    const [thumbsReady, setThumbsReady] = useState(false);
    const [failedUrls, setFailedUrls] = useState(() => new Set());
    const [modalEvent, setModalEvent] = useState(null);
    const [glossaryMatches, setGlossaryMatches] = useState([]);

    const markImageFailed = useCallback((url) => {
        if (!url) return;
        setFailedUrls((prev) => {
            if (prev.has(url)) return prev;
            const next = new Set(prev);
            next.add(url);
            return next;
        });
    }, []);

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 100);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        async function fetchEvents() {
            setLoading(true);
            const { data, error } = await supabase
                .from('timeline_events')
                .select('*')
                .order('year', { ascending: true })
                .order('month', { ascending: true, nullsFirst: true })
                .order('day', { ascending: true, nullsFirst: true });

            if (error) {
                console.error('Failed to load timeline events:', error);
            } else {
                setEvents(data || []);
            }
            setLoading(false);
        }
        fetchEvents();
    }, []);

    useEffect(() => {
        if (!events.length) return;
        let cancelled = false;

        const entries = events
            .map((ev) => [ev.id, extractWikiTitle(ev.wikipedia_url)])
            .filter(([, title]) => Boolean(title));

        if (!entries.length) {
            setThumbsReady(true);
            return;
        }

        // Apply any already-cached thumbs synchronously
        const cachedHits = {};
        let hasUncached = false;
        for (const [id, title] of entries) {
            if (wikiThumbCache.has(title)) {
                const src = wikiThumbCache.get(title);
                if (src) cachedHits[id] = src;
            } else {
                hasUncached = true;
            }
        }
        if (Object.keys(cachedHits).length) {
            setThumbs((prev) => ({ ...prev, ...cachedHits }));
        }
        if (!hasUncached) {
            setThumbsReady(true);
            return;
        }

        fetchWikiThumbBatch(entries.map(([, title]) => title)).then((resolved) => {
            if (cancelled) return;
            const nextThumbs = {};
            for (const [id, title] of entries) {
                const src = resolved.get(title);
                if (src) nextThumbs[id] = src;
            }
            setThumbs((prev) => ({ ...prev, ...nextThumbs }));
            setThumbsReady(true);
        });

        return () => { cancelled = true; };
    }, [events]);

    // Fetch glossary matches when modal opens
    useEffect(() => {
        if (!modalEvent) { setGlossaryMatches([]); return; }
        let cancelled = false;
        async function fetchGlossary() {
            const searchTerms = [
                modalEvent.title,
                ...(modalEvent.related_people || []),
            ].filter(Boolean);
            if (!searchTerms.length) return;
            const orFilter = searchTerms.map(t => `term.ilike.%${t}%`).join(',');
            const { data, error } = await supabase
                .from('glossary')
                .select('term, type, explanation')
                .or(orFilter)
                .limit(8);
            if (!cancelled && !error) setGlossaryMatches(data || []);
        }
        fetchGlossary();
        return () => { cancelled = true; };
    }, [modalEvent]);

    // Escape key closes modal
    useEffect(() => {
        if (!modalEvent) return;
        const onKey = (e) => { if (e.key === 'Escape') setModalEvent(null); };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [modalEvent]);

    // Lock page scroll while the event modal is open
    useEffect(() => {
        if (!modalEvent) return undefined;
        return lockPageScroll();
    }, [modalEvent]);

    const categories = [
        { id: 'all', name: 'All' },
        ...Object.entries(CATEGORY_LABELS).map(([id, name]) => ({ id, name })),
    ];

    const filteredEvents = filter === 'all'
        ? events
        : events.filter(e => e.category === filter);

    if (loading) {
        return <div className={s.loadingWrap}>Loading timeline…</div>;
    }

    if (!events.length) {
        return <div className={s.emptyWrap}>No timeline events found.</div>;
    }

    return (
        <div className={s.root}>
            {/* Category Filter — underline text tabs */}
            <div className={s.filterBar}>
                <div className={s.filterInner}>
                    {categories.map(cat => (
                        <button
                            key={cat.id}
                            onClick={() => {
                                setFilter(cat.id);
                                window.scrollTo({ top: window.scrollY, behavior: 'instant' });
                            }}
                            className={`${s.filterBtn} ${filter === cat.id ? s.filterBtnActive : ''}`}
                        >
                            {cat.name}
                        </button>
                    ))}
                </div>
            </div>

            {/* Scroll to Top */}
            <button
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className={`${s.scrollBtn} ${isScrolled ? s.scrollBtnVisible : s.scrollBtnHidden}`}
                aria-label="Scroll to top"
            >
                <ChevronDown size={18} style={{ transform: 'rotate(180deg)' }} />
            </button>

            {/* Events — one spine, hairline rows */}
            <div className={s.timeline}>
                {filteredEvents.map(event => {
                    const isActive = activeEvent === event.id;
                    const isExpanded = expandedEvent === event.id;
                    const isCritical = event.importance === 'critical';
                    const wikiThumb = thumbs[event.id];
                    const candidateThumb =
                        wikiThumb || ((thumbsReady || !event.wikipedia_url) ? event.image_url : null);
                    const thumb = candidateThumb && !failedUrls.has(candidateThumb) ? candidateThumb : null;

                    return (
                        <article
                            key={event.id}
                            className={s.event}
                        >
                            <div className={s.when}>
                                <span className={`${s.year} ${isCritical ? s.yearCritical : ''}`}>{event.year}</span>
                                {formatDayLabel(event.month, event.day) && (
                                    <span className={s.dateLabel}>{formatDayLabel(event.month, event.day)}</span>
                                )}
                                <span className={s.catLabel}>
                                    {CATEGORY_LABELS[event.category] || event.category}
                                </span>
                            </div>

                            <div className={s.node} aria-hidden="true">
                                <span className={`${s.nodeDot} ${isActive ? s.nodeDotActive : ''}`} />
                            </div>

                            <div className={s.body}>
                                <h3
                                    className={s.title}
                                    onClick={() => setExpandedEvent(isExpanded ? null : event.id)}
                                    onMouseEnter={() => setActiveEvent(event.id)}
                                    onMouseLeave={() => setActiveEvent(null)}
                                >
                                    {event.title}
                                    {event.detailed_description && (
                                        <span
                                            role="button"
                                            tabIndex={0}
                                            onClick={(e) => { e.stopPropagation(); setModalEvent(event); }}
                                            onKeyDown={(e) => { if (e.key === 'Enter') { e.stopPropagation(); setModalEvent(event); } }}
                                            style={{ cursor: 'pointer', display: 'inline-flex' }}
                                        >
                                            <ExternalLink size={13} className={s.titleIcon} />
                                        </span>
                                    )}
                                </h3>

                                <p className={s.desc}>{event.description}</p>

                                {isExpanded && event.detailed_description && (
                                    <p className={s.descDetailed}>
                                        {event.detailed_description}
                                    </p>
                                )}

                                {thumb && (
                                    <div className={s.eventImage}>
                                        <img
                                            key={thumb}
                                            src={thumb}
                                            alt={event.title}
                                            className={s.eventImg}
                                            loading="lazy"
                                            referrerPolicy="no-referrer"
                                            onError={() => markImageFailed(thumb)}
                                        />
                                    </div>
                                )}

                                {event.location && (
                                    <div className={s.metaLine}>
                                        <MapPin size={11} style={{ flexShrink: 0 }} />
                                        <span>{event.location}</span>
                                    </div>
                                )}

                                {event.related_people && event.related_people.length > 0 && (
                                    <div className={s.people}>
                                        {event.related_people.map(person => (
                                            <span key={person} className={s.personTag}>{person}</span>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </article>
                    );
                })}
            </div>

            {/* Detail Modal — flat ink panel with drop cap */}
            {modalEvent && (
                <>
                    <div className={s.modalOverlay} onClick={() => setModalEvent(null)} />
                    <div className={s.modalPanel}>
                        <button className={s.modalClose} onClick={() => setModalEvent(null)} aria-label="Close">
                            <X size={18} />
                        </button>

                        {(() => {
                            const modalSrc =
                                thumbs[modalEvent.id] ||
                                ((thumbsReady || !modalEvent.wikipedia_url) ? modalEvent.image_url : null);
                            if (!modalSrc || failedUrls.has(modalSrc)) return null;
                            return (
                                <img
                                    key={modalSrc}
                                    src={modalSrc}
                                    alt={modalEvent.title}
                                    className={s.modalHero}
                                    referrerPolicy="no-referrer"
                                    onError={() => markImageFailed(modalSrc)}
                                />
                            );
                        })()}

                        <div className={s.modalCategory}>
                            {CATEGORY_LABELS[modalEvent.category] || modalEvent.category}
                        </div>
                        <h2 className={s.modalTitle}>{modalEvent.title}</h2>
                        <div className={s.modalRule} aria-hidden="true" />

                        <div className={s.modalMeta}>
                            <span className={s.modalMetaItem}>
                                <Calendar size={12} />
                                {formatDate(modalEvent.year, modalEvent.month, modalEvent.day)}
                            </span>
                            {modalEvent.location && (
                                <span className={s.modalMetaItem}>
                                    <MapPin size={12} /> {modalEvent.location}
                                </span>
                            )}
                            {modalEvent.importance && (
                                <span className={s.modalMetaItem}>
                                    <Tag size={12} /> {modalEvent.importance}
                                </span>
                            )}
                        </div>

                        <hr className={s.modalDivider} />

                        <p className={s.modalBody}>
                            {modalEvent.detailed_description || modalEvent.description}
                        </p>

                        {modalEvent.related_people && modalEvent.related_people.length > 0 && (
                            <div className={s.modalPeople}>
                                {modalEvent.related_people.map(person => (
                                    <Link
                                        key={person}
                                        href={`/glossary/${encodeURIComponent(person)}`}
                                        className={s.personTag}
                                        onClick={() => setModalEvent(null)}
                                    >
                                        {person}
                                    </Link>
                                ))}
                            </div>
                        )}

                        {glossaryMatches.length > 0 && (
                            <div className={s.glossarySection}>
                                <h3 className={s.glossarySectionTitle}>From the Internal Wiki</h3>
                                {glossaryMatches.map(g => (
                                    <div key={g.term} className={s.glossaryCard}>
                                        <div>
                                            <span className={s.glossaryCardTerm}>{g.term}</span>
                                            <span className={s.glossaryCardType}>{g.type}</span>
                                        </div>
                                        <p className={s.glossaryCardExcerpt}>{g.explanation}</p>
                                        <Link href={`/glossary/${encodeURIComponent(g.term)}`}
                                            className={s.glossaryCardLink}
                                            onClick={() => setModalEvent(null)}
                                        >
                                            Read full entry <ArrowRight size={10} />
                                        </Link>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </>
            )}
        </div>
    );
};

export default Timeline;
