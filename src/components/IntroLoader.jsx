import { useEffect, useRef, useState } from 'react';

/**
 * Intro loader — "the verification die".
 *
 * Sequence (modelled on the Arago loader, drawn with this portfolio's own material):
 *   1. loading — wordmark inside a thin progress ring with a live 000–100 counter on black.
 *   2. reveal  — the ring dissolves and a dark circuit slab emerges at an angle; traces draw
 *                in, the 3×3 core powers on cell by cell in cobalt.
 *   3. exit    — the camera pushes into the core, a flash opens, and the page is behind it.
 *
 * Progress is real: it cannot pass 90% until fonts and the window `load` event are done.
 * Any click or key skips straight to the exit. Reduced-motion users never see it.
 */

const RING_RADIUS = 46;
const RING_LENGTH = 2 * Math.PI * RING_RADIUS;
const MIN_PROGRESS_MS = 1300;
const MAX_WAIT_MS = 4200;
const REVEAL_MS = 1800;
const EXIT_MS = 1100;
// Fraction of the exit at which the dark backdrop starts to lift: the page is handed over here.
const RELEASE_AT = 0.54;

// Raised components on the slab: [x, y, width, depth, height] in board units (board = 100×100).
const CHIPS = [
  [6, 10, 20, 9, 5],
  [6, 22, 20, 9, 5],
  [6, 34, 20, 9, 5],
  [74, 10, 20, 9, 5],
  [74, 22, 20, 9, 5],
  [74, 34, 20, 9, 5],
  [36, 8, 28, 10, 4],
  [6, 69, 12, 22, 7],
  [22, 76, 16, 15, 4],
  [60, 72, 14, 14, 6],
  [78, 66, 16, 26, 5],
];

// Conductive traces from the core to the board edge (all in the 100×100 board space).
const TRACES = [
  'M32 50 H3',
  'M32 55 H18 V62 H3',
  'M32 60 H24 V67 H14 V68',
  'M68 50 H97',
  'M68 55 H82 V62 H97',
  'M68 60 H76 V64 H97',
  'M50 32 V22 H34 V3',
  'M44 32 V26 H30 V12',
  'M56 32 V24 H66 V3',
  'M62 32 V28 H72 V14 H97',
  'M44 68 V79 H48 V97',
  'M56 68 V90 H70 V97',
];

// Pulses travelling along a subset of the traces once the die is powered.
const PULSES = [0, 3, 6, 9, 10, 4];

// Order in which the 3×3 core lights up: clockwise ring, then the centre.
const CELL_ORDER = [0, 1, 2, 5, 8, 7, 6, 3, 4];

const CORNERS = [
  [4, 4],
  [96, 4],
  [4, 96],
  [96, 96],
];

function Block({ x, y, w, d, h, z = 0, index = 0, className = '', children }) {
  return (
    <div
      className={`il-block ${className}`}
      style={{ '--x': x, '--y': y, '--w': w, '--d': d, '--h': h, '--z': z, '--i': index }}
    >
      <span className="il-face il-face--south" />
      <span className="il-face il-face--north" />
      <span className="il-face il-face--east" />
      <span className="il-face il-face--west" />
      <span className="il-face il-face--top">{children}</span>
    </div>
  );
}

export default function IntroLoader({ lang = 'en', onDone }) {
  const [phase, setPhase] = useState(() => {
    if (typeof window === 'undefined') return 'done';
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return 'done';
    return 'loading';
  });

  const percentRef = useRef(null);
  const finishRef = useRef(() => {});
  const arcRef = useRef(null);
  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;

  const finished = phase === 'done';

  // Releases the boot cover declared in index.html: from here on this component owns the screen.
  useEffect(() => {
    document.documentElement.classList.add('il-ready');
  }, []);

  useEffect(() => {
    if (finished) {
      onDoneRef.current?.();
      return undefined;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });

    const timers = new Set();
    let rafId = 0;
    let stopped = false;
    let ready = false;
    let current = 'loading';
    let finish = () => {};

    const later = (fn, ms) => {
      const id = window.setTimeout(() => {
        timers.delete(id);
        fn();
      }, ms);
      timers.add(id);
    };

    const go = (next) => {
      current = next;
      setPhase(next);
    };

    const startExit = () => {
      if (current === 'exit' || current === 'done') return;
      window.cancelAnimationFrame(rafId);
      go('exit');
      // Hand the page over just before the backdrop starts to lift (see .hero-settle in index.css).
      later(() => document.documentElement.classList.add('il-release'), EXIT_MS * RELEASE_AT);
      // Done when the backdrop's own animation ends; the timer is only a safety net (background tabs, etc.).
      later(finish, EXIT_MS + 400);
    };

    const startReveal = () => {
      if (current !== 'loading') return;
      go('reveal');
      later(startExit, REVEAL_MS);
    };

    // Real readiness: fonts + window load, with a hard timeout so a slow asset never traps the visitor.
    const loaded =
      document.readyState === 'complete'
        ? Promise.resolve()
        : new Promise((resolve) => window.addEventListener('load', resolve, { once: true }));
    Promise.all([document.fonts?.ready ?? Promise.resolve(), loaded]).then(() => {
      ready = true;
    });

    const start = performance.now();
    let shown = 0;

    const tick = (now) => {
      if (stopped) return;
      const elapsed = now - start;
      const timed = 1 - Math.pow(1 - Math.min(1, elapsed / MIN_PROGRESS_MS), 3);
      const cap = ready || elapsed > MAX_WAIT_MS ? 1 : 0.9;
      shown = Math.max(shown, Math.min(timed, cap));

      const pct = Math.round(shown * 100);
      if (percentRef.current) percentRef.current.textContent = String(pct).padStart(3, '0');
      if (arcRef.current) {
        arcRef.current.style.strokeDashoffset = String(RING_LENGTH * (1 - shown));
      }

      if (shown >= 1) {
        later(startReveal, 220);
      } else {
        rafId = window.requestAnimationFrame(tick);
      }
    };
    rafId = window.requestAnimationFrame(tick);

    finish = () => {
      if (current === 'done') return;
      document.documentElement.classList.add('il-release');
      go('done');
    };
    finishRef.current = finish;

    const onSkip = (event) => {
      if (event.type === 'keydown' && !['Escape', 'Enter', ' '].includes(event.key)) return;
      startExit();
    };
    window.addEventListener('pointerdown', onSkip);
    window.addEventListener('keydown', onSkip);

    return () => {
      stopped = true;
      window.cancelAnimationFrame(rafId);
      timers.forEach((id) => window.clearTimeout(id));
      window.removeEventListener('pointerdown', onSkip);
      window.removeEventListener('keydown', onSkip);
      document.body.style.overflow = prevOverflow;
    };
  }, [finished]);

  if (finished) return null;

  const status = lang === 'es' ? 'cargando' : 'loading';

  return (
    <div
      aria-hidden="true"
      className="il"
      data-phase={phase}
      style={{ '--il-exit': `${EXIT_MS}ms` }}
      onAnimationEnd={(event) => {
        if (phase === 'exit' && event.target.classList.contains('il-void')) finishRef.current();
      }}
    >
      <div className="il-void" />
      <div className="il-haze" />

      {/* 3D scene: the die, lit from within */}
      <div className="il-scene">
        <div className="il-camera">
          <div className="il-board">
            <Block x={0} y={0} w={100} d={100} h={4} className="il-slab">
              <svg className="il-traces" viewBox="0 0 100 100" preserveAspectRatio="none">
                {CORNERS.map(([cx, cy]) => (
                  <circle key={`${cx}-${cy}`} className="il-hole" cx={cx} cy={cy} r="1.7" />
                ))}
                {TRACES.map((d, i) => (
                  <path
                    key={d}
                    d={d}
                    pathLength="1"
                    className="il-trace"
                    style={{ '--i': i }}
                  />
                ))}
                {PULSES.map((t, i) => (
                  <path
                    key={`p-${TRACES[t]}`}
                    d={TRACES[t]}
                    pathLength="1"
                    className="il-pulse"
                    style={{ '--i': i }}
                  />
                ))}
              </svg>
              <span className="il-pool" />
            </Block>

            {CHIPS.map(([x, y, w, d, h], i) => (
              <Block key={`${x}-${y}`} x={x} y={y} w={w} d={d} h={h} z={4} index={i} className="il-chip" />
            ))}

            <Block x={32} y={32} w={36} d={36} h={3} z={4} className="il-core">
              <span className="il-cells">
                {Array.from({ length: 9 }, (_, cell) => (
                  <span
                    key={cell}
                    className={`il-cell ${cell === 4 ? 'il-cell--centre' : ''}`}
                    style={{ '--n': CELL_ORDER.indexOf(cell) }}
                  />
                ))}
              </span>
            </Block>
          </div>
        </div>
        <div className="il-flash" />
      </div>

      {/* Wordmark inside the progress ring */}
      <div className="il-brand">
        <svg className="il-ring" viewBox="0 0 100 100">
          <circle className="il-ring-track" cx="50" cy="50" r={RING_RADIUS} />
          <circle
            ref={arcRef}
            className="il-ring-arc"
            cx="50"
            cy="50"
            r={RING_RADIUS}
            strokeDasharray={RING_LENGTH}
            strokeDashoffset={RING_LENGTH}
            transform="rotate(135 50 50)"
          />
        </svg>
        <div className="il-wordmark">
          <span className="il-name">medinafdzz</span>
          <span className="il-tagline">Software AI Engineer</span>
        </div>
        <div className="il-counter">
          <span ref={percentRef} className="il-percent">
            000
          </span>
          <span className="il-status">{status}</span>
        </div>
      </div>
    </div>
  );
}
