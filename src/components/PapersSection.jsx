import { ArrowUpRight } from './Icons';
import { PUBLICATIONS } from '../data/papers';
import Section from './Section';
import Reveal from './Reveal';
import Split from './Split';

export default function PapersSection({ copy, lang }) {
  // Group publications by year in descending order while preserving entry order
  const groups = PUBLICATIONS.reduce((acc, pub) => {
    const existing = acc.find((group) => group.year === pub.year);
    if (existing) {
      existing.items.push(pub);
    } else {
      acc.push({ year: pub.year, items: [pub] });
    }
    return acc;
  }, []);

  return (
    <Section
      id="writing"
      surface="surface"
      aria-labelledby="writing-heading"
      className="section-band"
    >
      <div className="section-shell">
        <Reveal variant="group" className="max-w-2xl">
          <Split
            as="h2"
            id="writing-heading"
            className="text-[clamp(1.85rem,2.8vw,2.65rem)] font-bold tracking-tight text-[var(--ink)]"
          >
            {copy.writing.heading}
          </Split>
          <Split as="p" by="words" className="mt-3 text-base leading-relaxed text-[var(--ink-secondary)]">
            {copy.writing.subtitle}
          </Split>
        </Reveal>

        <div className="mt-12 space-y-12">
          {groups.map((group) => (
            <div key={group.year} className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-2">
                <h3 className="text-sm font-semibold tracking-tight text-[var(--ink-secondary)] lg:sticky lg:top-24 lg:pt-8">
                  {group.year}
                </h3>
              </div>

              <div className="divide-y divide-[var(--border)] border-y border-[var(--border)] lg:col-span-10">
                {group.items.map((pub) => {
                  const localized = pub[lang] || pub.en;
                  return (
                    <Reveal key={pub.id}>
                      <article className="grid grid-cols-[1fr_84px] items-start gap-4 py-8 sm:grid-cols-[1fr_132px] sm:gap-8">
                      <div className="min-w-0">
                        <p className="text-xs font-medium text-[var(--ink-secondary)]">
                          <span>{localized.date}</span>
                          <span aria-hidden="true" className="mx-2 text-[var(--border-strong)]">
                            &middot;
                          </span>
                          <span className="text-[var(--accent)]">{localized.type}</span>
                        </p>

                        <h4 className="mt-2.5 text-xl font-semibold leading-snug tracking-tight text-[var(--ink)] sm:text-[1.3rem]">
                          <a
                            href={pub.pdfHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="transition-colors hover:text-[var(--accent)] focus-visible:outline-none focus-visible:underline"
                          >
                            {localized.title}
                          </a>
                        </h4>

                        <p className="mt-3 max-w-[33rem] text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-[0.95rem]">
                          {localized.summary}
                        </p>

                        <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-1 text-sm">
                          <a
                            href={pub.pdfHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[44px] items-center gap-1 font-semibold text-[var(--accent)] underline-offset-4 hover:underline"
                          >
                            {localized.pdfLabel}
                            <ArrowUpRight size={14} />
                          </a>
                          <a
                            href={pub.webHref}
                            className="inline-flex min-h-[44px] items-center font-medium text-[var(--ink)] underline-offset-4 hover:text-[var(--accent)] hover:underline"
                          >
                            {localized.webLabel}
                          </a>
                          <a
                            href={pub.evidenceHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[44px] items-center gap-1 font-medium text-[var(--ink-secondary)] underline-offset-4 hover:text-[var(--ink)] hover:underline"
                          >
                            {localized.evidenceLabel}
                            <ArrowUpRight size={13} />
                          </a>
                        </div>
                      </div>

                      <a
                        href={pub.pdfHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${localized.pdfLabel}: ${localized.title}`}
                        className="group block w-[84px] shrink-0 overflow-hidden rounded-[3px] border border-[var(--border-strong)] bg-white transition-opacity hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] sm:w-[132px]"
                      >
                        <img
                          src={pub.thumbSrc}
                          alt={localized.thumbAlt}
                          width="380"
                          height="492"
                          loading="lazy"
                          decoding="async"
                          className="block aspect-[8.5/11] w-full object-cover object-top dark:brightness-[0.93]"
                        />
                      </a>
                      </article>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
