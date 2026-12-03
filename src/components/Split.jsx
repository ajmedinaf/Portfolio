import { createElement, useEffect, useLayoutEffect, useRef } from 'react';
import { observeOnce } from '../lib/revealObserver';

/**
 * Heading split into words. Words on the same line share a `--line` index, so each line climbs and fades
 * in together, one after the other (see `.split` in index.css). Text stays real text for readers and search.
 */
export default function Split({ as: Tag = 'span', children, className = '', ...rest }) {
  const ref = useRef(null);
  const text = typeof children === 'string' ? children : '';
  const words = text.split(/\s+/).filter(Boolean);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const measure = () => {
      let line = -1;
      let top = null;
      el.querySelectorAll('.w').forEach((w) => {
        if (top === null || Math.abs(w.offsetTop - top) > 2) {
          line += 1;
          top = w.offsetTop;
        }
        w.style.setProperty('--line', String(line));
      });
    };
    measure();
    if (typeof ResizeObserver === 'undefined') return undefined;
    let width = el.offsetWidth;
    const ro = new ResizeObserver(() => {
      if (el.offsetWidth !== width) {
        width = el.offsetWidth;
        measure();
      }
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [text]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    return observeOnce(el, () => el.classList.add('is-in'));
  }, []);

  if (!text) return createElement(Tag, { className, ...rest }, children);

  return createElement(
    Tag,
    { ref, className: `split ${className}`, 'aria-label': text, ...rest },
    words.map((word, i) => (
      <span key={`${word}-${i}`}>
        <span className="w" aria-hidden="true">
          {word}
        </span>
        {i < words.length - 1 ? ' ' : null}
      </span>
    )),
  );
}
