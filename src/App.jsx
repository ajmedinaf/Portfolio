import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Copy,
  DownloadSimple,
  EnvelopeSimple,
  GithubLogo,
  LinkedinLogo,
  X,
} from './components/Icons';
import Navbar from './components/Navbar';
import IntroLoader from './components/IntroLoader';
import { initScrollRestoration } from './lib/scrollRestoration';
import { initSmoothScroll, lockScroll, unlockScroll } from './lib/smoothScroll';
import { initFocusSpread } from './lib/focusSpread';
import { useDialogFocus } from './lib/useDialogFocus';
import PapersSection from './components/PapersSection';
import Reveal from './components/Reveal';
import Split from './components/Split';
import Section from './components/Section';
import { CONTENT, LINKS } from './data/content';

const PrivacyModal = lazy(() => import('./components/PrivacyModal'));
const PipelineScrubber = lazy(() => import('./components/PipelineScrubber'));
const InterpretabilityCanvas = lazy(() => import('./components/InterpretabilityCanvas'));
import {
  getPreferenceCookie,
  getStoredConsent,
  saveConsent,
  setPreferenceCookie,
} from './lib/consent';

// /es/ is the Spanish entry (static page generated at build). The path wins over the stored preference.
const langFromPath = () =>
  typeof window !== 'undefined' && /^\/es\/?$/.test(window.location.pathname) ? 'es' : null;

export default function App() {
  const [consent, setConsent] = useState(() => getStoredConsent());
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [blueprintOpen, setBlueprintOpen] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);
  const blueprintRef = useRef(null);
  const progressRef = useRef(null);
  useDialogFocus(blueprintRef, blueprintOpen);
  const [lang, setLangState] = useState(() => langFromPath() || getPreferenceCookie('lang') || 'en');
  const [theme, setThemeState] = useState(() => getPreferenceCookie('theme') || 'dark');

  const copy = CONTENT[lang];

  // Fallback for browsers without CSS `animation-timeline: scroll()` (Firefox / older Safari).
  useEffect(() => {
    if (typeof CSS !== 'undefined' && CSS.supports?.('animation-timeline', 'scroll()')) return undefined;
    const bar = progressRef.current;
    if (!bar) return undefined;
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      bar.style.transform = `scaleX(${ratio})`;
    };
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    root.lang = lang;
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', theme === 'dark' ? '#0A0909' : '#F5F2EF');
  }, [theme, lang]);

  // Client-rendered page: restore #fragments and reload/back-forward positions once content exists.
  useEffect(() => initScrollRestoration(), []);
  useEffect(() => initSmoothScroll(), []);
  useEffect(() => initFocusSpread(), []);
  // Modals scroll on their own: pause the page's smooth scroll while one is open.
  useEffect(() => {
    if (!blueprintOpen && !privacyOpen) return undefined;
    lockScroll();
    return unlockScroll;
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

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(LINKS.emailRaw);
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 2200);
    } catch {
      window.location.href = LINKS.email;
    }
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
    <div id="top" className="min-h-[100dvh] bg-[var(--bg)] text-[var(--ink)]">
      <IntroLoader />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[var(--ink)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[var(--bg)]"
      >
        {copy.skip}
      </a>

      <div
        ref={progressRef}
        aria-hidden="true"
        className="scroll-progress-bar pointer-events-none fixed left-0 right-0 top-0 z-50 h-[2px] origin-left bg-[var(--accent)]"
      />

        <Navbar copy={copy} lang={lang} setLang={setLang} theme={theme} setTheme={setTheme} />

        <main id="main-content">
          {/* ================= OPENING FOLD: HERO + SELECTED ACHIEVEMENTS ================= */}
          <Section surface="bg" focus={false} className="!border-b-0 section-focus-exit">
            <div className="flex min-h-[calc(100dvh-4rem)] flex-col">
              {/* ================= LAYER 1: HERO ================= */}
              <div
                className="flex flex-1 items-center py-8 sm:py-12 lg:py-14"
              >
                <div className="section-shell grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
              <div className="min-w-0 lg:col-span-7">
                <p className="hl text-sm font-medium text-[var(--accent)]" style={{ '--hl': 0 }}>
                  {copy.hero.eyebrow}
                </p>

                <Split as="h1" hero className="mt-4 break-words text-[clamp(2.35rem,4.4vw,4.35rem)] leading-[1.05] tracking-tight text-[var(--ink)]">
                  <span className="font-bold tracking-tight">{copy.hero.lead}</span>{' '}
                  <span className="font-editorial font-normal">{copy.hero.statement}</span>
                </Split>

                <p className="hl mt-5 max-w-[46ch] text-[clamp(1.05rem,1.35vw,1.25rem)] leading-relaxed text-[var(--ink-secondary)]" style={{ '--hl': 3 }}>
                  {copy.hero.subtitle}
                </p>

                <ul
                  className="hl mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[var(--ink-secondary)]"
                  style={{ '--hl': 4 }}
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

                <div className="hl mt-8 flex flex-wrap items-center gap-x-2.5 gap-y-2" style={{ '--hl': 5 }}>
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
              </div>

              <div className="hero-portrait-enter min-w-0 lg:col-span-5">
                <div className="mx-auto max-w-[380px] overflow-hidden rounded-md border border-[var(--border)] bg-[var(--surface)] lg:ml-auto lg:mr-0 xl:max-w-[430px]">
                  <picture>
                    <source srcSet="/images/portrait-430.webp 430w, /images/portrait.webp 768w" sizes="(min-width: 1024px) 430px, 100vw" type="image/webp" />
                    <img
                      src="/images/portrait.jpg"
                      alt={copy.hero.portraitAlt}
                      width="430"
                      height="468"
                      loading="eager"
                      decoding="async"
                      fetchPriority="high"
                      className="media-parallax block aspect-[4/4.35] w-full object-cover object-[center_22%] dark:brightness-[0.86] dark:contrast-[1.06]"
                    />
                  </picture>
                </div>
              </div>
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
          </Section>

          {/* ================= LAYER 3: SELECTED ENGINEERING & RESEARCH ================= */}
          <Section id="work" surface="bg" className="section-band">
            <div className="section-shell">
              <Reveal variant="group" className="max-w-2xl">
                <Split as="h2" className="text-[clamp(1.85rem,2.8vw,2.65rem)] font-bold tracking-tight text-[var(--ink)]">
                  {copy.overview.heading}
                </Split>
                <Split as="p" by="words" className="mt-2.5 text-base leading-relaxed text-[var(--ink-secondary)]">
                  {copy.overview.subtitle}
                </Split>
              </Reveal>

              <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
                {copy.overview.cards.map((card) => (
                  <Reveal key={card.id} className="h-full">
                    <article className="rule-draw flex h-full flex-col justify-between pt-6">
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
          </Section>

          {/* ================= CODEGUARDIAN CASE STUDY ================= */}
          <Section
            id="codeguardian"
            surface="surface"
            className="py-12 lg:py-7"
          >
            <div className="section-shell">
              <Reveal variant="group" className="flex flex-wrap items-end justify-between gap-4">
                <div className="max-w-2xl">
                  <p className="rv text-xs font-medium text-[var(--accent)]">
                    {copy.codeguardian.eyebrow}
                  </p>
                  <Split as="h2" className="mt-1 text-[clamp(1.7rem,2.4vw,2.25rem)] font-bold tracking-tight text-[var(--ink)]">
                    {copy.codeguardian.title}
                  </Split>
                  <Split as="p" by="words" className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {copy.codeguardian.problem}
                  </Split>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setBlueprintOpen(true)}
                    className="inline-flex min-h-[40px] items-center whitespace-nowrap rounded-full border border-[var(--border-strong)] bg-[var(--bg)] px-4 text-xs font-semibold text-[var(--ink)] transition-colors hover:border-[var(--ink)] active:scale-[0.98]"
                  >
                    {copy.codeguardian.openBlueprint}
                  </button>
                  <a
                    href={LINKS.codeguardian}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1.5 whitespace-nowrap rounded-full bg-[var(--ink)] px-5 text-xs font-semibold text-[var(--bg)] transition-opacity hover:opacity-90 active:scale-[0.98]"
                  >
                    {copy.codeguardian.inspectRepo}
                    <ArrowUpRight size={14} />
                  </a>
                </div>
              </Reveal>

              <div className="mt-4 grid grid-cols-1 divide-y divide-[var(--border)] border-y border-[var(--border)] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                {copy.codeguardian.highlights.map((h, idx) => (
                  <Reveal
                    key={idx}
                    className="py-2.5 sm:px-5 first:sm:pl-0 last:sm:pr-0"
                  >
                    <div className="font-mono text-lg font-bold text-[var(--ink)] tabular-nums">
                      {h.value}
                    </div>
                    <p className="mt-0.5 text-xs leading-snug text-[var(--ink-secondary)]">
                      {h.label}
                    </p>
                  </Reveal>
                ))}
              </div>

              <Reveal className="mt-5">
                <Suspense fallback={<div className="min-h-[340px] rounded-md border border-[var(--border)] bg-[var(--bg)]/50" aria-hidden="true" />}>
                  <PipelineScrubber
                    stages={copy.codeguardian.stages}
                    labels={copy.codeguardian.labels}
                    theme={theme}
                  />
                </Suspense>
              </Reveal>

              {/* Mobile: collapsible <details> to reduce scroll; Desktop: compact 3-column row */}
              <div className="mt-5 space-y-2.5 border-t border-[var(--border)] pt-4 lg:hidden">
                <details className="rounded-md border border-[var(--border)] bg-[var(--bg)]/60">
                  <summary className="flex min-h-[44px] cursor-pointer items-center justify-between px-4 text-xs font-semibold text-[var(--ink)]">
                    <span>{copy.codeguardian.evidenceTitle}</span>
                  </summary>
                  <div className="border-t border-[var(--border)] px-4 pb-3 pt-2">
                    <p className="text-xs leading-snug text-[var(--ink-secondary)]">
                      {copy.codeguardian.evidenceNote}
                    </p>
                    <div className="mt-2 divide-y divide-[var(--border)]">
                      {copy.codeguardian.evidenceRows.map((row, idx) => (
                        <div key={idx} className="py-2 text-xs leading-snug">
                          <div className="font-mono text-xs font-semibold text-[var(--accent)]">
                            {row.run}
                          </div>
                          <div className="mt-0.5 text-[var(--ink)]">{row.observation}</div>
                          <div className="mt-0.5 text-[var(--ink-secondary)]">{row.takeaway}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </details>

                <details className="rounded-md border border-[var(--border)] bg-[var(--bg)]/60">
                  <summary className="flex min-h-[44px] cursor-pointer items-center justify-between px-4 text-xs font-semibold text-[var(--ink)]">
                    <span>{copy.codeguardian.tradeoffsTitle}</span>
                  </summary>
                  <ul className="space-y-2 border-t border-[var(--border)] px-4 pb-3 pt-2.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                    {copy.codeguardian.tradeoffs.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </details>

                <details className="rounded-md border border-[var(--border)] bg-[var(--code-bg)] text-[var(--code-ink)]">
                  <summary className="flex min-h-[44px] cursor-pointer items-center justify-between px-4 font-mono text-xs font-semibold text-[var(--code-accent)]">
                    <span>{copy.codeguardian.reproTitle}</span>
                  </summary>
                  <div className="border-t border-white/10 px-4 pb-3 pt-2.5">
                    <pre className="whitespace-pre-wrap break-words font-mono text-xs leading-relaxed">
                      <code>{copy.codeguardian.reproCmd}</code>
                    </pre>
                    <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1 border-t border-white/10 pt-2 font-mono text-xs">
                      <a
                        href={LINKS.codeguardianApache}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center gap-1 text-[var(--code-accent)] hover:underline"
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
                </details>
              </div>

              {/* Desktop: compact 3-column bottom row */}
              <Reveal
                className="mt-5 hidden grid-cols-1 gap-6 border-t border-[var(--border)] pt-4 lg:grid lg:grid-cols-12"
              >
                <div className="lg:col-span-5">
                  <h3 className="text-xs font-semibold text-[var(--ink)]">
                    {copy.codeguardian.evidenceTitle}
                  </h3>
                  <p className="mt-0.5 text-xs leading-snug text-[var(--ink-secondary)]">
                    {copy.codeguardian.evidenceNote}
                  </p>

                  <div className="mt-2.5 divide-y divide-[var(--border)] border-y border-[var(--border)]">
                    {copy.codeguardian.evidenceRows.map((row, idx) => (
                      <div key={idx} className="py-2 text-xs leading-snug">
                        <div className="font-mono text-xs font-semibold text-[var(--accent)]">
                          {row.run}
                        </div>
                        <div className="mt-0.5 text-[var(--ink)]">{row.observation}</div>
                        <div className="mt-0.5 text-xs text-[var(--ink-secondary)]">
                          {row.takeaway}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-4">
                  <h3 className="text-xs font-semibold text-[var(--ink)]">
                    {copy.codeguardian.tradeoffsTitle}
                  </h3>
                  <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-[var(--ink-secondary)]">
                    {copy.codeguardian.tradeoffs.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div
                  style={{ backgroundColor: 'var(--code-bg)', color: 'var(--code-ink)' }}
                  className="flex flex-col justify-between rounded-md border border-[var(--border)] p-4 lg:col-span-3"
                >
                  <div>
                    <div className="font-mono text-xs font-semibold text-[var(--code-accent)]">
                      {copy.codeguardian.reproTitle}
                    </div>
                    <pre className="mt-2.5 whitespace-pre-wrap break-words font-mono text-xs leading-relaxed">
                      <code>{copy.codeguardian.reproCmd}</code>
                    </pre>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 border-t border-white/10 pt-2 font-mono text-xs">
                    <a
                      href={LINKS.codeguardianApache}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-1 text-[var(--code-accent)] hover:underline"
                    >
                      {copy.codeguardian.apacheEvidenceLabel} <ArrowUpRight size={13} />
                    </a>
                    <a
                      href={LINKS.codeguardianQuickstart}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-1 opacity-80 hover:opacity-100 hover:underline"
                    >
                      {copy.codeguardian.quickstartLabel} <ArrowUpRight size={13} />
                    </a>
                  </div>
                </div>
              </Reveal>
            </div>
          </Section>

          {/* ================= BIPRISM RESEARCH ================= */}
          <Section id="biprism" surface="bg" className="section-band">
            <div className="section-shell">
              <Reveal variant="group" className="flex flex-wrap items-end justify-between gap-6">
                <div className="max-w-2xl">
                  <p className="rv text-sm font-medium text-[var(--accent)]">{copy.biprism.eyebrow}</p>
                  <Split as="h2" className="mt-2 text-[clamp(1.85rem,2.8vw,2.65rem)] font-bold tracking-tight text-[var(--ink)]">
                    {copy.biprism.title}
                  </Split>
                  <Split as="p" by="words" className="mt-3 text-base leading-relaxed text-[var(--ink-secondary)]">
                    {copy.biprism.summary}
                  </Split>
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

              <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                <p className="max-w-3xl text-sm leading-relaxed text-[var(--ink)]">
                  {copy.biprism.plainSummary}
                </p>
                <a
                  href={LINKS.biprismStudy}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] shrink-0 items-center gap-1 text-xs font-semibold text-[var(--accent)] hover:underline"
                >
                  {copy.biprism.sourceLabel}
                  <ArrowUpRight size={13} />
                </a>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
                <div className="space-y-6 lg:col-span-5">
                  {copy.biprism.statusColumns.map((col, idx) => (
                    <Reveal
                      key={idx}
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

                  <Reveal className="border-t border-[var(--accent)]/40 pt-4">
                    <h3 className="text-xs font-semibold text-[var(--accent)]">
                      {copy.biprism.hypothesisLabel}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--ink)]">
                      {copy.biprism.hypothesisBody}
                    </p>
                  </Reveal>
                </div>

                <Reveal className="lg:col-span-7">
                  <Suspense fallback={<div className="min-h-[380px] rounded-md border border-[var(--border)] bg-[var(--surface)]/50" aria-hidden="true" />}>
                    <InterpretabilityCanvas copy={copy.biprism.heatmap} theme={theme} />
                  </Suspense>
                </Reveal>
              </div>
            </div>
          </Section>

          <Section id="pulse" surface="bg" className="section-band" aria-labelledby="pulse-title">
            <div className="section-shell grid items-start gap-8 lg:grid-cols-2">
              <div>
                <div className="flex items-center gap-3">
                  <img src="/images/pulse-mark.svg" width="32" height="32" alt="" />
                  <p className="text-sm font-medium text-[var(--accent)]">{copy.pulse.focus}</p>
                </div>
                <h2 id="pulse-title" className="mt-2 text-[clamp(1.85rem,2.8vw,2.65rem)] font-bold tracking-tight text-[var(--ink)]">
                  Pulse
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[var(--ink-secondary)]">{copy.pulse.body}</p>
                <p className="mt-4 border-l-2 border-[var(--accent)] pl-4 text-sm leading-relaxed text-[var(--ink-secondary)]">{copy.pulse.evidence}</p>
                <p className="mt-4 font-mono text-xs text-[var(--ink-secondary)]">Rust · Tokio · Ratatui</p>
                <div className="mt-4 flex flex-wrap gap-x-5 text-sm font-semibold">
                  {[[LINKS.pulse, 'GitHub'], [LINKS.pulseRelease, 'v1.3.0-rc.1'], [LINKS.pulseDocs, copy.pulse.docs], [LINKS.pulseEvidence, copy.pulse.study]].map(([href, label]) => (
                    <a key={href} href={href} className="inline-flex min-h-[44px] items-center gap-1 text-[var(--ink)] hover:text-[var(--accent)]">
                      {label} <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
              <img src="/images/pulse-capacity.webp" srcSet="/images/pulse-capacity-384.webp 384w, /images/pulse-capacity-640.webp 640w, /images/pulse-capacity-960.webp 960w, /images/pulse-capacity.webp 1280w" sizes="(min-width: 1280px) 560px, (min-width: 1024px) 46vw, calc(100vw - 48px)" width="1280" height="720" alt={copy.pulse.alt} loading="lazy" decoding="async" className="h-auto w-full rounded-md border border-[var(--border)]" />
            </div>
          </Section>

          {/* ================= EXPERIENCE & EDUCATION ================= */}
          <Section id="experience" surface="surface" className="section-band">
            <div className="section-shell">
              <div>
                <Split as="h2" className="text-[clamp(1.85rem,2.8vw,2.65rem)] font-bold tracking-tight text-[var(--ink)]">
                  {copy.experience.heading}
                </Split>
              </div>

              <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-2">
                <div>
                  <h3 className="border-b border-[var(--border-strong)] pb-2.5 text-sm font-semibold text-[var(--ink)]">
                    {copy.experience.expHeading}
                  </h3>
                  <div className="divide-y divide-[var(--border)]">
                    {copy.experience.roles.map((item, idx) => (
                      <div key={idx} className="py-6">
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
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="border-b border-[var(--border-strong)] pb-2.5 text-sm font-semibold text-[var(--ink)]">
                    {copy.experience.eduHeading}
                  </h3>
                  <div className="divide-y divide-[var(--border)]">
                    {copy.experience.education.map((item, idx) => (
                      <div key={idx} className="py-6">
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
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Section>

          {/* ================= TECHNICAL CAPABILITIES ================= */}
          <Section id="capabilities" surface="bg" className="section-band">
            <div className="section-shell">
              <Reveal variant="group" className="max-w-2xl">
                <Split as="h2" className="text-[clamp(1.85rem,2.8vw,2.65rem)] font-bold tracking-tight text-[var(--ink)]">
                  {copy.capabilities.heading}
                </Split>
                <Split as="p" by="words" className="mt-2.5 text-base leading-relaxed text-[var(--ink-secondary)]">
                  {copy.capabilities.subtitle}
                </Split>
              </Reveal>

              <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
                {copy.capabilities.tiers.map((tier) => (
                  <div
                    key={tier.index}
                    className="flex flex-col justify-between rounded-md border border-[var(--border)] bg-[var(--surface)]/60 p-6 transition-colors hover:border-[var(--border-strong)]"
                  >
                    <div>
                      <div className="flex items-baseline justify-between gap-3">
                        <h3 className="text-base font-semibold tracking-tight text-[var(--ink)]">
                          {tier.title}
                        </h3>
                        <span className="font-mono text-xs font-semibold text-[var(--accent)]">
                          {tier.index}
                        </span>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                        {tier.claim}
                      </p>
                      <ul className="mt-4 flex flex-wrap gap-2">
                        {tier.items.map((skill) => (
                          <li
                            key={skill}
                            className="rounded border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 font-mono text-xs text-[var(--ink)] transition-colors hover:border-[var(--accent)]/60"
                          >
                            {skill}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <p className="mt-4 border-t border-[var(--border)] pt-3 text-xs text-[var(--ink-secondary)]">
                      {tier.href ? (
                        <a
                          href={tier.href}
                          className="inline-flex min-h-[36px] items-center gap-1 font-semibold text-[var(--accent)] hover:underline"
                        >
                          {copy.capabilities.evidenceLabel}: {tier.basis} →
                        </a>
                      ) : (
                        tier.basis
                      )}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Section>

          {/* ================= TECHNICAL REPORTS & PAPERS ================= */}
          <PapersSection copy={copy} lang={lang} />

          {/* ================= CONTACT ================= */}
          <Section
            id="contact"
            surface="bg"
            className="section-band !border-b-0"
          >
            <div className="section-shell grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
              <Reveal variant="group" className="lg:col-span-7">
                <p className="rv text-sm font-medium text-[var(--accent)]">{copy.contact.heading}</p>
                <Split as="h2" className="mt-2 max-w-2xl text-[clamp(1.85rem,2.8vw,2.65rem)] font-bold tracking-tight text-[var(--ink)]">
                  {copy.contact.lead}
                </Split>
                <Split as="p" by="words" className="mt-3 max-w-xl text-base leading-relaxed text-[var(--ink-secondary)]">
                  {copy.contact.detail}
                </Split>
                <p className="rv mt-4 font-mono text-sm font-medium text-[var(--ink)]">
                  {LINKS.emailRaw}
                </p>
              </Reveal>

              <Reveal
                className="flex flex-wrap items-center gap-3 lg:col-span-5 lg:justify-end"
              >
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-live="polite"
                  className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-full bg-[var(--ink)] px-5 text-sm font-semibold text-[var(--bg)] transition-opacity hover:opacity-90 active:scale-[0.98]"
                >
                  {emailCopied ? <Check size={16} weight="bold" /> : <Copy size={16} />}
                  {emailCopied ? copy.contact.copiedEmail : copy.contact.copyEmail}
                </button>
                <a
                  href={LINKS.email}
                  className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-5 text-sm font-semibold text-[var(--ink)] transition-colors hover:border-[var(--ink)]"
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
              </Reveal>
            </div>
          </Section>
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
        {blueprintOpen && (
          <div
            ref={blueprintRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-labelledby="blueprint-dialog-title"
            data-lenis-prevent
            onClick={() => setBlueprintOpen(false)}
            className="animate-fade-in fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="animate-modal-in relative max-h-[92vh] w-full max-w-6xl overflow-auto rounded-md border border-[var(--border-strong)] bg-white"
            >
              <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-[#DDD6D1] bg-white/95 px-4 py-2.5 text-[#1A1615] backdrop-blur-sm">
                <h2 id="blueprint-dialog-title" className="text-sm font-semibold">
                  {copy.codeguardian.blueprintTitle}
                </h2>
                <div className="flex items-center gap-3">
                  <a
                    href="/images/codeguardian-architecture.png"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1 text-xs font-semibold text-[#6F5F58] hover:underline"
                  >
                    {copy.codeguardian.openFullImage}
                    <ArrowUpRight size={13} />
                  </a>
                  <button
                    type="button"
                    onClick={() => setBlueprintOpen(false)}
                    aria-label={copy.codeguardian.closeBlueprint}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#1A1615] text-white"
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
          </div>
        )}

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
  );
}
