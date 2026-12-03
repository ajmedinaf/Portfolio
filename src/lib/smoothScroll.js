import Lenis from 'lenis';

/**
 * Lenis smooth scrolling (inertia on wheel/trackpad; touch stays native).
 * - Skipped entirely for visitors who prefer reduced motion.
 * - lockScroll()/unlockScroll() pause it (intro loader, modals) even if called before it has started.
 * - Hash links are handled by Lenis so they glide to the section, below the fixed header.
 */
let lenis = null;
let locked = false;

const HEADER_OFFSET = -64; // keep in sync with scroll-padding-top (4rem) in index.css

export function lockScroll() {
  locked = true;
  lenis?.stop();
}

export function unlockScroll() {
  locked = false;
  lenis?.start();
}

export function getLenis() {
  return lenis;
}

export function initSmoothScroll() {
  if (typeof window === 'undefined') return () => {};
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {};

  lenis = new Lenis({
    lerp: 0.085,
    wheelMultiplier: 0.9,
    smoothWheel: true,
    anchors: { offset: HEADER_OFFSET },
  });
  if (locked) lenis.stop();

  let raf = 0;
  const frame = (time) => {
    lenis?.raf(time);
    raf = window.requestAnimationFrame(frame);
  };
  raf = window.requestAnimationFrame(frame);

  return () => {
    window.cancelAnimationFrame(raf);
    lenis?.destroy();
    lenis = null;
  };
}
