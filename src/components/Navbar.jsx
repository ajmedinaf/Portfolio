import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { List, X } from '@phosphor-icons/react';

export default function Navbar({ copy, lang, setLang }) {
  const [open, setOpen] = useState(false);

  const navLinks = [
    { href: '#codeguardian', idx: '/0.1', label: copy.nav.codeguardian },
    { href: '#biprism', idx: '/0.2', label: copy.nav.biprism },
    { href: '#recognition', idx: '/0.3', label: copy.nav.recognition },
    { href: '#experience', idx: '/0.4', label: copy.nav.experience },
    { href: '#capabilities', idx: '/0.5', label: copy.nav.capabilities },
    { href: '#writing', idx: '/0.6', label: copy.nav.writing },
  ];

  return (
    <header className="sticky top-0 z-40 h-16 border-b border-[#DCDDD6] bg-[#F5F5F0]/92 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-container items-center justify-between px-5 sm:px-8">
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 whitespace-nowrap text-sm font-bold tracking-tight text-[#171A1D]"
          aria-label="Alejandro Medina"
        >
          <span className="inline-flex h-7 w-7 items-center justify-center rounded border border-[#171A1D] bg-[#171A1D] font-mono text-[11px] font-bold text-[#F5F5F0]">
            AM
          </span>
          <span>Alejandro Medina</span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-5 lg:flex">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="group inline-flex items-baseline gap-1 whitespace-nowrap text-[13px] font-medium text-[#747B82] transition-colors hover:text-[#171A1D]"
            >
              <span className="font-mono text-[10.5px] text-[#325EBA] opacity-80 group-hover:opacity-100">
                {item.idx}
              </span>
              <span>{item.label}</span>
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href="#contact"
            className="hidden whitespace-nowrap rounded-full border border-[#BFC1B8] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#171A1D] transition-colors hover:border-[#171A1D] sm:inline-flex"
          >
            {copy.nav.contact}
          </a>

          <div
            className="inline-flex rounded-full border border-[#DCDDD6] bg-[#ECECE5] p-0.5 font-mono text-[11px]"
            role="group"
            aria-label="Language"
          >
            {['en', 'es'].map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setLang(code)}
                className={`rounded-full px-2.5 py-1 uppercase transition-colors ${
                  lang === code
                    ? 'bg-[#171A1D] font-semibold text-[#F5F5F0]'
                    : 'text-[#747B82] hover:text-[#171A1D]'
                }`}
                aria-pressed={lang === code}
              >
                {code}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-expanded={open}
            aria-label={open ? copy.nav.close : copy.nav.menu}
            className="inline-flex h-8 w-8 items-center justify-center rounded border border-[#DCDDD6] bg-white text-[#171A1D] lg:hidden"
          >
            {open ? <X size={16} /> : <List size={16} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.16 }}
            aria-label="Mobile"
            className="border-b border-[#DCDDD6] bg-[#F5F5F0] px-5 py-4 lg:hidden"
          >
            <div className="flex flex-col gap-3">
              {navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="inline-flex items-baseline gap-2 py-1 text-base font-medium text-[#171A1D]"
                >
                  <span className="font-mono text-xs text-[#325EBA]">{item.idx}</span>
                  <span>{item.label}</span>
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="inline-flex items-baseline gap-2 py-1 text-base font-semibold text-[#325EBA]"
              >
                <span className="font-mono text-xs">/0.7</span>
                <span>{copy.nav.contact}</span>
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
