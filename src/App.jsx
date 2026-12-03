import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  LazyMotion,
  MotionConfig,
  domAnimation,
  m,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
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
import PapersSection from './components/PapersSection';
import Reveal from './components/Reveal';
import StickySection from './components/StickySection';
import { CONTENT, LINKS } from './data/content';

const PrivacyModal = lazy(() => import('./components/PrivacyModal'));
import {
  getPreferenceCookie,
  getStoredConsent,
  saveConsent,
  setPreferenceCookie,
} from './lib/consent';
import { initSectionScroll } from './lib/sectionScroll';

// /es/ is the Spanish entry (static page generated at build). The path wins over the stored preference.
const langFromPath = () =>
  typeof window !== 'undefined' && /^\/es\/?$/.test(window.location.pathname) ? 'es' : null;

const heroEnter = { initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 } };

export default function App({ skipIntro = false }) {
  const [consent, setConsent] = useState(() => getStoredConsent());
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [blueprintOpen, setBlueprintOpen] = useState(false);
  const [lang, setLangState] = useState(() => langFromPath() || getPreferenceCookie('lang') || 'en');
  const [theme, setThemeState] = useState(() => getPreferenceCookie('theme') || 'dark');

  const copy = CONTENT[lang];

  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 220, damping: 34, restDelta: 0.001 });
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const portraitY = useTransform(heroScroll, [0, 1], [0, 22]);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    root.lang = lang;
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', theme === 'dark' ? '#0C0E11' : '#F5F5F0');
  }, [theme, lang]);

  useEffect(() => {
    return initSectionScroll({ disabled: blueprintOpen || privacyOpen });
  }, [blueprintOpen, privacyOpen]);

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
    // Keep the URL in step with the language so /es/ and / stay the indexable entries.
    const target = nextLang === 'es' ? '/es/' : '/';
    if (window.location.pathname !== target) {
      window.history.replaceState(window.history.state, '', `${target}${window.location.search}${window.location.hash}`);
    }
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
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <div id="top" className="min-h-[100dvh] bg-[var(--bg)] text-[var(--ink)]">
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[var(--ink)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[var(--bg)]"
          >
            {copy.skip}
          </a>

          <m.div
            style={{ scaleX }}
            aria-hidden="true"
            className="fixed left-0 right-0 top-0 z-50 h-[2px] origin-left bg-[var(--accent)]"
          />

        <Navbar copy={copy} lang={lang} setLang={setLang} theme={theme} setTheme={setTheme} />

        <main id="main-content">
          {/* ================= OPENING FOLD: HERO + SELECTED ACHIEVEMENTS ================= */}
          <StickySection zIndex={10} surface="bg" className="!border-b-0">
            <div className="flex min-h-[calc(100dvh-4rem)] flex-col">
              {/* ================= LAYER 1: HERO ================= */}
              <div
                ref={heroRef}
                className="flex flex-1 items-center py-8 sm:py-12 lg:py-14"
              >
                <div className="section-shell grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
              <m.div
                {...(skipIntro ? { initial: false, animate: { opacity: 1, y: 0 } } : heroEnter)}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="min-w-0 lg:col-span-7"
              >
                <p className="text-sm font-medium text-[var(--accent)]">{copy.hero.eyebrow}</p>

                <h1 className="mt-4 break-words text-[clamp(2.35rem,4.4vw,4.35rem)] leading-[1.05] tracking-tight text-[var(--ink)]">
                  <span className="font-bold tracking-tight">{copy.hero.lead}</span>{' '}
                  <span className="font-editorial font-normal">{copy.hero.statement}</span>
                </h1>

                <p className="mt-5 max-w-[46ch] text-[clamp(1.05rem,1.35vw,1.25rem)] leading-relaxed text-[var(--ink-secondary)]">
                  {copy.hero.subtitle}
                </p>

                <ul
                  className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[var(--ink-secondary)]"
                  aria-label={copy.hero.focusAria}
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
              </m.div>

              <m.div
                style={{ y: portraitY }}
                {...(skipIntro
                  ? { initial: false, animate: { opacity: 1, scale: 1 } }
                  : { initial: { opacity: 0, scale: 0.985 }, animate: { opacity: 1, scale: 1 } })}
                transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="min-w-0 lg:col-span-5"
              >
                <div className="mx-auto max-w-[380px] overflow-hidden rounded-md border border-[var(--border)] bg-[var(--surface)] lg:ml-auto lg:mr-0 xl:max-w-[430px]">
                  <picture>
                    <source srcSet="/images/portrait.webp" type="image/webp" />
                    <img
                      src="/images/portrait.jpg"
                      alt={copy.hero.portraitAlt}
                      width="430"
                      height="468"
                      loading="eager"
                      decoding="async"
                      fetchPriority="high"
                      className="block aspect-[4/4.35] w-full object-cover object-[center_22%] dark:brightness-[0.86] dark:contrast-[1.06]"
                    />
                  </picture>
                </div>
              </m.div>
            </div>
            </div>

            {/* ================= LAYER 2: SELECTED ACHIEVEMENTS ================= */}
            <div
              aria-labelledby="achievements-heading"
              className="shrink-0 border-y border-[var(--border)] bg-[var(--surface)] py-7 sm:py-9"
            >
              <div className="section-shell">
                <Reveal>
                  <h2
                    id="achievements-heading"
                    className="text-sm font-semibold text-[var(--accent)]"
                  >
                    {copy.achievements.heading}
                  </h2>
                </Reveal>

                <div className="mt-5 grid grid-cols-1 divide-y divide-[var(--border)] md:grid-cols-3 md:divide-x md:divide-y-0">
                  {copy.achievements.items.map((item, idx) => (
                    <Reveal
                      key={idx}
                      delay={idx * 0.08}
                      y={14}
                      className="py-4 first:pt-0 last:pb-0 md:px-6 md:py-0 first:md:pl-0 last:md:pr-0"
                    >
                      <h3 className="text-base font-semibold text-[var(--ink)]">{item.title}</h3>
                      <div className="mt-1 text-xs font-medium text-[var(--accent)]">
                        {item.subtitle}
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                        {item.detail}
                      </p>
                      {item.href && (
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-1 inline-flex min-h-[44px] items-center gap-1 text-xs font-semibold text-[var(--ink)] underline-offset-4 hover:text-[var(--accent)] hover:underline"
                        >
                          {item.linkLabel}
                          <ArrowUpRight size={13} />
                        </a>
                      )}
                    </Reveal>
                  ))}
                </div>
              </div>
            </div>
          </div>
          </StickySection>

          {/* ================= LAYER 3: SELECTED ENGINEERING & RESEARCH ================= */}
          <StickySection id="work" zIndex={11} surface="bg" className="section-band">
            <div className="section-shell">
              <Reveal className="max-w-2xl">
                <h2 className="text-[clamp(1.85rem,2.8vw,2.65rem)] font-bold tracking-tight text-[var(--ink)]">
                  {copy.overview.heading}
                </h2>
                <p className="mt-2.5 text-base leading-relaxed text-[var(--ink-secondary)]">
                  {copy.overview.subtitle}
                </p>
              </Reveal>

              <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
                {copy.overview.cards.map((card, idx) => (
                  <Reveal key={card.id} delay={idx * 0.09} y={16} className="h-full">
                    <article className="flex h-full flex-col justify-between border-t border-[var(--border-strong)] pt-6">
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
                  </Reveal>
                ))}
              </div>
            </div>
          </StickySection>

          {/* ================= CODEGUARDIAN CASE STUDY ================= */}
          <StickySection id="codeguardian" zIndex={12} surface="surface" className="section-band">
            <div className="section-shell">
              <Reveal className="flex flex-wrap items-end justify-between gap-6">
                <div className="max-w-2xl">
                  <p className="text-sm font-medium text-[var(--accent)]">
                    {copy.codeguardian.eyebrow}
                  </p>
                  <h2 className="mt-2 text-[clamp(1.85rem,2.8vw,2.65rem)] font-bold tracking-tight text-[var(--ink)]">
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
              </Reveal>

              <div className="mt-10 grid grid-cols-1 divide-y divide-[var(--border)] border-y border-[var(--border)] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                {copy.codeguardian.highlights.map((h, idx) => (
                  <Reveal
                    key={idx}
                    delay={idx * 0.07}
                    y={14}
                    className="py-5 sm:px-6 first:sm:pl-0 last:sm:pr-0"
                  >
                    <div className="font-mono text-xl font-bold text-[var(--ink)] tabular-nums">
                      {h.value}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
                      {h.label}
                    </p>
                  </Reveal>
                ))}
              </div>

              <Reveal className="mt-12" y={18}>
                <PipelineScrubber
                  stages={copy.codeguardian.stages}
                  labels={copy.codeguardian.labels}
                  theme={theme}
                />
              </Reveal>

              {/* Recorded evidence table */}
              <div className="mt-14 border-t border-[var(--border)] pt-8">
                <Reveal>
                  <h3 className="text-lg font-semibold text-[var(--ink)]">
                    {copy.codeguardian.evidenceTitle}
                  </h3>
                  <p className="mt-1 max-w-3xl text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {copy.codeguardian.evidenceNote}
                  </p>
                </Reveal>

                <div className="mt-6 divide-y divide-[var(--border)] border-y border-[var(--border)]">
                  {copy.codeguardian.evidenceRows.map((row, idx) => (
                    <Reveal key={idx} delay={idx * 0.06} y={12}>
                      <div className="grid grid-cols-1 gap-2 py-4 text-sm md:grid-cols-12 md:gap-6">
                        <div className="font-mono text-xs font-semibold text-[var(--accent)] md:col-span-3">
                          {row.run}
                        </div>
                        <div className="text-[var(--ink)] md:col-span-5">{row.observation}</div>
                        <div className="text-[var(--ink-secondary)] md:col-span-4">
                          {row.takeaway}
                        </div>
                      </div>
                    </Reveal>
                  ))}
                </div>
              </div>

              <Reveal className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12" y={16}>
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
                    <pre className="mt-3 whitespace-pre-wrap break-words font-mono text-xs leading-relaxed">
                      <code>{copy.codeguardian.reproCmd}</code>
                    </pre>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1 border-t border-white/10 pt-2 font-mono text-xs">
                    <a
                      href={LINKS.codeguardianApache}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-1 text-[var(--accent)] hover:underline"
                    >
                      {copy.codeguardian.apacheEvidenceLabel} <ArrowUpRight size={13} />
                    </a>
                    <a
                      href={LINKS.codeguardianQuickstart}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-1 opacity-80 hover:opacity-100 hover:underline"
                    >
                      {copy.codeguardian.quickstartLabel} <ArrowUpRight size={13} />
                    </a>
                  </div>
                </div>
              </Reveal>
            </div>
          </StickySection>

          {/* ================= BIPRISM RESEARCH ================= */}
          <StickySection id="biprism" zIndex={13} surface="bg" className="section-band">
            <div className="section-shell">
              <Reveal className="flex flex-wrap items-end justify-between gap-6">
                <div className="max-w-2xl">
                  <p className="text-sm font-medium text-[var(--accent)]">{copy.biprism.eyebrow}</p>
                  <h2 className="mt-2 text-[clamp(1.85rem,2.8vw,2.65rem)] font-bold tracking-tight text-[var(--ink)]">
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
              </Reveal>

              <div className="mt-10 grid grid-cols-1 divide-y divide-[var(--border)] border-y border-[var(--border)] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                {copy.biprism.highlights.map((h, idx) => (
                  <Reveal
                    key={idx}
                    delay={idx * 0.07}
                    y={14}
                    className="py-5 sm:px-6 first:sm:pl-0 last:sm:pr-0"
                  >
                    <div className="font-mono text-xl font-bold text-[var(--ink)] tabular-nums">
                      {h.value}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
                      {h.label}
                    </p>
                  </Reveal>
                ))}
              </div>

              <a
                href={LINKS.biprismStudy}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex min-h-[44px] items-center gap-1 text-xs font-semibold text-[var(--ink-secondary)] hover:text-[var(--ink)]"
              >
                {copy.biprism.sourceLabel}
                <ArrowUpRight size={13} />
              </a>

              <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
                <div className="space-y-6 lg:col-span-5">
                  {copy.biprism.statusColumns.map((col, idx) => (
                    <Reveal
                      key={idx}
                      delay={idx * 0.08}
                      y={14}
                      className="border-t border-[var(--border)] pt-4"
                    >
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
                    </Reveal>
                  ))}

                  <Reveal delay={0.16} y={14} className="border-t border-[var(--accent)]/40 pt-4">
                    <h3 className="text-xs font-semibold text-[var(--accent)]">
                      {copy.biprism.hypothesisLabel}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--ink)]">
                      {copy.biprism.hypothesisBody}
                    </p>
                  </Reveal>
                </div>

                <Reveal delay={0.1} y={18} className="lg:col-span-7">
                  <InterpretabilityCanvas copy={copy.biprism.heatmap} theme={theme} />
                </Reveal>
              </div>
            </div>
          </StickySection>

          {/* ================= EXPERIENCE & EDUCATION ================= */}
          <StickySection id="experience" zIndex={14} surface="surface" className="section-band">
            <div className="section-shell">
              <Reveal>
                <h2 className="text-[clamp(1.85rem,2.8vw,2.65rem)] font-bold tracking-tight text-[var(--ink)]">
                  {copy.experience.heading}
                </h2>
              </Reveal>

              <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-2">
                <div>
                  <h3 className="border-b border-[var(--border-strong)] pb-2.5 text-sm font-semibold text-[var(--ink)]">
                    {copy.experience.expHeading}
                  </h3>
                  <div className="divide-y divide-[var(--border)]">
                    {copy.experience.roles.map((item, idx) => (
                      <Reveal key={idx} delay={idx * 0.08} y={14} className="py-6">
                        <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-2">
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
                      </Reveal>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="border-b border-[var(--border-strong)] pb-2.5 text-sm font-semibold text-[var(--ink)]">
                    {copy.experience.eduHeading}
                  </h3>
                  <div className="divide-y divide-[var(--border)]">
                    {copy.experience.education.map((item, idx) => (
                      <Reveal key={idx} delay={idx * 0.08} y={14} className="py-6">
                        <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-2">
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
                      </Reveal>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </StickySection>

          {/* ================= TECHNICAL CAPABILITIES ================= */}
          <StickySection id="capabilities" zIndex={15} surface="bg" className="section-band">
            <div className="section-shell">
              <Reveal className="max-w-2xl">
                <h2 className="text-[clamp(1.85rem,2.8vw,2.65rem)] font-bold tracking-tight text-[var(--ink)]">
                  {copy.capabilities.heading}
                </h2>
                <p className="mt-2.5 text-base leading-relaxed text-[var(--ink-secondary)]">
                  {copy.capabilities.subtitle}
                </p>
              </Reveal>

              <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
                {copy.capabilities.tiers.map((tier, idx) => (
                  <Reveal
                    key={idx}
                    delay={idx * 0.07}
                    y={14}
                    className="border-t border-[var(--border-strong)] pt-5"
                  >
                    <h3 className="text-base font-semibold text-[var(--ink)]">{tier.title}</h3>
                    <p className="mt-1 text-xs text-[var(--ink-secondary)]">{tier.basis}</p>
                    <p className="mt-3.5 text-sm leading-relaxed text-[var(--ink)]">
                      {tier.items.join(' · ')}
                    </p>
                  </Reveal>
                ))}
              </div>
            </div>
          </StickySection>

          {/* ================= TECHNICAL REPORTS & PAPERS ================= */}
          <PapersSection copy={copy} lang={lang} />

          {/* ================= CONTACT ================= */}
          <StickySection
            id="contact"
            zIndex={17}
            surface="bg"
            isLast
            className="section-band !border-b-0"
          >
            <div className="section-shell grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
              <Reveal className="lg:col-span-7">
                <p className="text-sm font-medium text-[var(--accent)]">{copy.contact.heading}</p>
                <h2 className="mt-2 max-w-2xl text-[clamp(1.85rem,2.8vw,2.65rem)] font-bold tracking-tight text-[var(--ink)]">
                  {copy.contact.lead}
                </h2>
                <p className="mt-3 max-w-xl text-base leading-relaxed text-[var(--ink-secondary)]">
                  {copy.contact.detail}
                </p>
              </Reveal>

              <Reveal
                delay={0.09}
                y={14}
                className="flex flex-wrap items-center gap-3 lg:col-span-5 lg:justify-end"
              >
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
              </Reveal>
            </div>
          </StickySection>
        </main>

        {/* ================= FOOTER ================= */}
        <footer className="relative z-20 border-t border-[var(--border)] bg-[var(--bg)] py-8 text-xs text-[var(--ink-secondary)]">
          <div className="section-shell flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span>{copy.footer.copyright}</span>
              <span aria-hidden="true" className="hidden sm:inline">
                ·
              </span>
              <a
                href={LINKS.email}
                className="inline-flex min-h-[44px] items-center font-mono hover:text-[var(--ink)]"
              >
                {LINKS.emailRaw}
              </a>
            </div>
            <div className="flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => setPrivacyOpen(true)}
                className="inline-flex min-h-[44px] items-center hover:text-[var(--ink)]"
              >
                {copy.footer.privacySecurity}
              </button>
              <a
                href={LINKS.securityTxt}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center font-mono hover:text-[var(--ink)]"
              >
                {copy.footer.securityTxt}
              </a>
            </div>
          </div>
        </footer>

        {/* ================= FULL BLUEPRINT LIGHTBOX ================= */}
        <AnimatePresence>
          {blueprintOpen && (
            <m.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="blueprint-dialog-title"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setBlueprintOpen(false)}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
            >
              <div
                onClick={(e) => e.stopPropagation()}
                className="relative max-h-[92vh] w-full max-w-6xl overflow-auto rounded-md border border-[var(--border-strong)] bg-white"
              >
                <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-[#DCDDD6] bg-white/95 px-4 py-2.5 text-[#171A1D] backdrop-blur-sm">
                  <h2 id="blueprint-dialog-title" className="text-sm font-semibold">
                    {copy.codeguardian.blueprintTitle}
                  </h2>
                  <div className="flex items-center gap-3">
                    <a
                      href="/images/codeguardian-architecture.png"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-1 text-xs font-semibold text-[#325EBA] hover:underline"
                    >
                      {copy.codeguardian.openFullImage}
                      <ArrowUpRight size={13} />
                    </a>
                    <button
                      type="button"
                      onClick={() => setBlueprintOpen(false)}
                      aria-label={copy.codeguardian.closeBlueprint}
                      className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#171A1D] text-white"
                    >
                      <X size={18} />
                    </button>
                  </div>
                </div>
                <div className="p-2">
                  <picture>
                    <source srcSet="/images/codeguardian-architecture.webp" type="image/webp" />
                    <img
                      src="/images/codeguardian-architecture.png"
                      alt={copy.codeguardian.blueprintTitle}
                      width="3200"
                      height="2120"
                      loading="lazy"
                      decoding="async"
                      className="block h-auto w-full"
                    />
                  </picture>
                </div>
              </div>
            </m.div>
          )}
        </AnimatePresence>

        <Suspense fallback={null}>
          {privacyOpen && (
            <PrivacyModal
              copy={copy}
              open={privacyOpen}
              preferencesEnabled={Boolean(consent?.preferences)}
              onTogglePreferences={handleTogglePreferences}
              onClose={() => setPrivacyOpen(false)}
            />
          )}
        </Suspense>
        </div>
      </MotionConfig>
    </LazyMotion>
  );
}
