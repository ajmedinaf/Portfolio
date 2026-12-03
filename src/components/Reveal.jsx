import { useEffect, useRef, useState } from 'react';

/**
 * Content reveal. Where CSS scroll-driven animations exist (animation-timeline: view(), Baseline since
 * Firefox 159) this is a plain div: `.reveal` in index.css scrubs the entrance with the scroll position, so it
 * costs no JavaScript, no per-element observer and no re-render, and it can never leave a blank gap after a
 * fast flick or an anchor jump (progress is a pure function of scroll position).
 * Elsewhere it falls back to a one-shot IntersectionObserver fade.
 */
const NATIVE =
  typeof CSS !== 'undefined' &&
  typeof CSS.supports === 'function' &&
  CSS.supports('animation-timeline', 'view()');

function ScrollReveal({ children, className = '' }) {
  return <div className={`reveal ${className}`}>{children}</div>;
}

/**
 * Fast-scroll-safe reveal wrapper (fallback).
 * Reveals whenever the element enters the viewport OR has already been scrolled
 * past (rect.top <= innerHeight + 120), preventing skipped-element blank gaps
 * during high-velocity mobile flicks or anchor jumps.
 */
function ObserverReveal({ children, className = '' }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      typeof IntersectionObserver === 'undefined'
    ) {
      setVisible(true);
      return undefined;
    }

    // IntersectionObserver fires once on observe() with the initial state, so elements
    // already above the viewport (anchor jumps, fast flicks) are revealed without a
    // per-frame scroll listener and forced layout reads on every scroll tick.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight + 120) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: '120px 0px 120px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'none' : 'translate3d(0, 8px, 0)',
        transition: 'opacity 300ms cubic-bezier(0.22, 1, 0.36, 1), transform 300ms cubic-bezier(0.22, 1, 0.36, 1)',
      }}
      className={className}
    >
      {children}
    </div>
  );
}

export default function Reveal(props) {
  return NATIVE ? <ScrollReveal {...props} /> : <ObserverReveal {...props} />;
}
