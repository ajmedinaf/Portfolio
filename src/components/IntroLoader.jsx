import { useEffect, useRef, useState } from 'react';
import { lockScroll, unlockScroll } from '../lib/smoothScroll';

/**
 * Full-bleed video intro loader inspired by donprod.uk, adapted for Alejandro Medina:
 *   - Full-bleed rapid-cut AI / silicon / optical compute showreel (<video> + instant WebP poster)
 *   - Centered frosted letter tile cycling M · E · D · I · N · A with staggered directional slides
 *   - Live 0% → 100% tabular counter directly below the tile
 *   - Top & bottom editorial HUD with animated Cobalt strikethrough
 *   - Clean curtain-lift exit into the Hero at scrollY = 0; click/key skips; unmounts completely on done
 */

const LETTERS = ['M', 'E', 'D', 'I', 'N', 'A'];
const PROGRESS_MS = 2750;
const HOLD_MS = 240;
const EXIT_MS = 460;

function Diamonds() {
  return (
    <span className="il-diamonds" aria-hidden="true">
      <svg width="7" height="7" viewBox="0 0 8 8" fill="currentColor">
        <path d="M4 0L8 4L4 8L0 4Z" />
      </svg>
      <svg width="7" height="7" viewBox="0 0 8 8" fill="currentColor">
        <path d="M4 0L8 4L4 8L0 4Z" />
      </svg>
    </span>
  );
}

export default function IntroLoader({ lang = 'en', onDone }) {
  const [phase, setPhase] = useState(() => {
    if (typeof window === 'undefined') return 'done';
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return 'done';
    return 'loading';
  });

  const percentRef = useRef(null);
  const videoRef = useRef(null);
  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;

  const finished = phase === 'done';

  // Release any static boot cover once React owns the screen.
  useEffect(() => {
    document.documentElement.classList.add('il-ready');
  }, []);

  useEffect(() => {
    if (finished) {
      document.documentElement.classList.add('il-release');
      onDoneRef.current?.();
      return undefined;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    lockScroll();
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });

    const timers = new Set();
    let rafId = 0;
    let exiting = false;
    const start = performance.now();

    const triggerExit = () => {
      if (exiting) return;
      exiting = true;
      window.cancelAnimationFrame(rafId);
      timers.forEach((t) => window.clearTimeout(t));
      timers.clear();

      if (percentRef.current) percentRef.current.textContent = '100%';
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      document.body.style.overflow = prevOverflow;
      unlockScroll();
      document.documentElement.classList.add('il-release');
      setPhase('exit');

      const doneId = window.setTimeout(() => {
        if (videoRef.current) videoRef.current.pause();
        setPhase('done');
        onDoneRef.current?.();
      }, EXIT_MS);
      timers.add(doneId);
    };

    const tick = (now) => {
      if (exiting) return;
      const t = Math.min(1, (now - start) / PROGRESS_MS);
      // Punchy acceleration then crisp settle into 100%
      const eased = t < 0.85 ? Math.pow(t / 0.85, 1.35) * 0.96 : 0.96 + ((t - 0.85) / 0.15) * 0.04;
      const pct = Math.min(100, Math.round(eased * 100));

      if (percentRef.current) {
        percentRef.current.textContent = `${pct}%`;
      }

      if (t < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        const holdId = window.setTimeout(triggerExit, HOLD_MS);
        timers.add(holdId);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    const onKeyDown = (e) => {
      if (e.key === 'Escape' || e.key === ' ' || e.key === 'Enter') triggerExit();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.cancelAnimationFrame(rafId);
      timers.forEach((t) => window.clearTimeout(t));
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
      unlockScroll();
    };
  }, [finished]);

  if (finished) return null;

  const isEs = lang === 'es';

  return (
    <div
      data-phase={phase}
      onClick={() => {
        if (phase === 'loading') {
          window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
        }
      }}
      aria-hidden="true"
      className="il"
    >
      {/* Full-bleed rapid-cut AI & silicon cinematography reel */}
      <video
        ref={videoRef}
        className="il-video"
        src="/media/intro-reel.mp4"
        poster="/media/intro-poster.webp"
        autoPlay
        muted
        playsInline
        loop
        preload="auto"
      />

      {/* High-contrast cinematic dark vignette for HUD clarity */}
      <div className="il-scrim" />

      {/* Top edge HUD */}
      <div className="il-hud il-hud--top">
        <div className="il-hud-group">
          <span className="il-mask">
            <span className="il-rise">{isEs ? 'SISTEMAS E IA' : 'AI RESEARCH & SYSTEMS'}</span>
          </span>
          <Diamonds />
        </div>

        <div className="il-hud-center">
          <span className="il-mask">
            <span className="il-rise il-rise--d1">
              {isEs ? 'VERIFICAR O ' : 'VERIFY OR '}
              <span className="il-strike">{isEs ? 'CONFIAR' : 'TRUST'}</span>
            </span>
          </span>
        </div>

        <div className="il-hud-group il-hud-group--right">
          <Diamonds />
          <span className="il-mask">
            <span className="il-rise il-rise--d2">2025 – 2026</span>
          </span>
        </div>
      </div>

      {/* Center frosted letter cube + live percentage */}
      <div className="il-center">
        <div className="il-cube">
          {LETTERS.map((ch, i) => (
            <span
              key={`${ch}-${i}`}
              className="il-cube-letter"
              style={{ '--idx': i }}
            >
              {ch}
            </span>
          ))}
        </div>

        <div className="il-perc-wrap">
          <span ref={percentRef} className="il-perc">
            0%
          </span>
        </div>
      </div>

      {/* Bottom edge HUD */}
      <div className="il-hud il-hud--bottom">
        <div className="il-hud-group">
          <span className="il-mask">
            <span className="il-rise il-rise--d2">
              {isEs ? (
                <>
                  INGENIERÍA DE IA <span className="il-accent">FIABLE</span>
                </>
              ) : (
                <>
                  ENGINEERING <span className="il-accent">RELIABLE</span> AI
                </>
              )}
            </span>
          </span>
        </div>

        <div className="il-hud-group il-hud-group--right">
          <span className="il-mask">
            <span className="il-rise il-rise--d2">@MEDINAFDZZ</span>
          </span>
        </div>
      </div>
    </div>
  );
}
