import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { List, Moon, Sun, X } from '@phosphor-icons/react';

export default function Navbar({ copy, lang, setLang, theme, setTheme }) {
  const [open, setOpen] = useState(false);

  const navLinks = [
    { href: '#work', label: copy.nav.work },
    { href: '#codeguardian', label: copy.nav.codeguardian },
    { href: '#biprism', label: copy.nav.biprism },
    { href: '#experience', label: copy.nav.experience },
    { href: '#capabilities', label: copy.nav.capabilities },
    { href: '#writing', label: copy.nav.writing },
  ];

  return (
    <header
      style={{ backgroundColor: 'var(--header-bg)' }}
      className="sticky top-0 z-40 h-16 border-b border-[var(--border)] backdrop-blur-md"
    >
      <div className="mx-auto flex h-full max-w-container items-center justify-between px-5 sm:px-8">
        <a
          href="#top"
          className="inline-flex min-h-[44px] items-center gap-2.5 whitespace-nowrap text-sm font-semibold tracking-tight text-[var(--ink)]"
          aria-label="Alejandro Medina"
        >
          <span className="inline-flex h-7 w-7 items-center justify-center rounded border border-[var(--border-strong)] bg-[var(--surface)] font-mono text-[11px] font-bold text-[var(--ink)]">
            AM
          </span>
          <span>Alejandro Medina</span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-6 lg:flex">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="inline-flex min-h-[44px] items-center whitespace-nowrap text-sm font-medium text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink)]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#contact"
            className="hidden min-h-[36px] items-center whitespace-nowrap rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-3.5 text-xs font-semibold text-[var(--ink)] transition-colors hover:border-[var(--ink)] sm:inline-flex"
          >
            {copy.nav.contact}
          </a>

          <div
            className="inline-flex rounded-full border border-[var(--border)] bg-[var(--surface-subtle)] p-0.5 font-mono text-[11px]"
            role="group"
            aria-label="Language"
          >
            {['en', 'es'].map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setLang(code)}
                className={`min-h-[32px] min-w-[34px] rounded-full px-2.5 uppercase transition-colors ${
                  lang === code
                    ? 'bg-[var(--ink)] font-semibold text-[var(--bg)]'
                    : 'text-[var(--ink-secondary)] hover:text-[var(--ink)]'
                }`}
                aria-pressed={lang === code}
              >
                {code}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            aria-label={theme === 'dark' ? copy.nav.switchLight : copy.nav.switchDark}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink)] active:scale-[0.97]"
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-expanded={open}
            aria-label={open ? copy.nav.close : copy.nav.menu}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] lg:hidden"
          >
            {open ? <X size={17} /> : <List size={17} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16 }}
            aria-label="Mobile"
            className="border-b border-[var(--border)] bg-[var(--surface)] px-5 py-4 lg:hidden"
          >
            <div className="flex flex-col gap-1">
              {navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-[44px] items-center text-base font-medium text-[var(--ink)]"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="flex min-h-[44px] items-center text-base font-semibold text-[var(--accent)]"
              >
                {copy.nav.contact}
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
