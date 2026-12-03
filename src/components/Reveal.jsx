/**
 * Content block that forms as it scrolls into view and breaks apart as it leaves
 * (CSS scroll-driven; see "Scroll-formed content" in index.css). Pure markup: no JS runs per scroll.
 * variant "group": the block itself stays put and its `.rv` children form one after another instead.
 */
export default function Reveal({ children, className = '', variant = 'rise' }) {
  const base = variant === 'group' ? 'reveal-group' : 'reveal';
  return <div className={`${base} ${className}`}>{children}</div>;
}
