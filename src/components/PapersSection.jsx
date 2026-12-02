import { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, FileText } from '@phosphor-icons/react';
import { PAPERS, PAPER_CATEGORIES } from '../data/papers';

export default function PapersSection({ copy, lang }) {
  const [category, setCategory] = useState('all');
  const railRef = useRef(null);

  const categories = PAPER_CATEGORIES[lang] || PAPER_CATEGORIES.en;
  const visiblePapers =
    category === 'all' ? PAPERS : PAPERS.filter((paper) => paper.category === category);

  const scrollRail = (direction) => {
    const rail = railRef.current;
    if (!rail) return;
    const cardWidth = Math.min(rail.clientWidth * 0.85, 440);
    rail.scrollBy({ left: direction * cardWidth, behavior: 'smooth' });
  };

  return (
    <section id="writing" className="scroll-mt-16 border-b border-[var(--border)] py-16 sm:py-24">
      <div className="mx-auto max-w-container px-5 sm:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[var(--accent)]">{copy.writing.eyebrow}</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[var(--ink)] sm:text-4xl">
              {copy.writing.heading}
            </h2>
            <p className="mt-2.5 text-base leading-relaxed text-[var(--ink-secondary)]">
              {copy.writing.subtitle}
            </p>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-end">
            <button
              type="button"
              onClick={() => scrollRail(-1)}
              aria-label={copy.writing.prevLabel}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--ink)] transition-colors hover:border-[var(--ink)] active:scale-[0.97]"
            >
              <ArrowLeft size={16} />
            </button>
            <button
              type="button"
              onClick={() => scrollRail(1)}
              aria-label={copy.writing.nextLabel}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--ink)] transition-colors hover:border-[var(--ink)] active:scale-[0.97]"
            >
              <ArrowRight size={16} />
            </button>
          </div>
        </div>

        <div
          className="mt-6 flex flex-wrap items-center gap-2"
          role="tablist"
          aria-label={copy.writing.filterAria}
        >
          {categories.map((cat) => {
            const active = category === cat.id;
            const count =
              cat.id === 'all'
                ? PAPERS.length
                : PAPERS.filter((p) => p.category === cat.id).length;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setCategory(cat.id);
                  if (railRef.current) railRef.current.scrollTo({ left: 0, behavior: 'smooth' });
                }}
                className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-full border px-3.5 text-xs font-medium transition-colors ${
                  active
                    ? 'border-[var(--ink)] bg-[var(--ink)] text-[var(--bg)]'
                    : 'border-[var(--border)] bg-[var(--surface)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink)]'
                }`}
              >
                <span>{cat.label}</span>
                <span className="font-mono text-[11px] opacity-75">{count}</span>
              </button>
            );
          })}
        </div>

        <div
          ref={railRef}
          tabIndex={0}
          aria-label={copy.writing.carouselAria}
          className="mt-8 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
        >
          {visiblePapers.map((paper) => {
            const localized = paper[lang] || paper.en;
            return (
              <article
                key={paper.id}
                className="flex w-[88vw] max-w-[440px] shrink-0 snap-start flex-col justify-between rounded-md border border-[var(--border)] bg-[var(--surface)] p-6 transition-colors hover:border-[var(--border-strong)] sm:w-[410px]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                    <span className="font-semibold text-[var(--accent)]">{paper.id}</span>
                    <span className="text-[var(--ink-secondary)]">{paper.date}</span>
                  </div>

                  <div className="mt-2 text-xs font-medium text-[var(--ink-secondary)]">
                    {localized.badge}
                  </div>

                  <h3 className="mt-2.5 text-lg font-bold leading-snug tracking-tight text-[var(--ink)]">
                    {localized.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {localized.abstract}
                  </p>

                  <div className="mt-4 overflow-x-auto rounded border border-[var(--border)] bg-[var(--surface-subtle)] px-3 py-2 font-mono text-[11px] text-[var(--ink)]">
                    {paper.equationPreview}
                  </div>
                </div>

                <div className="mt-6 border-t border-[var(--border)] pt-4">
                  <div className="flex items-center justify-between gap-3 text-[11px] font-mono text-[var(--ink-secondary)]">
                    <span>
                      {paper.figuresCount} {copy.writing.figuresUnit} &middot;{' '}
                      {paper.equationsCount} {copy.writing.equationsUnit}
                    </span>
                    <span>IEEE format</span>
                  </div>

                  <div className="mt-3 flex flex-wrap items-center gap-3">
                    <a
                      href={paper.paperHref}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[var(--ink)] px-4 text-xs font-semibold text-[var(--bg)] transition-opacity hover:opacity-90"
                    >
                      <FileText size={14} />
                      {localized.readCta}
                    </a>
                    <a
                      href={paper.repoHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-1 px-2 text-xs font-medium text-[var(--ink-secondary)] hover:text-[var(--ink)]"
                    >
                      {localized.evidenceCta}
                      <ArrowUpRight size={13} />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
