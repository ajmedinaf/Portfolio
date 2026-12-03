import { useEffect } from 'react';

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Modal dialog focus management: move focus in when it opens, keep Tab inside while it is open and
 * give focus back to the element that opened it. Escape and backdrop clicks stay with the caller.
 */
export function useDialogFocus(ref, active) {
  useEffect(() => {
    const dialog = ref.current;
    if (!active || !dialog) return undefined;

    const opener = document.activeElement;
    const focusables = () => Array.from(dialog.querySelectorAll(FOCUSABLE));

    (focusables()[0] ?? dialog).focus({ preventScroll: true });

    const onKeyDown = (event) => {
      if (event.key !== 'Tab') return;
      const items = focusables();
      if (items.length === 0) {
        event.preventDefault();
        return;
      }
      const first = items[0];
      const last = items[items.length - 1];
      const current = document.activeElement;
      if (event.shiftKey && (current === first || !dialog.contains(current))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (current === last || !dialog.contains(current))) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      if (opener instanceof HTMLElement && document.contains(opener)) {
        opener.focus({ preventScroll: true });
      }
    };
  }, [ref, active]);
}
