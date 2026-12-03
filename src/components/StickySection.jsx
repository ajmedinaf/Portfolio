import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

/**
 * Apple-style sticky curtain section.
 * - On desktop (>=1024px), each section pins cleanly once its bottom enters view
 *   (so tall sections like CodeGuardian are never clipped before the next curtain rises).
 * - As the next curtain slides over it, the outgoing section subtly dims and scales back.
 * - Respects prefers-reduced-motion via MotionConfig reducedMotion="user".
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
      // Pin at navbar bottom (64px) if section fits; otherwise let user scroll to its bottom first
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
    target: sectionRef,
    offset: ['end end', 'end start'],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.85], [1, isLast ? 1 : 0.32]);
  const scale = useTransform(scrollYProgress, [0, 0.85], [1, isLast ? 1 : 0.975]);

  const bgClass = surface === 'surface' ? 'bg-[var(--surface)]' : 'bg-[var(--bg)]';
  const curtainShadow =
    zIndex > 10
      ? 'lg:shadow-[0_-18px_44px_rgba(0,0,0,0.12)] lg:dark:shadow-[0_-22px_56px_rgba(0,0,0,0.65)]'
      : '';

  return (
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
      <motion.div
        style={isDesktop && !isLast ? { opacity, scale, transformOrigin: 'center top' } : undefined}
        className="w-full will-change-transform"
      >
        {children}
      </motion.div>
    </section>
  );
}
