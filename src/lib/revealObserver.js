/**
 * One shared IntersectionObserver for every reveal.
 * An element is revealed once: when it reaches ~92% of the viewport height (the trigger point Focus Industries
 * uses), or at once if it is already above the fold (anchor jumps, restored scroll). Adds `is-in`.
 * Reveals wait for the intro loader to hand over, so nothing plays behind the overlay.
 */
const callbacks = new WeakMap();
let observer = null;

const ready = () => {
  const root = document.documentElement;
  return !document.querySelector('.il') || root.classList.contains('il-release');
};

function getObserver() {
  if (observer) return observer;
  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const cb = callbacks.get(entry.target);
        observer.unobserve(entry.target);
        callbacks.delete(entry.target);
        cb?.();
      }
    },
    // The huge top margin makes everything already scrolled past count as seen, so a jump to an anchor or
    // the bottom of the page can never leave a hidden block behind.
    { rootMargin: '200000px 0px -8% 0px', threshold: 0 },
  );
  return observer;
}

export function observeOnce(el, cb) {
  if (typeof IntersectionObserver === 'undefined') {
    cb();
    return () => {};
  }
  let cancelled = false;
  let mutation = null;

  const start = () => {
    if (cancelled) return;
    callbacks.set(el, cb);
    getObserver().observe(el);
  };

  if (ready()) {
    start();
  } else {
    mutation = new MutationObserver(() => {
      if (ready()) {
        mutation.disconnect();
        mutation = null;
        start();
      }
    });
    mutation.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    mutation.observe(document.body, { childList: true });
  }

  return () => {
    cancelled = true;
    mutation?.disconnect();
    callbacks.delete(el);
    observer?.unobserve(el);
  };
}
