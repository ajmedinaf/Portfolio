import { useEffect, useRef, useState } from 'react';
import { m, useScroll, useTransform } from 'motion/react';

function DesktopStickySection({ id, zIndex, surface, isLast, className, children, rest }) {
  const sectionRef = useRef(null);
  const exitTriggerRef = useRef(null);
  const [stickyTop, setStickyTop] = useState(64);

  useEffect(() => {
    const update = () => {
      if (!sectionRef.current) return;
      const vh = window.innerHeight;
      const rectH = sectionRef.current.offsetHeight;
      const computedTop = rectH > vh - 64 ? vh - rectH : 64;
      setStickyTop(Math.min(64, computedTop));
    };

    update();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(update) : null;
    if (ro && sectionRef.current) ro.observe(sectionRef.current);
    window.addEventListener('resize', update, { passive: true });
    return () => {
      if (ro) ro.disconnect();
      window.removeEventListener('resize', update);
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: exitTriggerRef,
    offset: ['start end', 'start start'],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.88], [1, isLast ? 1 : 0.06]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, isLast ? 1 : 0.93]);
  const y = useTransform(scrollYProgress, [0, 1], [0, isLast ? 0 : -32]);
  const scrimOpacity = useTransform(scrollYProgress, [0, 0.9], [0, isLast ? 0 : 0.45]);

  const bgClass = surface === 'surface' ? 'bg-[var(--surface)]' : 'bg-[var(--bg)]';
  const curtainShadow =
    zIndex > 10
      ? 'lg:shadow-[0_-18px_44px_rgba(0,0,0,0.14)] lg:dark:shadow-[0_-22px_56px_rgba(0,0,0,0.7)]'
      : '';

  return (
    <>
      <div
        data-section-step=""
        aria-hidden="true"
        className="pointer-events-none h-0 w-full scroll-mt-16"
      />
      <section
        ref={sectionRef}
        id={id}
        style={{ position: 'sticky', top: `${stickyTop}px`, zIndex }}
        className={`scroll-mt-16 border-b border-[var(--border)] lg:flex lg:min-h-[calc(100dvh-4rem)] lg:flex-col lg:justify-center ${bgClass} ${curtainShadow} ${className}`}
        {...rest}
      >
        <m.div
          style={!isLast ? { opacity, scale, y, transformOrigin: 'center center' } : undefined}
          className={!isLast ? 'w-full will-change-transform' : 'w-full'}
        >
          {children}
        </m.div>

        {!isLast && (
          <m.div
            aria-hidden="true"
            style={{ opacity: scrimOpacity }}
            className="pointer-events-none absolute inset-0 bg-black"
          />
        )}
      </section>

      <div ref={exitTriggerRef} aria-hidden="true" className="pointer-events-none h-0 w-full" />
    </>
  );
}

/**
 * On mobile (<1024px), renders a zero-JS-overhead plain <section> with no scroll
 * listeners or ResizeObservers so touch momentum scrolling stays 100% native.
 * On desktop (>=1024px), mounts the Apple-style sticky curtain with receding fade.
 */
export default function StickySection({
  id,
  zIndex = 10,
  surface = 'bg',
  isLast = false,
  className = '',
  children,
  ...rest
}) {
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : false
  );

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const onChange = (e) => setIsDesktop(e.matches);
    setIsDesktop(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  if (isDesktop) {
    return (
      <DesktopStickySection
        id={id}
        zIndex={zIndex}
        surface={surface}
        isLast={isLast}
        className={className}
        rest={rest}
      >
        {children}
      </DesktopStickySection>
    );
  }

  const bgClass = surface === 'surface' ? 'bg-[var(--surface)]' : 'bg-[var(--bg)]';
  return (
    <section
      id={id}
      className={`relative scroll-mt-16 border-b border-[var(--border)] ${bgClass} ${className}`}
      {...rest}
    >
      {children}
    </section>
  );
}
