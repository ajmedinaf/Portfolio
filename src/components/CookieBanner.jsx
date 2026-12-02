import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Cookie, ShieldCheck } from '@phosphor-icons/react';

export default function CookieBanner({ copy, visible, initialPreferences = false, onSave }) {
  const [expanded, setExpanded] = useState(false);
  const [preferences, setPreferences] = useState(initialPreferences);

  return (
    <AnimatePresence>
      {visible && (
        <motion.aside
          role="dialog"
          aria-live="polite"
          aria-label={copy.cookies.title}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 14 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-md rounded-md border border-[#BFC1B8] bg-white p-5 shadow-xl sm:left-auto sm:mx-0"
        >
          <div className="flex items-start gap-3">
            <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded border border-[#DCDDD6] bg-[#F5F5F0] text-[#325EBA]">
              <Cookie size={17} />
            </span>
            <div className="space-y-1">
              <h2 className="text-sm font-bold text-[#171A1D]">{copy.cookies.title}</h2>
              <p className="text-xs leading-relaxed text-[#747B82]">{copy.cookies.body}</p>
            </div>
          </div>

          {expanded && (
            <div className="mt-4 space-y-3 border-t border-[#DCDDD6] pt-3.5 text-xs">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="inline-flex items-center gap-1.5 font-semibold text-[#171A1D]">
                    <ShieldCheck size={14} className="text-[#325EBA]" />
                    {copy.cookies.essentialLabel}
                  </div>
                  <p className="mt-0.5 text-[#747B82]">{copy.cookies.essentialDesc}</p>
                </div>
                <span className="shrink-0 rounded bg-[#ECECE5] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#171A1D]">
                  ON
                </span>
              </div>

              <label className="flex cursor-pointer items-start justify-between gap-3">
                <div>
                  <span className="font-semibold text-[#171A1D]">{copy.cookies.prefLabel}</span>
                  <p className="mt-0.5 text-[#747B82]">{copy.cookies.prefDesc}</p>
                </div>
                <input
                  type="checkbox"
                  checked={preferences}
                  onChange={(e) => setPreferences(e.target.checked)}
                  className="mt-1 h-4 w-4 accent-[#325EBA]"
                />
              </label>
            </div>
          )}

          <div className="mt-4 flex flex-wrap items-center gap-2">
            {!expanded ? (
              <>
                <button
                  type="button"
                  onClick={() => onSave(true)}
                  className="whitespace-nowrap rounded-full bg-[#171A1D] px-4 py-2 text-xs font-semibold text-[#F5F5F0] transition-opacity hover:opacity-90 active:scale-[0.98]"
                >
                  {copy.cookies.acceptAll}
                </button>
                <button
                  type="button"
                  onClick={() => onSave(false)}
                  className="whitespace-nowrap rounded-full border border-[#DCDDD6] bg-[#ECECE5] px-4 py-2 text-xs font-semibold text-[#171A1D] transition-colors hover:border-[#747B82] active:scale-[0.98]"
                >
                  {copy.cookies.essentialOnly}
                </button>
                <button
                  type="button"
                  onClick={() => setExpanded(true)}
                  className="ml-auto whitespace-nowrap px-2 py-2 text-xs font-medium text-[#325EBA] underline-offset-4 hover:underline"
                >
                  {copy.cookies.customize}
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => onSave(preferences)}
                  className="whitespace-nowrap rounded-full bg-[#171A1D] px-4 py-2 text-xs font-semibold text-[#F5F5F0]"
                >
                  {copy.cookies.save}
                </button>
                <button
                  type="button"
                  onClick={() => setExpanded(false)}
                  className="whitespace-nowrap rounded-full border border-[#DCDDD6] px-3.5 py-2 text-xs font-medium text-[#747B82] hover:text-[#171A1D]"
                >
                  {copy.nav.close}
                </button>
              </>
            )}
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
