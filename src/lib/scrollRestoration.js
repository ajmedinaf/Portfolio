/**
 * Reset scroll to the first section (top: 0) on every initial load and reload,
 * matching the full-screen intro loader sequence.
 * Back/forward history still restores its saved position when navigating inside the session.
 */
export function initScrollRestoration() {
  if (typeof window === 'undefined' || !('scrollRestoration' in window.history)) return () => {};

  window.history.scrollRestoration = 'manual';

  const jump = (top) => window.scrollTo({ top, left: 0, behavior: 'instant' });

  const navigation = performance.getEntriesByType('navigation')[0];
  if (navigation?.type === 'reload') {
    if (window.location.hash) {
      window.history.replaceState(
        { ...window.history.state, scrollY: 0 },
        '',
        `${window.location.pathname}${window.location.search}`
      );
    }
    jump(0);
  } else {
    jump(0);
  }

  const restoreOnPopState = () => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    const target = id ? document.getElementById(id) : null;
    if (target) target.scrollIntoView({ behavior: 'instant' });
    else jump(0);
  };

  window.addEventListener('popstate', restoreOnPopState);

  return () => {
    window.removeEventListener('popstate', restoreOnPopState);
    window.history.scrollRestoration = 'auto';
  };
}
