import { useState } from 'react';

// NQ-Open replication, Gemma 3 4B IT, layer 17, primary judge J1.
// Source: Biprism docs/validation/closure-report.md, “Baselines, kept separate”.
const BRIER = [0.1925, 0.1690, 0.1600];
const AXIS = [0.15, 0.16, 0.17, 0.18, 0.19, 0.20];
// PRE-CAUSAL-001 primary D estimates and 95% intervals, from the pinned result
// SHA-256 6f3a0eaa6da71ff0c14fe74329e78b385eb33a485ec6691bb970170270c7a606.
const TARGETS = [["a13",0.0020017157563625965,-0.006545706926277904,0.010660469932018529],["q13",0.0037164093767867354,-0.005635413237015135,0.012820604160729544],["a17",0.0020017157563625965,-0.008410733853776477,0.012363590943062632],["q17",-0.0034315127251930227,-0.012849873915500166,0.006048474249326013],["a21",0.013440091507006004,0.004891910609443483,0.021910648379313592],["q21",0.0037174721189591076,-0.00589558084285911,0.01337126600284495]];
const position = (x) => ((x - 0.15) / 0.05) * 100;
const causalPosition = (x) => ((x + 0.035) / 0.07) * 100;

export default function InterpretabilityCanvas({ copy, lang, theme = 'dark' }) {
  const [mode, setMode] = useState('prediction');
  const locale = lang === 'es' ? 'es-ES' : 'en-GB';
  const format = (v, digits = 4) => new Intl.NumberFormat(locale, {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(v);
  const sourceBase = 'https://github.com/ajmedinaf/Biprism/blob/main/docs/validation/';
  const sourceMap = {
    prediction: sourceBase + 'closure-report-2026-12-22.md',
    ptrue: sourceBase + 'pre-rel-002-result.md',
    causal: sourceBase + 'closure-report-2026-12-22.md',
    erasure: sourceBase + 'mis5-key-erasure-result.md',
    rag: sourceBase + 'pre-rag-001-result.md',
  };
  const signed = (v, digits = 4) => (v < 0 ? '−' : '+') + format(Math.abs(v), digits);
  const figSuffix = theme === 'light' ? 'light' : 'dark';

  return (
    <figure className="overflow-hidden rounded-md border border-[var(--border)] bg-[var(--surface)]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--surface-subtle)] px-4 py-3">
        <h3 className="text-sm font-semibold text-[var(--ink)]">{copy.title}</h3>
        <div className="inline-flex max-w-full flex-wrap rounded-full border border-[var(--border)] bg-[var(--bg)] p-0.5 text-xs" role="group" aria-label={copy.modeAria}>
          {['prediction', 'ptrue', 'causal', 'erasure', 'rag'].map((key) => (
            <button type="button" key={key} aria-pressed={mode === key} aria-controls="biprism-panel"
              onClick={() => setMode(key)}
              className={'min-h-[40px] rounded-full px-3 font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ink)] ' +
                (mode === key ? 'bg-[var(--accent)] text-white dark:text-[#0A0909]' : 'text-[var(--ink-secondary)] hover:text-[var(--ink)]')}>
              {copy[key]}
            </button>
          ))}
        </div>
      </div>
      <div id="biprism-panel" aria-live="polite" className="px-4 pb-5 pt-4 sm:px-5">
        {mode === 'prediction' && (
          <>
            <p className="font-mono text-xs leading-relaxed text-[var(--ink-secondary)]">{copy.predictContext}</p>
            <ul className="mt-4 space-y-3">
              {BRIER.map((value, i) => (
                <li key={value} className="space-y-1.5">
                  <div className="flex items-start justify-between gap-2 text-sm leading-tight">
                    <span className={i === 2 ? 'font-semibold text-[var(--ink)]' : 'text-[var(--ink-secondary)]'}>{copy.series[i]}</span>
                    <span className="shrink-0 font-mono font-semibold tabular-nums text-[var(--ink)]">{format(value)}</span>
                  </div>
                  <div aria-hidden="true" className="relative mx-1 flex h-3 items-center">
                    <div className="w-full border-t border-[var(--border-strong)]" />
                    <span style={{ left: position(value) + '%' }} className={'absolute top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full ' +
                      (i === 2 ? 'bg-[var(--accent)] ring-1 ring-[var(--ink)]' : 'border border-[var(--ink-secondary)] bg-[var(--surface)]')} />
                  </div>
                </li>
              ))}
            </ul>
            <div className="relative mx-1 mt-2 h-4 font-mono text-[10px] tabular-nums text-[var(--ink-secondary)]" aria-hidden="true">
              {AXIS.map((value, i) => <span key={value} className="absolute" style={{ left: position(value) + '%', transform: 'translateX(' + (i === 0 ? '0%' : i === AXIS.length - 1 ? '-100%' : '-50%') + ')' }}>{format(value, 2)}</span>)}
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[var(--ink-secondary)]"><strong className="font-semibold text-[var(--ink)]">{format(0.0090)} {copy.gain}</strong> {copy.predictNote}</p>
          </>
        )}
        {mode === 'ptrue' && (
          <>
            <p className="font-mono text-xs leading-relaxed text-[var(--ink-secondary)]">{copy.ptrueContext}</p>
            <img
              src={`/images/biprism-ptrue-${figSuffix}.svg`}
              alt={copy.ptrueAlt}
              width="710"
              height="374"
              loading="lazy"
              decoding="async"
              className="mt-3 block h-auto w-full rounded border border-[var(--border)]"
            />
            <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">{copy.ptrueNote}</p>
          </>
        )}
        {mode === 'causal' && (
          <>
            <p className="font-mono text-xs leading-relaxed text-[var(--ink-secondary)]">{copy.causalContext}</p>
            <p className="mt-4 text-sm leading-relaxed text-[var(--ink)]">{copy.causalLine}</p>
            <div className="mt-4 grid grid-cols-[max-content_minmax(0,1fr)] items-stretch gap-x-3">
              <p className="sr-only">{copy.metric}</p>
              <div aria-hidden="true" className="col-start-2 relative h-5 font-mono text-[10px] tabular-nums text-[var(--ink-secondary)]">
                {[-0.03, 0, 0.03].map((value) => (
                  <span key={value} className="absolute -translate-x-1/2" style={{ left: causalPosition(value) + '%' }}>
                    {value === 0 ? '0' : signed(value, 2)}
                  </span>
                ))}
              </div>
              <div aria-hidden="true" className="col-start-2 row-start-2 relative overflow-hidden border-y border-[var(--border)]">
                <div className="absolute inset-y-0 border-x border-dashed border-[var(--ink-secondary)] bg-[var(--surface-subtle)]" style={{ left: causalPosition(-0.03) + '%', right: (100 - causalPosition(0.03)) + '%' }} />
                <div className="absolute inset-y-0 left-1/2 border-l border-[var(--ink-secondary)] opacity-60" />
                {TARGETS.map(([id, estimate, low, high]) => (
                  <div key={id} className="relative h-6 border-b border-[var(--border)] last:border-b-0">
                    <div className="absolute top-1/2 h-0.5 -translate-y-1/2 bg-[var(--ink-secondary)]" style={{ left: causalPosition(low) + '%', width: (causalPosition(high) - causalPosition(low)) + '%' }} />
                    <div className="absolute top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--accent)] ring-1 ring-[var(--surface)]" style={{ left: causalPosition(estimate) + '%' }} />
                  </div>
                ))}
              </div>
              <ul aria-hidden="true" className="col-start-1 row-start-2 self-center font-mono text-[11px] leading-6 text-[var(--ink-secondary)]">
                {TARGETS.map(([id]) => <li key={id}>{id.toUpperCase()}</li>)}
              </ul>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-[var(--ink-secondary)]">{copy.metric} {copy.targetsKey}</p>
            <details className="mt-3 border-t border-[var(--border)] pt-2">
              <summary className="cursor-pointer py-1 text-xs font-semibold text-[var(--ink)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">{copy.exact}</summary>
              <table className="mt-1 w-full text-left font-mono text-[11px] tabular-nums text-[var(--ink-secondary)]">
                <thead><tr><th scope="col">{copy.target}</th><th scope="col">{copy.estimate}</th><th scope="col">{copy.interval}</th></tr></thead>
                <tbody>{TARGETS.map(([id, estimate, low, high]) => <tr key={id} className="border-t border-[var(--border)]">
                  <th scope="row" className="py-1 font-semibold">{id.toUpperCase()}</th><td>{signed(estimate)}</td><td>{signed(low)} / {signed(high)}</td>
                </tr>)}</tbody>
              </table>
            </details>
            <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">{copy.causalNote}</p>
          </>
        )}
        {mode === 'erasure' && (
          <>
            <p className="font-mono text-xs leading-relaxed text-[var(--ink-secondary)]">{copy.erasureContext}</p>
            <img
              src={`/images/biprism-erasure-${figSuffix}.svg`}
              alt={copy.erasureAlt}
              width="710"
              height="374"
              loading="lazy"
              decoding="async"
              className="mt-3 block h-auto w-full rounded border border-[var(--border)]"
            />
            <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">{copy.erasureNote}</p>
          </>
        )}
        {mode === 'rag' && (
          <>
            <p className="font-mono text-xs leading-relaxed text-[var(--ink-secondary)]">{copy.ragContext}</p>
            <img
              src={`/images/biprism-rag-${figSuffix}.svg`}
              alt={copy.ragAlt}
              width="710"
              height="374"
              loading="lazy"
              decoding="async"
              className="mt-3 block h-auto w-full rounded border border-[var(--border)]"
            />
            <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">{copy.ragNote}</p>
          </>
        )}
      </div>
      <figcaption className="border-t border-[var(--border)] bg-[var(--surface-subtle)] px-4 py-3 text-xs leading-relaxed text-[var(--ink-secondary)]">
        <a className="font-semibold text-[var(--ink)] underline underline-offset-4" href={sourceMap[mode]}>{copy.source}</a>
      </figcaption>
    </figure>
  );
}
