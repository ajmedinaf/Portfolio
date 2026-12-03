import { useEffect, useState } from 'react';
import { AnimatePresence, m } from 'motion/react';
import { List, Moon, Sun, X } from '@phosphor-icons/react';
import { LINKS } from '../data/content';

const SECTION_MAP = {
  work: '#work',
  codeguardian: '#work',
  biprism: '#work',
  experience: '#experience',
  capabilities: '#capabilities',
  writing: '#writing',
  contact: '#contact',
};

export default function Navbar({ copy, lang, setLang, theme, setTheme }) {
  const [open, setOpen] = useState(false);
  const [activeHref, setActiveHref] = useState('');

  useEffect(() => {
    const ids = Object.keys(SECTION_MAP);
    const elements = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (!elements.length || typeof IntersectionObserver === 'undefined') return undefined;

    let scrollRaf = 0;
    const syncEdgeState = () => {
      if (scrollRaf) return;
      scrollRaf = window.requestAnimationFrame(() => {
        scrollRaf = 0;
        if (window.scrollY < 180) {
          setActiveHref((prev) => (prev === '' ? prev : ''));
        } else if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 80) {
          setActiveHref((prev) => (prev === '#contact' ? prev : '#contact'));
        }
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (window.scrollY < 180) {
          setActiveHref('');
          return;
        }
        if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 80) {
          setActiveHref('#contact');
          return;
        }
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveHref(SECTION_MAP[visible[0].target.id] || '');
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.25, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    window.addEventListener('scroll', syncEdgeState, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', syncEdgeState);
      if (scrollRaf) window.cancelAnimationFrame(scrollRaf);
    };
  }, []);

  const navLinks = [
    { href: '#work', label: copy.nav.projects },
    { href: '#experience', label: copy.nav.experience },
    { href: '#capabilities', label: copy.nav.skills },
    { href: '#writing', label: copy.nav.writing },
  ];

  return (
    <header
      style={{ backgroundColor: 'var(--header-bg)' }}
      className="sticky top-0 z-40 h-16 border-b border-[var(--border)] backdrop-blur-sm transition-colors duration-200 sm:backdrop-blur-md"
    >
      <div className="section-shell flex h-full items-center justify-between">
        <a
          href="#top"
          className="inline-flex min-h-[44px] items-center gap-2.5 whitespace-nowrap text-sm font-semibold tracking-tight text-[var(--ink)]"
        >
          <span aria-hidden="true" className="hidden h-7 w-7 items-center justify-center rounded border border-[var(--border-strong)] bg-[var(--surface)] font-mono text-xs font-bold text-[var(--ink)] sm:inline-flex">
            AM
          </span>
          <span>Alejandro Medina</span>
        </a>

        <nav aria-label={copy.nav.primaryAria} className="hidden items-center gap-7 lg:flex">
          {navLinks.map((item) => {
            const isActive = activeHref === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'location' : undefined}
                className={`relative inline-flex min-h-[44px] items-center whitespace-nowrap text-sm font-medium transition-colors ${
                  isActive ? 'text-[var(--ink)]' : 'text-[var(--ink-secondary)] hover:text-[var(--ink)]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute bottom-2 left-0 right-0 h-[1.5px] origin-center rounded-full bg-[var(--accent)] transition-all duration-200 ${
                    isActive ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <a
            href={LINKS.cv}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center whitespace-nowrap rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-3 text-xs font-semibold text-[var(--ink)] transition-colors hover:border-[var(--ink)] sm:hidden"
          >
            CV
          </a>

          <a
            href="#contact"
            className={`hidden min-h-[40px] items-center whitespace-nowrap rounded-full border px-4 text-xs font-semibold transition-colors sm:inline-flex ${
              activeHref === '#contact'
                ? 'border-[var(--ink)] bg-[var(--ink)] text-[var(--bg)]'
                : 'border-[var(--border-strong)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--ink)]'
            }`}
          >
            {copy.nav.contact}
          </a>

          <div
            className="inline-flex rounded-full border border-[var(--border)] bg-[var(--surface-subtle)] p-0.5 font-mono text-xs"
            role="group"
            aria-label={copy.nav.languageAria}
          >
            {['en', 'es'].map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setLang(code)}
                className={`relative min-h-[36px] min-w-[36px] rounded-full px-2.5 uppercase transition-colors before:absolute before:-inset-x-1 before:-inset-y-1.5 before:content-[''] ${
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
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink)] active:scale-[0.97]"
          >
            {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          </button>

          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-expanded={open}
            aria-label={open ? copy.nav.close : copy.nav.menu}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] lg:hidden"
          >
            {open ? <X size={18} /> : <List size={18} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <m.nav
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            aria-label={copy.nav.mobileAria}
            className="border-b border-[var(--border)] bg-[var(--surface)] px-5 py-4 lg:hidden"
          >
            <div className="flex flex-col gap-1">
              {navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`flex min-h-[44px] items-center text-base font-medium ${
                    activeHref === item.href ? 'text-[var(--accent)]' : 'text-[var(--ink)]'
                  }`}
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
          </m.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
