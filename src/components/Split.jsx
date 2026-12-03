import { cloneElement, createElement, Fragment, isValidElement } from 'react';

/**
 * Text split into letters or words for the scroll-formed text effect (see "Scroll-formed content" in index.css).
 * Each unit (`.u`) carries its position in --p (0..1 across the whole text, used to stagger the scroll range)
 * and --i (index, used by the hero build). The real text stays in the page as a visually-hidden copy for readers and search.
 *
 * by="chars" (default) breaks the text into letters (headings), by="words" into words (paragraphs).
 * `hero` switches the entrance from scroll-driven to the timed build that plays when the loader lifts.
 * Accepts a string or nested inline elements whose leaves are strings (e.g. a heading made of two spans).
 */
const textOf = (node) => {
  if (node == null || typeof node === 'boolean') return '';
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(textOf).join('');
  if (isValidElement(node)) return textOf(node.props.children);
  return '';
};

export default function Split({ as: Tag = 'span', by = 'chars', hero = false, children, className = '', ...rest }) {
  const label = textOf(children).replace(/\s+/g, ' ').trim();
  const total = by === 'chars' ? label.replace(/\s/g, '').length : label.split(' ').filter(Boolean).length;
  const ctx = { i: 0 };

  const unitStyle = () => {
    const i = ctx.i++;
    return { '--i': i, '--p': total > 1 ? (i / (total - 1)).toFixed(3) : 0 };
  };

  const build = (node, key = 0) => {
    if (node == null || typeof node === 'boolean') return null;
    if (typeof node === 'string' || typeof node === 'number') {
      return String(node)
        .split(/(\s+)/)
        .map((token, n) => {
          if (!token) return null;
          if (/^\s+$/.test(token)) return ' ';
          if (by === 'words') {
            return (
              <span key={`${key}-${n}`} className="wd u" style={unitStyle()} aria-hidden="true">
                {token}
              </span>
            );
          }
          return (
            <span key={`${key}-${n}`} className="wd" aria-hidden="true">
              {[...token].map((ch, c) => (
                <span key={c} className="u" style={unitStyle()}>
                  {ch}
                </span>
              ))}
            </span>
          );
        });
    }
    if (Array.isArray(node)) return node.map((child, n) => <Fragment key={n}>{build(child, n)}</Fragment>);
    if (isValidElement(node)) return cloneElement(node, { key }, build(node.props.children, key));
    return node;
  };

  // The visible units are aria-hidden; one visually-hidden copy carries the text for screen readers
  // (aria-label is not allowed on a plain paragraph).
  return createElement(
    Tag,
    { className: `split ${hero ? 'split--hero' : ''} ${className}`, ...rest },
    <span className="sr-only">{label}</span>,
    build(children),
  );
}
