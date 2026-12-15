import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { TIMELINE_EVENTS } from '../data/timelineData';
const SHORTCUTS = [
    { key: '← / →', desc: 'Step between dates' },
    { key: 'Enter', desc: 'Open selected entry' },
    { key: 'Space', desc: 'Toggle autoplay drift' },
    { key: 'L', desc: 'Full image view inside an entry' },
    { key: 'F', desc: 'Toggle fullscreen display' },
    { key: 'Esc', desc: 'Close current view' },
];
export const ColophonModal = ({ open, onClose }) => {
    useEffect(() => {
        if (!open)
            return;
        const onKey = (e) => {
            if (e.key === 'Escape')
                onClose();
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [open, onClose]);
    return (<AnimatePresence>
      {open && (<motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.24 }} onClick={onClose} className="absolute inset-0 z-50 bg-[#080808]/90 backdrop-blur-md flex items-center justify-center p-6">
          <motion.div initial={{ opacity: 0, y: 10, scale: 0.985 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 6, scale: 0.99 }} transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }} onClick={(e) => e.stopPropagation()} className="relative w-full max-w-xl obsidian-glass p-8 md:p-10 overflow-hidden">
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px specular-rim opacity-85"/>
            <div className="flex items-start justify-between gap-6 pb-5 border-b border-[#EAE7DF]/[0.09]">
              <div>
                <h2 className="font-serif text-[24px] font-normal tracking-[-0.02em] text-[#F5F2EA]">
                  Revolutionary World History, <span className="font-sans font-semibold tabular-nums">1649–1991</span>
                </h2>
                <p className="mt-1 text-[13px] text-[#78756E] tabular-nums">
                  {TIMELINE_EVENTS.length} historical entries across six eras
                </p>
              </div>
              <button type="button" onClick={onClose} className="text-[#78756E] hover:text-[#FFFFFF] p-1 transition-colors cursor-pointer" aria-label="Close">
                <X className="w-4 h-4 stroke-[1.6]"/>
              </button>
            </div>

            <div className="mt-6 space-y-4 font-serif text-[16px] leading-[1.72] text-[#B8B4AC]">
              <p>
                An interactive chronology built from the complete Marxist-Platform historical
                archive—tracing {TIMELINE_EVENTS.length} milestones from the English, French, and
                Haitian revolutions through the First, Second, and Third Internationals, the
                Russian, Italian, German, and Chinese revolutionary movements, and post-war
                struggles through 1991.
              </p>
              <p>
                Visuals combine local public-domain museum plates with verified Wikimedia archival
                photography linked to each historical entry.
              </p>
            </div>

            <div className="mt-7 pt-6 border-t border-[#EAE7DF]/[0.09]">
              <div className="text-[12.5px] text-[#78756E] mb-3">Keyboard controls</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2 text-[13px]">
                {SHORTCUTS.map((s) => (<div key={s.key} className="flex items-baseline justify-between gap-3 py-1">
                    <span className="text-[#EAE7DF] font-medium tabular-nums shrink-0">
                      {s.key}
                    </span>
                    <span className="text-[#8E8B83] text-right">{s.desc}</span>
                  </div>))}
              </div>
            </div>
          </motion.div>
        </motion.div>)}
    </AnimatePresence>);
};
