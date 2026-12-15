import React, { useEffect, useRef, useState, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CATEGORY_LABELS, ERA_CHAPTERS } from '../data/timelineData';
import { ChronographRail } from './ChronographRail';
const LANDMARK_TITLES = new Set([
    'Storming of the Bastille',
    'Communist Manifesto Published',
    'First International Founded',
    'Capital Volume I Published',
    'The Paris Commune Begins',
    'First Russian Revolution',
    'The October Revolution',
    'Third International Founded',
    'First National Congress of Chinese Communist Party',
    'Death of Lenin',
    'Long March Begins',
    'Battle of Stalingrad',
    'Fall of Berlin / End of WWII in Europe',
    'Chinese Revolution',
    'Cuban Revolution',
    "May '68 in France",
    'Dissolution of the USSR',
]);
const ERA_ATMOSPHERE = {
    prehistory: 'rgba(186, 146, 98, 0.09)',
    manifesto: 'rgba(204, 38, 28, 0.12)',
    imperialism: 'rgba(178, 58, 48, 0.10)',
    rupture: 'rgba(214, 36, 28, 0.155)',
    counterrev: 'rgba(198, 46, 32, 0.125)',
    postwar: 'rgba(168, 40, 46, 0.105)',
};
const ArchivalPhoto = ({ src, alt, year, location, className, parallaxShift = 0 }) => {
    const [failed, setFailed] = useState(false);
    if (failed || !src) {
        return (<div className="w-full h-full bg-[#121112] flex flex-col justify-between p-6">
        <span className="text-[13px] text-[#C8231A] font-semibold tabular-nums">{year}</span>
        <div className="font-serif italic text-[21px] text-[#B8B2A6] leading-snug">{alt}</div>
        <span className="text-[12px] text-[#757168]">{location}</span>
      </div>);
    }
    return (<img src={src} alt={alt} loading="lazy" decoding="async" draggable={false} onError={() => setFailed(true)} style={{
            objectPosition: `${50 + parallaxShift}% 50%`,
        }} className={className}/>);
};
export const ExhibitionWall = ({ events, activeEvent, onActiveEventChange, onInspectEvent, onOpenMap, isAutoplay, onStopAutoplay, jumpTarget, }) => {
    const rootRef = useRef(null);
    const scrollerRef = useRef(null);
    const spotlightRef = useRef(null);
    const eventRefs = useRef(new Map());
    const eraRefs = useRef(new Map());
    const targetScrollRef = useRef(0);
    const currentScrollRef = useRef(0);
    const isDraggingRef = useRef(false);
    const dragStartXRef = useRef(0);
    const dragStartScrollRef = useRef(0);
    const didDragMoveRef = useRef(false);
    const lastActiveIdRef = useRef(activeEvent.id);
    const [continuousIndex, setContinuousIndex] = useState(0);
    const [parallaxX, setParallaxX] = useState(0);
    const [isDragging, setIsDragging] = useState(false);
    const activeEra = ERA_CHAPTERS.find((e) => e.id === activeEvent.eraId) ?? ERA_CHAPTERS[0];
    const activeAtmosphere = ERA_ATMOSPHERE[activeEra.id] ?? 'rgba(200, 35, 26, 0.1)';
    const getMaxScroll = useCallback(() => {
        const el = scrollerRef.current;
        if (!el)
            return 1;
        return Math.max(1, el.scrollWidth - el.clientWidth);
    }, []);
    const getEventAnchors = useCallback(() => {
        const anchors = [];
        for (let i = 0; i < events.length; i++) {
            const ev = events[i];
            const node = eventRefs.current.get(ev.id);
            if (!node)
                continue;
            anchors.push({
                x: node.offsetLeft + node.offsetWidth * 0.5,
                index: i,
                event: ev,
            });
        }
        return anchors;
    }, [events]);
    const scrollToElement = useCallback((node, offsetFactor = 0.5) => {
        const scroller = scrollerRef.current;
        if (!scroller || !node)
            return;
        const nodeCenter = node.offsetLeft + node.offsetWidth * 0.5;
        const desired = nodeCenter - scroller.clientWidth * offsetFactor;
        targetScrollRef.current = Math.max(0, Math.min(getMaxScroll(), desired));
    }, [getMaxScroll]);
    // Jump helper by partial title for interactive entrance triptych
    const jumpToTitle = useCallback((titleMatch) => {
        const found = events.find((e) => e.title.toLowerCase().includes(titleMatch.toLowerCase()));
        if (!found)
            return;
        if (isAutoplay)
            onStopAutoplay();
        const node = eventRefs.current.get(found.id);
        scrollToElement(node, 0.5);
    }, [events, isAutoplay, onStopAutoplay, scrollToElement]);
    const didMountScopeRef = useRef(false);
    useEffect(() => {
        if (!didMountScopeRef.current) {
            didMountScopeRef.current = true;
            return;
        }
        const node = eventRefs.current.get(activeEvent.id);
        if (node) {
            scrollToElement(node, 0.5);
        }
        else {
            targetScrollRef.current = 0;
        }
    }, [events.length]);
    useEffect(() => {
        if (!jumpTarget)
            return;
        if (jumpTarget.type === 'era') {
            const node = eraRefs.current.get(jumpTarget.id);
            if (jumpTarget.id === 'prehistory') {
                targetScrollRef.current = 0;
            }
            else {
                scrollToElement(node, 0.16);
            }
        }
        else if (jumpTarget.type === 'event') {
            const node = eventRefs.current.get(jumpTarget.id);
            scrollToElement(node, 0.5);
        }
    }, [jumpTarget, scrollToElement]);
    // Silky 120fps inertial glide + live window counter-parallax directly on DOM images (zero React jank!)
    useEffect(() => {
        let rafId = 0;
        let lastTime = performance.now();
        const tick = (now) => {
            const dt = Math.min(48, now - lastTime);
            lastTime = now;
            const scroller = scrollerRef.current;
            if (scroller) {
                const maxScroll = Math.max(1, scroller.scrollWidth - scroller.clientWidth);
                if (isAutoplay && !isDraggingRef.current) {
                    targetScrollRef.current += dt * 0.048;
                    if (targetScrollRef.current >= maxScroll) {
                        targetScrollRef.current = 0;
                    }
                }
                targetScrollRef.current = Math.max(0, Math.min(maxScroll, targetScrollRef.current));
                const lerpFactor = isDraggingRef.current ? 0.34 : 0.095;
                const diff = targetScrollRef.current - currentScrollRef.current;
                if (Math.abs(diff) > 0.2) {
                    currentScrollRef.current += diff * lerpFactor;
                    scroller.scrollLeft = currentScrollRef.current;
                }
                else if (Math.abs(diff) > 0) {
                    currentScrollRef.current = targetScrollRef.current;
                    scroller.scrollLeft = currentScrollRef.current;
                }
                setParallaxX((prev) => Math.abs(prev - currentScrollRef.current * 0.06) > 0.5
                    ? currentScrollRef.current * 0.06
                    : prev);
                const viewW = scroller.clientWidth;
                const viewportCenter = currentScrollRef.current + viewW * 0.5;
                const anchors = getEventAnchors();
                // Subtle architectural window counter-parallax on visible plates (GPU-cheap direct DOM update)
                for (const anc of anchors) {
                    const distFromCenter = anc.x - viewportCenter;
                    if (Math.abs(distFromCenter) < viewW * 1.15) {
                        const node = eventRefs.current.get(anc.event.id);
                        const imgEl = node?.querySelector('img');
                        if (imgEl) {
                            const norm = Math.max(-1, Math.min(1, distFromCenter / (viewW * 0.85)));
                            imgEl.style.objectPosition = `${(50 + norm * 8).toFixed(2)}% 50%`;
                        }
                    }
                }
                if (anchors.length > 0) {
                    let computedIdx = 0;
                    if (viewportCenter <= anchors[0].x) {
                        computedIdx = 0;
                    }
                    else if (viewportCenter >= anchors[anchors.length - 1].x) {
                        computedIdx = anchors.length - 1;
                    }
                    else {
                        for (let i = 0; i < anchors.length - 1; i++) {
                            const a = anchors[i];
                            const b = anchors[i + 1];
                            if (viewportCenter >= a.x && viewportCenter <= b.x) {
                                const t = (viewportCenter - a.x) / Math.max(1, b.x - a.x);
                                computedIdx = a.index + t;
                                break;
                            }
                        }
                    }
                    setContinuousIndex((prev) => (Math.abs(prev - computedIdx) > 0.004 ? computedIdx : prev));
                    let closestEvent = anchors[0].event;
                    let closestDist = Infinity;
                    for (const anc of anchors) {
                        const dist = Math.abs(anc.x - viewportCenter);
                        if (dist < closestDist) {
                            closestDist = dist;
                            closestEvent = anc.event;
                        }
                    }
                    if (closestEvent.id !== lastActiveIdRef.current) {
                        lastActiveIdRef.current = closestEvent.id;
                        onActiveEventChange(closestEvent);
                    }
                }
            }
            rafId = requestAnimationFrame(tick);
        };
        rafId = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(rafId);
    }, [isAutoplay, onActiveEventChange, getEventAnchors]);
    // Whisper-quiet ambient pointer gallery light (zero React re-renders!)
    const handleRootPointerMove = useCallback((e) => {
        const el = spotlightRef.current;
        if (!el)
            return;
        el.style.background = `radial-gradient(560px circle at ${e.clientX}px ${e.clientY}px, rgba(247, 244, 237, 0.036), transparent 68%)`;
    }, []);
    useEffect(() => {
        const scroller = scrollerRef.current;
        if (!scroller)
            return;
        const handleWheel = (e) => {
            e.preventDefault();
            if (isAutoplay)
                onStopAutoplay();
            const raw = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
            const clamped = Math.sign(raw) * Math.min(Math.abs(raw), 115);
            targetScrollRef.current += clamped * 0.95;
        };
        scroller.addEventListener('wheel', handleWheel, { passive: false });
        return () => scroller.removeEventListener('wheel', handleWheel);
    }, [isAutoplay, onStopAutoplay]);
    const handleMouseDown = (e) => {
        if (e.button !== 0)
            return;
        if (isAutoplay)
            onStopAutoplay();
        isDraggingRef.current = true;
        didDragMoveRef.current = false;
        setIsDragging(true);
        dragStartXRef.current = e.clientX;
        dragStartScrollRef.current = targetScrollRef.current;
    };
    const handleMouseMove = (e) => {
        if (!isDraggingRef.current)
            return;
        const dx = e.clientX - dragStartXRef.current;
        if (Math.abs(dx) > 5) {
            didDragMoveRef.current = true;
        }
        targetScrollRef.current = dragStartScrollRef.current - dx;
    };
    const endDrag = () => {
        isDraggingRef.current = false;
        setIsDragging(false);
    };
    const handleScrubIndex = useCallback((indexFloat) => {
        if (isAutoplay)
            onStopAutoplay();
        const scroller = scrollerRef.current;
        const anchors = getEventAnchors();
        if (!scroller || anchors.length === 0)
            return;
        const clamped = Math.max(0, Math.min(anchors.length - 1, indexFloat));
        const lowIdx = Math.floor(clamped);
        const highIdx = Math.min(anchors.length - 1, Math.ceil(clamped));
        const t = clamped - lowIdx;
        const targetCenterX = anchors[lowIdx].x + t * (anchors[highIdx].x - anchors[lowIdx].x);
        const desired = targetCenterX - scroller.clientWidth * 0.5;
        targetScrollRef.current = Math.max(0, Math.min(getMaxScroll(), desired));
    }, [getEventAnchors, getMaxScroll, isAutoplay, onStopAutoplay]);
    const handleScrubEnd = useCallback((snappedIndex) => {
        const targetEv = events[snappedIndex];
        if (!targetEv)
            return;
        const node = eventRefs.current.get(targetEv.id);
        scrollToElement(node, 0.5);
    }, [events, scrollToElement]);
    const handleStepDelta = useCallback((delta) => {
        if (isAutoplay)
            onStopAutoplay();
        const curIdx = events.findIndex((e) => e.id === activeEvent.id);
        const nextIdx = Math.max(0, Math.min(events.length - 1, curIdx + delta));
        const nextEv = events[nextIdx];
        if (!nextEv)
            return;
        const node = eventRefs.current.get(nextEv.id);
        scrollToElement(node, 0.5);
    }, [activeEvent.id, events, isAutoplay, onStopAutoplay, scrollToElement]);
    const sections = useMemo(() => ERA_CHAPTERS.map((era) => ({
        era,
        items: events.filter((e) => e.eraId === era.id),
    })).filter((s) => s.items.length > 0), [events]);
    return (<div ref={rootRef} onPointerMove={handleRootPointerMove} className="relative w-full h-full overflow-hidden bg-[#070606] select-none">
      {/* Overhead museum gallery ceiling light wash */}
      <div className="pointer-events-none absolute inset-0 gallery-ceiling-wash z-0"/>

      {/* Whisper-quiet pointer gallery light */}
      <div ref={spotlightRef} className="pointer-events-none absolute inset-0 z-0"/>

      {/* Dynamic era-keyed atmospheric wall spotlight */}
      <div className="pointer-events-none absolute inset-0 transition-all duration-1000 z-0" style={{
            background: `radial-gradient(ellipse 58% 54% at 50% 48%, ${activeAtmosphere}, transparent 72%)`,
        }}/>

      {/* Sculptural Illuminated Parallax Year Backdrop */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden z-0">
        <div style={{ transform: `translate3d(${-(parallaxX % 600) * 0.1}px, -12px, 0)` }} className="relative flex flex-col items-center justify-center will-change-transform">
          <AnimatePresence mode="wait">
            <motion.span key={activeEvent.year} initial={{ opacity: 0, y: 24, scale: 0.985 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -24, scale: 1.01 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }} className="backdrop-year-gradient font-semibold text-[clamp(16rem,36vw,40rem)] leading-none tracking-[-0.06em] tabular-nums">
              {activeEvent.year}
            </motion.span>
          </AnimatePresence>
        </div>
      </div>

      {/* Precision Optical Datum Crosshair (Horizontal Spine + Subtle Center Calibration Axis) */}
      <div className="pointer-events-none absolute left-0 right-0 top-1/2 h-px bg-gradient-to-r from-transparent via-[#EAE7DF]/[0.13] to-transparent z-0"/>
      <div className="pointer-events-none absolute top-16 bottom-20 left-1/2 w-px bg-gradient-to-b from-transparent via-[#EAE7DF]/[0.055] to-transparent z-0"/>
      <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-0 flex items-center justify-center">
        <span className="absolute w-3 h-3 rounded-full bg-[#C8231A]/40 animate-datum-pulse"/>
        <span className="w-[5px] h-[5px] rounded-full bg-[#C8231A] shadow-[0_0_12px_rgba(200,35,26,0.9)]"/>
      </div>

      {/* Horizontal Museum Frieze */}
      <div ref={scrollerRef} onMouseDown={handleMouseDown} onMouseMove={handleMouseMove} onMouseUp={endDrag} onMouseLeave={endDrag} className={`relative z-10 w-full h-full overflow-x-auto overflow-y-hidden no-scrollbar flex items-center pt-16 pb-20 ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}>
        <div className="flex items-center h-full pl-[7vw] pr-[12vw] gap-[clamp(82px,8.5vw,188px)] shrink-0">
          {/* OPENING EXHIBITION ENTRANCE WALL — Monumental Typography + Interactive Triptych */}
          <section className="flex items-center gap-12 xl:gap-16 shrink-0 pr-8">
            <div className="flex flex-col justify-center w-[clamp(340px,42vw,680px)]">
              <div className="text-[clamp(3.8rem,8.4vw,9.2rem)] font-semibold leading-[0.86] tracking-[-0.055em] text-[#F7F4ED] tabular-nums">
                1649—1991
              </div>

              <h1 className="mt-7 font-serif text-[clamp(1.9rem,3vw,3.15rem)] font-normal leading-[1.08] tracking-[-0.02em] text-[#EFECE4]">
                Revolutionary <span className="italic text-[#D8D3C8]">World History</span>
              </h1>

              <p className="mt-5 font-serif text-[17px] md:text-[18.5px] leading-[1.7] text-[#9A958C] max-w-[46ch]">
                From the English, French, and Haitian revolutions to the Communist Manifesto, the
                Paris Commune, Red October, the Comintern, the Chinese Revolution, and the late
                twentieth century—{events.length} historical milestones.
              </p>

              {/* Six Eras Interactive Jump Grid */}
              <div className="mt-9 pt-6 border-t border-[#EAE7DF]/[0.1] grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-3 max-w-[580px] text-[13px]">
                {ERA_CHAPTERS.map((era) => (<button key={era.id} type="button" onClick={() => {
                const node = eraRefs.current.get(era.id);
                scrollToElement(node, 0.16);
            }} className="group text-left flex flex-col cursor-pointer">
                    <span className="text-[11.5px] text-[#C8231A] font-semibold tabular-nums">
                      {era.span}
                    </span>
                    <span className="text-[#C2BDB3] group-hover:text-[#FFFFFF] transition-colors mt-0.5">
                      {era.shortTitle}
                    </span>
                  </button>))}
              </div>

              <div className="mt-9 flex items-center gap-7">
                <button type="button" onClick={() => {
            const first = events[0];
            if (first)
                scrollToElement(eventRefs.current.get(first.id), 0.5);
        }} className="group inline-flex items-center gap-2.5 px-5 py-2.5 bg-[#F4F0E8] hover:bg-[#FFFFFF] text-[#090909] text-[13px] font-medium tracking-[-0.005em] rounded-[2px] shadow-[0_12px_36px_rgba(244,240,232,0.14)] transition-all cursor-pointer">
                  <span>Enter timeline</span>
                  <span className="transition-transform duration-200 group-hover:translate-x-0.5">→</span>
                </button>
                <span className="hidden sm:inline text-[12.5px] text-[#757169]">
                  Scroll, drag, or scrub the year bar below
                </span>
              </div>
            </div>

            {/* Interactive Staggered Archival Triptych (Click any plate to glide directly to that year!) */}
            <div className="hidden lg:grid grid-cols-2 gap-4 w-[clamp(310px,28vw,470px)] shrink-0">
              <div className="flex flex-col gap-3 -translate-y-4">
                <button type="button" onClick={() => jumpToTitle('June Days')} className="group relative aspect-[4/5] overflow-hidden bg-[#111011] plate-shadow plate-shadow-hover-focus transition-all duration-500 text-left cursor-pointer">
                  <div className="pointer-events-none absolute top-0 left-4 right-4 h-px specular-rim opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20"/>
                  <img src="/assets/events/1848-manifesto.jpg" alt="Paris Barricade, 1848" className="w-full h-full object-cover archival-print archival-print-focused group-hover:scale-[1.04]"/>
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex items-baseline justify-between">
                    <span className="text-[13px] font-semibold text-[#F7F4ED] tabular-nums">1848</span>
                    <span className="font-serif italic text-[12px] text-[#D8D3C8]">Paris</span>
                  </div>
                </button>
                <span className="text-[11.5px] text-[#78746C]">
                  Click a plate to jump directly
                </span>
              </div>

              <div className="flex flex-col gap-4 translate-y-6">
                <button type="button" onClick={() => jumpToTitle('October Revolution')} className="group relative aspect-[16/11] overflow-hidden bg-[#111011] plate-shadow plate-shadow-hover-focus transition-all duration-500 text-left cursor-pointer">
                  <div className="pointer-events-none absolute top-0 left-4 right-4 h-px specular-rim opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20"/>
                  <img src="/assets/events/1917-october-revolution.jpg" alt="October Revolution" className="w-full h-full object-cover archival-print archival-print-focused group-hover:scale-[1.04]"/>
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex items-baseline justify-between">
                    <span className="text-[13px] font-semibold text-[#F7F4ED] tabular-nums">1917</span>
                    <span className="font-serif italic text-[12px] text-[#D8D3C8]">Petrograd</span>
                  </div>
                </button>

                <button type="button" onClick={() => jumpToTitle('Chinese Revolution')} className="group relative aspect-[16/11] overflow-hidden bg-[#111011] plate-shadow plate-shadow-hover-focus transition-all duration-500 text-left cursor-pointer">
                  <div className="pointer-events-none absolute top-0 left-4 right-4 h-px specular-rim opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20"/>
                  <img src="/assets/events/1949-prc-proclamation.jpg" alt="Tiananmen, 1949" className="w-full h-full object-cover archival-print archival-print-focused group-hover:scale-[1.04]"/>
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex items-baseline justify-between">
                    <span className="text-[13px] font-semibold text-[#F7F4ED] tabular-nums">1949</span>
                    <span className="font-serif italic text-[12px] text-[#D8D3C8]">Beijing</span>
                  </div>
                </button>
              </div>
            </div>
          </section>

          {/* SIX CURATED CHAPTERS & 154 EXHIBITION PLATES */}
          {sections.map(({ era, items }) => (<React.Fragment key={era.id}>
              {/* Sculptural Era Chapter Divider */}
              <div ref={(el) => {
                if (el)
                    eraRefs.current.set(era.id, el);
            }} className="relative flex flex-col justify-between h-[clamp(320px,52vh,520px)] w-[clamp(240px,22vw,360px)] shrink-0 pl-8 border-l-2 border-[#C8231A]/80 py-3">
                <div>
                  <div className="flex items-baseline gap-2.5 text-[13px]">
                    <span className="font-serif italic text-[15px] text-[#C8231A]">
                      Chapter {era.roman}
                    </span>
                    <span className="text-[#56534D]">·</span>
                    <span className="font-semibold text-[#B4AFA6] tabular-nums">{era.span}</span>
                  </div>
                  <h2 className="mt-3 font-serif text-[clamp(1.75rem,2.5vw,2.75rem)] font-normal leading-[1.08] tracking-[-0.02em] text-[#F5F2EA]">
                    {era.title}
                  </h2>
                </div>

                <div className="font-serif italic text-[84px] leading-none text-[#EAE7DF]/[0.055] select-none pointer-events-none my-auto">
                  {era.roman}
                </div>

                <div className="space-y-2.5">
                  <p className="font-serif text-[15px] leading-[1.68] text-[#959087]">
                    {era.thesis}
                  </p>
                  <div className="text-[12px] text-[#6E6A62] tabular-nums">
                    {items.length} archival entries
                  </div>
                </div>
              </div>

              {items.map((ev, localIdx) => {
                const isFocused = ev.id === activeEvent.id;
                const isLandmark = LANDMARK_TITLES.has(ev.title);
                const isUpper = localIdx % 2 === 0;
                const isPortrait = ev.layoutVariant === 'portrait';
                // A. LANDMARK SPREAD — Commanding Photographic Diptych + Specular Top Rim
                if (isLandmark) {
                    return (<article key={ev.id} ref={(el) => {
                            if (el)
                                eventRefs.current.set(ev.id, el);
                        }} onClick={() => {
                            if (didDragMoveRef.current)
                                return;
                            onInspectEvent(ev);
                        }} className={`group shrink-0 flex items-center gap-9 md:gap-14 cursor-pointer transition-all duration-700 ease-out ${isFocused
                            ? 'opacity-100 scale-100'
                            : 'opacity-[0.42] scale-[0.965] hover:opacity-95 hover:scale-[0.99]'}`}>
                      <div className={`relative overflow-hidden bg-[#100F10] w-[clamp(340px,min(43vw,66vh),840px)] aspect-[16/10] shrink-0 transition-shadow duration-700 ${isFocused ? 'plate-shadow-focused' : 'plate-shadow'}`}>
                        <div className={`pointer-events-none absolute top-0 left-8 right-8 h-px specular-rim transition-opacity duration-700 z-20 ${isFocused ? 'opacity-100' : 'opacity-0 group-hover:opacity-75'}`}/>
                        <ArchivalPhoto src={ev.image.src} alt={ev.title} year={ev.yearDisplay} location={ev.location} className={`w-full h-full object-cover ${isFocused
                            ? `archival-print archival-print-focused ${isAutoplay ? 'animate-slow-drift' : 'scale-[1.03]'}`
                            : 'archival-print scale-[1.01] group-hover:scale-[1.04]'}`}/>
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/[0.32] via-transparent to-transparent"/>
                      </div>

                      <div className="w-[clamp(250px,23vw,380px)] flex flex-col justify-center">
                        <div className="text-[clamp(3.3rem,5.2vw,5.8rem)] font-semibold leading-[0.84] tracking-[-0.05em] text-[#F7F4ED] tabular-nums">
                          {ev.yearDisplay}
                        </div>
                        <div className="mt-4 flex items-center gap-2 text-[13px] text-[#9A958C]">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#C8231A] shadow-[0_0_8px_rgba(200,35,26,0.85)] shrink-0"/>
                          <span>
                            {ev.exactDate} · {ev.location}
                          </span>
                        </div>
                        <h3 className="mt-3 font-serif text-[clamp(1.6rem,2.2vw,2.45rem)] font-normal leading-[1.12] tracking-[-0.015em] text-[#F5F2EA] group-hover:text-white transition-colors">
                          {ev.title}
                        </h3>
                        <p className="mt-3.5 font-serif text-[16px] leading-[1.68] text-[#A49F96]">
                          {ev.summary}
                        </p>
                        <div className="mt-5 text-[12.5px] font-medium text-[#E6E2D8] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          Read full entry →
                        </div>
                      </div>
                    </article>);
                }
                // B. UPPER-REGISTER HANGING PRINT
                if (isUpper) {
                    return (<article key={ev.id} ref={(el) => {
                            if (el)
                                eventRefs.current.set(ev.id, el);
                        }} onClick={() => {
                            if (didDragMoveRef.current)
                                return;
                            onInspectEvent(ev);
                        }} className={`group relative shrink-0 flex flex-col -translate-y-4 md:-translate-y-7 cursor-pointer transition-all duration-700 ease-out ${isFocused
                            ? 'opacity-100 scale-100'
                            : 'opacity-[0.42] scale-[0.96] hover:opacity-95 hover:scale-[0.99]'}`}>
                      <div className={`relative overflow-hidden bg-[#100F10] transition-shadow duration-700 ${isPortrait
                            ? 'w-[clamp(215px,min(21vw,35vh),420px)] aspect-[3/4]'
                            : 'w-[clamp(285px,min(31vw,50vh),610px)] aspect-[4/3]'} ${isFocused ? 'plate-shadow-focused' : 'plate-shadow'}`}>
                        <div className={`pointer-events-none absolute top-0 left-6 right-6 h-px specular-rim transition-opacity duration-700 z-20 ${isFocused ? 'opacity-100' : 'opacity-0 group-hover:opacity-75'}`}/>
                        <ArchivalPhoto src={ev.image.src} alt={ev.title} year={ev.yearDisplay} location={ev.location} className={`w-full h-full object-cover ${isFocused
                            ? `archival-print archival-print-focused ${isAutoplay ? 'animate-slow-drift' : 'scale-[1.03]'}`
                            : 'archival-print scale-[1.01] group-hover:scale-[1.04]'}`}/>
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/[0.28] via-transparent to-transparent"/>
                      </div>

                      <div className="mt-4 flex items-start gap-4 max-w-[clamp(260px,31vw,580px)]">
                        <div className="flex flex-col items-start shrink-0 pt-0.5">
                          <span className="text-[clamp(1.9rem,2.85vw,3.1rem)] font-semibold leading-[0.86] tracking-[-0.045em] text-[#F7F4ED] tabular-nums">
                            {ev.yearDisplay}
                          </span>
                          <span className={`mt-2 h-[2px] transition-all duration-500 ${isFocused
                            ? 'w-8 bg-[#C8231A] shadow-[0_0_10px_rgba(200,35,26,0.8)]'
                            : 'w-3 bg-[#EAE7DF]/20'}`}/>
                        </div>

                        <div className="min-w-0">
                          <h3 className="font-serif text-[clamp(1.2rem,1.55vw,1.68rem)] font-normal leading-[1.18] tracking-[-0.015em] text-[#F4F0E8] group-hover:text-white transition-colors">
                            {ev.title}
                          </h3>
                          <p className="mt-1 text-[12px] text-[#8A857C]">
                            {ev.exactDate} · {ev.location} · {CATEGORY_LABELS[ev.category]}
                          </p>
                          <p className="mt-1.5 font-serif text-[14.5px] leading-[1.58] text-[#9A958C] line-clamp-2">
                            {ev.summary}
                          </p>
                        </div>
                      </div>
                    </article>);
                }
                // C. LOWER-REGISTER HANGING PRINT
                return (<article key={ev.id} ref={(el) => {
                        if (el)
                            eventRefs.current.set(ev.id, el);
                    }} onClick={() => {
                        if (didDragMoveRef.current)
                            return;
                        onInspectEvent(ev);
                    }} className={`group relative shrink-0 flex flex-col translate-y-4 md:translate-y-7 cursor-pointer transition-all duration-700 ease-out ${isFocused
                        ? 'opacity-100 scale-100'
                        : 'opacity-[0.42] scale-[0.96] hover:opacity-95 hover:scale-[0.99]'}`}>
                    <div className="mb-4 flex items-start gap-4 max-w-[clamp(260px,31vw,580px)]">
                      <div className="flex flex-col items-start shrink-0 pt-0.5">
                        <span className="text-[clamp(1.9rem,2.85vw,3.1rem)] font-semibold leading-[0.86] tracking-[-0.045em] text-[#F7F4ED] tabular-nums">
                          {ev.yearDisplay}
                        </span>
                        <span className={`mt-2 h-[2px] transition-all duration-500 ${isFocused
                        ? 'w-8 bg-[#C8231A] shadow-[0_0_10px_rgba(200,35,26,0.8)]'
                        : 'w-3 bg-[#EAE7DF]/20'}`}/>
                      </div>

                      <div className="min-w-0">
                        <h3 className="font-serif text-[clamp(1.2rem,1.55vw,1.68rem)] font-normal leading-[1.18] tracking-[-0.015em] text-[#F4F0E8] group-hover:text-white transition-colors">
                          {ev.title}
                        </h3>
                        <p className="mt-1 text-[12px] text-[#8A857C]">
                          {ev.exactDate} · {ev.location} · {CATEGORY_LABELS[ev.category]}
                        </p>
                      </div>
                    </div>

                    <div className={`relative overflow-hidden bg-[#100F10] transition-shadow duration-700 ${isPortrait
                        ? 'w-[clamp(215px,min(21vw,35vh),420px)] aspect-[3/4]'
                        : 'w-[clamp(285px,min(31vw,50vh),610px)] aspect-[4/3]'} ${isFocused ? 'plate-shadow-focused' : 'plate-shadow'}`}>
                      <div className={`pointer-events-none absolute top-0 left-6 right-6 h-px specular-rim transition-opacity duration-700 z-20 ${isFocused ? 'opacity-100' : 'opacity-0 group-hover:opacity-75'}`}/>
                      <ArchivalPhoto src={ev.image.src} alt={ev.title} year={ev.yearDisplay} location={ev.location} className={`w-full h-full object-cover ${isFocused
                        ? `archival-print archival-print-focused ${isAutoplay ? 'animate-slow-drift' : 'scale-[1.03]'}`
                        : 'archival-print scale-[1.01] group-hover:scale-[1.04]'}`}/>
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/[0.28] via-transparent to-transparent"/>
                    </div>

                    <p className="mt-3.5 font-serif text-[14.5px] leading-[1.58] text-[#9A958C] line-clamp-2 max-w-[clamp(260px,31vw,580px)]">
                      {ev.summary}
                    </p>
                  </article>);
            })}
            </React.Fragment>))}

          {/* CLOSING WALL */}
          <section className="flex flex-col justify-center w-[clamp(320px,36vw,540px)] shrink-0 pl-10 border-l-2 border-[#C8231A]/75 py-6">
            <div className="text-[14px] font-semibold text-[#C8231A] tabular-nums">1991</div>
            <h2 className="mt-3 font-serif text-[clamp(2rem,3vw,3.3rem)] font-normal leading-[1.06] tracking-[-0.02em] text-[#F5F2EA]">
              End of the <span className="italic text-[#CFCAC0]">short century</span>
            </h2>
            <p className="mt-4 font-serif text-[16.5px] leading-[1.72] text-[#9A958C]">
              Three and a half centuries of revolutionary struggle, theoretical debate, state
              construction, and crisis—from Whitehall and Paris to Petrograd, Shanghai, Havana,
              and Moscow.
            </p>
            <div className="mt-8 flex items-center gap-6 text-[13px]">
              <button type="button" onClick={onOpenMap} className="px-5 py-2.5 bg-[#F4F0E8] hover:bg-white text-[#090909] font-medium rounded-[2px] shadow-[0_12px_36px_rgba(244,240,232,0.14)] transition-all cursor-pointer">
                Explore the map →
              </button>
              <button type="button" onClick={() => {
            targetScrollRef.current = 0;
        }} className="text-[#8A857C] hover:text-[#F5F2EA] transition-colors cursor-pointer">
                Return to {events[0]?.year ?? 1649}
              </button>
            </div>
          </section>
        </div>
      </div>

      <ChronographRail events={events} continuousIndex={continuousIndex} activeEvent={activeEvent} onScrubIndex={handleScrubIndex} onScrubEnd={handleScrubEnd} onStepDelta={handleStepDelta}/>
    </div>);
};
