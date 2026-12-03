const NAV_OFFSET = 64;
const DURATION_MS = 680;
const LOCK_MS = 740;

function easeOutQuart(t) {
  return 1 - (1 - t) ** 4;
}

function getStepTops() {
  const anchors = Array.from(document.querySelectorAll('[data-section-step]'));
  return anchors.map((anchor) => {
    const section = anchor.nextElementSibling;
    const top = Math.max(0, Math.round(anchor.offsetTop - NAV_OFFSET));
    const height = section ? section.offsetHeight : window.innerHeight;
    return { anchor, top, bottom: top + height };
  });
}

function animateScrollTo(targetY, onDone) {
  const startY = window.scrollY;
  const maxY = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  const destY = Math.max(0, Math.min(maxY, targetY));
  const delta = destY - startY;

  if (Math.abs(delta) < 2) {
    if (onDone) onDone();
    return;
  }

  const prevBehavior = document.documentElement.style.scrollBehavior;
  document.documentElement.style.scrollBehavior = 'auto';
  const startTs = performance.now();

  const frame = (now) => {
    const t = Math.min(1, (now - startTs) / DURATION_MS);
    window.scrollTo(0, startY + delta * easeOutQuart(t));
    if (t < 1) {
      window.requestAnimationFrame(frame);
    } else {
      document.documentElement.style.scrollBehavior = prevBehavior;
      if (onDone) onDone();
    }
  };

  window.requestAnimationFrame(frame);
}

/**
 * Desktop (>=1024px) section-by-section smooth wheel & keyboard navigation.
 * - Normal sections transition immediately on wheel down/up with Apple quartic easing.
 * - Tall sections (taller than viewport) scroll naturally until their top/bottom edge,
 *   then step cleanly to the previous/next section without ever clipping content.
 */
export function initSectionScroll({ disabled = false } = {}) {
  if (disabled || typeof window === 'undefined') return () => {};
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {};
  // Touch-first devices keep native momentum scrolling; wheel/keyboard stepping is for mouse and trackpad users.
  if (window.matchMedia('(pointer: coarse)').matches) return () => {};

  let lockedUntil = 0;

  const stepDirection = (dir, event) => {
    if (window.innerWidth < 1024) return;
    const now = performance.now();
    if (now < lockedUntil) {
      event.preventDefault();
      return;
    }

    const steps = getStepTops();
    if (steps.length < 2) return;

    const y = window.scrollY;
    const vh = window.innerHeight;

    // Locate active section index
    let currentIdx = 0;
    for (let i = 0; i < steps.length; i++) {
      if (y >= steps[i].top - 24) currentIdx = i;
    }

    const current = steps[currentIdx];
    const nextStart = currentIdx < steps.length - 1 ? steps[currentIdx + 1].top : current.bottom;
    const sectionScrollSpan = nextStart - current.top;
    const isTall = sectionScrollSpan > vh - NAV_OFFSET + 40;

    // Allow native scrolling inside tall sections until reaching their boundary
    if (isTall) {
      if (dir > 0 && y + vh < nextStart - 24) return;
      if (dir < 0 && y > current.top + 24) return;
    }

    const targetIdx = Math.max(0, Math.min(steps.length - 1, currentIdx + dir));
    if (targetIdx === currentIdx) return;

    event.preventDefault();
    lockedUntil = now + LOCK_MS;
    animateScrollTo(steps[targetIdx].top);
  };

  const onWheel = (event) => {
    if (event.ctrlKey || event.defaultPrevented || Math.abs(event.deltaY) < 10) return;
    // Leave native scrolling alone inside code blocks and dialogs.
    if (event.target?.closest?.('pre, [role="dialog"]')) return;
    stepDirection(event.deltaY > 0 ? 1 : -1, event);
  };

  const onKeyDown = (event) => {
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return;
    const tag = event.target?.tagName;
    // Keep keys that belong to focused controls (links, buttons, form fields, canvas) native.
    if (['INPUT', 'TEXTAREA', 'SELECT', 'CANVAS', 'A', 'BUTTON', 'SUMMARY'].includes(tag)) return;
    if (event.target?.isContentEditable) return;
    if (event.key === 'PageDown' || event.key === 'ArrowDown') {
      stepDirection(1, event);
    } else if (event.key === 'PageUp' || event.key === 'ArrowUp') {
      stepDirection(-1, event);
    }
  };

  window.addEventListener('wheel', onWheel, { passive: false });
  window.addEventListener('keydown', onKeyDown);

  return () => {
    window.removeEventListener('wheel', onWheel);
    window.removeEventListener('keydown', onKeyDown);
  };
}
