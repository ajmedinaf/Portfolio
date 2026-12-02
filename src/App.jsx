import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion, useScroll, useSpring } from 'motion/react';
import {
  ArrowUpRight,
  Blueprint,
  DownloadSimple,
  EnvelopeSimple,
  GithubLogo,
  LinkedinLogo,
  ShieldCheck,
  X,
} from '@phosphor-icons/react';
import Navbar from './components/Navbar';
import PipelineScrubber from './components/PipelineScrubber';
import InterpretabilityCanvas from './components/InterpretabilityCanvas';
import CookieBanner from './components/CookieBanner';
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
  const [showCookieBanner, setShowCookieBanner] = useState(() => getStoredConsent() === null);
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
    setPreferenceCookie('lang', nextLang);
  };

  const handleSaveConsent = (preferencesEnabled) => {
    const saved = saveConsent(preferencesEnabled);
    setConsent(saved);
    setShowCookieBanner(false);
    if (preferencesEnabled) {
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

        {/* Cobalt hairline scroll progress */}
        <motion.div
          style={{ scaleX }}
          aria-hidden="true"
          className="fixed left-0 right-0 top-0 z-50 h-[2px] origin-left bg-[#325EBA]"
        />

        <Navbar copy={copy} lang={lang} setLang={setLang} />

        <main id="main-content">
          {/* ================= /0.0 HERO (Anthropic 40% + Palantir 25%) ================= */}
          <section className="border-b border-[#DCDDD6]">
            <div className="mx-auto grid max-w-container grid-cols-1 items-center gap-10 px-5 pb-16 pt-12 sm:px-8 lg:grid-cols-12 lg:gap-14 lg:pb-20 lg:pt-16">
              <div className="min-w-0 lg:col-span-7">
                <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-[#747B82]">
                  <span className="h-2 w-2 rounded-full bg-[#325EBA]" aria-hidden="true" />
                  <span>{copy.hero.index}</span>
                </div>

                {/* Anthropic editorial move: sans-bold lead phrase flowing directly into serif statement */}
                <h1 className="mt-5 break-words text-4xl leading-[1.08] tracking-tight text-[#171A1D] sm:text-5xl lg:text-[3.4rem]">
                  <span className="font-bold tracking-tight">{copy.hero.lead}</span>{' '}
                  <span className="font-editorial font-normal">{copy.hero.statement}</span>
                </h1>

                <p className="mt-5 max-w-[54ch] text-base leading-relaxed text-[#747B82] sm:text-lg">
                  {copy.hero.subtitle}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a
                    href={LINKS.cv}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-[#171A1D] px-5 py-2.5 text-sm font-semibold text-[#F5F5F0] transition-opacity hover:opacity-90 active:scale-[0.98]"
                  >
                    <DownloadSimple size={16} weight="bold" />
                    {copy.hero.primaryCta}
                  </a>
                  <a
                    href={LINKS.email}
                    className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-[#BFC1B8] bg-white px-5 py-2.5 text-sm font-semibold text-[#171A1D] transition-colors hover:border-[#171A1D] active:scale-[0.98]"
                  >
                    <EnvelopeSimple size={16} />
                    {copy.hero.secondaryCta}
                  </a>
                  <a
                    href={LINKS.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 whitespace-nowrap px-3 py-2 font-mono text-xs font-semibold text-[#747B82] hover:text-[#325EBA]"
                  >
                    <GithubLogo size={16} />
                    GitHub
                  </a>
                  <a
                    href={LINKS.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 whitespace-nowrap px-2 py-2 font-mono text-xs font-semibold text-[#747B82] hover:text-[#325EBA]"
                  >
                    <LinkedinLogo size={16} />
                    LinkedIn
                  </a>
                </div>
              </div>

              {/* Editorial B&W Portrait Plate */}
              <div className="min-w-0 lg:col-span-5">
                <figure className="overflow-hidden rounded-md border border-[#DCDDD6] bg-white p-2.5">
                  <div className="overflow-hidden rounded-[4px] bg-[#171A1D]">
                    <img
                      src="/images/portrait-bw.jpg"
                      alt="Alejandro Medina"
                      loading="eager"
                      className="block aspect-[4/4.35] w-full object-cover object-[center_22%] contrast-[1.04]"
                    />
                  </div>
                  <figcaption className="mt-2.5 flex items-center justify-between gap-2 px-1 font-mono text-[10.5px] text-[#747B82]">
                    <span>{copy.hero.figureCaption}</span>
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#325EBA]" />
                  </figcaption>
                </figure>
              </div>
            </div>
          </section>

          {/* ================= EMPIRICAL EVIDENCE STRIP (Vercel 15% + Palantir) ================= */}
          <section className="border-b border-[#DCDDD6] bg-white">
            <div className="mx-auto grid max-w-container grid-cols-1 divide-y divide-[#DCDDD6] px-5 sm:grid-cols-2 sm:divide-y-0 sm:px-8 lg:grid-cols-4 lg:divide-x">
              {copy.metrics.map((metric) => (
                <div key={metric.index} className="py-6 sm:px-5 first:sm:pl-0 last:sm:pr-0">
                  <div className="font-mono text-[11px] font-semibold text-[#325EBA]">
                    {metric.index}
                  </div>
                  <div className="mt-1.5 font-mono text-2xl font-bold tracking-tight text-[#171A1D] tabular-nums">
                    {metric.value}
                  </div>
                  <div className="mt-1 text-sm font-bold text-[#171A1D]">
                    {metric.href ? (
                      <a
                        href={metric.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 hover:text-[#325EBA]"
                      >
                        {metric.label}
                        <ArrowUpRight size={14} />
                      </a>
                    ) : (
                      metric.label
                    )}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#747B82]">{metric.detail}</p>
                </div>
              ))}
            </div>
          </section>

          {/* ================= /0.1 INTERACTIVE SCROLL PIPELINE (Apple 20% + Palantir 25%) ================= */}
          <section id="pipeline" className="scroll-mt-16 border-b border-[#DCDDD6] py-20 sm:py-24">
            <div className="mx-auto max-w-container px-5 sm:px-8">
              <div className="flex flex-wrap items-end justify-between gap-6">
                <div className="max-w-2xl">
                  <p className="font-mono text-xs font-semibold tracking-wider text-[#325EBA]">
                    {copy.pipeline.index}
                  </p>
                  <h2 className="mt-3 text-3xl leading-[1.1] tracking-tight text-[#171A1D] sm:text-4xl">
                    <span className="font-bold">{copy.pipeline.lead}</span>{' '}
                    <span className="font-editorial font-normal">{copy.pipeline.statement}</span>
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-[#747B82]">
                    {copy.pipeline.subtitle}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setBlueprintOpen(true)}
                    className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-[#BFC1B8] bg-white px-4 py-2 text-xs font-semibold text-[#171A1D] transition-colors hover:border-[#171A1D]"
                  >
                    <Blueprint size={15} className="text-[#325EBA]" />
                    {copy.pipeline.openBlueprint}
                  </button>
                  <a
                    href={LINKS.codeguardian}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-[#171A1D] px-4 py-2 text-xs font-semibold text-[#F5F5F0] transition-opacity hover:opacity-90"
                  >
                    <GithubLogo size={15} />
                    {copy.pipeline.inspectRepo}
                    <ArrowUpRight size={13} />
                  </a>
                </div>
              </div>

              <div className="mt-12">
                <PipelineScrubber stages={copy.pipeline.stages} labels={copy.pipeline.labels} />
              </div>
            </div>
          </section>

          {/* ================= /0.2 RESEARCH & SCIENTIFIC VISUALIZATION ================= */}
          <section id="research" className="scroll-mt-16 border-b border-[#DCDDD6] bg-white py-20 sm:py-24">
            <div className="mx-auto max-w-container px-5 sm:px-8">
              <div className="max-w-2xl">
                <p className="font-mono text-xs font-semibold tracking-wider text-[#325EBA]">
                  {copy.research.index}
                </p>
                <h2 className="mt-3 text-3xl leading-[1.1] tracking-tight text-[#171A1D] sm:text-4xl">
                  <span className="font-bold">{copy.research.lead}</span>{' '}
                  <span className="font-editorial font-normal">{copy.research.statement}</span>
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#747B82]">
                  {copy.research.subtitle}
                </p>
              </div>

              <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
                <div className="flex flex-col justify-between gap-6 lg:col-span-5">
                  <article className="rounded-md border border-[#DCDDD6] bg-[#F5F5F0] p-6">
                    <div className="font-mono text-[11px] font-semibold text-[#325EBA]">
                      {copy.research.biprismTag}
                    </div>
                    <h3 className="mt-2 text-xl font-bold tracking-tight text-[#171A1D]">
                      {copy.research.biprismTitle}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#747B82]">
                      {copy.research.biprismBody}
                    </p>
                    <a
                      href={LINKS.biprism}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#171A1D] underline-offset-4 hover:text-[#325EBA] hover:underline"
                    >
                      <GithubLogo size={15} />
                      {copy.research.inspectRepo}
                      <ArrowUpRight size={13} />
                    </a>
                  </article>

                  <article className="rounded-md border border-[#DCDDD6] bg-white p-6">
                    <div className="font-mono text-[11px] font-semibold text-[#747B82]">
                      {copy.research.secondaryTag}
                    </div>
                    <h3 className="mt-2 text-lg font-bold tracking-tight text-[#171A1D]">
                      {copy.research.secondaryTitle}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#747B82]">
                      {copy.research.secondaryBody}
                    </p>
                    <a
                      href={LINKS.dbutils}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#171A1D] underline-offset-4 hover:text-[#325EBA] hover:underline"
                    >
                      <GithubLogo size={15} />
                      {copy.research.inspectRepo}
                      <ArrowUpRight size={13} />
                    </a>
                  </article>
                </div>

                <div className="lg:col-span-7">
                  <InterpretabilityCanvas copy={copy.research.heatmap} />
                </div>
              </div>
            </div>
          </section>

          {/* ================= /0.3 TRAJECTORY ================= */}
          <section id="background" className="scroll-mt-16 border-b border-[#DCDDD6] py-20 sm:py-24">
            <div className="mx-auto max-w-container px-5 sm:px-8">
              <p className="font-mono text-xs font-semibold tracking-wider text-[#325EBA]">
                {copy.background.index}
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#171A1D] sm:text-4xl">
                {copy.background.title}
              </h2>

              <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-2">
                <div>
                  <h3 className="border-b border-[#171A1D] pb-2.5 font-mono text-xs font-bold uppercase tracking-wider text-[#171A1D]">
                    {copy.background.experienceTitle}
                  </h3>
                  <div className="divide-y divide-[#DCDDD6]">
                    {copy.background.experience.map((item) => (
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
                        <p className="mt-2.5 text-sm leading-relaxed text-[#747B82]">
                          {item.summary}
                        </p>
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {item.stack.map((tech) => (
                            <span
                              key={tech}
                              className="rounded border border-[#DCDDD6] bg-white px-2 py-0.5 font-mono text-[11px] text-[#747B82]"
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
                    {copy.background.educationTitle}
                  </h3>
                  <div className="divide-y divide-[#DCDDD6]">
                    {copy.background.education.map((item) => (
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

          {/* ================= /0.4 STACK MATRIX ================= */}
          <section id="stack" className="scroll-mt-16 border-b border-[#DCDDD6] bg-white py-20 sm:py-24">
            <div className="mx-auto max-w-container px-5 sm:px-8">
              <p className="font-mono text-xs font-semibold tracking-wider text-[#325EBA]">
                {copy.stack.index}
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#171A1D] sm:text-4xl">
                {copy.stack.title}
              </h2>

              <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
                {copy.stack.groups.map((group) => (
                  <div
                    key={group.code}
                    className="rounded-md border border-[#DCDDD6] bg-[#F5F5F0] p-6"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-[#171A1D]">
                        {group.title}
                      </h3>
                      <span className="font-mono text-[11px] font-semibold text-[#325EBA]">
                        {group.code}
                      </span>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className="rounded border border-[#DCDDD6] bg-white px-2.5 py-1 text-xs font-medium text-[#171A1D]"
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

          {/* ================= /0.5 CONTACT & DARK CLOSING BAND (Anthropic signature) ================= */}
          <section id="contact" className="scroll-mt-16 bg-[#171A1D] py-20 text-[#F5F5F0] sm:py-24">
            <div className="mx-auto max-w-container px-5 sm:px-8">
              <p className="font-mono text-xs font-semibold tracking-wider text-[#8FB0F0]">
                {copy.contact.index}
              </p>
              <h2 className="mt-3 max-w-3xl text-3xl leading-[1.12] tracking-tight sm:text-4xl">
                <span className="font-bold">{copy.contact.lead}</span>{' '}
                <span className="font-editorial font-normal text-[#DCDDD6]">
                  {copy.contact.statement}
                </span>
              </h2>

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
                onClick={() => setShowCookieBanner(true)}
                className="hover:text-white"
              >
                {copy.footer.cookieSettings}
              </button>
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
                  aria-label={copy.pipeline.closeBlueprint}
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
