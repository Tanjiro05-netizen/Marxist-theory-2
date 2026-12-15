import React, { useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { CATEGORY_LABELS, ERA_CHAPTERS } from '../data/timelineData';
export const ChronographRail = ({ events, continuousIndex, activeEvent, onScrubIndex, onScrubEnd, onStepDelta, }) => {
    const trackRef = useRef(null);
    const [isScrubbing, setIsScrubbing] = useState(false);
    const [hoverFloatIndex, setHoverFloatIndex] = useState(null);
    const lastIndexRef = useRef(0);
    const total = events.length;
    const maxIndex = Math.max(1, total - 1);
    const clampedIndex = Math.max(0, Math.min(maxIndex, continuousIndex));
    const activeIdx = Math.max(0, events.findIndex((e) => e.id === activeEvent.id));
    const activeEra = ERA_CHAPTERS.find((era) => era.id === activeEvent.eraId);
    const hoverIndex = hoverFloatIndex !== null
        ? Math.max(0, Math.min(total - 1, Math.round(hoverFloatIndex)))
        : null;
    const labelIndices = useMemo(() => {
        const out = new Set();
        if (total <= 12) {
            for (let i = 0; i < total; i++)
                out.add(i);
            return out;
        }
        const slots = 10;
        for (let s = 0; s <= slots; s++) {
            out.add(Math.round((s / slots) * (total - 1)));
        }
        return out;
    }, [total]);
    const getFloatIndexFromX = (clientX) => {
        const el = trackRef.current;
        if (!el)
            return 0;
        const rect = el.getBoundingClientRect();
        const padX = Math.min(20, rect.width * 0.015);
        const usable = Math.max(1, rect.width - padX * 2);
        const ratio = Math.max(0, Math.min(1, (clientX - rect.left - padX) / usable));
        return ratio * maxIndex;
    };
    const handlePointerDown = (e) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        setIsScrubbing(true);
        const idxFloat = getFloatIndexFromX(e.clientX);
        lastIndexRef.current = idxFloat;
        setHoverFloatIndex(idxFloat);
        onScrubIndex(idxFloat);
    };
    const handlePointerMove = (e) => {
        const idxFloat = getFloatIndexFromX(e.clientX);
        setHoverFloatIndex(idxFloat);
        if (isScrubbing) {
            lastIndexRef.current = idxFloat;
            onScrubIndex(idxFloat);
        }
    };
    const handlePointerUp = (e) => {
        if (!isScrubbing)
            return;
        e.currentTarget.releasePointerCapture(e.pointerId);
        setIsScrubbing(false);
        const snapped = Math.max(0, Math.min(maxIndex, Math.round(lastIndexRef.current)));
        onScrubEnd(snapped);
    };
    const handlePointerLeave = () => {
        if (!isScrubbing) {
            setHoverFloatIndex(null);
        }
    };
    const previewEvent = hoverIndex !== null && hoverIndex >= 0 && hoverIndex < total ? events[hoverIndex] : null;
    const needlePct = (clampedIndex / maxIndex) * 100;
    const previewPct = hoverFloatIndex !== null
        ? (Math.max(0, Math.min(maxIndex, hoverFloatIndex)) / maxIndex) * 100
        : needlePct;
    return (<footer className="absolute bottom-0 left-0 right-0 z-40 h-[78px] px-6 md:px-12 bg-gradient-to-t from-[#070606] via-[#070606]/95 to-transparent backdrop-blur-[6px] flex items-center gap-4 md:gap-6 select-none">
      {/* Subtle architectural upper edge glass sheen */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#F5F1E8]/[0.08] to-transparent"/>

      {/* Left Active Year Readout + Era Span + Prev Stepper */}
      <div className="flex items-center gap-3 shrink-0">
        <div className="hidden md:flex flex-col min-w-[66px]">
          <span className="text-[21px] font-semibold leading-none tracking-[-0.04em] text-[#F7F4ED] tabular-nums">
            {activeEvent.yearDisplay}
          </span>
          {activeEra && (<span className="mt-1 text-[10.5px] leading-none text-[#7E7970] tabular-nums">
              {activeEra.span}
            </span>)}
        </div>

        <button type="button" onClick={() => onStepDelta(-1)} disabled={activeIdx <= 0} className="text-[#8A857C] hover:text-[#FFFFFF] disabled:opacity-20 disabled:pointer-events-none transition-colors p-1.5 cursor-pointer" title="Previous (←)" aria-label="Previous event">
          <ChevronLeft className="w-4 h-4 stroke-[1.7]"/>
        </button>
      </div>

      {/* High-Density Swiss Optical Vernier Track with Gaussian Wave Magnification */}
      <div ref={trackRef} onPointerDown={handlePointerDown} onPointerMove={handlePointerMove} onPointerUp={handlePointerUp} onPointerLeave={handlePointerLeave} className="relative flex-1 h-12 cursor-ew-resize touch-none flex items-center">
        {/* Elevated Optical Dark-Glass Hover / Scrub Preview Card */}
        <AnimatePresence>
          {previewEvent && (<motion.div key="vernier-preview" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 4 }} transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }} style={{
                left: `clamp(160px, calc(1.5% + ${previewPct * 0.97}%), calc(100% - 160px))`,
            }} className="pointer-events-none absolute -top-[90px] -translate-x-1/2 z-50 w-[316px] obsidian-glass px-3.5 py-2.5 flex items-center gap-3.5 transition-[left] duration-75 ease-out">
              <div className="pointer-events-none absolute inset-x-0 top-0 h-px specular-rim opacity-85"/>
              <div className="relative w-12 h-12 shrink-0 overflow-hidden bg-[#1B1A1B]">
                <img src={previewEvent.image.src} alt="" className="w-full h-full object-cover archival-print archival-print-focused"/>
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline justify-between gap-2 text-[11.5px] tabular-nums">
                  <span className="text-[#F7F4ED] font-semibold">{previewEvent.exactDate}</span>
                  <span className="text-[10.5px] text-[#D8342A] font-medium shrink-0">
                    {CATEGORY_LABELS[previewEvent.category]}
                  </span>
                </div>
                <div className="mt-0.5 font-serif text-[14.5px] text-[#F5F2EA] leading-snug truncate">
                  {previewEvent.title}
                </div>
                <div className="text-[11px] text-[#847F76] truncate">{previewEvent.location}</div>
              </div>
              {/* Subtle optical alignment stem pointing down toward the hovered datum */}
              <div className="pointer-events-none absolute -bottom-3 left-1/2 -translate-x-1/2 w-px h-3 bg-gradient-to-b from-[#C8231A]/70 to-transparent"/>
            </motion.div>)}
        </AnimatePresence>

        <div className="relative w-full mx-[1.5%] h-10">
          {/* Quiet horizontal datum */}
          <div className="absolute left-0 right-0 top-[14px] h-px bg-[#F5F1E8]/[0.14]"/>

          {/* Luminous crimson elapsed filament */}
          <div style={{ width: `${needlePct}%` }} className="pointer-events-none absolute left-0 top-[14px] h-[1.5px] bg-gradient-to-r from-[#C8231A]/35 via-[#C8231A]/85 to-[#EC3327]"/>

          {/* Subtle optical hover spotlight along the datum */}
          {hoverFloatIndex !== null && (<div style={{
                left: `${previewPct}%`,
                background: 'radial-gradient(ellipse 50% 60% at 50% 50%, rgba(247,244,237,0.18), rgba(200,35,26,0.08) 55%, transparent 100%)',
            }} className="pointer-events-none absolute top-[5px] -translate-x-1/2 w-28 h-5 blur-[4px]"/>)}

          {/* 154 Precision Vertical Optical Ticks with Gaussian Wave Lift */}
          {events.map((ev, i) => {
            const leftPct = (i / maxIndex) * 100;
            const isActive = i === activeIdx;
            const isHovered = i === hoverIndex;
            const isCritical = ev.importance === 'critical';
            const showLabel = labelIndices.has(i);
            // Smooth bell-curve wave magnification around pointer
            const dist = hoverFloatIndex !== null ? Math.abs(i - hoverFloatIndex) : 99;
            const sigmaSq = total > 80 ? 18 : 6.5;
            const wave = dist < 10 ? Math.exp(-(dist * dist) / sigmaSq) : 0;
            const baseHeight = isActive
                ? 15
                : isCritical
                    ? 10.5
                    : ev.importance === 'major'
                        ? 7
                        : 4.5;
            const tickHeight = isActive
                ? Math.max(15, baseHeight + wave * 6)
                : baseHeight + wave * 11;
            const tickTop = 14 - tickHeight * 0.68;
            const baseOpacity = isCritical ? 0.52 : ev.importance === 'major' ? 0.25 : 0.14;
            const opacity = Math.min(1, baseOpacity + wave * 0.65);
            const tickColor = isActive
                ? '#E63226'
                : isHovered
                    ? '#FFFFFF'
                    : wave > 0.62
                        ? `rgba(255, 252, 245, ${opacity.toFixed(2)})`
                        : `rgba(245, 241, 232, ${opacity.toFixed(2)})`;
            return (<div key={ev.id} style={{ left: `${leftPct}%` }} className="pointer-events-none absolute top-0 bottom-0 -translate-x-1/2 flex flex-col items-center">
                <span style={{
                    top: `${tickTop.toFixed(1)}px`,
                    height: `${tickHeight.toFixed(1)}px`,
                    width: isActive ? '2px' : isHovered || wave > 0.72 ? '1.5px' : '1px',
                    backgroundColor: tickColor,
                    boxShadow: isHovered
                        ? '0 0 10px rgba(255, 255, 255, 0.75)'
                        : undefined,
                }} className="absolute transition-[height,top,background-color] duration-75 ease-out"/>

                {showLabel && (<span className={`mt-[22px] text-[12px] font-medium tabular-nums tracking-[-0.01em] whitespace-nowrap transition-colors duration-150 ${isActive || wave > 0.55
                        ? 'text-[#FFFFFF] font-semibold'
                        : 'text-[#A09B92]'} ${i % 2 === 1 && i !== total - 1 ? 'hidden md:inline' : 'inline'}`}>
                    {ev.year}
                  </span>)}
              </div>);
        })}

          {/* Surgical Crimson Optical Playhead + Soft Vertical Bloom */}
          <div style={{ left: `${needlePct}%` }} className="pointer-events-none absolute top-[1px] h-[22px] w-6 -translate-x-1/2 z-10 bg-gradient-to-r from-transparent via-[#C8231A]/25 to-transparent"/>
          <div style={{ left: `${needlePct}%` }} className="pointer-events-none absolute top-[2px] h-[20px] w-[2px] bg-gradient-to-b from-[#FF5447] via-[#E02D22] to-[#C8231A] shadow-[0_0_14px_rgba(224,45,34,0.85)] -translate-x-1/2 z-20"/>
        </div>
      </div>

      {/* Right Stepper + Compact Position Counter */}
      <div className="flex items-center gap-3 shrink-0">
        <span className="hidden sm:inline text-[12px] text-[#847F76] tabular-nums">
          <span className="text-[#F5F1E8] font-semibold">{activeIdx + 1}</span>/{total}
        </span>

        <button type="button" onClick={() => onStepDelta(1)} disabled={activeIdx >= maxIndex} className="text-[#8A857C] hover:text-[#FFFFFF] disabled:opacity-20 disabled:pointer-events-none transition-colors p-1.5 cursor-pointer" title="Next (→)" aria-label="Next event">
          <ChevronRight className="w-4 h-4 stroke-[1.7]"/>
        </button>
      </div>
    </footer>);
};
