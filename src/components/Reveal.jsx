import { m } from 'motion/react';

const APPLE_EASE = [0.22, 1, 0.36, 1];

export default function Reveal({ children, delay = 0, y = 12, className = '' }) {
  return (
    <m.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some', margin: '100px 0px 100px 0px' }}
      transition={{ duration: 0.42, delay, ease: APPLE_EASE }}
      className={className}
    >
      {children}
    </m.div>
  );
}
