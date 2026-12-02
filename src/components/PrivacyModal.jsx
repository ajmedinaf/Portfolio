import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ShieldCheck, X } from '@phosphor-icons/react';
import { LINKS } from '../data/content';

export default function PrivacyModal({ copy, open, preferencesEnabled, onTogglePreferences, onClose }) {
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
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#171A1D]/65 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.98, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: 8 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl rounded-md border border-[#DCDDD6] bg-white p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4 border-b border-[#DCDDD6] pb-4">
              <div className="inline-flex items-center gap-2.5">
                <ShieldCheck size={19} className="text-[#325EBA]" />
                <h2 id="privacy-modal-title" className="text-base font-bold text-[#171A1D]">
                  {copy.privacy.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label={copy.privacy.close}
                className="inline-flex h-8 w-8 items-center justify-center rounded border border-[#DCDDD6] text-[#747B82] hover:text-[#171A1D]"
              >
                <X size={16} />
              </button>
            </div>

            <div className="mt-5 space-y-4">
              {copy.privacy.sections.map((section) => (
                <div key={section.heading}>
                  <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-[#171A1D]">
                    {section.heading}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#747B82]">{section.body}</p>
                </div>
              ))}
            </div>

            <label className="mt-5 flex cursor-pointer items-start justify-between gap-4 rounded border border-[#DCDDD6] bg-[#F5F5F0] p-3.5">
              <div>
                <div className="text-xs font-semibold text-[#171A1D]">
                  {copy.privacy.prefToggleLabel}
                </div>
                <p className="mt-0.5 text-xs leading-relaxed text-[#747B82]">
                  {copy.privacy.prefToggleNote}
                </p>
              </div>
              <input
                type="checkbox"
                checked={preferencesEnabled}
                onChange={(e) => onTogglePreferences(e.target.checked)}
                className="mt-0.5 h-4 w-4 shrink-0 accent-[#325EBA]"
              />
            </label>

            <div className="mt-6 flex items-center justify-between border-t border-[#DCDDD6] pt-4">
              <a
                href={LINKS.securityTxt}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs text-[#325EBA] underline-offset-4 hover:underline"
              >
                /.well-known/security.txt
              </a>
              <button
                type="button"
                onClick={onClose}
                className="rounded-full bg-[#171A1D] px-4 py-2 text-xs font-semibold text-[#F5F5F0]"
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
