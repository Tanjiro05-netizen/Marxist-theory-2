import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { CATEGORY_LABELS, ERA_CHAPTERS } from '../data/timelineData';
export const CuratorialModal = ({ events, event, onClose, onNavigate, }) => {
    const [isZoomed, setIsZoomed] = useState(false);
    const [isFullImage, setIsFullImage] = useState(false);
    const [panOrigin, setPanOrigin] = useState({ x: 50, y: 50 });
    const [useOriginalColor, setUseOriginalColor] = useState(false);
    const [activeImageIndex, setActiveImageIndex] = useState(0);
    const [imgFailed, setImgFailed] = useState(false);
    const [readProgress, setReadProgress] = useState(0);
    const stageRef = useRef(null);
    const essayScrollRef = useRef(null);
    const [stageBounds, setStageBounds] = useState({ w: 0, h: 0 });
    useEffect(() => {
        setIsZoomed(false);
        setPanOrigin({ x: 50, y: 50 });
        setActiveImageIndex(0);
        setImgFailed(false);
        setReadProgress(0);
        if (essayScrollRef.current) {
            essayScrollRef.current.scrollTop = 0;
        }
    }, [event?.id]);
    useEffect(() => {
        if (!event)
            return;
        const node = stageRef.current;
        if (!node)
            return;
        const update = () => {
            const rect = node.getBoundingClientRect();
            if (rect.width > 0 && rect.height > 0) {
                setStageBounds({ w: Math.floor(rect.width), h: Math.floor(rect.height) });
            }
        };
        update();
        const ro = new ResizeObserver(update);
        ro.observe(node);
        return () => ro.disconnect();
    }, [event?.id, isFullImage]);
    useEffect(() => {
        if (!event)
            return;
        const idx = events.findIndex((e) => e.id === event.id);
        const handleKey = (e) => {
            if (e.key === 'Escape') {
                if (isZoomed)
                    setIsZoomed(false);
                else if (isFullImage)
                    setIsFullImage(false);
                else
                    onClose();
            }
            else if (e.key === 'ArrowRight' && idx >= 0 && idx < events.length - 1) {
                onNavigate(events[idx + 1]);
            }
            else if (e.key === 'ArrowLeft' && idx > 0) {
                onNavigate(events[idx - 1]);
            }
            else if (e.key.toLowerCase() === 'l') {
                setIsFullImage((f) => !f);
            }
        };
        window.addEventListener('keydown', handleKey);
        return () => window.removeEventListener('keydown', handleKey);
    }, [event, events, isZoomed, isFullImage, onClose, onNavigate]);
    if (!event)
        return null;
    const currentIndex = events.findIndex((e) => e.id === event.id);
    const prevEvent = currentIndex > 0 ? events[currentIndex - 1] : null;
    const nextEvent = currentIndex >= 0 && currentIndex < events.length - 1 ? events[currentIndex + 1] : null;
    const era = ERA_CHAPTERS.find((e) => e.id === event.eraId);
    const images = event.secondaryPlate ? [event.image, event.secondaryPlate] : [event.image];
    const currentImg = images[activeImageIndex] ?? event.image;
    const handleMouseMove = (e) => {
        if (!isZoomed)
            return;
        const rect = e.currentTarget.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        setPanOrigin({ x: Math.max(0, Math.min(100, x)), y: Math.max(0, Math.min(100, y)) });
    };
    const imgMaxW = stageBounds.w > 40 ? stageBounds.w : undefined;
    const imgMaxH = stageBounds.h > 40 ? stageBounds.h : undefined;
    const renderRawPrint = (isDesktopStage) => {
        if (imgFailed) {
            return (<div className="w-full max-w-md aspect-[4/3] bg-[#111113] border border-[#EAE7DF]/[0.08] flex flex-col justify-between p-8">
          <span className="text-[13px] font-medium text-[#C8231A] tabular-nums">
            {event.exactDate}
          </span>
          <div className="font-serif italic text-[24px] text-[#C8C4BA] leading-snug">
            {event.title}
          </div>
          <span className="text-[12.5px] text-[#6E6B64]">{event.location}</span>
        </div>);
        }
        return (<div onClick={() => setIsZoomed((z) => !z)} onMouseMove={handleMouseMove} onMouseLeave={() => setIsZoomed(false)} className={`relative max-w-full overflow-hidden leading-none plate-shadow-focused ${isZoomed ? 'cursor-zoom-out' : 'cursor-zoom-in'}`}>
        {/* Top optical glass catchlight */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px z-20 specular-rim opacity-85"/>

        <AnimatePresence mode="wait">
          <motion.img key={currentImg.src} src={currentImg.src} alt={currentImg.caption} initial={{ opacity: 0.15 }} animate={{ opacity: 1 }} exit={{ opacity: 0.15 }} transition={{ duration: 0.28 }} onError={() => setImgFailed(true)} style={{
                ...(isDesktopStage && imgMaxW && imgMaxH
                    ? { maxWidth: `${imgMaxW}px`, maxHeight: `${imgMaxH}px` }
                    : { maxWidth: '100%', maxHeight: '48vh' }),
                ...(isZoomed
                    ? {
                        transform: 'scale(2.25)',
                        transformOrigin: `${panOrigin.x}% ${panOrigin.y}%`,
                    }
                    : {}),
            }} className={`block w-auto h-auto object-contain transition-transform duration-300 ease-out ${useOriginalColor ? 'archival-print-raw' : 'archival-print archival-print-focused'}`}/>
        </AnimatePresence>

        {/* Optical loupe magnification indicator — only visible while actively zoomed */}
        <AnimatePresence>
          {isZoomed && (<motion.div initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 4 }} transition={{ duration: 0.16 }} className="pointer-events-none absolute bottom-3 right-3 z-20 obsidian-glass px-2.5 py-1 flex items-center gap-2 text-[11px] text-[#E6E2D8] tabular-nums">
              <span className="w-1.5 h-1.5 rounded-full bg-[#E02D22] shadow-[0_0_8px_rgba(224,45,34,0.85)]"/>
              <span className="font-medium">2.25×</span>
              <span className="text-[#8E8A82]">
                {Math.round(panOrigin.x)}%, {Math.round(panOrigin.y)}%
              </span>
            </motion.div>)}
        </AnimatePresence>
      </div>);
    };
    const renderCaption = () => (<div className="pt-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-3 shrink-0">
      <div className="min-w-0 max-w-2xl">
        <p className="font-serif italic text-[14.5px] leading-[1.55] text-[#C8C4BA]">
          {currentImg.caption}
        </p>
        <p className="mt-1 text-[12px] text-[#6E6B64]">
          {currentImg.provenance}
          {!imgFailed &&
            (!isZoomed ? ' · Click image to zoom' : ' · Move cursor to pan, click to reset')}
        </p>
      </div>

      {images.length > 1 && (<div className="flex items-center gap-4 shrink-0 text-[12.5px]">
          {images.map((im, idx) => (<button key={im.src} type="button" onClick={() => {
                    setImgFailed(false);
                    setActiveImageIndex(idx);
                }} className={`transition-colors whitespace-nowrap cursor-pointer ${activeImageIndex === idx
                    ? 'text-[#FFFFFF] font-medium border-b border-[#C8231A] pb-0.5'
                    : 'text-[#6E6B64] hover:text-[#D4D0C7] pb-0.5'}`}>
              Image {idx + 1} ({im.yearLabel})
            </button>))}
        </div>)}
    </div>);
    const renderReadingColumn = () => (<motion.div key={event.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }} className="max-w-[56ch]">
      <div className="flex items-center gap-2.5 text-[12.5px] text-[#7D7A72]">
        <span className="text-[#C8231A] font-medium">{CATEGORY_LABELS[event.category]}</span>
        <span>·</span>
        <span>{era?.title}</span>
      </div>

      <div className="mt-3 text-[clamp(3.2rem,5.4vw,5.1rem)] font-semibold leading-[0.84] tracking-[-0.05em] text-[#F7F4ED] tabular-nums">
        {event.yearDisplay}
      </div>

      <h1 className="mt-4 font-serif text-[clamp(1.85rem,2.6vw,2.65rem)] font-normal leading-[1.1] tracking-[-0.02em] text-[#F5F2EA]">
        {event.title}
      </h1>

      <div className="mt-2.5 text-[13.5px] text-[#8A877F]">
        {event.exactDate} · {event.location}
      </div>

      {/* Lead thesis / summary with signature crimson vertical rule */}
      <p className="mt-6 pl-5 border-l-2 border-[#C8231A] font-serif italic text-[19px] text-[#E6E2D8] leading-[1.52]">
        {event.subtitle}
      </p>

      {/* Detailed Historical Narrative */}
      <div className="mt-7 space-y-5 font-serif text-[17.5px] leading-[1.8] text-[#D8D4CA]">
        {event.essay.map((paragraph, i) => (<p key={i}>{paragraph}</p>))}
      </div>

      {/* Structured Historical Metadata */}
      <div className="mt-9 pt-7 border-t border-[#EAE7DF]/[0.09] space-y-6 text-[13.5px]">
        {event.keyFigures.length > 0 && (<div>
            <div className="text-[#737069] mb-1.5">Key figures</div>
            <div className="text-[#D4D0C7] leading-relaxed">{event.keyFigures.join(', ')}</div>
          </div>)}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <div className="text-[#737069] mb-1.5">Coordinates</div>
            <div className="text-[#A8A49C] tabular-nums">{event.coordinatesLabel}</div>
          </div>
          {event.tags.length > 0 && (<div>
              <div className="text-[#737069] mb-1.5">Themes</div>
              <div className="text-[#A8A49C]">{event.tags.join(', ')}</div>
            </div>)}
        </div>
      </div>
    </motion.div>);
    return (<AnimatePresence>
      <motion.div key="spread-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }} className="absolute inset-0 z-50 bg-[#070606] flex flex-col">
        <div className="pointer-events-none absolute inset-0 z-0" style={{
            background: 'radial-gradient(ellipse 52% 56% at 30% 48%, rgba(200, 35, 26, 0.075), transparent 72%)',
        }}/>
        {/* Minimal Weightless Top Bar */}
        <div className="relative z-10 h-16 px-6 md:px-12 flex items-center justify-between gap-4 shrink-0 whitespace-nowrap">
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#F5F1E8]/[0.07] to-transparent"/>
          <div className="text-[13px] text-[#78756E] tabular-nums min-w-0 truncate">
            {currentIndex >= 0 ? `${currentIndex + 1} of ${events.length}` : event.yearDisplay}
            <span className="hidden sm:inline"> · {event.location}</span>
          </div>

          <div className="flex items-center gap-6 text-[13px] shrink-0">
            <button type="button" onClick={() => setUseOriginalColor((v) => !v)} className="hidden sm:inline text-[#78756E] hover:text-[#EAE7DF] transition-colors cursor-pointer">
              {useOriginalColor ? 'Monochrome' : 'Original color'}
            </button>

            <button type="button" onClick={() => setIsFullImage((f) => !f)} className={`hidden lg:inline transition-colors cursor-pointer ${isFullImage ? 'text-[#FFFFFF] font-medium' : 'text-[#78756E] hover:text-[#EAE7DF]'}`}>
              {isFullImage ? 'Show text' : 'Full image'}
            </button>

            <button type="button" onClick={onClose} className="inline-flex items-center gap-1.5 text-[#EAE7DF] hover:text-white transition-colors cursor-pointer">
              <span>Close</span>
              <X className="w-4 h-4 stroke-[1.6]"/>
            </button>
          </div>
        </div>

        {/* NARROW / SPLIT-PANE UNIFIED READING PAGE (< lg) */}
        <div className="relative z-10 flex-1 min-h-0 overflow-y-auto museum-scroll lg:hidden">
          <div className="px-6 sm:px-10 pt-2 pb-8 flex flex-col">
            <div className="w-full flex justify-center">{renderRawPrint(false)}</div>
            {renderCaption()}
          </div>
          <div className="px-6 sm:px-10 py-8 border-t border-[#EAE7DF]/[0.08] max-w-3xl mx-auto">
            {renderReadingColumn()}
          </div>
        </div>

        {/* WIDE DESKTOP / OLED EDITORIAL SPREAD (lg+) */}
        <div className="relative z-10 hidden lg:flex flex-1 min-h-0 flex-row overflow-hidden px-12 pb-4 gap-12 xl:gap-16">
          <div className={`relative flex flex-col justify-between gap-4 overflow-hidden transition-all duration-500 ${isFullImage ? 'w-full h-full' : 'w-[56%] h-full'}`}>
            {/* Whisper-quiet OLED ambient aura sampled from the active archival plate */}
            {!imgFailed && (<div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center overflow-hidden" style={{
                maskImage: 'radial-gradient(ellipse 68% 68% at 50% 46%, black 10%, transparent 74%)',
                WebkitMaskImage: 'radial-gradient(ellipse 68% 68% at 50% 46%, black 10%, transparent 74%)',
            }}>
                <img src={currentImg.src} alt="" className="w-[82%] h-[82%] object-cover opacity-[0.11] blur-[64px] saturate-[0.55] scale-125 transition-opacity duration-700"/>
              </div>)}

            <div ref={stageRef} className="relative flex-1 min-h-0 w-full flex items-center justify-center overflow-hidden">
              {renderRawPrint(true)}
            </div>
            {renderCaption()}
          </div>

          {!isFullImage && (<div className="relative w-[44%] h-full flex flex-col min-h-0">
              {/* Hairline crimson reading progress filament */}
              <div className="relative h-px w-full bg-[#F5F1E8]/[0.06] shrink-0 overflow-hidden">
                <div style={{ transform: `scaleX(${Math.max(0.04, readProgress)})` }} className="origin-left h-full w-full bg-gradient-to-r from-[#C8231A]/70 via-[#E63226] to-[#FF564A] transition-transform duration-150 ease-out"/>
              </div>
              <div ref={essayScrollRef} onScroll={(e) => {
                const el = e.currentTarget;
                const scrollable = el.scrollHeight - el.clientHeight;
                setReadProgress(scrollable > 8 ? Math.min(1, el.scrollTop / scrollable) : 0);
            }} className="flex-1 min-h-0 overflow-y-auto museum-scroll pr-4 pt-5 pb-12">
                {renderReadingColumn()}
              </div>
            </div>)}
        </div>

        {/* Quiet Bottom Previous / Next Links */}
        <div className="relative z-10 h-14 px-6 md:px-12 border-t border-[#EAE7DF]/[0.07] bg-[#070606]/90 backdrop-blur-sm flex items-center justify-between gap-6 shrink-0 text-[13px]">
          <div className="min-w-0 flex-1 flex justify-start">
            {prevEvent ? (<button type="button" onClick={() => onNavigate(prevEvent)} className="group inline-flex items-center gap-2 text-[#8A877F] hover:text-[#FFFFFF] min-w-0 max-w-full transition-colors cursor-pointer">
                <ChevronLeft className="w-4 h-4 text-[#C8231A] shrink-0"/>
                <span className="tabular-nums text-[#6E6B64] shrink-0">
                  {prevEvent.yearDisplay}
                </span>
                <span className="truncate">{prevEvent.title}</span>
              </button>) : (<span className="text-[#4E4C47]">1649</span>)}
          </div>

          <div className="min-w-0 flex-1 flex justify-end">
            {nextEvent ? (<button type="button" onClick={() => onNavigate(nextEvent)} className="group inline-flex items-center gap-2 text-[#8A877F] hover:text-[#FFFFFF] min-w-0 max-w-full transition-colors cursor-pointer">
                <span className="truncate">{nextEvent.title}</span>
                <span className="tabular-nums text-[#6E6B64] shrink-0">
                  {nextEvent.yearDisplay}
                </span>
                <ChevronRight className="w-4 h-4 text-[#C8231A] shrink-0"/>
              </button>) : (<span className="text-[#4E4C47]">1991</span>)}
          </div>
        </div>
      </motion.div>
    </AnimatePresence>);
};
