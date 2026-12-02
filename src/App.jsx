import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion, useScroll, useSpring } from 'motion/react';
import {
  ArrowDown,
  ArrowUpRight,
  Blueprint,
  CheckCircle,
  DownloadSimple,
  EnvelopeSimple,
  GithubLogo,
  LinkedinLogo,
  ShieldCheck,
  TerminalWindow,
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

  const copy = CONTENT[lang];

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 220, damping: 34, restDelta: 0.001 });

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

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
    if (consent?.preferences) {
      setPreferenceCookie('lang', nextLang);
    }
  };

  const handleTogglePreferences = (enabled) => {
    const saved = saveConsent(enabled);
    setConsent(saved);
    if (enabled) {
      setPreferenceCookie('lang', lang);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div id="top" className="min-h-[100dvh] bg-[#F5F5F0] text-[#171A1D]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[#171A1D] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#F5F5F0]"
        >
          {copy.skip}
        </a>

        {/* Cobalt scroll progress hairline */}
        <motion.div
          style={{ scaleX }}
          aria-hidden="true"
          className="fixed left-0 right-0 top-0 z-50 h-[2px] origin-left bg-[#325EBA]"
        />

        <Navbar copy={copy} lang={lang} setLang={setLang} />

        <main id="main-content">
          {/* ================= LAYER 1: HERO — INDEPENDENT PROFESSIONAL IDENTITY ================= */}
          <section className="border-b border-[#DCDDD6]">
            <div className="mx-auto grid max-w-container grid-cols-1 items-center gap-10 px-5 pb-16 pt-12 sm:px-8 lg:grid-cols-12 lg:gap-14 lg:pb-20 lg:pt-16">
              <div className="min-w-0 lg:col-span-7">
                <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#325EBA]">
                  {copy.hero.eyebrow}
                </p>

                <h1 className="mt-4 break-words text-4xl leading-[1.07] tracking-tight text-[#171A1D] sm:text-5xl lg:text-[3.5rem]">
                  <span className="font-bold tracking-tight">{copy.hero.lead}</span>{' '}
                  <span className="font-editorial font-normal">{copy.hero.statement}</span>
                </h1>

                <p className="mt-5 max-w-[56ch] text-base leading-relaxed text-[#747B82] sm:text-lg">
                  {copy.hero.subtitle}
                </p>

                <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technical focus areas">
                  {copy.hero.focusAreas.map((area) => (
                    <li
                      key={area}
                      className="rounded-full border border-[#DCDDD6] bg-white px-3 py-1 text-xs font-medium text-[#171A1D]"
                    >
                      {area}
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a
                    href="#work"
                    className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-[#171A1D] px-5 py-2.5 text-sm font-semibold text-[#F5F5F0] transition-opacity hover:opacity-90 active:scale-[0.98]"
                  >
                    <ArrowDown size={15} weight="bold" />
                    {copy.hero.primaryCta}
                  </a>
                  <a
                    href={LINKS.cv}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-[#BFC1B8] bg-white px-5 py-2.5 text-sm font-semibold text-[#171A1D] transition-colors hover:border-[#171A1D] active:scale-[0.98]"
                  >
                    <DownloadSimple size={15} />
                    {copy.hero.cvCta}
                  </a>
                  <a
                    href={LINKS.email}
                    className="inline-flex items-center gap-1.5 whitespace-nowrap px-2.5 py-2 text-sm font-semibold text-[#325EBA] underline-offset-4 hover:underline"
                  >
                    <EnvelopeSimple size={16} />
                    {copy.hero.emailCta}
                  </a>
                  <a
                    href={LINKS.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 whitespace-nowrap px-2 py-2 font-mono text-xs font-semibold text-[#747B82] hover:text-[#171A1D]"
                  >
                    <GithubLogo size={16} />
                    GitHub
                  </a>
                  <a
                    href={LINKS.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 whitespace-nowrap px-2 py-2 font-mono text-xs font-semibold text-[#747B82] hover:text-[#171A1D]"
                  >
                    <LinkedinLogo size={16} />
                    LinkedIn
                  </a>
                </div>
              </div>

              <div className="min-w-0 lg:col-span-5">
                <figure className="mx-auto max-w-[380px] overflow-hidden rounded-md border border-[#DCDDD6] bg-white p-2.5 lg:ml-auto lg:mr-0">
                  <div className="overflow-hidden rounded-[4px] bg-[#ECECE5]">
                    <img
                      src="/images/portrait.jpg"
                      alt="Alejandro Medina"
                      width="380"
                      height="380"
                      loading="eager"
                      className="block aspect-square w-full object-cover object-top"
                    />
                  </div>
                  <figcaption className="mt-2.5 px-1 text-xs text-[#747B82]">
                    {copy.hero.portraitCaption}
                  </figcaption>
                </figure>
              </div>
            </div>
          </section>

          {/* ================= LAYER 2: SELECTED ACHIEVEMENTS ================= */}
          <section aria-labelledby="achievements-heading" className="border-b border-[#DCDDD6] bg-white py-12">
            <div className="mx-auto max-w-container px-5 sm:px-8">
              <h2
                id="achievements-heading"
                className="font-mono text-xs font-semibold uppercase tracking-widest text-[#325EBA]"
              >
                {copy.achievements.eyebrow}
              </h2>

              <div className="mt-6 grid grid-cols-1 divide-y divide-[#DCDDD6] md:grid-cols-3 md:divide-x md:divide-y-0">
                {copy.achievements.items.map((item) => (
                  <div
                    key={item.title}
                    className="py-5 first:pt-0 last:pb-0 md:px-6 md:py-0 first:md:pl-0 last:md:pr-0"
                  >
                    <h3 className="text-base font-bold tracking-tight text-[#171A1D]">
                      {item.title}
                    </h3>
                    <div className="mt-1 text-xs font-semibold text-[#325EBA]">
                      {item.subtitle}
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[#747B82]">{item.detail}</p>
                    {item.href && (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex items-center gap-1 font-mono text-xs font-semibold text-[#171A1D] underline-offset-4 hover:text-[#325EBA] hover:underline"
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

          {/* ================= LAYER 3: SELECTED ENGINEERING & RESEARCH OVERVIEW ================= */}
          <section id="work" className="scroll-mt-16 border-b border-[#DCDDD6] py-16 sm:py-20">
            <div className="mx-auto max-w-container px-5 sm:px-8">
              <div className="max-w-2xl">
                <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#325EBA]">
                  {copy.overview.eyebrow}
                </p>
                <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-[#171A1D] sm:text-4xl">
                  {copy.overview.title}
                </h2>
                <p className="mt-2.5 text-base leading-relaxed text-[#747B82]">
                  {copy.overview.subtitle}
                </p>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
                {copy.overview.cards.map((card) => (
                  <article
                    key={card.id}
                    className="flex flex-col justify-between rounded-md border border-[#DCDDD6] bg-white p-7"
                  >
                    <div>
                      <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#325EBA]">
                        {card.status}
                      </div>
                      <h3 className="mt-2 text-2xl font-bold tracking-tight text-[#171A1D]">
                        {card.name}
                      </h3>
                      <div className="mt-0.5 font-editorial text-base text-[#747B82]">
                        {card.focus}
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-[#747B82]">{card.summary}</p>
                    </div>
                    <div className="mt-6 flex items-center gap-4 border-t border-[#DCDDD6] pt-4 text-xs font-semibold">
                      <a
                        href={card.jumpHref}
                        className="inline-flex items-center gap-1 text-[#171A1D] hover:text-[#325EBA]"
                      >
                        {card.jumpLabel}
                        <ArrowDown size={13} />
                      </a>
                      <a
                        href={card.repoHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-[#747B82] hover:text-[#171A1D]"
                      >
                        <GithubLogo size={14} />
                        {card.repoLabel}
                        <ArrowUpRight size={13} />
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* ================= CODEGUARDIAN DEEP-DIVE CASE STUDY ================= */}
          <section id="codeguardian" className="scroll-mt-16 border-b border-[#DCDDD6] bg-white py-20 sm:py-24">
            <div className="mx-auto max-w-container px-5 sm:px-8">
              <div className="flex flex-wrap items-end justify-between gap-6">
                <div className="max-w-2xl">
                  <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#325EBA]">
                    {copy.codeguardian.eyebrow}
                  </p>
                  <h2 className="mt-3 text-3xl leading-[1.1] tracking-tight text-[#171A1D] sm:text-4xl">
                    <span className="font-bold">{copy.codeguardian.lead}</span>{' '}
                    <span className="font-editorial font-normal">{copy.codeguardian.statement}</span>
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-[#747B82]">
                    {copy.codeguardian.problem}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setBlueprintOpen(true)}
                    className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-[#BFC1B8] bg-[#F5F5F0] px-4 py-2 text-xs font-semibold text-[#171A1D] transition-colors hover:border-[#171A1D]"
                  >
                    <Blueprint size={15} className="text-[#325EBA]" />
                    {copy.codeguardian.openBlueprint}
                  </button>
                  <a
                    href={LINKS.codeguardian}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-[#171A1D] px-4 py-2 text-xs font-semibold text-[#F5F5F0] transition-opacity hover:opacity-90"
                  >
                    <GithubLogo size={15} />
                    {copy.codeguardian.inspectRepo}
                    <ArrowUpRight size={13} />
                  </a>
                </div>
              </div>

              {/* Project-specific quantitative highlights (kept inside CodeGuardian) */}
              <div className="mt-10 grid grid-cols-1 divide-y divide-[#DCDDD6] rounded-md border border-[#DCDDD6] bg-[#F5F5F0] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                {copy.codeguardian.highlights.map((h) => (
                  <div key={h.label} className="p-5">
                    <div className="font-mono text-xl font-bold text-[#171A1D] tabular-nums">
                      {h.value}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#747B82]">{h.label}</p>
                  </div>
                ))}
              </div>

              {/* Sticky GSAP + Canvas 4-stage interactive pipeline */}
              <div className="mt-12">
                <PipelineScrubber
                  stages={copy.codeguardian.stages}
                  labels={copy.codeguardian.labels}
                />
              </div>

              {/* Empirical Evidence Table */}
              <div className="mt-14 rounded-md border border-[#DCDDD6] bg-[#F5F5F0]">
                <div className="border-b border-[#DCDDD6] bg-white px-6 py-4">
                  <h3 className="text-base font-bold text-[#171A1D]">
                    {copy.codeguardian.evidenceTitle}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#747B82]">
                    {copy.codeguardian.evidenceNote}
                  </p>
                </div>
                <div className="divide-y divide-[#DCDDD6] bg-white">
                  {copy.codeguardian.evidenceRows.map((row) => (
                    <div
                      key={row.run}
                      className="grid grid-cols-1 gap-3 px-6 py-4 text-sm md:grid-cols-12 md:gap-6"
                    >
                      <div className="font-mono text-xs font-bold text-[#325EBA] md:col-span-3">
                        {row.run}
                      </div>
                      <div className="text-[#171A1D] md:col-span-5">{row.observation}</div>
                      <div className="text-[#747B82] md:col-span-4">{row.takeaway}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Trade-offs & Reproducibility */}
              <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
                <div className="rounded-md border border-[#DCDDD6] bg-[#F5F5F0] p-6 lg:col-span-7">
                  <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-[#171A1D]">
                    {copy.codeguardian.tradeoffsTitle}
                  </h3>
                  <ul className="mt-4 space-y-2.5">
                    {copy.codeguardian.tradeoffs.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-[#747B82]"
                      >
                        <CheckCircle size={16} className="mt-0.5 shrink-0 text-[#325EBA]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col justify-between rounded-md border border-[#DCDDD6] bg-[#171A1D] p-6 text-[#F5F5F0] lg:col-span-5">
                  <div>
                    <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[#8FB0F0]">
                      <TerminalWindow size={15} />
                      <span>{copy.codeguardian.reproTitle}</span>
                    </div>
                    <pre className="mt-4 overflow-x-auto rounded border border-[#2C3137] bg-[#101215] p-3.5 font-mono text-xs leading-relaxed text-[#DCDDD6]">
                      <code>{copy.codeguardian.reproCmd}</code>
                    </pre>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-4 font-mono text-xs">
                    <a
                      href={LINKS.codeguardianApache}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#8FB0F0] hover:underline"
                    >
                      Apache Evidence README <ArrowUpRight size={13} />
                    </a>
                    <a
                      href={LINKS.codeguardianQuickstart}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#DCDDD6] hover:underline"
                    >
                      Developer Quickstart <ArrowUpRight size={13} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ================= BIPRISM ONGOING RESEARCH ================= */}
          <section id="biprism" className="scroll-mt-16 border-b border-[#DCDDD6] py-20 sm:py-24">
            <div className="mx-auto max-w-container px-5 sm:px-8">
              <div className="flex flex-wrap items-end justify-between gap-6">
                <div className="max-w-2xl">
                  <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#325EBA]">
                    {copy.biprism.eyebrow}
                  </p>
                  <h2 className="mt-3 text-3xl leading-[1.1] tracking-tight text-[#171A1D] sm:text-4xl">
                    <span className="font-bold">{copy.biprism.lead}</span>{' '}
                    <span className="font-editorial font-normal">{copy.biprism.statement}</span>
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-[#747B82]">
                    {copy.biprism.summary}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={LINKS.biprismRepro}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-[#BFC1B8] bg-white px-4 py-2 text-xs font-semibold text-[#171A1D] hover:border-[#171A1D]"
                  >
                    {copy.biprism.reproLink}
                    <ArrowUpRight size={13} />
                  </a>
                  <a
                    href={LINKS.biprism}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-[#171A1D] px-4 py-2 text-xs font-semibold text-[#F5F5F0]"
                  >
                    <GithubLogo size={15} />
                    {copy.biprism.inspectRepo}
                    <ArrowUpRight size={13} />
                  </a>
                </div>
              </div>

              <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
                <div className="space-y-5 lg:col-span-5">
                  {copy.biprism.statusColumns.map((col) => (
                    <div
                      key={col.label}
                      className="rounded-md border border-[#DCDDD6] bg-white p-5"
                    >
                      <div
                        className={`font-mono text-[11px] font-bold uppercase tracking-wider ${
                          col.tone === 'cobalt' ? 'text-[#325EBA]' : 'text-[#747B82]'
                        }`}
                      >
                        {col.label}
                      </div>
                      <ul className="mt-3 space-y-2 text-sm leading-relaxed">
                        {col.items.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#171A1D]" />
                            <span className="text-[#747B82]">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}

                  <div className="rounded-md border border-[#325EBA]/35 bg-white p-5">
                    <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#325EBA]">
                      {copy.biprism.hypothesisLabel}
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[#171A1D]">
                      {copy.biprism.hypothesisBody}
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <InterpretabilityCanvas copy={copy.biprism.heatmap} />
                </div>
              </div>
            </div>
          </section>

          {/* ================= PROFESSIONAL EXPERIENCE & EDUCATION ================= */}
          <section id="experience" className="scroll-mt-16 border-b border-[#DCDDD6] bg-white py-20 sm:py-24">
            <div className="mx-auto max-w-container px-5 sm:px-8">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#325EBA]">
                {copy.experience.eyebrow}
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#171A1D] sm:text-4xl">
                {copy.experience.title}
              </h2>

              <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-2">
                <div>
                  <h3 className="border-b border-[#171A1D] pb-2.5 font-mono text-xs font-bold uppercase tracking-wider text-[#171A1D]">
                    {copy.experience.expHeading}
                  </h3>
                  <div className="divide-y divide-[#DCDDD6]">
                    {copy.experience.roles.map((item) => (
                      <div key={item.role + item.period} className="py-6">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h4 className="text-base font-bold text-[#171A1D]">{item.role}</h4>
                          <span className="font-mono text-xs text-[#747B82] tabular-nums">
                            {item.period}
                          </span>
                        </div>
                        <div className="mt-0.5 text-sm font-semibold text-[#325EBA]">
                          {item.org}
                        </div>
                        <dl className="mt-3 space-y-2 text-sm leading-relaxed">
                          {item.par.map((p) => (
                            <div key={p.k}>
                              <dt className="inline font-mono text-xs font-bold text-[#171A1D]">
                                {p.k}:{' '}
                              </dt>
                              <dd className="inline text-[#747B82]">{p.v}</dd>
                            </div>
                          ))}
                        </dl>
                        <div className="mt-3.5 flex flex-wrap gap-1.5">
                          {item.stack.map((tech) => (
                            <span
                              key={tech}
                              className="rounded border border-[#DCDDD6] bg-[#F5F5F0] px-2 py-0.5 font-mono text-[11px] text-[#747B82]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="border-b border-[#171A1D] pb-2.5 font-mono text-xs font-bold uppercase tracking-wider text-[#171A1D]">
                    {copy.experience.eduHeading}
                  </h3>
                  <div className="divide-y divide-[#DCDDD6]">
                    {copy.experience.education.map((item) => (
                      <div key={item.degree} className="py-6">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h4 className="text-base font-bold text-[#171A1D]">{item.degree}</h4>
                          <span className="font-mono text-xs text-[#747B82] tabular-nums">
                            {item.period}
                          </span>
                        </div>
                        <div className="mt-0.5 text-sm font-medium text-[#171A1D]">
                          {item.institution}
                        </div>
                        <p className="mt-2 text-sm leading-relaxed text-[#747B82]">{item.note}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ================= EVIDENCE-BACKED CAPABILITIES ================= */}
          <section id="capabilities" className="scroll-mt-16 border-b border-[#DCDDD6] py-20 sm:py-24">
            <div className="mx-auto max-w-container px-5 sm:px-8">
              <div className="max-w-2xl">
                <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#325EBA]">
                  {copy.capabilities.eyebrow}
                </p>
                <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#171A1D] sm:text-4xl">
                  {copy.capabilities.title}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#747B82]">
                  {copy.capabilities.subtitle}
                </p>
              </div>

              <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
                {copy.capabilities.tiers.map((tier) => (
                  <div
                    key={tier.title}
                    className="rounded-md border border-[#DCDDD6] bg-white p-6"
                  >
                    <h3 className="text-base font-bold text-[#171A1D]">{tier.title}</h3>
                    <p className="mt-1 text-xs text-[#747B82]">{tier.basis}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {tier.items.map((item) => (
                        <span
                          key={item}
                          className="rounded border border-[#DCDDD6] bg-[#F5F5F0] px-2.5 py-1 text-xs font-medium text-[#171A1D]"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ================= TECHNICAL REPORTS & RESEARCH NOTES ================= */}
          <section id="writing" className="scroll-mt-16 border-b border-[#DCDDD6] bg-white py-20 sm:py-24">
            <div className="mx-auto max-w-container px-5 sm:px-8">
              <div className="max-w-2xl">
                <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#325EBA]">
                  {copy.writing.eyebrow}
                </p>
                <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#171A1D] sm:text-4xl">
                  {copy.writing.title}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#747B82]">
                  {copy.writing.subtitle}
                </p>
              </div>

              <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
                {copy.writing.items.map((doc) => (
                  <article
                    key={doc.title}
                    className="flex flex-col justify-between rounded-md border border-[#DCDDD6] bg-[#F5F5F0] p-6"
                  >
                    <div>
                      <div
                        className={`font-mono text-[11px] font-semibold uppercase tracking-wider ${
                          doc.href ? 'text-[#325EBA]' : 'text-[#747B82]'
                        }`}
                      >
                        {doc.status}
                      </div>
                      <h3 className="mt-2 text-base font-bold leading-snug text-[#171A1D]">
                        {doc.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#747B82]">{doc.summary}</p>
                    </div>
                    {doc.href && (
                      <a
                        href={doc.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-5 inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#171A1D] underline-offset-4 hover:text-[#325EBA] hover:underline"
                      >
                        {doc.cta}
                        <ArrowUpRight size={13} />
                      </a>
                    )}
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* ================= CONTACT CLOSING BAND ================= */}
          <section id="contact" className="scroll-mt-16 bg-[#171A1D] py-20 text-[#F5F5F0] sm:py-24">
            <div className="mx-auto max-w-container px-5 sm:px-8">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#8FB0F0]">
                {copy.contact.eyebrow}
              </p>
              <h2 className="mt-3 max-w-3xl text-3xl leading-[1.12] tracking-tight sm:text-4xl">
                <span className="font-bold">{copy.contact.lead}</span>{' '}
                <span className="font-editorial font-normal text-[#DCDDD6]">
                  {copy.contact.statement}
                </span>
              </h2>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#9BA3AC] sm:text-base">
                {copy.contact.detail}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={LINKS.email}
                  className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-[#F5F5F0] px-5 py-2.5 text-sm font-semibold text-[#171A1D] transition-opacity hover:opacity-90"
                >
                  <EnvelopeSimple size={16} />
                  {copy.contact.emailCta}
                </a>
                <a
                  href={LINKS.cv}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-[#3B4046] px-5 py-2.5 text-sm font-semibold text-[#F5F5F0] transition-colors hover:border-[#F5F5F0]"
                >
                  <DownloadSimple size={16} />
                  {copy.contact.cvCta}
                </a>
                <a
                  href={LINKS.resolution}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 whitespace-nowrap px-3 py-2 font-mono text-xs text-[#9BA3AC] hover:text-white"
                >
                  {copy.contact.resolutionLink}
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </div>
          </section>
        </main>

        {/* ================= FOOTER ================= */}
        <footer className="border-t border-[#2A2E33] bg-[#171A1D] py-7 text-xs text-[#9BA3AC]">
          <div className="mx-auto flex max-w-container flex-col items-start justify-between gap-4 px-5 sm:flex-row sm:items-center sm:px-8">
            <div className="flex flex-wrap items-center gap-3">
              <span>{copy.footer.copyright}</span>
              <span aria-hidden="true">·</span>
              <a href={LINKS.email} className="font-mono hover:text-white">
                {LINKS.emailRaw}
              </a>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => setPrivacyOpen(true)}
                className="inline-flex items-center gap-1 hover:text-white"
              >
                <ShieldCheck size={14} className="text-[#8FB0F0]" />
                {copy.footer.privacySecurity}
              </button>
              <a
                href={LINKS.securityTxt}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono hover:text-white"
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
              aria-label="CodeGuardian System Architecture Rev. F"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setBlueprintOpen(false)}
              className="fixed inset-0 z-50 flex items-center justify-center bg-[#171A1D]/85 p-4 backdrop-blur-sm"
            >
              <div
                onClick={(e) => e.stopPropagation()}
                className="relative max-h-[92vh] w-full max-w-6xl overflow-auto rounded-md border border-[#DCDDD6] bg-white p-2"
              >
                <button
                  type="button"
                  onClick={() => setBlueprintOpen(false)}
                  aria-label={copy.codeguardian.closeBlueprint}
                  className="sticky top-2 float-right z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#171A1D] text-white"
                >
                  <X size={18} />
                </button>
                <img
                  src="/images/codeguardian-architecture.png"
                  alt="CodeGuardian System Architecture Blueprint Rev. F"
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
