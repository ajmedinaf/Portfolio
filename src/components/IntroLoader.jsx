import { useEffect, useRef, useState } from 'react';

const RING_RADIUS = 108;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;
const PROGRESS_MS = 1050;
const EXIT_MS = 450;

/**
 * Full-bleed Arago-inspired optical preloader:
 * Pure dark canvas + faint technical grid + centered wordmark + thin circular track
 * with a sweeping cobalt-white progress arc and live 00%–100% tabular counter.
 * Unmounts completely once revealed so zero compositor layers remain during scroll.
 */
export default function IntroLoader({ lang = 'en', onDone }) {
  const [phase, setPhase] = useState(() => {
    if (typeof window === 'undefined') return 'done';
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return 'done';
    return 'loading';
  });

  const percentRef = useRef(null);
  const arcRef = useRef(null);
  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;

  useEffect(() => {
    if (phase === 'done') {
      onDoneRef.current?.();
      return undefined;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });

    let rafId = 0;
    let exitTimer = 0;
    let doneTimer = 0;
    const start = performance.now();

    const tick = (now) => {
      const t = Math.min(1, (now - start) / PROGRESS_MS);
      // Smooth weighty cubic-out deceleration matching Arago's optical sweep
      const eased = 1 - Math.pow(1 - t, 3);
      const pct = Math.round(eased * 100);

      if (percentRef.current) {
        percentRef.current.textContent = `${String(pct).padStart(2, '0')}%`;
      }
      if (arcRef.current) {
        arcRef.current.style.strokeDashoffset = String(RING_CIRCUMFERENCE * (1 - eased));
      }

      if (t < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        exitTimer = window.setTimeout(() => {
          window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
          document.body.style.overflow = prevOverflow;
          setPhase('exiting');
          doneTimer = window.setTimeout(() => {
            setPhase('done');
            onDoneRef.current?.();
          }, EXIT_MS);
        }, 120);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
      document.body.style.overflow = prevOverflow;
    };
  }, [phase === 'done']); // eslint-disable-line react-hooks/exhaustive-deps

  if (phase === 'done') return null;

  const isExiting = phase === 'exiting';
  const statusLabel = lang === 'es' ? 'CARGANDO' : 'LOADING';
  const subtitle = lang === 'es' ? 'INVESTIGACIÓN E INGENIERÍA DE IA' : 'AI RESEARCH & SYSTEMS';

  return (
    <div
      aria-hidden="true"
      className={`intro-loader fixed inset-0 z-[100] flex items-center justify-center bg-[#050608] text-[#F2F2ED] select-none ${
        isExiting ? 'intro-loader--exit' : ''
      }`}
    >
      {/* Faint optical technical grid */}
      <div className="intro-loader-grid pointer-events-none absolute inset-0" />

      {/* Subtle Cobalt radial backlight that blooms as the sweep completes */}
      <div className="intro-loader-glow pointer-events-none absolute inset-0" />

      <div className={`intro-loader-stage relative flex items-center justify-center ${isExiting ? 'intro-loader-stage--exit' : ''}`}>
        <svg
          width="244"
          height="244"
          viewBox="0 0 244 244"
          className="h-[224px] w-[224px] sm:h-[260px] sm:w-[260px]"
        >
          <defs>
            <linearGradient id="intro-arc-grad" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#325EBA" stopOpacity="0.35" />
              <stop offset="65%" stopColor="#6D98F0" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#F2F2ED" stopOpacity="1" />
            </linearGradient>
          </defs>

          {/* Outer hairline circular track */}
          <circle
            cx="122"
            cy="122"
            r={RING_RADIUS}
            fill="none"
            stroke="rgba(242, 242, 237, 0.1)"
            strokeWidth="1"
          />

          {/* Subtle cardinal ticks */}
          <g stroke="rgba(242, 242, 237, 0.22)" strokeWidth="1">
            <line x1="122" y1="6" x2="122" y2="12" />
            <line x1="122" y1="232" x2="122" y2="238" />
            <line x1="6" y1="122" x2="12" y2="122" />
            <line x1="232" y1="122" x2="238" y2="122" />
          </g>

          {/* Active sweeping arc starting at ~7 o'clock (120deg) clockwise */}
          <circle
            ref={arcRef}
            cx="122"
            cy="122"
            r={RING_RADIUS}
            fill="none"
            stroke="url(#intro-arc-grad)"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeDasharray={RING_CIRCUMFERENCE}
            strokeDashoffset={RING_CIRCUMFERENCE}
            transform="rotate(120 122 122)"
          />
        </svg>

        {/* Centered wordmark + bottom-inside counter */}
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
          <div className="intro-loader-wordmark">
            <div className="text-[1.05rem] font-semibold tracking-[0.14em] text-[#F2F2ED] sm:text-[1.15rem]">
              ALEJANDRO MEDINA
            </div>
            <div className="mt-1.5 font-mono text-[9px] tracking-[0.26em] text-[#8A94A6] uppercase">
              {subtitle}
            </div>
          </div>

          <div className="intro-loader-counter absolute bottom-8 flex flex-col items-center sm:bottom-9">
            <span
              ref={percentRef}
              className="font-mono text-[11px] font-medium tracking-[0.18em] text-[#C8D0DC] tabular-nums"
            >
              00%
            </span>
            <span className="mt-0.5 font-mono text-[9px] tracking-[0.28em] text-[#6E7787] uppercase">
              {statusLabel}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
