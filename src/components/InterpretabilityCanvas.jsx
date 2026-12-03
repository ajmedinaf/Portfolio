import { useEffect, useRef, useState } from 'react';

const LAYERS = 8;
const TOKENS = 12;
const TOKEN_LABELS = ['<bos>', 'def', 'verify', '(', 'patch', ')', ':', 'run', 'docker', '--no-net', 'assert', 'pass'];

function cellValue(layer, token, mode) {
  const base =
    0.18 +
    0.42 * Math.exp(-((layer - 4.2) ** 2) / 5.5) * Math.exp(-((token - 7.5) ** 2) / 14) +
    0.25 * Math.exp(-((layer - 2.1) ** 2) / 3.2) * Math.exp(-((token - 4.0) ** 2) / 6) +
    0.08 * Math.sin(layer * 1.7 + token * 0.9);
  const clampedBase = Math.max(0.05, Math.min(0.95, base));
  if (mode === 'baseline') return clampedBase;
  const circuit =
    0.88 * Math.exp(-((layer - 5.0) ** 2) / 2.2) * Math.exp(-((token - 8.8) ** 2) / 3.6) -
    0.18 * Math.exp(-((layer - 1.5) ** 2) / 2.0) * Math.exp(-((token - 2.0) ** 2) / 3.0);
  return Math.max(-0.35, Math.min(0.95, circuit));
}

export default function InterpretabilityCanvas({ copy, theme }) {
  const canvasRef = useRef(null);
  const [mode, setMode] = useState('intervention');
  const [hoverCell, setHoverCell] = useState({ layer: 5, token: 9 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const isDark = theme === 'dark';

    const draw = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.clientWidth || 640;
      const h = canvas.clientHeight || 260;
      // Reassigning width/height reallocates the backing store, so only do it when the size changes
      // (hovering or using arrow keys re-runs this effect on every cell change).
      const pxW = Math.round(w * dpr);
      const pxH = Math.round(h * dpr);
      if (canvas.width !== pxW || canvas.height !== pxH) {
        canvas.width = pxW;
        canvas.height = pxH;
      }
      ctx.save();
      ctx.scale(dpr, dpr);

      ctx.fillStyle = isDark ? '#13161B' : '#FFFFFF';
      ctx.fillRect(0, 0, w, h);

      const isCompact = w < 520;
      const left = isCompact ? 34 : 46;
      const top = 20;
      const right = 14;
      const bottom = isCompact ? 50 : 36;
      const gridW = w - left - right;
      const gridH = h - top - bottom;
      const cellW = gridW / TOKENS;
      const cellH = gridH / LAYERS;

      for (let l = 0; l < LAYERS; l++) {
        const rowY = top + (LAYERS - 1 - l) * cellH;
        ctx.fillStyle = isDark ? '#9EA6B2' : '#565D65';
        ctx.font = '600 9.5px "Cascadia Mono", Consolas, monospace';
        ctx.fillText(`L${l}`, isCompact ? 8 : 14, rowY + cellH * 0.62);

        for (let t = 0; t < TOKENS; t++) {
          const val = cellValue(l, t, mode);
          const x = left + t * cellW;
          if (mode === 'baseline') {
            const alpha = Math.max(0.08, Math.min(0.88, val));
            ctx.fillStyle = isDark
              ? `rgba(242, 242, 237, ${(alpha * 0.65).toFixed(2)})`
              : `rgba(23, 26, 29, ${alpha.toFixed(2)})`;
          } else if (val >= 0) {
            const alpha = Math.max(0.08, Math.min(0.92, val));
            ctx.fillStyle = isDark
              ? `rgba(109, 152, 240, ${alpha.toFixed(2)})`
              : `rgba(50, 94, 186, ${alpha.toFixed(2)})`;
          } else {
            ctx.fillStyle = isDark
              ? `rgba(158, 166, 178, ${Math.min(0.35, Math.abs(val)).toFixed(2)})`
              : `rgba(86, 93, 101, ${Math.min(0.4, Math.abs(val)).toFixed(2)})`;
          }
          ctx.fillRect(x + 1.5, rowY + 1.5, cellW - 3, cellH - 3);

          if (hoverCell.layer === l && hoverCell.token === t) {
            ctx.strokeStyle = isDark ? '#F2F2ED' : '#171A1D';
            ctx.lineWidth = 1.6;
            ctx.strokeRect(x + 1.5, rowY + 1.5, cellW - 3, cellH - 3);
          }
        }
      }

      ctx.fillStyle = isDark ? '#9EA6B2' : '#565D65';
      ctx.font = '500 9px "Cascadia Mono", Consolas, monospace';
      for (let t = 0; t < TOKENS; t++) {
        if (isCompact) {
          ctx.save();
          ctx.translate(left + t * cellW + cellW * 0.55, top + gridH + 10);
          ctx.rotate(-Math.PI / 4.5);
          ctx.textAlign = 'right';
          ctx.fillText(TOKEN_LABELS[t], 0, 0);
          ctx.restore();
        } else {
          const x = left + t * cellW + 3;
          ctx.fillText(TOKEN_LABELS[t], x, h - 12, cellW - 4);
        }
      }

      ctx.restore();
    };

    draw();
    window.addEventListener('resize', draw);
    return () => window.removeEventListener('resize', draw);
  }, [mode, hoverCell, theme]);

  const handleMove = (event) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const isCompact = rect.width < 520;
    const left = isCompact ? 34 : 46;
    const top = 20;
    const right = 14;
    const bottom = isCompact ? 50 : 36;
    const gridW = rect.width - left - right;
    const gridH = rect.height - top - bottom;
    if (x < left || x > rect.width - right || y < top || y > rect.height - bottom) return;
    const t = Math.min(TOKENS - 1, Math.max(0, Math.floor(((x - left) / gridW) * TOKENS)));
    const l = Math.min(LAYERS - 1, Math.max(0, LAYERS - 1 - Math.floor(((y - top) / gridH) * LAYERS)));
    setHoverCell((prev) => (prev.layer === l && prev.token === t ? prev : { layer: l, token: t }));
  };

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      setHoverCell((c) => ({ ...c, token: Math.min(TOKENS - 1, c.token + 1) }));
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      setHoverCell((c) => ({ ...c, token: Math.max(0, c.token - 1) }));
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setHoverCell((c) => ({ ...c, layer: Math.min(LAYERS - 1, c.layer + 1) }));
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      setHoverCell((c) => ({ ...c, layer: Math.max(0, c.layer - 1) }));
    }
  };

  const activeVal = cellValue(hoverCell.layer, hoverCell.token, mode);

  return (
    <div className="overflow-hidden rounded-md border border-[var(--border)] bg-[var(--surface)]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--surface-subtle)] px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-[var(--ink)]">{copy.title}</span>
          <span className="rounded border border-[var(--border-strong)] bg-[var(--bg)] px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wide text-[var(--ink-secondary)]">
            {copy.schematicTag}
          </span>
        </div>
        <div
          className="inline-flex rounded-full border border-[var(--border)] bg-[var(--bg)] p-0.5 text-xs"
          role="group"
          aria-label={copy.modeAria}
        >
          <button
            type="button"
            onClick={() => setMode('baseline')}
            aria-pressed={mode === 'baseline'}
            className={`min-h-[40px] rounded-full px-3.5 font-medium transition-colors ${
              mode === 'baseline'
                ? 'bg-[var(--ink)] text-[var(--bg)]'
                : 'text-[var(--ink-secondary)] hover:text-[var(--ink)]'
            }`}
          >
            {copy.baselineBtn}
          </button>
          <button
            type="button"
            onClick={() => setMode('intervention')}
            aria-pressed={mode === 'intervention'}
            className={`min-h-[40px] rounded-full px-3.5 font-medium transition-colors ${
              mode === 'intervention'
                ? 'bg-[var(--accent)] font-semibold text-white dark:text-[#0C0E11]'
                : 'text-[var(--ink-secondary)] hover:text-[var(--ink)]'
            }`}
          >
            {copy.interventionBtn}
          </button>
        </div>
      </div>

      {/* Explicit scale & axis legend (WWDC22 110340: Design an effective chart) */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] px-4 py-2 font-mono text-xs text-[var(--ink-secondary)]">
        <span>{copy.axisLabel}</span>
        <span className="inline-flex items-center gap-2">
          <span>{mode === 'intervention' ? '-0.35' : '0.00'}</span>
          <span
            aria-hidden="true"
            className="inline-block h-2 w-20 rounded-sm"
            style={{
              background:
                mode === 'intervention'
                  ? 'linear-gradient(90deg, rgba(158,166,178,0.4) 0%, rgba(158,166,178,0.08) 30%, var(--accent) 100%)'
                  : 'linear-gradient(90deg, rgba(158,166,178,0.12) 0%, var(--ink) 100%)',
            }}
          />
          <span>{mode === 'intervention' ? '+0.95 Δ' : '1.00'}</span>
        </span>
      </div>

      <canvas
        ref={canvasRef}
        tabIndex={0}
        onMouseMove={handleMove}
        onClick={handleMove}
        onKeyDown={handleKeyDown}
        role="img"
        aria-label={copy.aria}
        className="block h-[270px] w-full cursor-crosshair touch-pan-y focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent)]"
      />

      <div
        aria-live="polite"
        className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] bg-[var(--surface-subtle)] px-4 py-2.5 font-mono text-xs text-[var(--ink-secondary)]"
      >
        <span>
          {copy.layerPrefix} <strong className="text-[var(--ink)]">L{hoverCell.layer}</strong>,{' '}
          {copy.tokenPrefix}{' '}
          <strong className="text-[var(--ink)]">{TOKEN_LABELS[hoverCell.token]}</strong>:{' '}
          <strong className="text-[var(--accent)]">
            {mode === 'intervention' && activeVal >= 0 ? '+' : ''}
            {activeVal.toFixed(2)}
          </strong>
        </span>
        <span>{copy.note}</span>
      </div>
    </div>
  );
}
