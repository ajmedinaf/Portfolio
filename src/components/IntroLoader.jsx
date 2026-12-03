import { useEffect, useRef, useState } from 'react';
import { lockScroll, unlockScroll } from '../lib/smoothScroll';

/**
 * Intro loader — a flight through the die.
 *
 * A full-screen video (public/media/loader.*, rendered by scripts/loader-video) plays behind a live
 * 000–100 counter and a small cube that turns through the letters of the name as loading advances,
 * with the portfolio's own keywords in the four corners. When it is ready the whole layer lifts away
 * like a curtain and the hero builds itself line by line and letter by letter underneath.
 *
 * Progress is real: it cannot pass 90% until fonts and the window `load` event are done.
 * Any click or key skips ahead. Reduced-motion visitors never see it.
 */

const LETTERS = 'MEDINAFDZZ'.split('');
const MIN_PROGRESS_MS = 2600;
const MAX_WAIT_MS = 4600;
const HOLD_MS = 350;
const EXIT_MS = 1000;
// Fraction of the exit at which the hero starts to build: the curtain is already moving.
const RELEASE_AT = 0.4;

const COPY = {
  en: { status: 'loading', tl: 'Software AI Engineer', tc: 'AI verification', tr: 'Mechanistic interpretability', bl: 'AI safety & evaluation', br: '@medinafdzz' },
  es: { status: 'cargando', tl: 'Software AI Engineer', tc: 'Verificación de IA', tr: 'Interpretabilidad mecanicista', bl: 'Seguridad y evaluación de IA', br: '@medinafdzz' },
};

// The cube has four faces; face f shows the letter that will come up next when it is `delta` quarter turns away.
function faceLetter(face, step) {
  const delta = (((face - step) % 4) + 4) % 4;
  return LETTERS[Math.min(LETTERS.length - 1, step + delta)];
}

export default function IntroLoader({ lang = 'en', onDone }) {
  const [phase, setPhase] = useState(() => {
    if (typeof window === 'undefined') return 'done';
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return 'done';
    return 'loading';
  });
  const [step, setStep] = useState(0);
  // Faces are relabelled only after the turn has finished, so a face leaving the front never changes letter in view.
  const [labelStep, setLabelStep] = useState(0);
  const percentRef = useRef(null);
  const lineRef = useRef(null);
  const videoRef = useRef(null);
  const finishRef = useRef(() => {});
  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;

  const finished = phase === 'done';
  const text = COPY[lang] || COPY.en;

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
    lockScroll();

    const timers = new Set();
    let rafId = 0;
    let stopped = false;
    let ready = false;
    let current = 'loading';
    let lastStep = 0;

    const later = (fn, ms) => {
      const id = window.setTimeout(() => {
        timers.delete(id);
        fn();
      }, ms);
      timers.add(id);
    };

    const finish = () => {
      if (current === 'done') return;
      current = 'done';
      document.documentElement.classList.add('il-release');
      setPhase('done');
    };
    finishRef.current = finish;

    const startExit = () => {
      if (current !== 'loading') return;
      window.cancelAnimationFrame(rafId);
      current = 'exit';
      setPhase('exit');
      later(() => document.documentElement.classList.add('il-release'), EXIT_MS * RELEASE_AT);
      later(finish, EXIT_MS + 300);
    };

    const paint = (value) => {
      const pct = Math.round(value);
      if (percentRef.current) percentRef.current.textContent = String(pct).padStart(3, '0');
      if (lineRef.current) lineRef.current.style.transform = `scaleX(${value / 100})`;
      const next = Math.min(LETTERS.length - 1, Math.floor(value / 10));
      if (next !== lastStep) {
        lastStep = next;
        setStep(next);
      }
    };

    // Real readiness: fonts + window load, with a hard timeout so a slow asset never traps the visitor.
    const markReady = () => {
      ready = true;
    };
    const fontsReady = document.fonts?.ready ?? Promise.resolve();
    const loadReady = document.readyState === 'complete'
      ? Promise.resolve()
      : new Promise((resolve) => window.addEventListener('load', resolve, { once: true }));
    Promise.all([fontsReady, loadReady]).then(markReady, markReady);
    later(markReady, MAX_WAIT_MS);

    const startedAt = performance.now();
    let shown = 0;
    const tick = (now) => {
      if (stopped) return;
      const elapsed = now - startedAt;
      // Eased time-based progress, held at 90% until the page is genuinely ready.
      const eased = 1 - Math.pow(1 - Math.min(1, elapsed / MIN_PROGRESS_MS), 2.2);
      const cap = ready ? 100 : 90;
      shown = Math.max(shown, Math.min(cap, eased * 100));
      paint(shown);
      if (shown >= 100) {
        later(startExit, HOLD_MS);
        return;
      }
      rafId = window.requestAnimationFrame(tick);
    };
    rafId = window.requestAnimationFrame(tick);

    const skip = (e) => {
      if (e.type === 'keydown' && !['Enter', ' ', 'Escape'].includes(e.key)) return;
      ready = true;
      shown = 100;
      paint(100);
      window.cancelAnimationFrame(rafId);
      startExit();
    };
    window.addEventListener('pointerdown', skip);
    window.addEventListener('keydown', skip);

    return () => {
      stopped = true;
      window.cancelAnimationFrame(rafId);
      timers.forEach((id) => window.clearTimeout(id));
      window.removeEventListener('pointerdown', skip);
      window.removeEventListener('keydown', skip);
      document.body.style.overflow = prevOverflow;
      unlockScroll();
    };
  }, [finished]);

  useEffect(() => {
    const id = window.setTimeout(() => setLabelStep(step), 520);
    return () => window.clearTimeout(id);
  }, [step]);

  useEffect(() => {
    const video = videoRef.current;
    if (video) video.play?.().catch(() => {});
  }, [phase]);

  if (finished) return null;

  return (
    <div
      aria-hidden
      className="il"
      data-phase={phase}
      style={{ '--il-exit': `${EXIT_MS}ms` }}
      onTransitionEnd={(e) => {
        if (phase === 'exit' && e.target === e.currentTarget && e.propertyName === 'transform') finishRef.current();
      }}
    >
      <video
        ref={videoRef}
        className="il-video"
        muted
        loop
        autoPlay
        playsInline
        preload="auto"
        poster="/media/loader-poster.webp"
        disablePictureInPicture
      >
        <source src="/media/loader.webm" type="video/webm" />
        <source src="/media/loader.mp4" type="video/mp4" />
      </video>
      <div className="il-shade" />

      <span className="il-corner il-corner--tl">{text.tl}</span>
      <span className="il-corner il-corner--tc">{text.tc}</span>
      <span className="il-corner il-corner--tr">{text.tr}</span>
      <span className="il-corner il-corner--bl">{text.bl}</span>
      <span className="il-corner il-corner--br">{text.br}</span>

      <div className="il-center">
        <div className="il-cube">
          <div className="il-cube-body" style={{ transform: `rotateX(${-step * 90}deg)` }}>
            {[0, 1, 2, 3].map((face) => (
              <span key={face} className="il-cube-face" style={{ transform: `rotateX(${face * 90}deg) translateZ(var(--il-cube-half))` }}>
                {faceLetter(face, labelStep)}
              </span>
            ))}
          </div>
        </div>
        <div className="il-count">
          <span ref={percentRef}>000</span>
          <span>%</span>
        </div>
        <div className="il-status">{text.status}</div>
      </div>

      <div className="il-line">
        <span ref={lineRef} />
      </div>
    </div>
  );
}
