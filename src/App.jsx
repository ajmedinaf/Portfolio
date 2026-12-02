import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion, useScroll, useSpring } from 'motion/react';
import {
  ArrowUpRight,
  Blueprint,
  CheckCircle,
  DownloadSimple,
  EnvelopeSimple,
  GithubLogo,
  LinkedinLogo,
  ShieldCheck,
  X,
} from '@phosphor-icons/react';
import Navbar from './components/Navbar';
import CookieBanner from './components/CookieBanner';
import PrivacyModal from './components/PrivacyModal';
import { CONTENT, LINKS } from './data/content';
import {
  getPreferenceCookie,
  getStoredConsent,
  saveConsent,
  setPreferenceCookie,
} from './lib/consent';

const EASE = [0.22, 1, 0.36, 1];

export default function App() {
  const [consent, setConsent] = useState(() => getStoredConsent());
  const [showCookieBanner, setShowCookieBanner] = useState(() => getStoredConsent() === null);
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [blueprintOpen, setBlueprintOpen] = useState(false);

  const [lang, setLangState] = useState(() => getPreferenceCookie('lang') || 'en');
  const [theme, setThemeState] = useState(() => getPreferenceCookie('theme') || 'dark');
  const [activeProjectId, setActiveProjectId] = useState('codeguardian');

  const copy = CONTENT[lang];
  const activeProject =
    copy.work.projects.find((item) => item.id === activeProjectId) || copy.work.projects[0];

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 220, damping: 32, restDelta: 0.001 });

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    root.lang = lang;
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', theme === 'dark' ? '#090b0d' : '#f6f7f9');
  }, [theme, lang]);

  useEffect(() => {
    if (!blueprintOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setBlueprintOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [blueprintOpen]);

  const setLang = (nextLang) => {
    setLangState(nextLang);
    setPreferenceCookie('lang', nextLang);
  };

  const setTheme = (nextTheme) => {
    setThemeState(nextTheme);
    setPreferenceCookie('theme', nextTheme);
  };

  const handleSaveConsent = (preferencesEnabled) => {
    const saved = saveConsent(preferencesEnabled);
    setConsent(saved);
    setShowCookieBanner(false);
    if (preferencesEnabled) {
      setPreferenceCookie('lang', lang);
      setPreferenceCookie('theme', theme);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div id="top" className="min-h-[100dvh] bg-[var(--bg)] text-[var(--text)]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-[var(--text)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[var(--bg)]"
        >
          {copy.skip}
        </a>

        {/* GPU-composited scroll progress hairline */}
        <motion.div
          style={{ scaleX }}
          aria-hidden="true"
          className="fixed left-0 right-0 top-0 z-50 h-[2px] origin-left bg-[var(--accent)]"
        />

        <Navbar copy={copy} lang={lang} setLang={setLang} theme={theme} setTheme={setTheme} />

        <main id="main-content">
          {/* ================= HERO ================= */}
          <section className="bg-architectural-grid border-b border-[var(--border)]">
            <div className="mx-auto grid max-w-container grid-cols-1 items-center gap-10 px-5 pb-16 pt-14 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:pb-20 lg:pt-20">
              <motion.div
                initial={{ opacity: 0.01, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, ease: EASE }}
                className="min-w-0 lg:col-span-7"
              >
                <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
                  <span className="h-2 w-2 rounded-full bg-[var(--accent)]" aria-hidden="true" />
                  {copy.hero.eyebrow}
                </div>

                <h1 className="mt-4 break-words text-3xl font-bold leading-[1.08] tracking-tight text-[var(--text)] sm:text-5xl lg:text-[3.35rem]">
                  {copy.hero.title}
                </h1>

                <p className="mt-5 max-w-[56ch] text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
                  {copy.hero.subtitle}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a
                    href={LINKS.cv}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 whitespace-nowrap rounded-md bg-[var(--text)] px-5 py-2.5 text-sm font-semibold text-[var(--bg)] transition-opacity hover:opacity-90 active:scale-[0.98]"
                  >
                    <DownloadSimple size={17} weight="bold" />
                    {copy.hero.primaryCta}
                  </a>
                  <a
                    href={LINKS.email}
                    className="inline-flex items-center gap-2 whitespace-nowrap rounded-md border border-[var(--border-strong)] bg-[var(--surface)] px-5 py-2.5 text-sm font-semibold text-[var(--text)] transition-colors hover:border-[var(--text-muted)] active:scale-[0.98]"
                  >
                    <EnvelopeSimple size={17} weight="regular" />
                    {copy.hero.secondaryCta}
                  </a>
                </div>
              </motion.div>

              {/* Right Engineering Dossier + Portrait */}
              <motion.div
                initial={{ opacity: 0.01, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.32, delay: 0.05, ease: EASE }}
                className="min-w-0 lg:col-span-5"
              >
                <div className="overflow-hidden rounded-lg border border-[var(--border-strong)] bg-[var(--surface)]">
                  <div className="flex items-center justify-between border-b border-[var(--border)] px-4 py-3 font-mono text-[11px] text-[var(--text-muted)]">
                    <span className="font-semibold tracking-wider text-[var(--text)]">
                      {copy.hero.dossierTitle}
                    </span>
                    <span>{copy.hero.dossierStatus}</span>
                  </div>

                  <div className="flex items-center gap-4 border-b border-[var(--border)] p-4 sm:p-5">
                    <img
                      src="/images/portrait.jpg"
                      alt="Alejandro Medina"
                      width="88"
                      height="88"
                      loading="eager"
                      className="h-20 w-20 shrink-0 rounded-lg border border-[var(--border)] object-cover sm:h-[88px] sm:w-[88px]"
                    />
                    <div className="min-w-0">
                      <div className="text-base font-bold tracking-tight text-[var(--text)]">
                        Alejandro Medina
                      </div>
                      <div className="mt-0.5 text-xs text-[var(--text-secondary)]">
                        Software Engineer · M.S. Artificial Intelligence
                      </div>
                      <div className="mt-2.5 flex items-center gap-3">
                        <a
                          href={LINKS.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-mono text-xs text-[var(--text-secondary)] hover:text-[var(--text)]"
                        >
                          <GithubLogo size={15} />
                          GitHub
                        </a>
                        <a
                          href={LINKS.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-mono text-xs text-[var(--text-secondary)] hover:text-[var(--text)]"
                        >
                          <LinkedinLogo size={15} />
                          LinkedIn
                        </a>
                      </div>
                    </div>
                  </div>

                  <dl className="divide-y divide-[var(--border)] px-4 py-1 sm:px-5">
                    {copy.hero.dossierRows.map((row) => (
                      <div
                        key={row.label}
                        className="flex items-baseline justify-between gap-4 py-2.5 text-xs"
                      >
                        <dt className="shrink-0 font-mono text-[var(--text-muted)]">{row.label}</dt>
                        <dd className="text-right font-medium text-[var(--text)]">{row.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </motion.div>
            </div>
          </section>

          {/* ================= VERIFIED METRICS STRIP ================= */}
          <section className="border-b border-[var(--border)] bg-[var(--surface)]/50">
            <div className="mx-auto grid max-w-container grid-cols-1 divide-y divide-[var(--border)] px-5 sm:grid-cols-2 sm:divide-y-0 sm:px-8 lg:grid-cols-4 lg:divide-x">
              {copy.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="py-6 sm:px-5 first:sm:pl-0 last:sm:pr-0"
                >
                  <div className="font-mono text-2xl font-bold tracking-tight text-[var(--text)] tabular-nums">
                    {metric.value}
                  </div>
                  <div className="mt-1 text-sm font-semibold text-[var(--text)]">
                    {metric.href ? (
                      <a
                        href={metric.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 hover:text-[var(--accent)]"
                      >
                        {metric.label}
                        <ArrowUpRight size={14} />
                      </a>
                    ) : (
                      metric.label
                    )}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {metric.detail}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* ================= SELECTED ENGINEERING & RESEARCH ================= */}
          <section id="work" className="scroll-mt-16 border-b border-[var(--border)] py-20 sm:py-24">
            <div className="mx-auto max-w-container px-5 sm:px-8">
              <div className="max-w-2xl">
                <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
                  {copy.work.eyebrow}
                </p>
                <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl">
                  {copy.work.title}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
                  {copy.work.subtitle}
                </p>
              </div>

              <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
                {/* Project Selector Rail */}
                <div className="flex flex-col gap-3 lg:col-span-4" role="tablist" aria-label={copy.work.eyebrow}>
                  {copy.work.projects.map((project) => {
                    const active = project.id === activeProject.id;
                    return (
                      <button
                        key={project.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setActiveProjectId(project.id)}
                        className={`rounded-lg border p-4 text-left transition-colors ${
                          active
                            ? 'border-[var(--accent)] bg-[var(--surface)]'
                            : 'border-[var(--border)] bg-transparent hover:border-[var(--border-strong)] hover:bg-[var(--surface)]/60'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-base font-bold text-[var(--text)]">
                            {project.name}
                          </span>
                          {active && (
                            <span
                              className="h-2 w-2 rounded-full bg-[var(--accent)]"
                              aria-hidden="true"
                            />
                          )}
                        </div>
                        <p className="mt-1 font-mono text-[11px] leading-snug text-[var(--text-muted)]">
                          {project.tag}
                        </p>
                      </button>
                    );
                  })}
                </div>

                {/* Active Project Detail Panel */}
                <div className="lg:col-span-8">
                  <AnimatePresence mode="wait">
                    <motion.article
                      key={activeProject.id + lang}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.22, ease: EASE }}
                      className="rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] p-6 sm:p-8"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <div>
                          <div className="font-mono text-xs text-[var(--accent)]">
                            {activeProject.tag}
                          </div>
                          <h3 className="mt-1 text-2xl font-bold tracking-tight text-[var(--text)]">
                            {activeProject.name}
                          </h3>
                        </div>
                        <a
                          href={activeProject.repo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-md border border-[var(--border-strong)] bg-[var(--surface-subtle)] px-3.5 py-2 text-xs font-semibold text-[var(--text)] transition-colors hover:border-[var(--text-muted)]"
                        >
                          <GithubLogo size={15} />
                          {copy.work.inspectRepo}
                          <ArrowUpRight size={13} />
                        </a>
                      </div>

                      <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                        {activeProject.summary}
                      </p>

                      <ul className="mt-6 space-y-2.5 border-t border-[var(--border)] pt-5">
                        {activeProject.proof.map((line) => (
                          <li
                            key={line}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]"
                          >
                            <CheckCircle
                              size={17}
                              weight="fill"
                              className="mt-0.5 shrink-0 text-[var(--accent)]"
                            />
                            <span>{line}</span>
                          </li>
                        ))}
                      </ul>

                      {activeProject.hasBlueprint && (
                        <div className="mt-6 overflow-hidden rounded-md border border-[var(--border)] bg-white">
                          <button
                            type="button"
                            onClick={() => setBlueprintOpen(true)}
                            className="group relative block w-full text-left"
                          >
                            <img
                              src="/images/codeguardian-architecture.png"
                              alt="CodeGuardian System Architecture — Deterministic Detection, Bounded AI & Sandboxed Verification"
                              className="block h-auto w-full transition-transform duration-300 group-hover:scale-[1.01]"
                              loading="lazy"
                            />
                            <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-md bg-[#090b0d]/90 px-3 py-1.5 font-mono text-[11px] font-semibold text-white">
                              <Blueprint size={14} />
                              {copy.work.viewArchitecture}
                            </span>
                          </button>
                        </div>
                      )}

                      <div className="mt-6 flex flex-wrap gap-2">
                        {activeProject.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded border border-[var(--border)] bg-[var(--surface-subtle)] px-2.5 py-1 font-mono text-xs text-[var(--text-secondary)]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </motion.article>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </section>

          {/* ================= EXPERIENCE & EDUCATION ================= */}
          <section
            id="background"
            className="scroll-mt-16 border-b border-[var(--border)] bg-[var(--surface)]/40 py-20 sm:py-24"
          >
            <div className="mx-auto max-w-container px-5 sm:px-8">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
                {copy.background.eyebrow}
              </p>
              <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl">
                {copy.background.title}
              </h2>

              <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-2">
                <div>
                  <h3 className="border-b border-[var(--border)] pb-3 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                    {copy.background.experienceTitle}
                  </h3>
                  <div className="divide-y divide-[var(--border)]">
                    {copy.background.experience.map((item) => (
                      <motion.div
                        key={item.role + item.period}
                        initial={{ opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.35, ease: EASE }}
                        className="py-6"
                      >
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h4 className="text-base font-bold text-[var(--text)]">{item.role}</h4>
                          <span className="font-mono text-xs text-[var(--text-muted)] tabular-nums">
                            {item.period}
                          </span>
                        </div>
                        <div className="mt-0.5 text-sm font-medium text-[var(--accent)]">
                          {item.org}
                        </div>
                        <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                          {item.summary}
                        </p>
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {item.stack.map((tech) => (
                            <span
                              key={tech}
                              className="rounded border border-[var(--border)] bg-[var(--surface)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-muted)]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="border-b border-[var(--border)] pb-3 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                    {copy.background.educationTitle}
                  </h3>
                  <div className="divide-y divide-[var(--border)]">
                    {copy.background.education.map((item) => (
                      <motion.div
                        key={item.degree}
                        initial={{ opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.35, ease: EASE }}
                        className="py-6"
                      >
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h4 className="text-base font-bold text-[var(--text)]">{item.degree}</h4>
                          <span className="font-mono text-xs text-[var(--text-muted)] tabular-nums">
                            {item.period}
                          </span>
                        </div>
                        <div className="mt-0.5 text-sm text-[var(--text-secondary)]">
                          {item.institution}
                        </div>
                        <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                          {item.note}
                        </p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ================= TECHNICAL STACK ================= */}
          <section id="stack" className="scroll-mt-16 border-b border-[var(--border)] py-20 sm:py-24">
            <div className="mx-auto max-w-container px-5 sm:px-8">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
                {copy.stack.eyebrow}
              </p>
              <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl">
                {copy.stack.title}
              </h2>

              <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
                {copy.stack.groups.map((group, idx) => (
                  <motion.div
                    key={group.title}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.35, delay: idx * 0.05, ease: EASE }}
                    className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6"
                  >
                    <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text)]">
                      {group.title}
                    </h3>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className="rounded border border-[var(--border)] bg-[var(--surface-subtle)] px-2.5 py-1 text-xs font-medium text-[var(--text-secondary)]"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* ================= CONTACT ================= */}
          <section id="contact" className="scroll-mt-16 py-20 sm:py-24">
            <div className="mx-auto max-w-container px-5 sm:px-8">
              <div className="rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] p-8 sm:p-10">
                <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
                  {copy.contact.eyebrow}
                </p>
                <h2 className="mt-2.5 max-w-2xl text-2xl font-bold tracking-tight text-[var(--text)] sm:text-3xl">
                  {copy.contact.title}
                </h2>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                  {copy.contact.subtitle}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a
                    href={LINKS.email}
                    className="inline-flex items-center gap-2 whitespace-nowrap rounded-md bg-[var(--text)] px-5 py-2.5 text-sm font-semibold text-[var(--bg)] transition-opacity hover:opacity-90 active:scale-[0.98]"
                  >
                    <EnvelopeSimple size={17} />
                    {copy.contact.emailCta}
                  </a>
                  <a
                    href={LINKS.cv}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 whitespace-nowrap rounded-md border border-[var(--border-strong)] bg-[var(--surface-subtle)] px-5 py-2.5 text-sm font-semibold text-[var(--text)] transition-colors hover:border-[var(--text-muted)] active:scale-[0.98]"
                  >
                    <DownloadSimple size={17} />
                    {copy.contact.cvCta}
                  </a>
                  <a
                    href={LINKS.resolution}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 whitespace-nowrap px-3 py-2 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text)]"
                  >
                    {copy.contact.resolutionLink}
                    <ArrowUpRight size={15} />
                  </a>
                </div>
              </div>
            </div>
          </section>
        </main>

        {/* ================= FOOTER ================= */}
        <footer className="border-t border-[var(--border)] py-8">
          <div className="mx-auto flex max-w-container flex-col items-start justify-between gap-4 px-5 text-xs text-[var(--text-muted)] sm:flex-row sm:items-center sm:px-8">
            <div className="flex flex-wrap items-center gap-3">
              <span>{copy.footer.copyright}</span>
              <span aria-hidden="true">·</span>
              <a
                href={LINKS.email}
                className="font-mono hover:text-[var(--text)]"
              >
                {LINKS.emailRaw}
              </a>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => setShowCookieBanner(true)}
                className="hover:text-[var(--text)]"
              >
                {copy.footer.cookieSettings}
              </button>
              <button
                type="button"
                onClick={() => setPrivacyOpen(true)}
                className="inline-flex items-center gap-1 hover:text-[var(--text)]"
              >
                <ShieldCheck size={14} className="text-[var(--accent)]" />
                {copy.footer.privacySecurity}
              </button>
              <a
                href={LINKS.securityTxt}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono hover:text-[var(--text)]"
              >
                {copy.footer.securityTxt}
              </a>
            </div>
          </div>
        </footer>

        {/* ================= BLUEPRINT LIGHTBOX ================= */}
        <AnimatePresence>
          {blueprintOpen && (
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="CodeGuardian System Architecture"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setBlueprintOpen(false)}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
            >
              <div
                onClick={(e) => e.stopPropagation()}
                className="relative max-h-[92vh] w-full max-w-6xl overflow-auto rounded-lg border border-white/20 bg-white p-2"
              >
                <button
                  type="button"
                  onClick={() => setBlueprintOpen(false)}
                  aria-label={copy.work.closeModal}
                  className="sticky top-2 float-right z-10 inline-flex h-9 w-9 items-center justify-center rounded-md bg-[#090b0d] text-white"
                >
                  <X size={18} />
                </button>
                <img
                  src="/images/codeguardian-architecture.png"
                  alt="CodeGuardian System Architecture Blueprint"
                  className="block h-auto w-full"
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <CookieBanner
          copy={copy}
          visible={showCookieBanner}
          initialPreferences={Boolean(consent?.preferences)}
          onSave={handleSaveConsent}
        />

        <PrivacyModal copy={copy} open={privacyOpen} onClose={() => setPrivacyOpen(false)} />
      </div>
    </MotionConfig>
  );
}
