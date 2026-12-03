import { useEffect, useRef, useState } from 'react';

/**
 * Fast-scroll-safe reveal wrapper.
 * Reveals whenever the element enters the viewport OR has already been scrolled
 * past (rect.top <= innerHeight + 120), preventing skipped-element blank gaps
 * during high-velocity mobile flicks or anchor jumps.
 */
export default function Reveal({ children, delay = 0, y = 12, className = '' }) {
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
        transform: visible ? 'translate3d(0, 0, 0)' : `translate3d(0, ${y}px, 0)`,
        transition: `opacity 420ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}s, transform 420ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}s`,
      }}
      className={className}
    >
      {children}
    </div>
  );
}
