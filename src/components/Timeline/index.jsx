'use client';

import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { lockPageScroll } from '../../utils/scrollLock';
import { TIMELINE_EVENTS } from './data/timelineData';
import { TopRail } from './components/TopRail';
import { ExhibitionWall } from './components/ExhibitionWall';
import { WorldAtlasView } from './components/WorldAtlasView';
import { CatalogIndexView } from './components/CatalogIndexView';
import { CuratorialModal } from './components/CuratorialModal';
import { ColophonModal } from './components/ColophonModal';
import './timeline.css';

const Timeline = ({ onClose }) => {
  const containerRef = useRef(null);
  const [viewMode, setViewMode] = useState('timeline');
  const [timelineScope, setTimelineScope] = useState('all');
  const [activeEvent, setActiveEvent] = useState(TIMELINE_EVENTS[0]);
  const [inspectedEvent, setInspectedEvent] = useState(null);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [isAutoplay, setIsAutoplay] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [jumpTarget, setJumpTarget] = useState(null);

  const criticalEvents = useMemo(
    () => TIMELINE_EVENTS.filter((e) => e.importance === 'critical'),
    []
  );

  const displayedEvents = useMemo(
    () => (timelineScope === 'critical' ? criticalEvents : TIMELINE_EVENTS),
    [timelineScope, criticalEvents]
  );

  useEffect(() => {
    return lockPageScroll();
  }, []);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const handleToggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      const target = containerRef.current || document.documentElement;
      void target.requestFullscreen?.();
    } else {
      void document.exitFullscreen?.();
    }
  }, []);

  const handleClose = useCallback(() => {
    if (document.fullscreenElement) {
      void document.exitFullscreen?.();
    }
    onClose?.();
  }, [onClose]);

  const handleJumpToEra = useCallback((eraId) => {
    setIsAutoplay(false);
    setViewMode('timeline');
    window.setTimeout(() => {
      setJumpTarget({ type: 'era', id: eraId, nonce: Date.now() });
    }, 30);
  }, []);

  const handleJumpToEvent = useCallback((ev) => {
    setIsAutoplay(false);
    if (ev.importance !== 'critical') {
      setTimelineScope('all');
    }
    setActiveEvent(ev);
    setViewMode('timeline');
    window.setTimeout(() => {
      setJumpTarget({ type: 'event', id: ev.id, nonce: Date.now() });
    }, 50);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      const target = e.target;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) {
        return;
      }

      if (inspectedEvent || aboutOpen) return;

      if (e.key === 'Escape' && onClose && !document.fullscreenElement) {
        e.preventDefault();
        handleClose();
        return;
      }

      const lower = e.key.toLowerCase();
      if (lower === 'f') {
        handleToggleFullscreen();
        return;
      }

      if (viewMode !== 'timeline') return;

      const idx = displayedEvents.findIndex((ev) => ev.id === activeEvent.id);
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        const next = displayedEvents[Math.min(displayedEvents.length - 1, Math.max(0, idx) + 1)];
        if (next) {
          setIsAutoplay(false);
          setActiveEvent(next);
          setJumpTarget({ type: 'event', id: next.id, nonce: Date.now() });
        }
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        const prev = displayedEvents[Math.max(0, idx - 1)];
        if (prev) {
          setIsAutoplay(false);
          setActiveEvent(prev);
          setJumpTarget({ type: 'event', id: prev.id, nonce: Date.now() });
        }
      } else if (e.key === 'Enter') {
        e.preventDefault();
        setIsAutoplay(false);
        setInspectedEvent(activeEvent);
      } else if (e.key === ' ') {
        e.preventDefault();
        setIsAutoplay((t) => !t);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    viewMode,
    inspectedEvent,
    aboutOpen,
    activeEvent,
    displayedEvents,
    handleToggleFullscreen,
    onClose,
    handleClose,
  ]);

  return (
    <div
      ref={containerRef}
      className="atlas-timeline-root fixed inset-0 z-[100] w-screen h-screen overflow-hidden bg-[#070606] text-[#EAE7DF]"
    >
      <TopRail
        viewMode={viewMode}
        onChangeView={(mode) => {
          setIsAutoplay(false);
          setViewMode(mode);
        }}
        onJumpToEra={handleJumpToEra}
        timelineScope={timelineScope}
        onChangeScope={(scope) => {
          setIsAutoplay(false);
          setTimelineScope(scope);
        }}
        totalCount={TIMELINE_EVENTS.length}
        criticalCount={criticalEvents.length}
        isAutoplay={isAutoplay}
        onToggleAutoplay={() => setIsAutoplay((t) => !t)}
        isFullscreen={isFullscreen}
        onToggleFullscreen={handleToggleFullscreen}
        onOpenAbout={() => setAboutOpen(true)}
        onClose={onClose ? handleClose : undefined}
      />

      <main className="w-full h-full">
        <AnimatePresence mode="wait">
          {viewMode === 'timeline' && (
            <motion.div
              key="view-timeline"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="w-full h-full"
            >
              <ExhibitionWall
                events={displayedEvents}
                activeEvent={activeEvent}
                onActiveEventChange={setActiveEvent}
                onInspectEvent={(ev) => {
                  setIsAutoplay(false);
                  setInspectedEvent(ev);
                }}
                onOpenMap={() => {
                  setIsAutoplay(false);
                  setViewMode('map');
                }}
                isAutoplay={isAutoplay}
                onStopAutoplay={() => setIsAutoplay(false)}
                jumpTarget={jumpTarget}
              />
            </motion.div>
          )}

          {viewMode === 'map' && (
            <motion.div
              key="view-map"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="w-full h-full"
            >
              <WorldAtlasView
                activeEvent={activeEvent}
                onSelectEvent={setActiveEvent}
                onInspectEvent={setInspectedEvent}
                onJumpToWall={handleJumpToEvent}
              />
            </motion.div>
          )}

          {viewMode === 'index' && (
            <motion.div
              key="view-index"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="w-full h-full"
            >
              <CatalogIndexView
                onInspectEvent={setInspectedEvent}
                onJumpToWall={handleJumpToEvent}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <CuratorialModal
        events={viewMode === 'timeline' ? displayedEvents : TIMELINE_EVENTS}
        event={inspectedEvent}
        onClose={() => setInspectedEvent(null)}
        onNavigate={(ev) => {
          setActiveEvent(ev);
          setInspectedEvent(ev);
        }}
      />

      <ColophonModal open={aboutOpen} onClose={() => setAboutOpen(false)} />
    </div>
  );
};

export default Timeline;
