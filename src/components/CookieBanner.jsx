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
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-4 right-4 left-4 z-50 mx-auto max-w-md rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] p-5 shadow-2xl sm:left-auto sm:mx-0"
        >
          <div className="flex items-start gap-3">
            <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--surface-subtle)] text-[var(--accent)]">
              <Cookie size={18} weight="regular" />
            </span>
            <div className="space-y-1.5">
              <h2 className="text-sm font-semibold text-[var(--text)]">{copy.cookies.title}</h2>
              <p className="text-xs leading-relaxed text-[var(--text-secondary)]">{copy.cookies.body}</p>
            </div>
          </div>

          {expanded && (
            <div className="mt-4 space-y-3 border-t border-[var(--border)] pt-3.5 text-xs">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="inline-flex items-center gap-1.5 font-medium text-[var(--text)]">
                    <ShieldCheck size={14} className="text-[var(--accent)]" />
                    {copy.cookies.essentialLabel}
                  </div>
                  <p className="mt-0.5 text-[var(--text-muted)]">{copy.cookies.essentialDesc}</p>
                </div>
                <span className="shrink-0 rounded bg-[var(--surface-subtle)] px-2 py-0.5 font-mono text-[10px] text-[var(--text-secondary)]">
                  ON
                </span>
              </div>

              <label className="flex cursor-pointer items-start justify-between gap-3">
                <div>
                  <span className="font-medium text-[var(--text)]">{copy.cookies.prefLabel}</span>
                  <p className="mt-0.5 text-[var(--text-muted)]">{copy.cookies.prefDesc}</p>
                </div>
                <input
                  type="checkbox"
                  checked={preferences}
                  onChange={(e) => setPreferences(e.target.checked)}
                  className="mt-1 h-4 w-4 accent-emerald-600"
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
                  className="whitespace-nowrap rounded-md bg-[var(--text)] px-3.5 py-2 text-xs font-semibold text-[var(--bg)] transition-opacity hover:opacity-90 active:scale-[0.98]"
                >
                  {copy.cookies.acceptAll}
                </button>
                <button
                  type="button"
                  onClick={() => onSave(false)}
                  className="whitespace-nowrap rounded-md border border-[var(--border-strong)] bg-[var(--surface-subtle)] px-3.5 py-2 text-xs font-semibold text-[var(--text)] transition-colors hover:border-[var(--text-muted)] active:scale-[0.98]"
                >
                  {copy.cookies.essentialOnly}
                </button>
                <button
                  type="button"
                  onClick={() => setExpanded(true)}
                  className="ml-auto whitespace-nowrap px-2 py-2 text-xs font-medium text-[var(--text-secondary)] underline-offset-4 hover:text-[var(--text)] hover:underline"
                >
                  {copy.cookies.customize}
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => onSave(preferences)}
                  className="whitespace-nowrap rounded-md bg-[var(--text)] px-3.5 py-2 text-xs font-semibold text-[var(--bg)] transition-opacity hover:opacity-90 active:scale-[0.98]"
                >
                  {copy.cookies.save}
                </button>
                <button
                  type="button"
                  onClick={() => setExpanded(false)}
                  className="whitespace-nowrap rounded-md border border-[var(--border)] px-3 py-2 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text)]"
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
