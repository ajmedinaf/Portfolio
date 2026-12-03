import { useEffect, useRef, useState } from 'react';
import { lockScroll, unlockScroll } from '../lib/smoothScroll';

/**
 * Intro loader modelled on theastralfrontier.com: a dark chart of the sky, a dashed grid that draws itself in,
 * a satellite riding an orbit while a framed box fills from both sides with the percentage inside it.
 * Differences on purpose: no text at the bottom right, no "begin" click (it hands over as soon as the page is
 * ready), and it is built from CSS + one inline SVG only (no video, images, fonts or animation library).
 *
 * Hand-off: the chart collapses to the centre while the page content converges on the centre (see "Gather" in
 * index.css). html.il-release is added mid-exit so the content starts moving under the fading cover.
 */

const RUN_MS = 2200; // the satellite's trip along the orbit; the page is never released before it ends
const HOLD_MS = 200; // pause at 100% before the exit
const MAX_WAIT_MS = 7000; // never hold the visitor longer than this for slow assets
const EXIT_MS = 1500;
const RELEASE_AT = 450; // ms into the exit when the content starts to gather

// The orbit is built from the real viewport size (pixels), so it always crosses the whole screen from the left
// edge to the right edge, whatever the device or orientation.
const buildOrbit = () => {
  const W = typeof window !== 'undefined' ? window.innerWidth : 1280;
  const H = typeof window !== 'undefined' ? window.innerHeight : 800;
  const tall = W < H;
  const x = (f) => (f * W).toFixed(1);
  const y = (f) => (f * H).toFixed(1);
  const curve = (p0, c1, c2, p1) => `M ${x(p0[0])} ${y(p0[1])} C ${x(c1[0])} ${y(c1[1])}, ${x(c2[0])} ${y(c2[1])}, ${x(p1[0])} ${y(p1[1])}`;
  const main = tall
    ? curve([-0.08, 0.86], [0.1, 0.62], [0.5, 0.42], [1.08, 0.27])
    : curve([-0.08, 0.88], [0.22, 0.5], [0.62, 0.16], [1.08, 0.14]);
  const faint = tall
    ? [
        curve([-0.08, 0.78], [0.15, 0.55], [0.55, 0.32], [1.08, 0.16]),
        curve([-0.08, 0.95], [0.12, 0.7], [0.5, 0.5], [1.08, 0.38]),
        curve([-0.08, 0.62], [0.25, 0.5], [0.6, 0.45], [1.08, 0.5]),
      ]
    : [
        curve([-0.08, 0.8], [0.2, 0.44], [0.62, 0.1], [1.08, 0.08]),
        curve([-0.08, 0.96], [0.24, 0.58], [0.64, 0.24], [1.08, 0.22]),
        curve([-0.08, 0.6], [0.28, 0.38], [0.66, 0.28], [1.08, 0.34]),
        curve([-0.08, 1.02], [0.26, 0.82], [0.66, 0.68], [1.08, 0.62]),
      ];
  return { W, H, box: `0 0 ${W} ${H}`, main, faint, satScale: Math.max(0.55, Math.min(1.2, Math.min(W, H) / 740)) };
};

// Grid line positions (% of the screen).
const H_LINES = [16, 50, 84];
const V_LINES = [9, 24, 50, 76, 91];

export default function IntroLoader() {
  const [phase, setPhase] = useState(() => {
    if (typeof window === 'undefined') return 'done';
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return 'done';
    return 'loading';
  });

  const percentRef = useRef(null);
  const fillLeftRef = useRef(null);
  const fillRightRef = useRef(null);
  const arcRef = useRef(null);
  const trailRef = useRef(null);
  const satRef = useRef(null);

  const [orbit] = useState(buildOrbit);
  const finished = phase === 'done';

  // Release the static boot cover (index.html) once React owns the screen.
  useEffect(() => {
    document.documentElement.classList.add('il-ready');
  }, []);

  useEffect(() => {
    if (finished) {
      document.documentElement.classList.add('il-release');
      return undefined;
    }

    const root = document.documentElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    lockScroll();
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });

    const timers = [];
    let rafId = 0;
    let exiting = false;
    let ready = false;
    let shown = 0;
    let lastInt = -1;
    const start = performance.now();
    const arc = arcRef.current;
    const trail = trailRef.current;
    const arcLen = arc ? arc.getTotalLength() : 0;
    if (trail) trail.style.strokeDasharray = `${arcLen} ${arcLen}`;
    // The trip runs exactly from the screen's left edge (x = 0) to its right edge (x = width).
    const crossing = (targetX) => {
      let lo = 0;
      let hi = arcLen;
      for (let i = 0; i < 24; i += 1) {
        const mid = (lo + hi) / 2;
        if ((arc ? arc.getPointAtLength(mid).x : 0) < targetX) lo = mid;
        else hi = mid;
      }
      return lo;
    };
    const flyFrom = arc ? crossing(0) : 0;
    const flyTo = arc ? crossing(orbit.W) : arcLen;

    const paint = () => {
      const int = Math.round(shown);
      if (int !== lastInt) {
        lastInt = int;
        if (percentRef.current) percentRef.current.textContent = `${int}%`;
      }
      const f = Math.min(1, shown / 100);
      if (fillLeftRef.current) fillLeftRef.current.style.transform = `scaleX(${f})`;
      if (fillRightRef.current) fillRightRef.current.style.transform = `scaleX(${f})`;
      // The satellite crosses the screen from edge to edge.
      const at = flyFrom + Math.max(0, Math.min(1, f)) * (flyTo - flyFrom);
      if (trail) trail.style.strokeDashoffset = `${arcLen - at}`;
      if (arc && satRef.current) {
        const p = arc.getPointAtLength(at);
        const q = arc.getPointAtLength(Math.min(arcLen, at + 2));
        const ang = (Math.atan2(q.y - p.y, q.x - p.x) * 180) / Math.PI;
        satRef.current.setAttribute('transform', `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) rotate(${ang.toFixed(1)}) scale(${orbit.satScale})`);
      }
    };

    // Give every element of the first screen its distance from the centre; the CSS turns it into a gather.
    const prepareGather = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const nodes = document.querySelectorAll(
        'header a, header button, .hl, .split--hero, .hero-portrait-enter, #main-content > section:first-child .reveal',
      );
      const items = [];
      nodes.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.width === 0 || r.height === 0 || r.bottom < 0 || r.top > h * 1.15) return;
        const dx = r.left + r.width / 2 - w / 2;
        const dy = r.top + r.height / 2 - h / 2;
        items.push([el, dx, dy, Math.hypot(dx / (w / 2), dy / (h / 2))]);
      });
      items.forEach(([el, dx, dy, d]) => {
        const k = 0.75;
        el.style.setProperty('--gx', `${(dx * k).toFixed(0)}px`);
        el.style.setProperty('--gy', `${(dy * k).toFixed(0)}px`);
        el.style.setProperty('--gd', Math.min(1, d / 1.4).toFixed(2));
        el.classList.add('gather');
      });
    };

    const triggerExit = () => {
      if (exiting) return;
      exiting = true;
      window.cancelAnimationFrame(rafId);
      shown = 100;
      paint();
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      prepareGather();
      setPhase('exit');

      timers.push(
        window.setTimeout(() => {
          document.body.style.overflow = prevOverflow;
          unlockScroll();
          // A deep link (/#codeguardian) lands on its section once the page is released (scroll-padding keeps it under the header).
          const id = decodeURIComponent(window.location.hash.slice(1));
          const target = id ? document.getElementById(id) : null;
          if (target) target.scrollIntoView({ behavior: 'instant', block: 'start' });
          root.classList.add('il-release');
        }, RELEASE_AT),
        window.setTimeout(() => setPhase('done'), EXIT_MS),
      );
    };

    let holdFrom = 0;
    let prev = start;
    const tick = (now) => {
      const dt = Math.min(64, now - prev);
      prev = now;
      const t = Math.min(1, (now - start) / RUN_MS);
      // Mostly even pace (so the whole orbit can be followed), with a soft take-off and arrival.
      const eased = 0.55 * t + 0.45 * (0.5 - 0.5 * Math.cos(Math.PI * t));
      // Until the page is really ready the trip stalls just short of the end.
      const target = (ready ? eased : Math.min(eased, 0.94)) * 100;
      // Percentage, fill bar and satellite all read the same `shown`, so they always agree.
      shown += (target - shown) * (1 - Math.exp(-dt / 60));
      if (target >= 100 && shown > 99.6) shown = 100;
      paint();
      if (shown >= 99.95) {
        if (!holdFrom) holdFrom = now;
        if (now - holdFrom >= HOLD_MS) {
          triggerExit();
          return;
        }
      }
      rafId = window.requestAnimationFrame(tick);
    };

    const markReady = () => {
      ready = true;
    };
    const whenLoaded = document.readyState === 'complete' ? Promise.resolve() : new Promise((res) => window.addEventListener('load', res, { once: true }));
    Promise.all([document.fonts?.ready ?? Promise.resolve(), whenLoaded]).then(markReady, markReady);
    timers.push(window.setTimeout(markReady, MAX_WAIT_MS));

    const skip = (e) => {
      if (e.type === 'keydown' && e.key !== 'Escape' && e.key !== ' ' && e.key !== 'Enter') return;
      markReady();
    };
    window.addEventListener('keydown', skip);
    window.addEventListener('pointerdown', skip);

    paint();
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      timers.forEach((t) => window.clearTimeout(t));
      window.removeEventListener('keydown', skip);
      window.removeEventListener('pointerdown', skip);
      document.body.style.overflow = prevOverflow;
      unlockScroll();
    };
  }, [finished, orbit.W, orbit.satScale]);

  if (finished) return null;

  return (
    <div className="il" data-phase={phase} aria-hidden="true">
      <div className="il-glow" />

      <svg className="il-orbit" viewBox={orbit.box} preserveAspectRatio="none" fill="none">
        {orbit.faint.map((d) => (
          <path key={d} d={d} className="il-arc il-arc--faint" />
        ))}
        <path ref={arcRef} d={orbit.main} className="il-arc il-arc--main" />
        <path ref={trailRef} d={orbit.main} className="il-trail" />
        <g ref={satRef} className="il-sat">
          <circle r="64" className="il-sat-halo" />
          <circle r="40" className="il-sat-ring il-sat-ring--outer" />
          <circle r="40" className="il-sat-ring il-sat-pulse" />
          <circle r="27" className="il-sat-ring" />
          <path d="M-13 -16h26M-13 16h26" className="il-sat-panel" />
          <rect x="-12" y="-34" width="24" height="20" className="il-sat-wing" />
          <rect x="-12" y="14" width="24" height="20" className="il-sat-wing" />
          <path d="M-4 -34v20M4 -34v20M-4 14v20M4 14v20M-12 -24h24M-12 24h24" className="il-sat-grid" />
          <rect x="-16" y="-9" width="32" height="18" rx="2" className="il-sat-body" />
          <circle cx="8" cy="0" r="3.2" className="il-sat-eye" />
          <path d="M16 0h14M30 -5v10" className="il-sat-panel" />
        </g>
      </svg>

      {H_LINES.map((n, i) => (
        <i key={`h${n}`} className="il-line il-line--h" style={{ '--n': n, '--i': i }} />
      ))}
      {V_LINES.map((n, i) => (
        <i key={`v${n}`} className="il-line il-line--v" style={{ '--n': n, '--i': i }} />
      ))}

      <i className="il-corner il-corner--tl" />
      <i className="il-corner il-corner--tr" />
      <i className="il-corner il-corner--bl" />
      <i className="il-corner il-corner--br" />

      <div className="il-tag">
        <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor">
          <path d="M3 0l3 3-3 3-3-3zM11 0l3 3-3 3-3-3zM3 8l3 3-3 3-3-3z" opacity=".9" />
        </svg>
        <span>43.54N 5.66W</span>
      </div>

      <svg className="il-reticle" width="30" height="30" viewBox="0 0 30 30" fill="none">
        <circle cx="15" cy="15" r="9" />
        <path d="M15 0v8M15 22v8M0 15h8M22 15h8" />
      </svg>

      <div className="il-box">
        <div className="il-fill il-fill--l" ref={fillLeftRef} />
        <div className="il-fill il-fill--r" ref={fillRightRef} />
        <i className="il-bracket il-bracket--tl" />
        <i className="il-bracket il-bracket--tr" />
        <i className="il-bracket il-bracket--bl" />
        <i className="il-bracket il-bracket--br" />
        <span ref={percentRef} className="il-pct">
          0%
        </span>
      </div>
    </div>
  );
}
