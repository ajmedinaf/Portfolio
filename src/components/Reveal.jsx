import { useEffect, useRef } from 'react';
import { observeOnce } from '../lib/revealObserver';

/**
 * Content reveal (see "Content reveals" in index.css).
 * variant "rise"  (default): the block fades and rises into place once it enters.
 * variant "group": the block itself stays put and triggers its `.rv` children instead.
 */
export default function Reveal({ children, className = '', variant = 'rise' }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    return observeOnce(el, () => el.classList.add('is-in'));
  }, []);

  const base = variant === 'group' ? 'reveal-group' : 'reveal';
  return (
    <div ref={ref} className={`${base} ${className}`}>
      {children}
    </div>
  );
}
