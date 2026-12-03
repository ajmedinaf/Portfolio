/**
 * Plain page section. Scrolling stays native: no pinning, stacking or scroll-linked transforms.
 * Anchor offset comes from `scroll-padding-top` on <html> (index.css), so no per-section scroll margin.
 */
export default function Section({ id, surface = 'bg', className = '', children, ...rest }) {
  const bg = surface === 'surface' ? 'bg-[var(--surface)]' : 'bg-[var(--bg)]';
  return (
    <section id={id} className={`border-b border-[var(--border)] ${bg} ${className}`} {...rest}>
      {children}
    </section>
  );
}
