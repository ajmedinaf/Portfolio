import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ShieldCheck, X } from '@phosphor-icons/react';
import { LINKS } from '../data/content';

export default function PrivacyModal({ copy, open, onClose }) {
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
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="privacy-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4 border-b border-[var(--border)] pb-4">
              <div className="inline-flex items-center gap-2.5">
                <ShieldCheck size={20} className="text-[var(--accent)]" />
                <h2 id="privacy-modal-title" className="text-base font-semibold text-[var(--text)]">
                  {copy.privacy.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label={copy.privacy.close}
                className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--text)]"
              >
                <X size={16} />
              </button>
            </div>

            <div className="mt-5 space-y-4">
              {copy.privacy.sections.map((section) => (
                <div key={section.heading}>
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text)]">
                    {section.heading}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {section.body}
                  </p>
                </div>
              ))}
            </div>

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
                className="rounded-md bg-[var(--text)] px-4 py-2 text-xs font-semibold text-[var(--bg)]"
              >
                {copy.privacy.close}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
