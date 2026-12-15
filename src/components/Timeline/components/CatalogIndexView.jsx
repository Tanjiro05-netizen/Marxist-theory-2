import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { X } from 'lucide-react';
import { CATEGORY_LABELS, TIMELINE_EVENTS, } from '../data/timelineData';
const REGIONS = [
    'All',
    'Europe',
    'Russia & USSR',
    'East & SE Asia',
    'Americas & Africa',
];
const CATEGORIES = [
    'all',
    'revolution',
    'organization',
    'publication',
    'war',
    'historical',
    'biography',
];
export const CatalogIndexView = ({ onInspectEvent, onJumpToWall, }) => {
    const [selectedRegion, setSelectedRegion] = useState('All');
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [layoutMode, setLayoutMode] = useState('index');
    const [query, setQuery] = useState('');
    const filtered = useMemo(() => {
        const q = query.trim().toLowerCase();
        return TIMELINE_EVENTS.filter((e) => {
            if (selectedRegion !== 'All' && e.region !== selectedRegion)
                return false;
            if (selectedCategory !== 'all' && e.category !== selectedCategory)
                return false;
            if (!q)
                return true;
            return (e.title.toLowerCase().includes(q) ||
                e.location.toLowerCase().includes(q) ||
                e.yearDisplay.toLowerCase().includes(q) ||
                e.summary.toLowerCase().includes(q) ||
                e.keyFigures.some((f) => f.toLowerCase().includes(q)) ||
                e.tags.some((t) => t.toLowerCase().includes(q)));
        });
    }, [selectedRegion, selectedCategory, query]);
    return (<div className="relative w-full h-full bg-[#070606] overflow-hidden">
      <div className="pointer-events-none absolute inset-0 gallery-ceiling-wash z-0"/>
      <div className="relative z-10 w-full h-full pt-16 overflow-y-auto museum-scroll">
      <div className="max-w-[1360px] mx-auto px-6 md:px-12 py-12 md:py-16">
        {/* Clean Museum Archive Header */}
        <div className="pb-8 border-b border-[#EAE7DF]/[0.1]">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <h1 className="font-serif text-[clamp(2.2rem,4vw,3.8rem)] font-normal leading-none tracking-[-0.025em] text-[#F5F2EA]">
                Index, <span className="font-sans font-semibold tabular-nums tracking-[-0.04em]">1649–1991</span>
              </h1>
              <p className="mt-2.5 text-[14px] text-[#7D7A72] tabular-nums">
                Showing {filtered.length} of {TIMELINE_EVENTS.length} historical entries.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-x-7 gap-y-3 text-[13px]">
              {/* Minimal inline search */}
              <div className="flex items-center border-b border-[#EAE7DF]/20 focus-within:border-[#C8231A] pb-1 w-52 transition-colors">
                <input type="text" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search people, places, years…" className="w-full bg-transparent text-[13px] text-[#EAE7DF] placeholder-[#62605A] focus:outline-none"/>
                {query && (<button type="button" onClick={() => setQuery('')} className="text-[#6E6B64] hover:text-[#EAE7DF] ml-1 cursor-pointer" aria-label="Clear search">
                    <X className="w-3.5 h-3.5"/>
                  </button>)}
              </div>

              {/* List vs Contact Sheet with sliding crimson filament */}
              <div className="flex items-center gap-5">
                {[
            { id: 'index', label: 'List' },
            { id: 'sheet', label: 'Contact sheet' },
        ].map((mode) => {
            const active = layoutMode === mode.id;
            return (<button key={mode.id} type="button" onClick={() => setLayoutMode(mode.id)} className={`relative pb-1 transition-colors cursor-pointer ${active ? 'text-[#FFFFFF] font-medium' : 'text-[#6E6B64] hover:text-[#D4D0C7]'}`}>
                      <span>{mode.label}</span>
                      {active && (<motion.span layoutId="indexModeUnderline" transition={{ type: 'spring', stiffness: 430, damping: 36 }} className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-[#C8231A] via-[#E83226] to-[#C8231A] shadow-[0_0_10px_rgba(224,45,34,0.8)]"/>)}
                    </button>);
        })}
              </div>
            </div>
          </div>

          {/* Region + Category Filters */}
          <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-3 text-[12.5px]">
            <div className="flex flex-wrap items-center gap-4">
              {REGIONS.map((reg) => {
            const active = selectedRegion === reg;
            return (<button key={reg} type="button" onClick={() => setSelectedRegion(reg)} className={`relative pb-1 transition-colors cursor-pointer ${active
                    ? 'text-[#FFFFFF] font-medium'
                    : 'text-[#6E6B64] hover:text-[#D4D0C7]'}`}>
                    <span>{reg}</span>
                    {active && (<motion.span layoutId="indexRegionUnderline" transition={{ type: 'spring', stiffness: 450, damping: 36 }} className="absolute bottom-0 left-0 right-0 h-px bg-[#EAE7DF]/70"/>)}
                  </button>);
        })}
            </div>

            <span className="hidden md:inline text-[#383632]">/</span>

            <div className="flex flex-wrap items-center gap-4">
              {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (<button key={cat} type="button" onClick={() => setSelectedCategory(cat)} className={`relative pb-1 transition-colors cursor-pointer ${active
                    ? 'text-[#E63226] font-medium'
                    : 'text-[#6E6B64] hover:text-[#D4D0C7]'}`}>
                    <span>{cat === 'all' ? 'All types' : CATEGORY_LABELS[cat]}</span>
                    {active && (<motion.span layoutId="indexCategoryUnderline" transition={{ type: 'spring', stiffness: 450, damping: 36 }} className="absolute bottom-0 left-0 right-0 h-px bg-[#C8231A]"/>)}
                  </button>);
        })}
            </div>
          </div>
        </div>

        {/* Empty State */}
        {filtered.length === 0 && (<div className="py-24 text-center">
            <p className="font-serif italic text-[20px] text-[#8E8B83]">
              No entries match your filters.
            </p>
            <button type="button" onClick={() => {
                setQuery('');
                setSelectedRegion('All');
                setSelectedCategory('all');
            }} className="mt-4 text-[13px] text-[#EAE7DF] border-b border-[#C8231A] pb-0.5 cursor-pointer">
              Reset filters
            </button>
          </div>)}

        {/* SWISS EDITORIAL PUBLICATION INDEX */}
        {layoutMode === 'index' && filtered.length > 0 && (<div className="divide-y divide-[#EAE7DF]/[0.08]">
            {filtered.map((ev) => (<article key={ev.id} onClick={() => onInspectEvent(ev)} className="group relative -mx-4 px-4 py-6 md:py-8 grid grid-cols-1 md:grid-cols-[110px_1fr_190px] lg:grid-cols-[136px_1fr_224px] gap-6 md:gap-10 items-start cursor-pointer transition-colors duration-300 hover:bg-[#F5F1E8]/[0.022]">
                {/* Hover crimson optical edge reveal */}
                <div className="pointer-events-none absolute left-0 top-5 bottom-5 w-[2px] bg-gradient-to-b from-transparent via-[#C8231A] to-transparent opacity-0 scale-y-50 group-hover:opacity-100 group-hover:scale-y-100 transition-all duration-300 ease-out"/>

                <div className="flex flex-col">
                  <span className="text-[30px] md:text-[36px] font-semibold leading-none tracking-[-0.04em] text-[#F7F4ED] group-hover:text-white tabular-nums transition-colors">
                    {ev.yearDisplay}
                  </span>
                  <span className="mt-2 text-[11px] text-[#D8342A]">
                    {CATEGORY_LABELS[ev.category]}
                  </span>
                </div>

                <div className="min-w-0">
                  <div className="text-[12.5px] text-[#78756E]">
                    {ev.exactDate} · {ev.location}
                  </div>
                  <h2 className="mt-1.5 font-serif text-[21px] md:text-[25px] font-normal leading-snug tracking-[-0.015em] text-[#F5F2EA] group-hover:text-white transition-colors">
                    {ev.title}
                  </h2>
                  <p className="mt-2 font-serif text-[15.5px] leading-[1.64] text-[#96938B] max-w-[60ch]">
                    {ev.summary}
                  </p>
                  <div className="mt-3.5 flex items-center gap-6 text-[12.5px]">
                    <span className="text-[#EAE7DF] opacity-80 group-hover:opacity-100 transition-opacity">
                      Read entry →
                    </span>
                    <button type="button" onClick={(e) => {
                    e.stopPropagation();
                    onJumpToWall(ev);
                }} className="text-[#6E6B64] hover:text-[#EAE7DF] transition-colors cursor-pointer">
                      View on timeline
                    </button>
                  </div>
                </div>

                <div className="relative hidden md:block aspect-[4/3] overflow-hidden bg-[#121112] plate-shadow plate-shadow-hover transition-shadow duration-500">
                  <div className="pointer-events-none absolute inset-x-0 top-0 h-px z-10 specular-rim opacity-0 group-hover:opacity-90 transition-opacity duration-500"/>
                  <img src={ev.image.src} alt={ev.title} loading="lazy" decoding="async" className="w-full h-full object-cover archival-print group-hover:scale-[1.04]"/>
                </div>
              </article>))}
          </div>)}

        {/* PURE ARCHIVAL CONTACT SHEET */}
        {layoutMode === 'sheet' && filtered.length > 0 && (<div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {filtered.map((ev) => (<article key={ev.id} onClick={() => onInspectEvent(ev)} className="group flex flex-col cursor-pointer transition-transform duration-500 ease-out hover:-translate-y-1">
                <div className="relative aspect-[4/3] overflow-hidden bg-[#121112] plate-shadow plate-shadow-hover transition-shadow duration-500">
                  <div className="pointer-events-none absolute inset-x-0 top-0 h-px z-10 specular-rim opacity-0 group-hover:opacity-90 transition-opacity duration-500"/>
                  <img src={ev.image.src} alt={ev.title} loading="lazy" decoding="async" className="w-full h-full object-cover archival-print group-hover:scale-[1.04]"/>
                </div>
                <div className="mt-3.5 flex items-baseline gap-3">
                  <span className="text-[17px] font-semibold text-[#F7F4ED] group-hover:text-white tabular-nums shrink-0 transition-colors">
                    {ev.yearDisplay}
                  </span>
                  <h2 className="font-serif text-[17px] text-[#DEDAD0] group-hover:text-white transition-colors truncate">
                    {ev.title}
                  </h2>
                </div>
                <div className="mt-0.5 text-[12px] text-[#6E6B64]">
                  {ev.location} · {CATEGORY_LABELS[ev.category]}
                </div>
              </article>))}
          </div>)}
      </div>
      </div>
    </div>);
};
