import { m } from 'motion/react';

const APPLE_EASE = [0.22, 1, 0.36, 1];

export default function Reveal({ children, delay = 0, y = 16, className = '' }) {
  return (
    <m.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.55, delay, ease: APPLE_EASE }}
      className={className}
    >
      {children}
    </m.div>
  );
}
