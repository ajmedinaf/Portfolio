/**
 * Page section with native scrolling and CSS scroll-driven Symmetric Focus (`animation-timeline: view()`).
 * Anchor offset comes from `scroll-padding-top` on <html> (index.css), so no per-section scroll margin.
 */
export default function Section({ id, surface = 'bg', focus = true, className = '', children, ...rest }) {
  const bg = surface === 'surface' ? 'bg-[var(--surface)]' : 'bg-[var(--bg)]';
  const focusClass = focus ? 'section-focus' : '';
  return (
    <section
      id={id}
      className={`border-b border-[var(--border)] ${bg} ${focusClass} ${className}`}
      {...rest}
    >
      {children}
    </section>
  );
}
