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

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true);
      return undefined;
    }

    const revealIfReached = () => {
      if (el.getBoundingClientRect().top <= window.innerHeight + 120) {
        setVisible(true);
        return true;
      }
      return false;
    };

    if (revealIfReached()) return undefined;

    let rafId = 0;
    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        if (revealIfReached()) {
          window.removeEventListener('scroll', onScroll);
          if (observer) observer.disconnect();
        }
      });
    };

    const observer =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            ([entry]) => {
              if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight + 120) {
                setVisible(true);
                observer.disconnect();
                window.removeEventListener('scroll', onScroll);
              }
            },
            { rootMargin: '120px 0px 120px 0px' }
          )
        : null;

    if (observer) observer.observe(el);
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      if (observer) observer.disconnect();
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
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
