/**
 * Scroll restoration for a client-rendered page.
 *
 * The static HTML only contains the hero, so when the browser tries to restore the previous position
 * on reload or back/forward the document is still short and the attempt is lost. The position is kept
 * in `history.state` (no extra storage) and re-applied after React has rendered the full page.
 * Anchors and #fragments stay native: an entry without a saved position falls back to its fragment.
 */
export function initScrollRestoration() {
  if (typeof window === 'undefined' || !('scrollRestoration' in window.history)) return () => {};

  window.history.scrollRestoration = 'manual';

  const jump = (top) => window.scrollTo({ top, left: 0, behavior: 'instant' });

  const restoreFromState = () => {
    const saved = window.history.state?.scrollY;
    if (typeof saved === 'number') {
      jump(saved);
      return;
    }
    const id = decodeURIComponent(window.location.hash.slice(1));
    const target = id ? document.getElementById(id) : null;
    if (target) target.scrollIntoView({ behavior: 'instant' });
    else jump(0);
  };

  const navigation = performance.getEntriesByType('navigation')[0];
  if (navigation && (navigation.type === 'reload' || navigation.type === 'back_forward')) {
    restoreFromState();
  } else if (window.location.hash) {
    const target = document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
    if (target) target.scrollIntoView({ behavior: 'instant' });
  }

  let timer = 0;
  const save = () => {
    window.history.replaceState({ ...window.history.state, scrollY: Math.round(window.scrollY) }, '');
  };
  const onScroll = () => {
    window.clearTimeout(timer);
    timer = window.setTimeout(save, 150);
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('pagehide', save);
  window.addEventListener('popstate', restoreFromState);

  return () => {
    window.clearTimeout(timer);
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('pagehide', save);
    window.removeEventListener('popstate', restoreFromState);
    window.history.scrollRestoration = 'auto';
  };
}
