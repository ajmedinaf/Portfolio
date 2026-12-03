/**
 * Tells the scroll effect where each element sits horizontally.
 *
 * The CSS form/break animation pulls content in from the outside towards the centre of the screen and pushes it
 * back out as it leaves. Vertical travel comes from the scroll itself; the sideways part needs to know how far
 * each element is from the centre line, which never changes while scrolling. We measure it once (and again on
 * resize or when the content changes) and store it as --lx on the element.
 *
 * offsetLeft is used on purpose: unlike getBoundingClientRect it ignores the transforms the effect applies, so
 * measuring never feeds back into the animation.
 */
const SELECTOR = [
  '#main-content .split',
  '#main-content .reveal',
  '#main-content :is(p, h2, h3, h4, h5, li, dt, dd, th, td, summary, figcaption, blockquote, div, a, button):not(:has(:is(p, h2, h3, h4, h5, li, dt, dd, th, td, summary, figcaption, blockquote, div, a, button, ul, ol, table, canvas, section, article))):not(:empty)',
].join(', ');

const centreOf = (el) => {
  let x = 0;
  for (let n = el; n; n = n.offsetParent) x += n.offsetLeft;
  return x + el.offsetWidth / 2;
};

function measure() {
  const mid = document.documentElement.clientWidth / 2;
  const els = document.querySelectorAll(SELECTOR);
  const values = [];
  els.forEach((el) => values.push(Math.round(centreOf(el) - mid)));
  els.forEach((el, i) => el.style.setProperty('--lx', `${values[i]}px`));
}

export function initFocusSpread() {
  if (typeof window === 'undefined') return () => {};
  let timer = 0;
  const schedule = () => {
    window.clearTimeout(timer);
    timer = window.setTimeout(measure, 160);
  };

  measure();
  window.addEventListener('resize', schedule);
  const main = document.getElementById('main-content');
  const observer = main ? new MutationObserver(schedule) : null;
  observer?.observe(main, { childList: true, subtree: true, characterData: true });

  return () => {
    window.clearTimeout(timer);
    window.removeEventListener('resize', schedule);
    observer?.disconnect();
  };
}
