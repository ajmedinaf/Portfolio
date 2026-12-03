import { useEffect, useRef } from 'react';
import { AnimatePresence, m } from 'motion/react';
import { X } from '@phosphor-icons/react';
import { LINKS } from '../data/content';
import { useDialogFocus } from '../lib/useDialogFocus';

export default function PrivacyModal({
  copy,
  open,
  preferencesEnabled,
  onTogglePreferences,
  onClose,
}) {
  const dialogRef = useRef(null);
  useDialogFocus(dialogRef, open);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <m.div
          ref={dialogRef}
          tabIndex={-1}
          role="dialog"
          aria-modal="true"
          aria-labelledby="privacy-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
        >
          <m.div
            initial={{ opacity: 0, scale: 0.98, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: 8 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl rounded-md border border-[var(--border-strong)] bg-[var(--surface)] p-6 text-[var(--ink)] shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4 border-b border-[var(--border)] pb-4">
              <h2 id="privacy-modal-title" className="text-base font-semibold">
                {copy.privacy.title}
              </h2>
              <button
                type="button"
                onClick={onClose}
                aria-label={copy.privacy.close}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] text-[var(--ink-secondary)] hover:text-[var(--ink)]"
              >
                <X size={16} />
              </button>
            </div>

            <div className="mt-5 space-y-4">
              {copy.privacy.sections.map((section) => (
                <div key={section.heading}>
                  <h3 className="text-xs font-semibold text-[var(--ink)]">{section.heading}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {section.body}
                  </p>
                </div>
              ))}
            </div>

            <label className="mt-5 flex min-h-[44px] cursor-pointer items-start justify-between gap-4 rounded border border-[var(--border)] bg-[var(--surface-subtle)] p-3.5">
              <div>
                <div className="text-xs font-semibold text-[var(--ink)]">
                  {copy.privacy.prefToggleLabel}
                </div>
                <p className="mt-0.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                  {copy.privacy.prefToggleNote}
                </p>
              </div>
              <input
                type="checkbox"
                checked={preferencesEnabled}
                onChange={(e) => onTogglePreferences(e.target.checked)}
                className="mt-1 h-4 w-4 shrink-0 accent-[var(--accent)]"
              />
            </label>

            <div className="mt-6 flex items-center justify-between border-t border-[var(--border)] pt-4">
              <a
                href={LINKS.securityTxt}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs text-[var(--accent)] underline-offset-4 hover:underline"
              >
                /.well-known/security.txt
              </a>
              <button
                type="button"
                onClick={onClose}
                className="min-h-[40px] rounded-full bg-[var(--ink)] px-5 text-xs font-semibold text-[var(--bg)]"
              >
                {copy.privacy.close}
              </button>
            </div>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
