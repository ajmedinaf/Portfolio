import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion, useScroll, useSpring } from 'motion/react';
import {
  ArrowDown,
  ArrowUpRight,
  DownloadSimple,
  EnvelopeSimple,
  GithubLogo,
  LinkedinLogo,
  X,
} from '@phosphor-icons/react';
import Navbar from './components/Navbar';
import PipelineScrubber from './components/PipelineScrubber';
import InterpretabilityCanvas from './components/InterpretabilityCanvas';
import PrivacyModal from './components/PrivacyModal';
import { CONTENT, LINKS } from './data/content';
import {
  getPreferenceCookie,
  getStoredConsent,
  saveConsent,
  setPreferenceCookie,
} from './lib/consent';

export default function App() {
  const [consent, setConsent] = useState(() => getStoredConsent());
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [blueprintOpen, setBlueprintOpen] = useState(false);
  const [lang, setLangState] = useState(() => getPreferenceCookie('lang') || 'en');
  const [theme, setThemeState] = useState(() => getPreferenceCookie('theme') || 'dark');

  const copy = CONTENT[lang];

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 220, damping: 34, restDelta: 0.001 });

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    root.lang = lang;
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', theme === 'dark' ? '#0C0E11' : '#F5F5F0');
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
    if (consent?.preferences) setPreferenceCookie('lang', nextLang);
  };

  const setTheme = (nextTheme) => {
    setThemeState(nextTheme);
    if (consent?.preferences) setPreferenceCookie('theme', nextTheme);
  };

  const handleTogglePreferences = (enabled) => {
    const saved = saveConsent(enabled);
    setConsent(saved);
    if (enabled) {
      setPreferenceCookie('lang', lang);
      setPreferenceCookie('theme', theme);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div id="top" className="min-h-[100dvh] bg-[var(--bg)] text-[var(--ink)]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[var(--ink)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[var(--bg)]"
        >
          {copy.skip}
        </a>

        <motion.div
          style={{ scaleX }}
          aria-hidden="true"
          className="fixed left-0 right-0 top-0 z-50 h-[2px] origin-left bg-[var(--accent)]"
        />

        <Navbar copy={copy} lang={lang} setLang={setLang} theme={theme} setTheme={setTheme} />

        <main id="main-content">
          {/* ================= LAYER 1: HERO ================= */}
          <section className="border-b border-[var(--border)]">
            <div className="mx-auto grid max-w-container grid-cols-1 items-center gap-12 px-5 pb-16 pt-12 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:pb-20 lg:pt-16">
              <div className="min-w-0 lg:col-span-7">
                <p className="text-sm font-medium text-[var(--accent)]">{copy.hero.eyebrow}</p>

                <h1 className="mt-4 break-words text-4xl leading-[1.06] tracking-tight text-[var(--ink)] sm:text-5xl lg:text-[3.75rem]">
                  <span className="font-bold tracking-tight">{copy.hero.lead}</span>{' '}
                  <span className="font-editorial font-normal">{copy.hero.statement}</span>
                </h1>

                <p className="mt-5 max-w-[46ch] text-lg leading-relaxed text-[var(--ink-secondary)]">
                  {copy.hero.subtitle}
                </p>

                <ul
                  className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[var(--ink-secondary)]"
                  aria-label="Focus areas"
                >
                  {copy.hero.focusAreas.map((area) => (
                    <li key={area} className="inline-flex items-center gap-2">
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
                        aria-hidden="true"
                      />
                      <span className="font-medium text-[var(--ink)]">{area}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-wrap items-center gap-x-2.5 gap-y-2">
                  <a
                    href="#work"
                    className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-full bg-[var(--ink)] px-5 text-sm font-semibold text-[var(--bg)] transition-opacity hover:opacity-90 active:scale-[0.98]"
                  >
                    <ArrowDown size={15} weight="bold" />
                    {copy.hero.primaryCta}
                  </a>
                  <a
                    href={LINKS.cv}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-5 text-sm font-semibold text-[var(--ink)] transition-colors hover:border-[var(--ink)] active:scale-[0.98]"
                  >
                    <DownloadSimple size={15} />
                    {copy.hero.cvCta}
                  </a>
                  <a
                    href={LINKS.email}
                    className="inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap px-2.5 text-sm font-semibold text-[var(--accent)] underline-offset-4 hover:underline"
                  >
                    <EnvelopeSimple size={16} />
                    {copy.hero.emailCta}
                  </a>
                  <a
                    href={LINKS.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap px-2 text-sm font-medium text-[var(--ink-secondary)] hover:text-[var(--ink)]"
                  >
                    <GithubLogo size={16} />
                    GitHub
                  </a>
                  <a
                    href={LINKS.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap px-2 text-sm font-medium text-[var(--ink-secondary)] hover:text-[var(--ink)]"
                  >
                    <LinkedinLogo size={16} />
                    LinkedIn
                  </a>
                </div>
              </div>

              <div className="min-w-0 lg:col-span-5">
                <div className="mx-auto max-w-[380px] overflow-hidden rounded-md border border-[var(--border)] bg-[var(--surface)] lg:ml-auto lg:mr-0">
                  <img
                    src="/images/portrait.jpg"
                    alt={copy.hero.portraitAlt}
                    width="380"
                    height="420"
                    loading="eager"
                    className="block aspect-[4/4.35] w-full object-cover object-[center_22%] dark:brightness-[0.86] dark:contrast-[1.06]"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* ================= LAYER 2: SELECTED ACHIEVEMENTS ================= */}
          <section
            aria-labelledby="achievements-heading"
            className="border-b border-[var(--border)] bg-[var(--surface)] py-12"
          >
            <div className="mx-auto max-w-container px-5 sm:px-8">
              <h2
                id="achievements-heading"
                className="text-sm font-semibold text-[var(--accent)]"
              >
                {copy.achievements.heading}
              </h2>

              <div className="mt-6 grid grid-cols-1 divide-y divide-[var(--border)] md:grid-cols-3 md:divide-x md:divide-y-0">
                {copy.achievements.items.map((item) => (
                  <div
                    key={item.title}
                    className="py-5 first:pt-0 last:pb-0 md:px-6 md:py-0 first:md:pl-0 last:md:pr-0"
                  >
                    <h3 className="text-base font-semibold text-[var(--ink)]">{item.title}</h3>
                    <div className="mt-1 text-xs font-medium text-[var(--accent)]">
                      {item.subtitle}
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {item.detail}
                    </p>
                    {item.href && (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex min-h-[36px] items-center gap-1 text-xs font-semibold text-[var(--ink)] underline-offset-4 hover:text-[var(--accent)] hover:underline"
                      >
                        {item.linkLabel}
                        <ArrowUpRight size={13} />
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ================= LAYER 3: SELECTED ENGINEERING & RESEARCH ================= */}
          <section id="work" className="scroll-mt-16 border-b border-[var(--border)] py-16 sm:py-20">
            <div className="mx-auto max-w-container px-5 sm:px-8">
              <div className="max-w-2xl">
                <h2 className="text-3xl font-bold tracking-tight text-[var(--ink)] sm:text-4xl">
                  {copy.overview.heading}
                </h2>
                <p className="mt-2.5 text-base leading-relaxed text-[var(--ink-secondary)]">
                  {copy.overview.subtitle}
                </p>
              </div>

              <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
                {copy.overview.cards.map((card) => (
                  <article
                    key={card.id}
                    className="flex flex-col justify-between border-t border-[var(--border-strong)] pt-6"
                  >
                    <div>
                      <div className="text-xs font-medium text-[var(--accent)]">{card.status}</div>
                      <h3 className="mt-2 text-2xl font-bold tracking-tight text-[var(--ink)]">
                        {card.name}
                      </h3>
                      <div className="mt-0.5 font-editorial text-base text-[var(--ink-secondary)]">
                        {card.focus}
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
                        {card.summary}
                      </p>
                    </div>
                    <div className="mt-5 flex items-center gap-5 text-sm font-semibold">
                      <a
                        href={card.jumpHref}
                        className="inline-flex min-h-[44px] items-center gap-1 text-[var(--ink)] hover:text-[var(--accent)]"
                      >
                        {card.jumpLabel}
                        <ArrowDown size={14} />
                      </a>
                      <a
                        href={card.repoHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center gap-1 text-[var(--ink-secondary)] hover:text-[var(--ink)]"
                      >
                        {card.repoLabel}
                        <ArrowUpRight size={14} />
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* ================= CODEGUARDIAN CASE STUDY ================= */}
          <section
            id="codeguardian"
            className="scroll-mt-16 border-b border-[var(--border)] bg-[var(--surface)] py-20 sm:py-24"
          >
            <div className="mx-auto max-w-container px-5 sm:px-8">
              <div className="flex flex-wrap items-end justify-between gap-6">
                <div className="max-w-2xl">
                  <p className="text-sm font-medium text-[var(--accent)]">
                    {copy.codeguardian.eyebrow}
                  </p>
                  <h2 className="mt-2 text-3xl font-bold tracking-tight text-[var(--ink)] sm:text-4xl">
                    {copy.codeguardian.title}
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-[var(--ink-secondary)]">
                    {copy.codeguardian.problem}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setBlueprintOpen(true)}
                    className="inline-flex min-h-[44px] items-center whitespace-nowrap rounded-full border border-[var(--border-strong)] bg-[var(--bg)] px-4 text-xs font-semibold text-[var(--ink)] transition-colors hover:border-[var(--ink)] active:scale-[0.98]"
                  >
                    {copy.codeguardian.openBlueprint}
                  </button>
                  <a
                    href={LINKS.codeguardian}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap rounded-full bg-[var(--ink)] px-5 text-xs font-semibold text-[var(--bg)] transition-opacity hover:opacity-90 active:scale-[0.98]"
                  >
                    {copy.codeguardian.inspectRepo}
                    <ArrowUpRight size={14} />
                  </a>
                </div>
              </div>

              <div className="mt-10 grid grid-cols-1 divide-y divide-[var(--border)] border-y border-[var(--border)] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                {copy.codeguardian.highlights.map((h) => (
                  <div key={h.label} className="py-5 sm:px-6 first:sm:pl-0 last:sm:pr-0">
                    <div className="font-mono text-xl font-bold text-[var(--ink)] tabular-nums">
                      {h.value}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
                      {h.label}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-12">
                <PipelineScrubber
                  stages={copy.codeguardian.stages}
                  labels={copy.codeguardian.labels}
                  theme={theme}
                />
              </div>

              {/* Recorded evidence table */}
              <div className="mt-14 border-t border-[var(--border)] pt-8">
                <h3 className="text-lg font-semibold text-[var(--ink)]">
                  {copy.codeguardian.evidenceTitle}
                </h3>
                <p className="mt-1 max-w-3xl text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {copy.codeguardian.evidenceNote}
                </p>

                <div className="mt-6 divide-y divide-[var(--border)] border-y border-[var(--border)]">
                  {copy.codeguardian.evidenceRows.map((row) => (
                    <div
                      key={row.run}
                      className="grid grid-cols-1 gap-2 py-4 text-sm md:grid-cols-12 md:gap-6"
                    >
                      <div className="font-mono text-xs font-semibold text-[var(--accent)] md:col-span-3">
                        {row.run}
                      </div>
                      <div className="text-[var(--ink)] md:col-span-5">{row.observation}</div>
                      <div className="text-[var(--ink-secondary)] md:col-span-4">
                        {row.takeaway}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <h3 className="text-sm font-semibold text-[var(--ink)]">
                    {copy.codeguardian.tradeoffsTitle}
                  </h3>
                  <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {copy.codeguardian.tradeoffs.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div
                  style={{ backgroundColor: 'var(--code-bg)', color: 'var(--code-ink)' }}
                  className="flex flex-col justify-between rounded-md border border-[var(--border)] p-5 lg:col-span-5"
                >
                  <div>
                    <div className="font-mono text-xs font-semibold text-[var(--accent)]">
                      {copy.codeguardian.reproTitle}
                    </div>
                    <pre className="mt-3 overflow-x-auto font-mono text-xs leading-relaxed">
                      <code>{copy.codeguardian.reproCmd}</code>
                    </pre>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-4 border-t border-white/10 pt-3 font-mono text-xs">
                    <a
                      href={LINKS.codeguardianApache}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[var(--accent)] hover:underline"
                    >
                      Apache evidence <ArrowUpRight size={13} />
                    </a>
                    <a
                      href={LINKS.codeguardianQuickstart}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 opacity-80 hover:opacity-100 hover:underline"
                    >
                      Quickstart <ArrowUpRight size={13} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ================= BIPRISM RESEARCH ================= */}
          <section id="biprism" className="scroll-mt-16 border-b border-[var(--border)] py-20 sm:py-24">
            <div className="mx-auto max-w-container px-5 sm:px-8">
              <div className="flex flex-wrap items-end justify-between gap-6">
                <div className="max-w-2xl">
                  <p className="text-sm font-medium text-[var(--accent)]">{copy.biprism.eyebrow}</p>
                  <h2 className="mt-2 text-3xl font-bold tracking-tight text-[var(--ink)] sm:text-4xl">
                    {copy.biprism.title}
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-[var(--ink-secondary)]">
                    {copy.biprism.summary}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={LINKS.biprismRepro}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1 whitespace-nowrap rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-4 text-xs font-semibold text-[var(--ink)] hover:border-[var(--ink)]"
                  >
                    {copy.biprism.reproLink}
                    <ArrowUpRight size={13} />
                  </a>
                  <a
                    href={LINKS.biprism}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap rounded-full bg-[var(--ink)] px-5 text-xs font-semibold text-[var(--bg)]"
                  >
                    {copy.biprism.inspectRepo}
                    <ArrowUpRight size={14} />
                  </a>
                </div>
              </div>

              <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
                <div className="space-y-6 lg:col-span-5">
                  {copy.biprism.statusColumns.map((col) => (
                    <div key={col.label} className="border-t border-[var(--border)] pt-4">
                      <h3
                        className={`text-xs font-semibold ${
                          col.tone === 'accent' ? 'text-[var(--accent)]' : 'text-[var(--ink-secondary)]'
                        }`}
                      >
                        {col.label}
                      </h3>
                      <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                        {col.items.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <span
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--ink-secondary)]"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}

                  <div className="border-t border-[var(--accent)]/40 pt-4">
                    <h3 className="text-xs font-semibold text-[var(--accent)]">
                      {copy.biprism.hypothesisLabel}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--ink)]">
                      {copy.biprism.hypothesisBody}
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <InterpretabilityCanvas copy={copy.biprism.heatmap} theme={theme} />
                </div>
              </div>
            </div>
          </section>

          {/* ================= EXPERIENCE & EDUCATION ================= */}
          <section
            id="experience"
            className="scroll-mt-16 border-b border-[var(--border)] bg-[var(--surface)] py-20 sm:py-24"
          >
            <div className="mx-auto max-w-container px-5 sm:px-8">
              <h2 className="text-3xl font-bold tracking-tight text-[var(--ink)] sm:text-4xl">
                {copy.experience.heading}
              </h2>

              <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-2">
                <div>
                  <h3 className="border-b border-[var(--border-strong)] pb-2.5 text-sm font-semibold text-[var(--ink)]">
                    {copy.experience.expHeading}
                  </h3>
                  <div className="divide-y divide-[var(--border)]">
                    {copy.experience.roles.map((item) => (
                      <div key={item.role + item.period} className="py-6">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h4 className="text-base font-semibold text-[var(--ink)]">{item.role}</h4>
                          <span className="font-mono text-xs text-[var(--ink-secondary)] tabular-nums">
                            {item.period}
                          </span>
                        </div>
                        <div className="mt-0.5 text-sm font-medium text-[var(--accent)]">
                          {item.org}
                        </div>
                        <dl className="mt-3 space-y-2 text-sm leading-relaxed">
                          {item.par.map((p) => (
                            <div key={p.k}>
                              <dt className="inline font-semibold text-[var(--ink)]">{p.k}: </dt>
                              <dd className="inline text-[var(--ink-secondary)]">{p.v}</dd>
                            </div>
                          ))}
                        </dl>
                        <p className="mt-3 font-mono text-xs text-[var(--ink-secondary)]">
                          {item.stack.join(' · ')}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="border-b border-[var(--border-strong)] pb-2.5 text-sm font-semibold text-[var(--ink)]">
                    {copy.experience.eduHeading}
                  </h3>
                  <div className="divide-y divide-[var(--border)]">
                    {copy.experience.education.map((item) => (
                      <div key={item.degree} className="py-6">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h4 className="text-base font-semibold text-[var(--ink)]">
                            {item.degree}
                          </h4>
                          <span className="font-mono text-xs text-[var(--ink-secondary)] tabular-nums">
                            {item.period}
                          </span>
                        </div>
                        <div className="mt-0.5 text-sm text-[var(--ink)]">{item.institution}</div>
                        <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                          {item.note}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ================= TECHNICAL CAPABILITIES ================= */}
          <section
            id="capabilities"
            className="scroll-mt-16 border-b border-[var(--border)] py-20 sm:py-24"
          >
            <div className="mx-auto max-w-container px-5 sm:px-8">
              <div className="max-w-2xl">
                <h2 className="text-3xl font-bold tracking-tight text-[var(--ink)] sm:text-4xl">
                  {copy.capabilities.heading}
                </h2>
                <p className="mt-2.5 text-base leading-relaxed text-[var(--ink-secondary)]">
                  {copy.capabilities.subtitle}
                </p>
              </div>

              <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
                {copy.capabilities.tiers.map((tier) => (
                  <div key={tier.title} className="border-t border-[var(--border-strong)] pt-5">
                    <h3 className="text-base font-semibold text-[var(--ink)]">{tier.title}</h3>
                    <p className="mt-1 text-xs text-[var(--ink-secondary)]">{tier.basis}</p>
                    <p className="mt-3.5 text-sm leading-relaxed text-[var(--ink)]">
                      {tier.items.join(' · ')}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ================= TECHNICAL REPORTS & NOTES ================= */}
          <section
            id="writing"
            className="scroll-mt-16 border-b border-[var(--border)] bg-[var(--surface)] py-20 sm:py-24"
          >
            <div className="mx-auto max-w-container px-5 sm:px-8">
              <div className="max-w-2xl">
                <h2 className="text-3xl font-bold tracking-tight text-[var(--ink)] sm:text-4xl">
                  {copy.writing.heading}
                </h2>
                <p className="mt-2.5 text-base leading-relaxed text-[var(--ink-secondary)]">
                  {copy.writing.subtitle}
                </p>
              </div>

              <div className="mt-10 divide-y divide-[var(--border)] border-y border-[var(--border)]">
                {copy.writing.items.map((doc) => (
                  <article
                    key={doc.title}
                    className="grid grid-cols-1 gap-3 py-6 md:grid-cols-12 md:items-baseline md:gap-6"
                  >
                    <div
                      className={`text-xs font-medium md:col-span-3 ${
                        doc.href ? 'text-[var(--accent)]' : 'text-[var(--ink-secondary)]'
                      }`}
                    >
                      {doc.status}
                    </div>
                    <div className="md:col-span-7">
                      <h3 className="text-base font-semibold text-[var(--ink)]">{doc.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-[var(--ink-secondary)]">
                        {doc.summary}
                      </p>
                    </div>
                    <div className="md:col-span-2 md:text-right">
                      {doc.href && (
                        <a
                          href={doc.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[36px] items-center gap-1 text-xs font-semibold text-[var(--ink)] underline-offset-4 hover:text-[var(--accent)] hover:underline"
                        >
                          {doc.cta}
                          <ArrowUpRight size={13} />
                        </a>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* ================= CONTACT ================= */}
          <section id="contact" className="scroll-mt-16 py-20 sm:py-24">
            <div className="mx-auto max-w-container px-5 sm:px-8">
              <p className="text-sm font-medium text-[var(--accent)]">{copy.contact.heading}</p>
              <h2 className="mt-2 max-w-2xl text-3xl font-bold tracking-tight text-[var(--ink)] sm:text-4xl">
                {copy.contact.lead}
              </h2>
              <p className="mt-3 max-w-xl text-base leading-relaxed text-[var(--ink-secondary)]">
                {copy.contact.detail}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={LINKS.email}
                  className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-full bg-[var(--ink)] px-5 text-sm font-semibold text-[var(--bg)] transition-opacity hover:opacity-90"
                >
                  <EnvelopeSimple size={16} />
                  {copy.contact.emailCta}
                </a>
                <a
                  href={LINKS.cv}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-5 text-sm font-semibold text-[var(--ink)] transition-colors hover:border-[var(--ink)]"
                >
                  <DownloadSimple size={16} />
                  {copy.contact.cvCta}
                </a>
                <a
                  href={LINKS.resolution}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1 whitespace-nowrap px-3 text-sm font-medium text-[var(--ink-secondary)] hover:text-[var(--ink)]"
                >
                  {copy.contact.resolutionLink}
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </div>
          </section>
        </main>

        {/* ================= FOOTER ================= */}
        <footer className="border-t border-[var(--border)] py-8 text-xs text-[var(--ink-secondary)]">
          <div className="mx-auto flex max-w-container flex-col items-start justify-between gap-4 px-5 sm:flex-row sm:items-center sm:px-8">
            <div className="flex flex-wrap items-center gap-3">
              <span>{copy.footer.copyright}</span>
              <span aria-hidden="true">·</span>
              <a href={LINKS.email} className="font-mono hover:text-[var(--ink)]">
                {LINKS.emailRaw}
              </a>
            </div>
            <div className="flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => setPrivacyOpen(true)}
                className="min-h-[36px] hover:text-[var(--ink)]"
              >
                {copy.footer.privacySecurity}
              </button>
              <a
                href={LINKS.securityTxt}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[36px] items-center font-mono hover:text-[var(--ink)]"
              >
                {copy.footer.securityTxt}
              </a>
            </div>
          </div>
        </footer>

        {/* ================= FULL BLUEPRINT LIGHTBOX ================= */}
        <AnimatePresence>
          {blueprintOpen && (
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="CodeGuardian architecture blueprint"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setBlueprintOpen(false)}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
            >
              <div
                onClick={(e) => e.stopPropagation()}
                className="relative max-h-[92vh] w-full max-w-6xl overflow-auto rounded-md border border-[var(--border-strong)] bg-white p-2"
              >
                <button
                  type="button"
                  onClick={() => setBlueprintOpen(false)}
                  aria-label={copy.codeguardian.closeBlueprint}
                  className="sticky top-2 float-right z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#171A1D] text-white"
                >
                  <X size={18} />
                </button>
                <img
                  src="/images/codeguardian-architecture.png"
                  alt="CodeGuardian system architecture blueprint"
                  className="block h-auto w-full"
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <PrivacyModal
          copy={copy}
          open={privacyOpen}
          preferencesEnabled={Boolean(consent?.preferences)}
          onTogglePreferences={handleTogglePreferences}
          onClose={() => setPrivacyOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
