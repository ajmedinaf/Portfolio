import { useEffect, useRef, useState } from 'react';
import { m, useScroll, useTransform } from 'motion/react';

/**
 * Apple-style sticky curtain section with smooth scroll-linked receding fade.
 * Uses a non-sticky exit sentinel immediately following the sticky section so
 * useScroll tracks 0 -> 1 cleanly as the next curtain rises over this section.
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
  const sectionRef = useRef(null);
  const exitTriggerRef = useRef(null);
  const [stickyTop, setStickyTop] = useState(64);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const update = () => {
      const desktop = window.innerWidth >= 1024;
      setIsDesktop(desktop);
      if (!desktop || !sectionRef.current) {
        setStickyTop(64);
        return;
      }
      const vh = window.innerHeight;
      const rectH = sectionRef.current.offsetHeight;
      const computedTop = rectH > vh - 64 ? vh - rectH : 64;
      setStickyTop(Math.min(64, computedTop));
    };

    update();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(update) : null;
    if (ro && sectionRef.current) ro.observe(sectionRef.current);
    window.addEventListener('resize', update);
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
      <section
        ref={sectionRef}
        id={id}
        style={
          isDesktop
            ? { position: 'sticky', top: `${stickyTop}px`, zIndex }
            : { position: 'relative', zIndex }
        }
        className={`scroll-mt-16 border-b border-[var(--border)] lg:flex lg:min-h-[calc(100dvh-4rem)] lg:flex-col lg:justify-center ${bgClass} ${curtainShadow} ${className}`}
        {...rest}
      >
        <m.div
          style={
            isDesktop && !isLast
              ? { opacity, scale, y, transformOrigin: 'center center' }
              : undefined
          }
          className={isDesktop && !isLast ? 'w-full will-change-transform' : 'w-full'}
        >
          {children}
        </m.div>

        {isDesktop && !isLast && (
          <m.div
            aria-hidden="true"
            style={{ opacity: scrimOpacity }}
            className="pointer-events-none absolute inset-0 bg-black"
          />
        )}
      </section>

      <div
        ref={exitTriggerRef}
        aria-hidden="true"
        className="pointer-events-none h-0 w-full"
      />
    </>
  );
}
