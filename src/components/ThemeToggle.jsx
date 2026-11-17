import React, { useEffect, useRef, useState } from 'react';
import * as pill from './ThemeToggle.css.ts';

/* Light/dark pill switch — a sliding knob with an animated sun/moon crossfade.
   The glyphs are real animation assets (Lottie JSON, self-hosted from
   /animations) played by the official Lordicon web component; `current-color`
   makes each one take its colour from the page like text, so they track the
   theme palette with no colour bookkeeping here. The player is defined after
   hydration — until then the knob is simply a plain disc.

   The sun is "little-sun" and the moon "weather-night" (LottieFiles, free
   tier): both were picked to rest on their full glyph at the end frame, so
   the icon the click animates in is the icon that stays.

   The theme itself lives on <html data-theme="…"> — set before first paint by
   the script in app/layout.jsx. Flipping it runs inside a view transition of
   its own: the new palette wipes in as a circle expanding from this button
   (styled in styles/view-transitions.css, keyed off html[data-vt='theme']). */

const SUN_SRC = '/animations/theme-sun.json';
const MOON_SRC = '/animations/theme-moon.json';

/* Registered once per session, after first paint — the player never belongs
   in the first-load bundle for a 44×24 control. */
let playerDefined = null;
const ensurePlayer = () => {
  if (!playerDefined) {
    playerDefined = import('@lordicon/element')
      .then(({ defineElement }) => defineElement())
      .catch(() => { /* the pill still toggles without its glyphs */ });
  }
  return playerDefined;
};

/* One animated glyph. `trigger`/`target` say when it plays: the knob glyphs
   play on the click that flips the theme, the ghost targets on hover (or
   keyboard focus) over the button. The player honours prefers-reduced-motion
   on its own — asked for less motion, the glyphs hold still. */
const Glyph = ({ src, trigger, className }) => (
    <lord-icon
        className={className}
        src={src}
        trigger={trigger}
        target="button"
        current-color=""
        aria-hidden="true"
    />
);

const ThemeToggle = ({ className = '', travel = false }) => {
    const [light, setLight] = useState(null);
    const btnRef = useRef(null);

    useEffect(() => {
        setLight(document.documentElement.dataset.theme === 'light');
        ensurePlayer();
    }, []);

    const toggle = () => {
        const next = light ? 'dark' : 'light';

        const apply = () => {
            document.documentElement.dataset.theme = next;
            try { localStorage.setItem('theme', next); } catch { /* private mode */ }
            setLight(next === 'light');
        };

        /* The circular reveal: the new palette expands from the button's
           centre. Timed off the house scale; the radius clears the far
           corner so the wipe covers the whole page in one sweep. Anything
           that can't run it falls back to the plain flip. */
        const root = document.documentElement;
        const canReveal =
            typeof document.startViewTransition === 'function' &&
            !window.matchMedia('(prefers-reduced-motion: reduce)').matches &&
            document.visibilityState === 'visible';

        if (!canReveal) {
            apply();
            return;
        }

        const rect = btnRef.current?.getBoundingClientRect();
        if (!rect) {
            apply();
            return;
        }

        const x = rect.left + rect.width / 2;
        const y = rect.top + rect.height / 2;
        /* To the far corner, then 15% past it: the circle finishes covering
           the page well before the animation finishes, so the curve's slow
           tail — and the snapshot swap at the very end — both land on a
           picture that is already complete rather than on a wipe edge
           crawling through its last few pixels. */
        const radius = Math.ceil(Math.hypot(
            Math.max(x, root.clientWidth - x),
            Math.max(y, root.clientHeight - y),
        ) * 1.15);

        const cleanup = () => {
            delete root.dataset.vt;
            root.style.removeProperty('--theme-reveal-x');
            root.style.removeProperty('--theme-reveal-y');
            root.style.removeProperty('--theme-reveal-r');
        };

        root.style.setProperty('--theme-reveal-x', `${x}px`);
        root.style.setProperty('--theme-reveal-y', `${y}px`);
        root.style.setProperty('--theme-reveal-r', `${radius}px`);
        root.dataset.vt = 'theme';

        const transition = document.startViewTransition(apply);
        /* A skipped transition (hidden tab) still resolves finished; the
           navigation of the theme itself always stands. */
        transition.finished.then(cleanup, cleanup);
    };

    const label = light ? 'Switch to dark mode' : 'Switch to light mode';

    return (
        <button
            ref={btnRef}
            type="button"
            className={`${pill.switchBtn}${travel ? ` ${pill.travel}` : ''}${className ? ` ${className}` : ''}`}
            onClick={toggle}
            role="switch"
            aria-checked={light === true ? 'false' : 'true'}
            aria-label={label}
            title={label}
        >
            <span className={pill.track} aria-hidden="true">
                <Glyph src={SUN_SRC} trigger="hover" className={pill.targetSun} />
                <Glyph src={MOON_SRC} trigger="hover" className={pill.targetMoon} />
                <span className={pill.knob}>
                    <Glyph src={SUN_SRC} trigger="click" className={pill.knobSun} />
                    <Glyph src={MOON_SRC} trigger="click" className={pill.knobMoon} />
                </span>
            </span>
        </button>
    );
};

export default ThemeToggle;
