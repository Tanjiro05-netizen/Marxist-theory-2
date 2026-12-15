import React from 'react';
import { motion } from 'framer-motion';
import { Maximize2, Minimize2, X } from 'lucide-react';
const VIEWS = [
    { id: 'timeline', label: 'Timeline' },
    { id: 'map', label: 'Map' },
    { id: 'index', label: 'Index' },
];
export const TopRail = ({ viewMode, onChangeView, onJumpToEra, timelineScope, onChangeScope, totalCount, criticalCount, isAutoplay, onToggleAutoplay, isFullscreen, onToggleFullscreen, onOpenAbout, onClose, }) => {
    return (<header className="absolute top-0 left-0 right-0 z-40 h-16 px-6 md:px-12 flex items-center justify-between gap-6 bg-gradient-to-b from-[#070606]/[0.96] via-[#070606]/[0.82] to-transparent backdrop-blur-[8px] select-none whitespace-nowrap">
      {/* Subtle architectural glass edge sheen */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#F5F1E8]/[0.07] to-transparent"/>

      {/* Left: Plain authoritative museum title */}
      <button type="button" onClick={() => {
            onChangeView('timeline');
            onJumpToEra('prehistory');
        }} className="flex items-center gap-3 text-left cursor-pointer focus:outline-none shrink-0 group">
        <span className="relative flex items-center justify-center w-2.5 h-2.5 shrink-0">
          <span className="absolute inset-0 rounded-full bg-[#C8231A]/45 group-hover:scale-150 transition-transform duration-500"/>
          <span className="relative w-2 h-2 rounded-full bg-[#C8231A] shadow-[0_0_12px_rgba(200,35,26,0.8)]"/>
        </span>
        <span className="font-serif text-[16px] md:text-[17.5px] font-normal tracking-[-0.01em] text-[#F5F2EA] group-hover:text-white transition-colors">
          Revolutionary World History
        </span>
        <span className="hidden sm:inline text-[13px] font-medium text-[#847F76] tabular-nums">
          1649–1991
        </span>
      </button>

      {/* Center: Timeline · Map · Index with sliding crimson optical filament */}
      <nav aria-label="Views" className="flex items-center gap-7 md:gap-10 h-full shrink-0">
        {VIEWS.map((v) => {
            const isActive = viewMode === v.id;
            return (<button key={v.id} type="button" onClick={() => onChangeView(v.id)} className={`relative h-full flex items-center text-[13.5px] tracking-[-0.01em] transition-colors duration-200 cursor-pointer ${isActive
                    ? 'text-[#FFFFFF] font-medium'
                    : 'text-[#6E6B64] hover:text-[#D4D0C7] font-normal'}`}>
              <span>{v.label}</span>
              {isActive && (<motion.span layoutId="topNavUnderline" transition={{ type: 'spring', stiffness: 430, damping: 36 }} className="absolute bottom-3 left-0 right-0 h-[1.5px] bg-gradient-to-r from-[#C8231A] via-[#E83226] to-[#C8231A] shadow-[0_0_12px_rgba(224,45,34,0.85)]"/>)}
            </button>);
        })}
      </nav>

      {/* Right: Scope toggle + Quiet wall controls */}
      <div className="flex items-center gap-5 shrink-0 text-[13px]">
        {viewMode === 'timeline' && (<div className="hidden xl:flex items-center gap-4 pr-4 border-r border-[#EAE7DF]/[0.1]">
            {[
                { id: 'all', label: `All (${totalCount})` },
                { id: 'critical', label: `Key (${criticalCount})` },
            ].map((opt) => {
                const active = timelineScope === opt.id;
                return (<button key={opt.id} type="button" onClick={() => onChangeScope(opt.id)} className={`relative py-1 transition-colors cursor-pointer tabular-nums ${active ? 'text-[#FFFFFF] font-medium' : 'text-[#6E6B64] hover:text-[#D4D0C7]'}`}>
                  <span>{opt.label}</span>
                  {active && (<motion.span layoutId="scopeIndicator" transition={{ type: 'spring', stiffness: 460, damping: 36 }} className="absolute -bottom-0.5 left-0 right-0 h-px bg-[#C8231A]/85"/>)}
                </button>);
            })}
          </div>)}

        {viewMode === 'timeline' && (<button type="button" onClick={onToggleAutoplay} className={`hidden md:inline-flex items-center gap-2 transition-colors cursor-pointer ${isAutoplay ? 'text-[#FFFFFF] font-medium' : 'text-[#6E6B64] hover:text-[#D4D0C7]'}`} title="Toggle slow exhibition drift (Space)">
            {isAutoplay && (<span className="relative flex items-center justify-center w-2 h-2">
                <span className="absolute inset-0 rounded-full bg-[#E02D22] animate-datum-pulse"/>
                <span className="relative w-1.5 h-1.5 rounded-full bg-[#E02D22] shadow-[0_0_8px_rgba(224,45,34,0.85)]"/>
              </span>)}
            <span>{isAutoplay ? 'Pause' : 'Autoplay'}</span>
          </button>)}

        <button type="button" onClick={onOpenAbout} className="hidden sm:inline text-[#6E6B64] hover:text-[#D4D0C7] transition-colors cursor-pointer">
          About
        </button>

        <button type="button" onClick={onToggleFullscreen} className="text-[#6E6B64] hover:text-[#EAE7DF] transition-colors cursor-pointer p-1" title={isFullscreen ? 'Exit fullscreen (F)' : 'Fullscreen (F)'} aria-label="Toggle Fullscreen">
          {isFullscreen ? (<Minimize2 className="w-3.5 h-3.5 stroke-[1.6]"/>) : (<Maximize2 className="w-3.5 h-3.5 stroke-[1.6]"/>)}
        </button>

        {onClose && (<button type="button" onClick={onClose} className="inline-flex items-center gap-1.5 pl-4 border-l border-[#EAE7DF]/[0.1] text-[#8A857C] hover:text-[#FFFFFF] transition-colors cursor-pointer" title="Return to Directory (Esc)" aria-label="Close Timeline">
            <span className="hidden sm:inline">Close</span>
            <X className="w-4 h-4 stroke-[1.6]"/>
          </button>)}
      </div>
    </header>);
};
