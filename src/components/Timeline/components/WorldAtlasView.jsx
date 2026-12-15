import React, { useMemo, useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { geoNaturalEarth1, geoPath, geoGraticule } from 'd3';
import { feature, mesh } from 'topojson-client';
import { Plus, Minus, RotateCcw, ArrowLeft, ArrowRight } from 'lucide-react';
import { TIMELINE_EVENTS } from '../data/timelineData';
import { CONNECTION_KIND_LABELS, HISTORICAL_CONNECTIONS, HISTORICAL_THREADS, getConnectionsForEvent, } from '../data/mapConnections';

let cachedWorldAtlas50m = null;
let worldAtlas50mPromise = null;
function loadWorldAtlas50m() {
    if (cachedWorldAtlas50m)
        return Promise.resolve(cachedWorldAtlas50m);
    if (!worldAtlas50mPromise) {
        worldAtlas50mPromise = fetch('/topo/countries-50m.json')
            .then((res) => {
            if (!res.ok)
                throw new Error(`Failed to load /topo/countries-50m.json (${res.status})`);
            return res.json();
        })
            .then((data) => {
            cachedWorldAtlas50m = data;
            return data;
        })
            .catch((err) => {
            worldAtlas50mPromise = null;
            console.error(err);
            return null;
        });
    }
    return worldAtlas50mPromise;
}
const VIEW_W = 1400;
const VIEW_H = 780;
const MIN_YEAR = 1649;
const MAX_YEAR = 1991;
const YEAR_SPAN = MAX_YEAR - MIN_YEAR;
const EVENTS_BY_ID = new Map(TIMELINE_EVENTS.map((ev) => [ev.id, ev]));
// Dynamic 1649–1991 territorial states & revolutionary movements with contextual labels
function getCountryHistoricalInfo(isoId, cutoffYear) {
    const sovietActive = cutoffYear >= 1917 && cutoffYear < 1991;
    if (sovietActive && isoId === '643') {
        return {
            status: 'state',
            note: cutoffYear < 1922 ? 'Soviet Russia (1917–1922)' : 'Soviet Union (1922–1991)',
        };
    }
    const ussr1922 = new Set([
        '804', '112', '268', '051', '031', '398', '860', '795', '417', '762',
    ]);
    if (cutoffYear >= 1922 && cutoffYear < 1991 && ussr1922.has(isoId)) {
        return { status: 'state', note: 'Soviet Socialist Republic (1922–1991)' };
    }
    if (cutoffYear >= 1924 && cutoffYear < 1990 && isoId === '496') {
        return { status: 'state', note: 'Mongolian People’s Republic (1924–1990)' };
    }
    const easternBloc = new Set(['616', '348', '642', '100', '203', '703', '008']);
    if (cutoffYear >= 1945 && cutoffYear < 1990 && easternBloc.has(isoId)) {
        return { status: 'state', note: 'Eastern Bloc socialist state (1945–1989)' };
    }
    const balticsMoldova = new Set(['233', '428', '440', '498']);
    if (cutoffYear >= 1945 && cutoffYear < 1991 && balticsMoldova.has(isoId)) {
        return { status: 'state', note: 'Soviet Socialist Republic (1945–1991)' };
    }
    const yugoslavia = new Set(['688', '191', '070', '705', '807', '499']);
    if (cutoffYear >= 1945 && cutoffYear < 1991 && yugoslavia.has(isoId)) {
        return { status: 'state', note: 'Socialist Federal Republic of Yugoslavia' };
    }
    if (cutoffYear >= 1948 && isoId === '408') {
        return { status: 'state', note: 'Democratic People’s Republic of Korea (1948–)' };
    }
    if (cutoffYear >= 1949 && isoId === '156') {
        return { status: 'state', note: 'People’s Republic of China (1949–)' };
    }
    if (cutoffYear >= 1959 && isoId === '192') {
        return { status: 'state', note: 'Revolutionary Cuba (1959–)' };
    }
    if (cutoffYear >= 1975 && isoId === '704') {
        return { status: 'state', note: 'Socialist Republic of Vietnam (1975–)' };
    }
    if (cutoffYear >= 1975 && isoId === '418') {
        return { status: 'state', note: 'Lao People’s Democratic Republic (1975–)' };
    }
    if (cutoffYear >= 1975 && cutoffYear < 1990 && isoId === '116') {
        return { status: 'state', note: 'Democratic Kampuchea / PRK (1975–1989)' };
    }
    if (cutoffYear >= 1975 && cutoffYear < 1991 && (isoId === '024' || isoId === '508')) {
        return { status: 'state', note: 'Anti-colonial Marxist-Leninist republic (1975–1990)' };
    }
    if (cutoffYear >= 1983 && cutoffYear <= 1987 && isoId === '854') {
        return { status: 'state', note: 'Sankara’s Revolutionary Burkina Faso (1983–1987)' };
    }
    // Revolutionary crucibles & major movements
    if (isoId === '826' && cutoffYear >= 1649) {
        return { status: 'movement', note: 'English Revolution, Marx’s exile & First International' };
    }
    if (isoId === '250' && cutoffYear >= 1789) {
        return { status: 'movement', note: 'French Revolution, Paris Commune & May ’68' };
    }
    if (isoId === '332' && cutoffYear >= 1791) {
        return { status: 'movement', note: 'Haitian Revolution (1791–1804)' };
    }
    if (isoId === '276' && cutoffYear >= 1848) {
        return { status: 'movement', note: 'German Social Democracy & 1918–1919 Revolution' };
    }
    if (isoId === '380' && cutoffYear >= 1912) {
        return { status: 'movement', note: 'Biennio Rosso & Italian Communist Left' };
    }
    if (isoId === '372' && cutoffYear >= 1916 && cutoffYear <= 1923) {
        return { status: 'movement', note: '1916 Easter Rising & Irish Citizen Army' };
    }
    if (isoId === '724' && cutoffYear >= 1936 && cutoffYear <= 1939) {
        return { status: 'movement', note: 'Spanish Civil War & Revolutionary Catalonia' };
    }
    if (isoId === '156' && cutoffYear >= 1919 && cutoffYear < 1949) {
        return { status: 'movement', note: 'Chinese Communist movement & Long March (1919–1949)' };
    }
    if (isoId === '704' && cutoffYear >= 1945 && cutoffYear < 1975) {
        return { status: 'movement', note: 'Vietnamese anti-colonial liberation war' };
    }
    if (isoId === '180' && cutoffYear >= 1960 && cutoffYear <= 1965) {
        return { status: 'movement', note: 'Congo decolonization crisis & Lumumba' };
    }
    return { status: 'neutral' };
}
function getCityHubKey(ev) {
    const loc = ev.location.toLowerCase();
    if (loc.includes('moscow') || loc.includes('gorki') || loc === 'soviet russia' || loc === 'soviet union')
        return { key: 'moscow', label: 'Moscow' };
    if (loc.includes('petrograd') || loc.includes('petersburg') || loc.includes('kronstadt'))
        return { key: 'petrograd', label: 'Petrograd' };
    if (loc.includes('paris') || loc.includes('pantin') || loc.includes('compiègne'))
        return { key: 'paris', label: 'Paris' };
    if (loc.includes('london') || loc.includes('whitehall'))
        return { key: 'london', label: 'London' };
    if (loc.includes('berlin') || loc === 'germany')
        return { key: 'berlin', label: 'Berlin' };
    if (loc.includes('shanghai'))
        return { key: 'shanghai', label: 'Shanghai' };
    if (loc.includes('beijing') || loc.includes('manchuria'))
        return { key: 'beijing', label: 'Beijing' };
    if (loc.includes("yan'an"))
        return { key: 'yanan', label: "Yan'an" };
    if (loc.includes('wuhan') || loc.includes('hankou') || loc === 'china')
        return { key: 'wuhan', label: 'Wuhan' };
    if (loc.includes('haiti') || loc.includes('saint-domingue'))
        return { key: 'haiti', label: 'Haiti' };
    if (loc.includes('brussels') || loc.includes('waterloo'))
        return { key: 'brussels', label: 'Brussels' };
    if (loc.includes('zurich') || loc.includes('zimmerwald') || loc.includes('kienthal') || loc.includes('basel') || loc.includes('geneva'))
        return { key: 'switzerland', label: 'Switzerland' };
    if (loc.includes('milan') || loc.includes('turin') || loc.includes('como'))
        return { key: 'milan', label: 'Northern Italy' };
    if (loc.includes('bologna') || loc.includes('imola') || loc.includes('reggio emilia') || loc.includes('livorno') || loc === 'italy')
        return { key: 'emilia', label: 'Livorno / Bologna' };
    if (loc.includes('gotha') || loc.includes('erfurt') || loc.includes('eisenach') || loc.includes('stuttgart'))
        return { key: 'central-germany', label: 'Gotha / Erfurt' };
    if (loc.includes('trier') || loc.includes('barmen'))
        return { key: 'rhineland', label: 'Rhineland' };
    if (loc.includes('hague') || loc.includes('amsterdam'))
        return { key: 'netherlands', label: 'Amsterdam / Hague' };
    if (loc.includes('nanchang') || loc.includes('jiangxi') || loc.includes('hunan'))
        return { key: 'jiangxi', label: 'Jiangxi / Hunan' };
    if (loc.includes('guangzhou') || loc.includes('hong kong'))
        return { key: 'canton', label: 'Guangzhou / HK' };
    if (loc.includes('barcelona') || loc === 'spain')
        return { key: 'barcelona', label: 'Barcelona' };
    const clean = ev.location.split(',')[0].split('/')[0].trim();
    return { key: clean.toLowerCase(), label: clean };
}
const REGION_VIEWS = {
    world: { label: 'World', lonLat: [24, 28], zoom: 1.0 },
    europe: { label: 'Europe', lonLat: [10, 49], zoom: 3.4, matchRegion: 'Europe' },
    russia: { label: 'Russia', lonLat: [44, 56], zoom: 2.5, matchRegion: 'Russia & USSR' },
    asia: { label: 'East Asia', lonLat: [112, 31], zoom: 2.65, matchRegion: 'East & SE Asia' },
    global_south: { label: 'Americas & Africa', lonLat: [-32, 14], zoom: 1.75, matchRegion: 'Americas & Africa' },
};
// Compute an elevated quadratic Bézier curve between two projected SVG points + analytical arrowhead
function buildCurvedArcGeometry(p1, p2, bendSign = 1, bendBoost = 0) {
    const dx = p2[0] - p1[0];
    const dy = p2[1] - p1[1];
    const chordDist = Math.hypot(dx, dy);
    if (chordDist < 1) {
        return {
            d: `M ${p1[0]} ${p1[1]} L ${p2[0]} ${p2[1]}`,
            midX: p1[0],
            midY: p1[1],
            arrowX: p2[0],
            arrowY: p2[1],
            arrowAngleDeg: 0,
            chordDist: 0,
        };
    }
    // Perpendicular unit vector, biased upward (poleward) for natural cartographic arch
    let nx = -dy / chordDist;
    let ny = dx / chordDist;
    if (ny > 0.25) {
        nx = -nx;
        ny = -ny;
    }
    nx *= bendSign;
    ny *= bendSign;
    const lift = Math.min(92, Math.max(18, chordDist * 0.22)) + bendBoost;
    const cx = (p1[0] + p2[0]) * 0.5 + nx * lift;
    const cy = (p1[1] + p2[1]) * 0.5 + ny * lift;
    const evalPt = (t) => {
        const u = 1 - t;
        return [
            u * u * p1[0] + 2 * u * t * cx + t * t * p2[0],
            u * u * p1[1] + 2 * u * t * cy + t * t * p2[1],
        ];
    };
    const evalTan = (t) => [
        2 * (1 - t) * (cx - p1[0]) + 2 * t * (p2[0] - cx),
        2 * (1 - t) * (cy - p1[1]) + 2 * t * (p2[1] - cy),
    ];
    const [midX, midY] = evalPt(0.5);
    // Place directional chevron at t = 0.62 so it is clearly readable and doesn't collide with pins
    const tArrow = chordDist > 75 ? 0.62 : 0.55;
    const [arrowX, arrowY] = evalPt(tArrow);
    const [tdx, tdy] = evalTan(tArrow);
    const arrowAngleDeg = (Math.atan2(tdy, tdx) * 180) / Math.PI;
    return {
        d: `M ${p1[0].toFixed(2)} ${p1[1].toFixed(2)} Q ${cx.toFixed(2)} ${cy.toFixed(2)} ${p2[0].toFixed(2)} ${p2[1].toFixed(2)}`,
        midX,
        midY,
        arrowX,
        arrowY,
        arrowAngleDeg,
        chordDist,
    };
}
export const WorldAtlasView = ({ activeEvent, onSelectEvent, onInspectEvent, onJumpToWall, }) => {
    const [cutoffYear, setCutoffYear] = useState(MAX_YEAR);
    const [isPlaying, setIsPlaying] = useState(false);
    const [activeRegion, setActiveRegion] = useState('world');
    const [activeThread, setActiveThread] = useState(null);
    const [sidebarTab, setSidebarTab] = useState('connections');
    const [hoveredCountry, setHoveredCountry] = useState(null);
    const [hoveredHub, setHoveredHub] = useState(null);
    const [hoveredArcId, setHoveredArcId] = useState(null);
    const [arcTooltipPos, setArcTooltipPos] = useState(null);
    const [showList, setShowList] = useState(true);
    const [isScrubbingYear, setIsScrubbingYear] = useState(false);
    const [isPanning, setIsPanning] = useState(false);
    const mapStageRef = useRef(null);
    const svgRef = useRef(null);
    const scrubRef = useRef(null);
    const [camera, setCamera] = useState({ tx: 0, ty: 0, k: 1.0 });
    const cameraRef = useRef({ tx: 0, ty: 0, k: 1.0 });
    const targetCameraRef = useRef({ tx: 0, ty: 0, k: 1.0 });
    const panStartRef = useRef(null);
    const [worldAtlas50m, setWorldAtlas50m] = useState(cachedWorldAtlas50m);
    useEffect(() => {
        if (worldAtlas50m)
            return undefined;
        let cancelled = false;
        loadWorldAtlas50m().then((topo) => {
            if (!cancelled && topo)
                setWorldAtlas50m(topo);
        });
        return () => {
            cancelled = true;
        };
    }, [worldAtlas50m]);
    const { graticulePath, spherePath, projection, latLabels, pathGenerator } = useMemo(() => {
        const proj = geoNaturalEarth1()
            .center([24, 24])
            .scale(285)
            .translate([VIEW_W / 2, VIEW_H / 2 + 16]);
        const pg = geoPath(proj);
        const grat = geoGraticule().step([20, 20]);
        const lats = [60, 30, 0, -30]
            .map((lat) => {
            const pt = proj([-150, lat]);
            return pt
                ? {
                    lat,
                    label: lat === 0 ? '0°' : lat > 0 ? `${lat}°N` : `${Math.abs(lat)}°S`,
                    x: pt[0],
                    y: pt[1],
                }
                : null;
        })
            .filter((x) => Boolean(x));
        return {
            graticulePath: pg(grat()) || '',
            spherePath: pg({ type: 'Sphere' }) || '',
            projection: proj,
            latLabels: lats,
            pathGenerator: pg,
        };
    }, []);
    const { countriesList, borderMeshPath } = useMemo(() => {
        if (!worldAtlas50m) {
            return { countriesList: [], borderMeshPath: '' };
        }
        const fc = feature(worldAtlas50m, worldAtlas50m.objects.countries);
        const borders = mesh(worldAtlas50m, worldAtlas50m.objects.countries, (a, b) => a !== b);
        const list = fc.features
            .map((f) => ({
            id: String(f.id ?? ''),
            name: f.properties?.name ?? '',
            d: pathGenerator(f) || '',
        }))
            .filter((item) => item.d.length > 0);
        return {
            countriesList: list,
            borderMeshPath: pathGenerator(borders) || '',
        };
    }, [worldAtlas50m, pathGenerator]);
    const cameraForLonLat = useCallback((lonLat, zoom) => {
        const pt = projection(lonLat);
        if (!pt)
            return { tx: 0, ty: 0, k: zoom };
        return {
            tx: VIEW_W / 2 - pt[0] * zoom,
            ty: VIEW_H / 2 - pt[1] * zoom,
            k: zoom,
        };
    }, [projection]);
    useEffect(() => {
        const init = cameraForLonLat(REGION_VIEWS.world.lonLat, REGION_VIEWS.world.zoom);
        cameraRef.current = init;
        targetCameraRef.current = init;
        setCamera(init);
        let rafId = 0;
        const step = () => {
            const cur = cameraRef.current;
            const tgt = targetCameraRef.current;
            const ease = panStartRef.current ? 0.45 : 0.11;
            const dtx = tgt.tx - cur.tx;
            const dty = tgt.ty - cur.ty;
            const dk = tgt.k - cur.k;
            if (Math.abs(dtx) > 0.15 || Math.abs(dty) > 0.15 || Math.abs(dk) > 0.001) {
                const next = {
                    tx: cur.tx + dtx * ease,
                    ty: cur.ty + dty * ease,
                    k: cur.k + dk * ease,
                };
                cameraRef.current = next;
                setCamera(next);
            }
            rafId = requestAnimationFrame(step);
        };
        rafId = requestAnimationFrame(step);
        return () => cancelAnimationFrame(rafId);
    }, [cameraForLonLat]);
    const handleSelectRegion = useCallback((presetKey) => {
        const spec = REGION_VIEWS[presetKey];
        setActiveRegion(presetKey);
        targetCameraRef.current = cameraForLonLat(spec.lonLat, spec.zoom);
        if (spec.matchRegion) {
            const matches = TIMELINE_EVENTS.filter((e) => e.year <= cutoffYear && e.region === spec.matchRegion);
            if (matches.length > 0 && activeEvent.region !== spec.matchRegion) {
                onSelectEvent(matches[matches.length - 1]);
            }
        }
    }, [cameraForLonLat, cutoffYear, activeEvent.region, onSelectEvent]);
    const handleSelectThread = useCallback((threadId) => {
        setActiveThread(threadId);
        setHoveredArcId(null);
        if (!threadId) {
            return;
        }
        const spec = HISTORICAL_THREADS.find((t) => t.id === threadId);
        if (!spec)
            return;
        setActiveRegion(null);
        targetCameraRef.current = cameraForLonLat(spec.cameraCenter, spec.cameraZoom);
        // If activeEvent isn't part of this thread, smoothly pick a landmark event inside the thread
        const threadLinks = HISTORICAL_CONNECTIONS.filter((c) => c.thread === threadId);
        const threadEventIds = new Set();
        for (const l of threadLinks) {
            threadEventIds.add(l.fromId);
            threadEventIds.add(l.toId);
        }
        if (!threadEventIds.has(activeEvent.id)) {
            const candidate = TIMELINE_EVENTS.filter((e) => e.year <= cutoffYear && threadEventIds.has(e.id));
            const preferred = candidate.find((e) => e.importance === 'critical') ?? candidate[0];
            if (preferred) {
                onSelectEvent(preferred);
            }
        }
    }, [cameraForLonLat, activeEvent.id, cutoffYear, onSelectEvent]);
    const flyToEvent = useCallback((ev) => {
        onSelectEvent(ev);
        setActiveRegion(null);
        const nextZoom = Math.max(cameraRef.current.k, 2.05);
        targetCameraRef.current = cameraForLonLat(ev.coordinates, Math.min(nextZoom, 3.8));
    }, [cameraForLonLat, onSelectEvent]);
    const applyZoomFactor = useCallback((factor, focusSvgX = VIEW_W / 2, focusSvgY = VIEW_H / 2) => {
        setActiveRegion(null);
        const tgt = targetCameraRef.current;
        const nextK = Math.max(0.85, Math.min(6.5, tgt.k * factor));
        const ratio = nextK / tgt.k;
        targetCameraRef.current = {
            tx: focusSvgX - (focusSvgX - tgt.tx) * ratio,
            ty: focusSvgY - (focusSvgY - tgt.ty) * ratio,
            k: nextK,
        };
    }, []);
    useEffect(() => {
        const svg = svgRef.current;
        if (!svg)
            return;
        const onWheel = (e) => {
            e.preventDefault();
            const rect = svg.getBoundingClientRect();
            const svgX = ((e.clientX - rect.left) / rect.width) * VIEW_W;
            const svgY = ((e.clientY - rect.top) / rect.height) * VIEW_H;
            const factor = e.deltaY < 0 ? 1.15 : 0.87;
            applyZoomFactor(factor, svgX, svgY);
        };
        svg.addEventListener('wheel', onWheel, { passive: false });
        return () => svg.removeEventListener('wheel', onWheel);
    }, [applyZoomFactor]);
    const handleMapPointerDown = (e) => {
        if (e.target?.closest('[data-interactive="true"]'))
            return;
        e.currentTarget.setPointerCapture(e.pointerId);
        setIsPanning(true);
        setHoveredHub(null);
        setHoveredArcId(null);
        setActiveRegion(null);
        panStartRef.current = {
            x: e.clientX,
            y: e.clientY,
            tx: targetCameraRef.current.tx,
            ty: targetCameraRef.current.ty,
        };
    };
    const handleMapPointerMove = (e) => {
        if (!panStartRef.current || !svgRef.current)
            return;
        const rect = svgRef.current.getBoundingClientRect();
        const scaleX = VIEW_W / Math.max(1, rect.width);
        const scaleY = VIEW_H / Math.max(1, rect.height);
        const dx = (e.clientX - panStartRef.current.x) * scaleX;
        const dy = (e.clientY - panStartRef.current.y) * scaleY;
        targetCameraRef.current = {
            ...targetCameraRef.current,
            tx: panStartRef.current.tx + dx,
            ty: panStartRef.current.ty + dy,
        };
    };
    const handleMapPointerUp = (e) => {
        if (panStartRef.current) {
            e.currentTarget.releasePointerCapture(e.pointerId);
            panStartRef.current = null;
            setIsPanning(false);
        }
    };
    useEffect(() => {
        if (!isPlaying)
            return;
        const timer = window.setInterval(() => {
            setCutoffYear((prev) => {
                if (prev >= MAX_YEAR) {
                    setIsPlaying(false);
                    return MAX_YEAR;
                }
                return Math.min(MAX_YEAR, prev + 3);
            });
        }, 80);
        return () => window.clearInterval(timer);
    }, [isPlaying]);
    const visibleEvents = useMemo(() => TIMELINE_EVENTS.filter((e) => e.year <= cutoffYear), [cutoffYear]);
    const visibleIdSet = useMemo(() => new Set(visibleEvents.map((e) => e.id)), [visibleEvents]);
    useEffect(() => {
        setHoveredArcId(null);
        setArcTooltipPos(null);
    }, [activeEvent.id]);
    useEffect(() => {
        if (visibleEvents.length > 0 && activeEvent.year > cutoffYear) {
            onSelectEvent(visibleEvents[visibleEvents.length - 1]);
        }
    }, [cutoffYear, visibleEvents, activeEvent.year, onSelectEvent]);
    const cityHubs = useMemo(() => {
        const map = new Map();
        for (const ev of visibleEvents) {
            const { key, label } = getCityHubKey(ev);
            const existing = map.get(key);
            if (existing) {
                existing.events.push(ev);
            }
            else {
                map.set(key, {
                    hubId: key,
                    label,
                    coordinates: ev.coordinates,
                    events: [ev],
                });
            }
        }
        return Array.from(map.values());
    }, [visibleEvents]);
    const activeHubInfo = getCityHubKey(activeEvent);
    const activeHub = cityHubs.find((h) => h.hubId === activeHubInfo.key);
    // Direct historical causes (incoming) & consequences (outgoing) for activeEvent
    const { incoming: incomingLinks, outgoing: outgoingLinks } = useMemo(() => getConnectionsForEvent(activeEvent.id, visibleIdSet), [activeEvent.id, visibleIdSet]);
    // Compute all geographic arcs to render (Focused mode = direct links; Thread mode = full current + highlighted direct links)
    const { renderedArcs, incomingHubKeys, outgoingHubKeys, threadHubKeys } = useMemo(() => {
        const incomingKeys = new Set();
        const outgoingKeys = new Set();
        const threadKeys = new Set();
        const items = [];
        const seenIds = new Set();
        if (activeThread) {
            for (const conn of HISTORICAL_CONNECTIONS) {
                if (conn.thread !== activeThread)
                    continue;
                if (!visibleIdSet.has(conn.fromId) || !visibleIdSet.has(conn.toId))
                    continue;
                const fe = EVENTS_BY_ID.get(conn.fromId);
                const te = EVENTS_BY_ID.get(conn.toId);
                if (!fe || !te)
                    continue;
                threadKeys.add(getCityHubKey(fe).key);
                threadKeys.add(getCityHubKey(te).key);
                let dir = 'thread';
                if (conn.toId === activeEvent.id) {
                    dir = 'incoming';
                    incomingKeys.add(getCityHubKey(fe).key);
                }
                else if (conn.fromId === activeEvent.id) {
                    dir = 'outgoing';
                    outgoingKeys.add(getCityHubKey(te).key);
                }
                items.push({ conn, direction: dir });
                seenIds.add(conn.id);
            }
        }
        // Always include activeEvent's direct causal links even if they cross threads
        for (const conn of incomingLinks) {
            const fe = EVENTS_BY_ID.get(conn.fromId);
            if (fe)
                incomingKeys.add(getCityHubKey(fe).key);
            if (!seenIds.has(conn.id)) {
                items.push({ conn, direction: 'incoming' });
                seenIds.add(conn.id);
            }
        }
        for (const conn of outgoingLinks) {
            const te = EVENTS_BY_ID.get(conn.toId);
            if (te)
                outgoingKeys.add(getCityHubKey(te).key);
            if (!seenIds.has(conn.id)) {
                items.push({ conn, direction: 'outgoing' });
                seenIds.add(conn.id);
            }
        }
        // Separate overlapping corridors subtly so parallel arcs never collide
        const corridorCount = new Map();
        const arcs = [];
        for (const { conn, direction } of items) {
            const fromEvent = EVENTS_BY_ID.get(conn.fromId);
            const toEvent = EVENTS_BY_ID.get(conn.toId);
            if (!fromEvent || !toEvent)
                continue;
            const p1 = projection(fromEvent.coordinates);
            const p2 = projection(toEvent.coordinates);
            if (!p1 || !p2)
                continue;
            const hubA = getCityHubKey(fromEvent).key;
            const hubB = getCityHubKey(toEvent).key;
            const isSameCity = hubA === hubB || Math.hypot(p2[0] - p1[0], p2[1] - p1[1]) < 4;
            const corridorKey = [hubA, hubB].sort().join('--');
            const seenCount = corridorCount.get(corridorKey) ?? 0;
            corridorCount.set(corridorKey, seenCount + 1);
            const bendSign = seenCount % 2 === 0 ? 1 : -1;
            const bendBoost = Math.floor(seenCount / 2) * 18;
            const geom = buildCurvedArcGeometry(p1, p2, bendSign, bendBoost);
            arcs.push({
                conn,
                fromEvent,
                toEvent,
                direction,
                ...geom,
                isSameCity,
            });
        }
        // Sort so background thread arcs render beneath direct outgoing & incoming arcs
        const rank = { thread: 0, outgoing: 1, incoming: 2 };
        arcs.sort((a, b) => rank[a.direction] - rank[b.direction]);
        return {
            renderedArcs: arcs,
            incomingHubKeys: incomingKeys,
            outgoingHubKeys: outgoingKeys,
            threadHubKeys: threadKeys,
        };
    }, [activeThread, activeEvent.id, incomingLinks, outgoingLinks, visibleIdSet, projection]);
    const hoveredArc = useMemo(() => (hoveredArcId ? renderedArcs.find((a) => a.conn.id === hoveredArcId) ?? null : null), [hoveredArcId, renderedArcs]);
    // De-collide inline relation micro-labels for direct arcs in Focused mode so text never overlaps
    const visibleInlineLabelIds = useMemo(() => {
        const out = new Set();
        const placed = [];
        const directArcs = renderedArcs.filter((a) => !a.isSameCity && a.direction !== 'thread');
        for (const arc of directArcs) {
            // Only place inline micro-label if screen chord length is wide enough to breathe
            if (arc.chordDist * camera.k < 82)
                continue;
            const sx = arc.midX * camera.k + camera.tx;
            const sy = arc.midY * camera.k + camera.ty;
            const collides = placed.some((pt) => Math.hypot(pt.x - sx, pt.y - sy) < 92);
            if (!collides) {
                out.add(arc.conn.id);
                placed.push({ x: sx, y: sy });
            }
        }
        return out;
    }, [renderedArcs, camera.k, camera.tx, camera.ty]);
    const activeThreadMeta = activeThread
        ? HISTORICAL_THREADS.find((t) => t.id === activeThread) ?? null
        : null;
    const updateYearFromClientX = (clientX) => {
        const el = scrubRef.current;
        if (!el)
            return;
        const rect = el.getBoundingClientRect();
        const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
        setCutoffYear(Math.round(MIN_YEAR + ratio * YEAR_SPAN));
    };
    const yearMarks = [1649, 1789, 1848, 1889, 1917, 1935, 1949, 1968, 1991];
    const scrubPct = ((cutoffYear - MIN_YEAR) / YEAR_SPAN) * 100;
    const invK = 1 / Math.max(0.85, camera.k);
    const renderConnectionCard = (conn, peer, direction) => {
        const isHighlighted = hoveredArcId === conn.id;
        const isSameCity = getCityHubKey(peer).key === activeHubInfo.key;
        return (<button key={conn.id} type="button" onMouseEnter={() => {
                setHoveredArcId(conn.id);
                setArcTooltipPos(null);
            }} onMouseLeave={() => setHoveredArcId((cur) => (cur === conn.id ? null : cur))} onClick={() => flyToEvent(peer)} className={`group w-full text-left px-3.5 py-3 border transition-all duration-200 cursor-pointer ${isHighlighted
                ? direction === 'incoming'
                    ? 'bg-[#221011]/90 border-[#C8231A]/65'
                    : 'bg-[#1A1917]/90 border-[#EAE7DF]/35'
                : 'bg-[#0F0E10]/70 border-[#EAE7DF]/[0.07] hover:border-[#EAE7DF]/[0.2]'}`}>
        <div className="flex items-center justify-between gap-2 text-[11px]">
          <span className={`font-medium tracking-[-0.01em] ${direction === 'incoming' ? 'text-[#E84237]' : 'text-[#DED8CA]'}`}>
            {conn.relation}
          </span>
          <span className="text-[#6E6B64] tabular-nums shrink-0">
            {isSameCity ? `${peer.yearDisplay} · Same city` : `${peer.yearDisplay} · ${getCityHubKey(peer).label}`}
          </span>
        </div>

        <div className="mt-1 font-serif text-[15px] leading-snug text-[#F5F2EA] group-hover:text-white transition-colors">
          {peer.title}
        </div>

        <p className="mt-1 text-[12px] leading-[1.52] text-[#9A958C]">
          {conn.explanation}
        </p>
      </button>);
    };
    return (<div className="relative w-full h-full bg-[#070606] pt-16 pb-16 overflow-hidden flex flex-col select-none">
      <div className="pointer-events-none absolute inset-0 gallery-ceiling-wash z-0"/>

      <div className="relative z-10 flex-1 min-h-0 w-full flex flex-col lg:flex-row overflow-hidden">
        {/* PRIMARY UNOBSTRUCTED 50M WORLD MAP */}
        <div ref={mapStageRef} className="relative flex-1 min-h-0 min-w-0 bg-transparent overflow-hidden">
          {/* Quiet Top-Left Controls: Geographic framing + Historical Currents */}
          <div className="absolute top-3.5 left-6 md:left-12 right-36 z-20 flex flex-col gap-2 pointer-events-none">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-[13px] pointer-events-auto">
              {Object.keys(REGION_VIEWS).map((key) => {
            const isCur = activeRegion === key;
            return (<button key={key} type="button" onClick={() => handleSelectRegion(key)} className={`relative pb-1 transition-colors cursor-pointer ${isCur ? 'text-[#FFFFFF] font-medium' : 'text-[#737069] hover:text-[#D4D0C7]'}`}>
                    <span>{REGION_VIEWS[key].label}</span>
                    {isCur && (<motion.span layoutId="mapRegionUnderline" transition={{ type: 'spring', stiffness: 430, damping: 36 }} className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-[#C8231A] via-[#E83226] to-[#C8231A] shadow-[0_0_10px_rgba(224,45,34,0.8)]"/>)}
                  </button>);
        })}
            </div>

            {/* Historical Thread Filter Row */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11.5px] pointer-events-auto">
              <span className="text-[#5C5953]">Trace:</span>
              <button type="button" onClick={() => handleSelectThread(null)} className={`relative pb-0.5 transition-colors cursor-pointer ${activeThread === null
            ? 'text-[#F5F2EA] font-medium'
            : 'text-[#6A6760] hover:text-[#C8C4BA]'}`}>
                <span>Selected event</span>
                {activeThread === null && (<motion.span layoutId="mapThreadUnderline" transition={{ type: 'spring', stiffness: 450, damping: 36 }} className="absolute bottom-0 left-0 right-0 h-px bg-[#EAE7DF]/70"/>)}
              </button>

              {HISTORICAL_THREADS.map((t) => {
            const isCur = activeThread === t.id;
            return (<button key={t.id} type="button" onClick={() => handleSelectThread(t.id)} className={`relative pb-0.5 transition-colors cursor-pointer ${isCur
                    ? 'text-[#E84237] font-medium'
                    : 'text-[#6A6760] hover:text-[#C8C4BA]'}`}>
                    <span>{t.label}</span>
                    {isCur && (<motion.span layoutId="mapThreadUnderline" transition={{ type: 'spring', stiffness: 450, damping: 36 }} className="absolute bottom-0 left-0 right-0 h-px bg-[#C8231A]"/>)}
                  </button>);
        })}
            </div>

            {/* Quiet 1-line explanatory caption when tracing a specific historical current */}
            <AnimatePresence mode="wait">
              {activeThreadMeta && (<motion.p key={activeThreadMeta.id} initial={{ opacity: 0, y: -3 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -2 }} transition={{ duration: 0.2 }} className="hidden md:block max-w-2xl font-serif italic text-[13px] text-[#9E998F] leading-snug">
                  {activeThreadMeta.description}
                </motion.p>)}
            </AnimatePresence>
          </div>

          {/* Quiet Top-Right Zoom & Panel Toggle */}
          <div className="absolute top-3.5 right-6 md:right-10 z-20 flex items-center gap-4 text-[13px] text-[#78756E]">
            <div className="flex items-center gap-1.5">
              <button type="button" onClick={() => applyZoomFactor(1.4)} className="hover:text-[#FFFFFF] p-1 transition-colors cursor-pointer" title="Zoom in" aria-label="Zoom In">
                <Plus className="w-3.5 h-3.5"/>
              </button>
              <button type="button" onClick={() => applyZoomFactor(0.72)} className="hover:text-[#FFFFFF] p-1 transition-colors cursor-pointer" title="Zoom out" aria-label="Zoom Out">
                <Minus className="w-3.5 h-3.5"/>
              </button>
              <button type="button" onClick={() => {
            setActiveThread(null);
            handleSelectRegion('world');
        }} className="hover:text-[#FFFFFF] p-1 transition-colors cursor-pointer" title="Reset view" aria-label="Reset map view">
                <RotateCcw className="w-3.5 h-3.5"/>
              </button>
            </div>

            <button type="button" onClick={() => setShowList((s) => !s)} className="hidden lg:inline hover:text-[#FFFFFF] transition-colors cursor-pointer">
              {showList ? 'Hide panel' : 'Show panel'}
            </button>
          </div>

          {/* Interactive 50m SVG World Map */}
          <svg ref={svgRef} viewBox={`0 0 ${VIEW_W} ${VIEW_H}`} onPointerDown={handleMapPointerDown} onPointerMove={handleMapPointerMove} onPointerUp={handleMapPointerUp} onPointerLeave={handleMapPointerUp} className={`w-full h-full touch-none ${isPanning ? 'cursor-grabbing' : 'cursor-grab'}`} preserveAspectRatio="xMidYMid meet">
            <defs>
              <radialGradient id="oceanAura" cx="50%" cy="46%" r="62%">
                <stop offset="0%" stopColor="#111116" stopOpacity="0.92"/>
                <stop offset="68%" stopColor="#0A0A0D" stopOpacity="0.96"/>
                <stop offset="100%" stopColor="#070606" stopOpacity="1"/>
              </radialGradient>

              <filter id="crimsonGlow" x="-60%" y="-60%" width="220%" height="220%">
                <feGaussianBlur stdDeviation={(2.0 * invK).toFixed(2)} result="blur"/>
                <feMerge>
                  <feMergeNode in="blur"/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>

              <pattern id="mapHatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform={`rotate(45) scale(${invK.toFixed(3)})`}>
                <line x1="0" y1="0" x2="0" y2="6" stroke="rgba(216, 46, 36, 0.32)" strokeWidth="1"/>
              </pattern>
            </defs>

            <g transform={`translate(${camera.tx.toFixed(2)}, ${camera.ty.toFixed(2)}) scale(${camera.k.toFixed(4)})`}>
              {/* Subtle Natural Earth ocean sphere plate */}
              <path d={spherePath} fill="url(#oceanAura)" stroke="rgba(245, 241, 232, 0.1)" strokeWidth={0.75 * invK}/>

              {/* Cartographic graticule */}
              <path d={graticulePath} fill="none" stroke="rgba(234, 231, 223, 0.048)" strokeWidth={0.52 * invK}/>

              {/* Subtle latitude degree labels inside the western horizon */}
              {latLabels.map((l) => (<text key={l.lat} x={l.x + 6 * invK} y={l.y - 4 * invK} textAnchor="start" fontSize={8.5 * invK} fill="rgba(234, 231, 223, 0.24)" pointerEvents="none">
                  {l.label}
                </text>))}

              {/* Countries with dynamic 1649–1991 geopolitical states */}
              {countriesList.map((c) => {
            const info = getCountryHistoricalInfo(c.id, cutoffYear);
            const isHovered = hoveredCountry?.name === c.name && c.name.length > 0;
            let fill = '#16161A';
            if (info.status === 'state')
                fill = '#331416';
            else if (info.status === 'movement')
                fill = '#221F1C';
            if (isHovered) {
                fill =
                    info.status === 'state'
                        ? '#471B1E'
                        : info.status === 'movement'
                            ? '#2E2924'
                            : '#23222A';
            }
            return (<g key={c.id + c.name}>
                    <path d={c.d} fill={fill} stroke={info.status === 'state'
                    ? 'rgba(228, 52, 42, 0.56)'
                    : info.status === 'movement'
                        ? 'rgba(245, 241, 232, 0.30)'
                        : 'rgba(245, 241, 232, 0.21)'} strokeWidth={(info.status === 'state' ? 0.78 : 0.45) * invK} onMouseEnter={() => setHoveredCountry(c.name ? { name: c.name, note: info.note } : null)} onMouseLeave={() => setHoveredCountry(null)} className="transition-colors duration-500"/>
                    {info.status === 'state' && (<path d={c.d} fill="url(#mapHatch)" pointerEvents="none" opacity={0.72}/>)}
                  </g>);
        })}

              {/* Fine interior political borders */}
              <path d={borderMeshPath} fill="none" stroke="rgba(234, 231, 223, 0.13)" strokeWidth={0.36 * invK} pointerEvents="none"/>

              {/* CURVED CAUSAL & HISTORICAL LINEAGE ARCS */}
              {renderedArcs
            .filter((a) => !a.isSameCity)
            .map((arc) => {
            const isArcHovered = hoveredArcId === arc.conn.id;
            const anyArcHovered = hoveredArcId !== null;
            const isIncoming = arc.direction === 'incoming';
            const isOutgoing = arc.direction === 'outgoing';
            const isThreadBg = arc.direction === 'thread';
            const dimmed = anyArcHovered && !isArcHovered;
            const baseOpacity = dimmed
                ? 0.16
                : isArcHovered
                    ? 1
                    : isThreadBg
                        ? 0.42
                        : 0.92;
            const strokeColor = isIncoming
                ? '#F0382C'
                : isOutgoing
                    ? '#EAE4D6'
                    : '#C8231A';
            const showInlineTag = !isThreadBg &&
                (isArcHovered || (!anyArcHovered && visibleInlineLabelIds.has(arc.conn.id)));
            const targetEventOnClick = isIncoming ? arc.fromEvent : arc.toEvent;
            const updateArcHover = (e) => {
                const stage = mapStageRef.current;
                if (!stage || isPanning)
                    return;
                const rect = stage.getBoundingClientRect();
                setHoveredArcId(arc.conn.id);
                setArcTooltipPos({
                    x: e.clientX - rect.left,
                    y: e.clientY - rect.top,
                });
            };
            return (<g key={arc.conn.id} data-interactive="true" style={{ opacity: baseOpacity }} className="cursor-pointer transition-opacity duration-200" onMouseEnter={updateArcHover} onMouseMove={updateArcHover} onMouseLeave={() => {
                    setHoveredArcId((cur) => (cur === arc.conn.id ? null : cur));
                    setArcTooltipPos(null);
                }} onClick={(e) => {
                    e.stopPropagation();
                    flyToEvent(targetEventOnClick);
                }}>
                      {/* Invisible wide hit-area so arcs are effortless to hover & click */}
                      <path d={arc.d} fill="none" stroke="transparent" strokeWidth={14 * invK}/>

                      {/* Soft underlying solid trajectory path */}
                      <path d={arc.d} fill="none" stroke={isIncoming || isThreadBg
                    ? 'rgba(200, 35, 26, 0.34)'
                    : 'rgba(234, 228, 214, 0.22)'} strokeWidth={(isArcHovered ? 2.2 : isThreadBg ? 1.1 : 1.35) * invK}/>

                      {/* Flowing directional stream */}
                      <path d={arc.d} fill="none" stroke={strokeColor} strokeWidth={(isArcHovered ? 2.3 : isThreadBg ? 1.15 : 1.7) * invK} strokeLinecap="round" strokeDasharray={isIncoming
                    ? `${8 * invK} ${5 * invK}`
                    : isOutgoing
                        ? `${5 * invK} ${6 * invK}`
                        : `${4 * invK} ${7 * invK}`} filter={isIncoming || isArcHovered ? 'url(#crimsonGlow)' : undefined}>
                        <animate attributeName="stroke-dashoffset" from={(isIncoming ? 13 * invK : 11 * invK).toFixed(2)} to="0" dur={isIncoming ? '1.35s' : isOutgoing ? '1.85s' : '2.6s'} repeatCount="indefinite"/>
                      </path>

                      {/* Crisp directional chevron arrowhead along the curve */}
                      <path d={`M ${(-4.5 * invK).toFixed(2)} ${(-3.2 * invK).toFixed(2)} L ${(1.5 * invK).toFixed(2)} 0 L ${(-4.5 * invK).toFixed(2)} ${(3.2 * invK).toFixed(2)}`} transform={`translate(${arc.arrowX.toFixed(2)}, ${arc.arrowY.toFixed(2)}) rotate(${arc.arrowAngleDeg.toFixed(1)})`} fill="none" stroke={strokeColor} strokeWidth={(isArcHovered ? 1.85 : 1.45) * invK} strokeLinecap="round" strokeLinejoin="round"/>

                      {/* Subtle inline causal micro-label directly at arc apex */}
                      {showInlineTag && (<text x={arc.midX} y={arc.midY - 7 * invK} textAnchor="middle" fontSize={(isArcHovered ? 10.5 : 9.4) * invK} fontWeight={500} fill={isIncoming ? '#FFD5D2' : '#EFECE4'} stroke="#070606" strokeWidth={3.6 * invK} paintOrder="stroke" pointerEvents="none">
                          {arc.conn.relation}
                        </text>)}
                    </g>);
        })}

              {/* CLUSTERED GEOGRAPHIC CITY HUBS */}
              {cityHubs.map((hub) => {
            const pt = projection(hub.coordinates);
            if (!pt)
                return null;
            const isSelected = hub.events.some((e) => e.id === activeEvent.id);
            const isIncomingPeer = incomingHubKeys.has(hub.hubId) && !isSelected;
            const isOutgoingPeer = outgoingHubKeys.has(hub.hubId) && !isSelected;
            const isConnectedPeer = isIncomingPeer || isOutgoingPeer;
            const isInActiveThread = !activeThread || threadHubKeys.has(hub.hubId) || isSelected || isConnectedPeer;
            const isHoveredArcEndpoint = hoveredArc !== null &&
                (getCityHubKey(hoveredArc.fromEvent).key === hub.hubId ||
                    getCityHubKey(hoveredArc.toEvent).key === hub.hubId);
            const isHubHovered = hoveredHub?.hub.hubId === hub.hubId;
            const count = hub.events.length;
            const showLabel = isSelected ||
                isConnectedPeer ||
                isHubHovered ||
                isHoveredArcEndpoint ||
                (isInActiveThread && (count >= 4 || camera.k >= 1.9));
            const hubOpacity = isInActiveThread ? 1 : 0.2;
            const updateHoverCoords = (e) => {
                const stage = mapStageRef.current;
                if (!stage || isPanning)
                    return;
                const rect = stage.getBoundingClientRect();
                setHoveredHub({
                    hub,
                    x: e.clientX - rect.left,
                    y: e.clientY - rect.top,
                });
            };
            return (<g key={hub.hubId} data-interactive="true" transform={`translate(${pt[0]}, ${pt[1]})`} style={{ opacity: hubOpacity }} onMouseEnter={updateHoverCoords} onMouseMove={updateHoverCoords} onMouseLeave={() => setHoveredHub(null)} onClick={(e) => {
                    e.stopPropagation();
                    if (isSelected && count > 1) {
                        const curIdx = hub.events.findIndex((ev) => ev.id === activeEvent.id);
                        onSelectEvent(hub.events[(curIdx + 1) % count]);
                    }
                    else {
                        onSelectEvent(hub.events[count - 1]);
                    }
                }} onDoubleClick={(e) => {
                    e.stopPropagation();
                    onInspectEvent(hub.events[count - 1]);
                }} className="cursor-pointer transition-opacity duration-300">
                    <circle r={12 * invK} fill="transparent"/>

                    {/* Quiet pulsing crimson sonar beacon on selected hub */}
                    {isSelected && (<>
                        <circle r={8 * invK} fill="none" stroke="#E83226" strokeWidth={1.1 * invK} pointerEvents="none">
                          <animate attributeName="r" from={(6 * invK).toFixed(2)} to={(22 * invK).toFixed(2)} dur="2.8s" repeatCount="indefinite"/>
                          <animate attributeName="opacity" values="0.72;0" dur="2.8s" repeatCount="indefinite"/>
                        </circle>
                        <circle r={8 * invK} fill="none" stroke="#E83226" strokeWidth={0.85 * invK} pointerEvents="none">
                          <animate attributeName="r" from={(6 * invK).toFixed(2)} to={(22 * invK).toFixed(2)} begin="1.4s" dur="2.8s" repeatCount="indefinite"/>
                          <animate attributeName="opacity" values="0.48;0" begin="1.4s" dur="2.8s" repeatCount="indefinite"/>
                        </circle>
                      </>)}

                    {/* Outer orbital halo differentiating selected / cause / ripple / major hubs */}
                    {(count > 2 || isSelected || isConnectedPeer || isHubHovered || isHoveredArcEndpoint) && (<circle r={(isSelected
                        ? 9.5
                        : isConnectedPeer || isHoveredArcEndpoint
                            ? 7.8
                            : 5.8 + Math.min(count, 10) * 0.32) * invK} fill="none" stroke={isSelected
                        ? '#E02D22'
                        : isIncomingPeer
                            ? 'rgba(232, 54, 42, 0.85)'
                            : isOutgoingPeer
                                ? 'rgba(245, 241, 232, 0.78)'
                                : isHubHovered
                                    ? 'rgba(255, 255, 255, 0.75)'
                                    : 'rgba(234, 231, 223, 0.28)'} strokeWidth={(isSelected || isConnectedPeer || isHubHovered ? 1.2 : 0.65) * invK}/>)}

                    {/* Core pin */}
                    <circle r={(isSelected
                    ? 4.4
                    : isConnectedPeer || isHubHovered
                        ? 3.7
                        : Math.min(3.4, 2.0 + count * 0.14)) * invK} fill={isSelected
                    ? '#E63226'
                    : isIncomingPeer
                        ? '#F05348'
                        : isOutgoingPeer || isHubHovered
                            ? '#FFFFFF'
                            : '#D8D3C8'} stroke="#070606" strokeWidth={1.1 * invK} filter={isSelected || isIncomingPeer ? 'url(#crimsonGlow)' : undefined}/>

                    {/* Crisp city label */}
                    {showLabel && (<text x={9 * invK} y={-7 * invK} fontSize={(isSelected ? 12.5 : isConnectedPeer ? 11 : 10) * invK} fontWeight={isSelected || isConnectedPeer || isHubHovered ? 600 : 500} fill={isSelected
                        ? '#FFFFFF'
                        : isIncomingPeer
                            ? '#FFD2CE'
                            : isOutgoingPeer || isHubHovered
                                ? '#FFFFFF'
                                : 'rgba(234, 231, 223, 0.78)'} stroke="#070606" strokeWidth={3.3 * invK} paintOrder="stroke">
                        {hub.label}
                        {count > 1 ? ` (${count})` : ''}
                      </text>)}
                  </g>);
        })}
            </g>
          </svg>

          {/* Optical Dark-Glass Floating Explanation Card when hovering a Causal Arc */}
          <AnimatePresence>
            {hoveredArc && arcTooltipPos && !isPanning && (<motion.div key={hoveredArc.conn.id} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 3 }} transition={{ duration: 0.14, ease: [0.22, 1, 0.36, 1] }} style={{
                left: `clamp(160px, ${arcTooltipPos.x}px, calc(100% - 160px))`,
                top: `${Math.max(104, arcTooltipPos.y - 16)}px`,
            }} className="pointer-events-none absolute -translate-x-1/2 -translate-y-full z-30 w-[308px] obsidian-glass px-4 py-3">
                <div className="pointer-events-none absolute inset-x-0 top-0 h-px specular-rim opacity-85"/>
                <div className="flex items-center justify-between gap-2 text-[11px]">
                  <span className="text-[#E84237] font-medium">
                    {hoveredArc.conn.relation}
                  </span>
                  <span className="text-[#78756E]">
                    {CONNECTION_KIND_LABELS[hoveredArc.conn.kind]}
                  </span>
                </div>
                <div className="mt-1 text-[12px] text-[#EAE7DF] tabular-nums">
                  {hoveredArc.fromEvent.yearDisplay} {getCityHubKey(hoveredArc.fromEvent).label}{' '}
                  <span className="text-[#C8231A]">→</span> {hoveredArc.toEvent.yearDisplay}{' '}
                  {getCityHubKey(hoveredArc.toEvent).label}
                </div>
                <p className="mt-1.5 font-serif text-[13.5px] leading-[1.48] text-[#C8C3B8]">
                  {hoveredArc.conn.explanation}
                </p>
                <div className="mt-1.5 text-[10.5px] text-[#6E6B64]">
                  Click line to jump to{' '}
                  {hoveredArc.direction === 'incoming'
                ? hoveredArc.fromEvent.title
                : hoveredArc.toEvent.title}
                </div>
              </motion.div>)}
          </AnimatePresence>

          {/* Optical Dark-Glass Floating City Hub Tooltip */}
          <AnimatePresence>
            {hoveredHub && !hoveredArc && !isPanning && (<motion.div key={hoveredHub.hub.hubId} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 3 }} transition={{ duration: 0.14, ease: [0.22, 1, 0.36, 1] }} style={{
                left: `clamp(124px, ${hoveredHub.x}px, calc(100% - 124px))`,
                top: `${Math.max(82, hoveredHub.y - 16)}px`,
            }} className="pointer-events-none absolute -translate-x-1/2 -translate-y-full z-30 w-[240px] obsidian-glass px-3.5 py-2.5">
                <div className="pointer-events-none absolute inset-x-0 top-0 h-px specular-rim opacity-80"/>
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-[13px] font-medium text-[#FFFFFF] truncate">
                    {hoveredHub.hub.label}
                  </span>
                  <span className="text-[11px] font-medium text-[#D8342A] tabular-nums shrink-0">
                    {hoveredHub.hub.events.length}{' '}
                    {hoveredHub.hub.events.length === 1 ? 'entry' : 'entries'}
                  </span>
                </div>
                <div className="mt-0.5 text-[11px] text-[#8A857C] tabular-nums">
                  {hoveredHub.hub.events.length > 1
                ? `${hoveredHub.hub.events[0].year}–${hoveredHub.hub.events[hoveredHub.hub.events.length - 1].year}`
                : hoveredHub.hub.events[0].exactDate}
                </div>
                <div className="mt-1 font-serif text-[13.5px] leading-snug text-[#EAE7DF] truncate">
                  {hoveredHub.hub.events[hoveredHub.hub.events.length - 1].title}
                </div>
              </motion.div>)}
          </AnimatePresence>

          {/* Subtle Bottom Cartographic Legend & Historical Country Hover */}
          <div className="pointer-events-none absolute bottom-3 left-6 md:left-12 right-6 flex items-center justify-between gap-4 text-[11.5px] text-[#7D7971]">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
              <span className="inline-flex items-center gap-2">
                <span className="w-4 h-[1.5px] bg-[#E83226] inline-block"/>
                <span>Preceded by</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="w-4 h-[1.5px] border-t border-dashed border-[#EAE4D6]/80 inline-block"/>
                <span>Led to</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="w-2.5 h-2 bg-[#331416] border border-[#C8231A]/70 inline-block"/>
                <span>Communist states ({cutoffYear})</span>
              </span>
              <span className="hidden xl:inline text-[#5A5750]">
                Hover lines for context · Click to follow trail
              </span>
            </div>

            {hoveredCountry && (<span className="text-[#D4CFC4] shrink-0 text-right truncate max-w-[40%]">
                <span className="font-medium text-[#F5F2EA]">{hoveredCountry.name}</span>
                {hoveredCountry.note && (<span className="text-[#8E8980]"> · {hoveredCountry.note}</span>)}
              </span>)}
          </div>
        </div>

        {/* DEDICATED EXPLANATORY EDITORIAL SIDE PANEL (lg+) */}
        {showList && (<aside className="hidden lg:flex w-[356px] xl:w-[396px] shrink-0 border-l border-[#EAE7DF]/[0.08] bg-[#090809]/[0.96] backdrop-blur-md flex-col overflow-hidden">
            {/* Selected Event Header */}
            <div className="px-6 pt-5 pb-4 border-b border-[#EAE7DF]/[0.08] shrink-0">
              {activeHub && activeHub.events.length > 1 && (<div className="flex items-center gap-3 mb-3 overflow-x-auto no-scrollbar pb-1 text-[11.5px]">
                  <span className="text-[#6E6B64] shrink-0">{activeHub.label}:</span>
                  {activeHub.events.map((ev) => (<button key={ev.id} type="button" onClick={() => onSelectEvent(ev)} className={`tabular-nums transition-colors shrink-0 cursor-pointer ${ev.id === activeEvent.id
                        ? 'text-[#FFFFFF] font-medium border-b border-[#C8231A] pb-0.5'
                        : 'text-[#6E6B64] hover:text-[#D4D0C7] pb-0.5'}`}>
                      {ev.yearDisplay}
                    </button>))}
                </div>)}

              <div className="flex items-start gap-4">
                <button type="button" onClick={() => onInspectEvent(activeEvent)} className="relative w-20 h-20 shrink-0 overflow-hidden bg-[#121212] plate-shadow cursor-pointer group">
                  <div className="pointer-events-none absolute inset-x-0 top-0 h-px z-10 specular-rim opacity-80"/>
                  <img src={activeEvent.image.src} alt={activeEvent.title} className="w-full h-full object-cover archival-print archival-print-focused group-hover:scale-[1.05] transition-transform duration-500"/>
                </button>
                <div className="min-w-0 flex-1">
                  <div className="text-[24px] font-semibold tracking-[-0.035em] leading-none text-[#F7F4ED] tabular-nums">
                    {activeEvent.yearDisplay}
                  </div>
                  <div className="mt-1 text-[12px] text-[#8A857C] truncate">
                    {activeEvent.location}
                  </div>
                  <h2 className="mt-1.5 font-serif text-[17.5px] font-normal leading-snug text-[#F5F2EA]">
                    {activeEvent.title}
                  </h2>
                </div>
              </div>

              <p className="mt-3 font-serif text-[14px] leading-[1.58] text-[#9A958C]">
                {activeEvent.summary}
              </p>

              <div className="mt-3.5 flex items-center gap-6 text-[12.5px]">
                <button type="button" onClick={() => onInspectEvent(activeEvent)} className="font-medium text-[#EAE7DF] hover:text-white border-b border-[#C8231A] pb-0.5 transition-colors cursor-pointer">
                  Open entry →
                </button>
                <button type="button" onClick={() => onJumpToWall(activeEvent)} className="text-[#78756E] hover:text-[#EAE7DF] pb-0.5 transition-colors cursor-pointer">
                  Show on timeline
                </button>
              </div>
            </div>

            {/* Sidebar View Switcher: Causal Connections vs Chronological Index */}
            <div className="px-6 h-10 border-b border-[#EAE7DF]/[0.08] flex items-center gap-6 text-[12.5px] shrink-0">
              {[
                {
                    id: 'connections',
                    label: `Connections (${incomingLinks.length + outgoingLinks.length})`,
                },
                { id: 'chronology', label: `All entries (${visibleEvents.length})` },
            ].map((tab) => {
                const active = sidebarTab === tab.id;
                return (<button key={tab.id} type="button" onClick={() => setSidebarTab(tab.id)} className={`relative h-full flex items-center transition-colors cursor-pointer tabular-nums ${active ? 'text-[#FFFFFF] font-medium' : 'text-[#6E6B64] hover:text-[#D4D0C7]'}`}>
                    <span>{tab.label}</span>
                    {active && (<motion.span layoutId="mapSidebarTabUnderline" transition={{ type: 'spring', stiffness: 450, damping: 36 }} className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#C8231A]"/>)}
                  </button>);
            })}
            </div>

            {/* TAB 1: EXPLANATORY CAUSAL CONNECTIONS */}
            {sidebarTab === 'connections' && (<div className="flex-1 min-h-0 overflow-y-auto museum-scroll px-6 py-4 space-y-5">
                {incomingLinks.length > 0 && (<div>
                    <div className="flex items-center gap-2 text-[11.5px] font-medium text-[#B8B2A6] mb-2.5">
                      <ArrowLeft className="w-3.5 h-3.5 text-[#E63226]"/>
                      <span>Preceded by</span>
                    </div>
                    <div className="space-y-2.5">
                      {incomingLinks.map((conn) => {
                        const peer = EVENTS_BY_ID.get(conn.fromId);
                        if (!peer)
                            return null;
                        return renderConnectionCard(conn, peer, 'incoming');
                    })}
                    </div>
                  </div>)}

                {outgoingLinks.length > 0 && (<div>
                    <div className="flex items-center gap-2 text-[11.5px] font-medium text-[#B8B2A6] mb-2.5">
                      <ArrowRight className="w-3.5 h-3.5 text-[#EAE4D6]"/>
                      <span>Led to</span>
                    </div>
                    <div className="space-y-2.5">
                      {outgoingLinks.map((conn) => {
                        const peer = EVENTS_BY_ID.get(conn.toId);
                        if (!peer)
                            return null;
                        return renderConnectionCard(conn, peer, 'outgoing');
                    })}
                    </div>
                  </div>)}

                {incomingLinks.length === 0 && outgoingLinks.length === 0 && (<p className="font-serif italic text-[14.5px] text-[#78756E] py-4">
                    Advance the year scrubber below to reveal later historical links from this entry.
                  </p>)}
              </div>)}

            {/* TAB 2: FULL CHRONOLOGICAL LIST */}
            {sidebarTab === 'chronology' && (<div className="flex-1 min-h-0 overflow-y-auto museum-scroll divide-y divide-[#EAE7DF]/[0.06]">
                {visibleEvents.map((ev) => {
                    const isCur = ev.id === activeEvent.id;
                    return (<button key={ev.id} type="button" onClick={() => flyToEvent(ev)} className={`relative w-full px-6 py-2.5 flex items-baseline gap-3.5 text-left transition-colors cursor-pointer ${isCur
                            ? 'bg-[#F5F1E8]/[0.045] before:content-[""] before:absolute before:left-0 before:top-0 before:bottom-0 before:w-[2px] before:bg-[#C8231A]'
                            : 'hover:bg-[#F5F1E8]/[0.02]'}`}>
                      <span className={`text-[12.5px] tabular-nums shrink-0 w-10 ${isCur ? 'text-[#E63226] font-medium' : 'text-[#6E6B64]'}`}>
                        {ev.year}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className={`text-[13px] truncate ${isCur ? 'text-[#FFFFFF] font-medium' : 'text-[#BDB9B0]'}`}>
                          {ev.title}
                        </div>
                        <div className="text-[11px] text-[#6A6760] truncate">
                          {ev.location}
                        </div>
                      </div>
                    </button>);
                })}
              </div>)}
          </aside>)}

        {/* SLIM BOTTOM CAPTION & QUICK-LINK BAR ON NARROW SCREENS (< lg) */}
        <div className="flex lg:hidden items-center justify-between gap-4 px-6 py-3 border-t border-[#EAE7DF]/[0.08] bg-[#080808] shrink-0">
          <div className="flex items-center gap-3.5 min-w-0">
            <img src={activeEvent.image.src} alt="" onClick={() => onInspectEvent(activeEvent)} className="w-11 h-11 object-cover shrink-0 bg-[#121214] archival-print archival-print-focused cursor-pointer"/>
            <div className="min-w-0">
              <div className="text-[12px] text-[#847F76] tabular-nums truncate">
                {activeEvent.exactDate} · {activeEvent.location}
                {incomingLinks.length + outgoingLinks.length > 0 && (<span className="text-[#E0362B]">
                    {' '}
                    · {incomingLinks.length + outgoingLinks.length} links
                  </span>)}
              </div>
              <div className="text-[14px] font-medium text-[#EAE7DF] truncate">
                {activeEvent.title}
              </div>
            </div>
          </div>

          <button type="button" onClick={() => onInspectEvent(activeEvent)} className="text-[12.5px] font-medium text-[#EAE7DF] hover:text-white border-b border-[#C8231A] pb-0.5 whitespace-nowrap shrink-0 cursor-pointer">
            Open →
          </button>
        </div>
      </div>

      {/* Minimal Bottom Year Scrubber (1649–1991) */}
      <footer className="absolute bottom-0 left-0 right-0 z-30 h-16 px-6 md:px-12 bg-[#070606]/95 backdrop-blur-md flex items-center gap-6">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#F5F1E8]/[0.09] to-transparent"/>
        <button type="button" onClick={() => {
            if (cutoffYear >= MAX_YEAR)
                setCutoffYear(MIN_YEAR);
            setIsPlaying((p) => !p);
        }} className="inline-flex items-center gap-2 text-[13px] font-medium text-[#EAE7DF] hover:text-white transition-colors min-w-[54px] text-left cursor-pointer shrink-0">
          {isPlaying && (<span className="relative flex items-center justify-center w-2 h-2">
              <span className="absolute inset-0 rounded-full bg-[#E02D22] animate-datum-pulse"/>
              <span className="relative w-1.5 h-1.5 rounded-full bg-[#E02D22]"/>
            </span>)}
          <span>{isPlaying ? 'Pause' : 'Play'}</span>
        </button>

        <div ref={scrubRef} onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            setIsPlaying(false);
            setIsScrubbingYear(true);
            updateYearFromClientX(e.clientX);
        }} onPointerMove={(e) => {
            if (isScrubbingYear)
                updateYearFromClientX(e.clientX);
        }} onPointerUp={(e) => {
            if (isScrubbingYear) {
                e.currentTarget.releasePointerCapture(e.pointerId);
                setIsScrubbingYear(false);
            }
        }} className="relative flex-1 h-10 cursor-ew-resize touch-none">
          <div className="absolute left-0 right-0 top-[14px] h-px bg-[#EAE7DF]/[0.14]"/>
          <div style={{ width: `${scrubPct}%` }} className="pointer-events-none absolute left-0 top-[14px] h-[1.5px] bg-gradient-to-r from-[#C8231A]/40 via-[#C8231A]/85 to-[#EC3327]"/>

          {yearMarks.map((yr, idx) => {
            const pct = ((yr - MIN_YEAR) / YEAR_SPAN) * 100;
            const passed = yr <= cutoffYear;
            return (<div key={yr} style={{ left: `${pct}%` }} className="pointer-events-none absolute top-[9px] -translate-x-1/2 flex flex-col items-center">
                <span className={`w-px h-[9px] transition-colors ${passed ? 'bg-[#F5F1E8]/[0.48]' : 'bg-[#EAE7DF]/[0.22]'}`}/>
                <span className={`mt-1 text-[12px] font-medium tabular-nums transition-colors ${passed ? 'text-[#C8C3B8]' : 'text-[#847F76]'} ${idx % 2 === 1 && idx !== yearMarks.length - 1 ? 'hidden md:inline' : 'inline'}`}>
                  {yr}
                </span>
              </div>);
        })}

          <div style={{ left: `${scrubPct}%` }} className="pointer-events-none absolute top-[5px] h-[18px] w-[2px] bg-gradient-to-b from-[#FF5447] via-[#E02D22] to-[#C8231A] shadow-[0_0_12px_rgba(224,45,34,0.85)] -translate-x-1/2"/>
        </div>

        <span className="text-[23px] font-semibold tracking-[-0.03em] text-[#F7F4ED] tabular-nums min-w-[54px] text-right shrink-0">
          {cutoffYear}
        </span>
      </footer>
    </div>);
};
