import { useEffect, useRef, useState } from 'react';

const LAYERS = 8;
const TOKENS = 12;
const TOKEN_LABELS = ['<bos>', 'def', 'verify', '(', 'patch', ')', ':', 'run', 'docker', '--no-net', 'assert', 'pass'];

// Deterministic illustrative activation values for baseline vs causal patching delta
function cellValue(layer, token, mode) {
  const base =
    0.18 +
    0.42 * Math.exp(-((layer - 4.2) ** 2) / 5.5) * Math.exp(-((token - 7.5) ** 2) / 14) +
    0.25 * Math.exp(-((layer - 2.1) ** 2) / 3.2) * Math.exp(-((token - 4.0) ** 2) / 6) +
    0.08 * Math.sin(layer * 1.7 + token * 0.9);
  const clampedBase = Math.max(0.05, Math.min(0.95, base));
  if (mode === 'baseline') return clampedBase;
  // Causal intervention delta highlights safety-relevant circuit at layers 4-6, tokens 7-10
  const circuit =
    0.88 * Math.exp(-((layer - 5.0) ** 2) / 2.2) * Math.exp(-((token - 8.8) ** 2) / 3.6) -
    0.18 * Math.exp(-((layer - 1.5) ** 2) / 2.0) * Math.exp(-((token - 2.0) ** 2) / 3.0);
  return Math.max(-0.35, Math.min(0.95, circuit));
}

export default function InterpretabilityCanvas({ copy }) {
  const canvasRef = useRef(null);
  const [mode, setMode] = useState('intervention');
  const [hoverCell, setHoverCell] = useState({ layer: 5, token: 9 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const draw = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.clientWidth || 640;
      const h = canvas.clientHeight || 270;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.save();
      ctx.scale(dpr, dpr);

      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, w, h);

      const left = 46;
      const top = 26;
      const right = 18;
      const bottom = 36;
      const gridW = w - left - right;
      const gridH = h - top - bottom;
      const cellW = gridW / TOKENS;
      const cellH = gridH / LAYERS;

      for (let l = 0; l < LAYERS; l++) {
        const rowY = top + (LAYERS - 1 - l) * cellH;
        ctx.fillStyle = '#747B82';
        ctx.font = '600 9.5px "Cascadia Mono", Consolas, monospace';
        ctx.fillText(`L${l}`, 14, rowY + cellH * 0.62);

        for (let t = 0; t < TOKENS; t++) {
          const val = cellValue(l, t, mode);
          const x = left + t * cellW;
          if (mode === 'baseline') {
            const alpha = Math.max(0.06, Math.min(0.88, val));
            ctx.fillStyle = `rgba(23, 26, 29, ${alpha.toFixed(2)})`;
          } else if (val >= 0) {
            const alpha = Math.max(0.06, Math.min(0.92, val));
            ctx.fillStyle = `rgba(50, 94, 186, ${alpha.toFixed(2)})`;
          } else {
            ctx.fillStyle = `rgba(116, 123, 130, ${Math.min(0.45, Math.abs(val)).toFixed(2)})`;
          }
          ctx.fillRect(x + 1.5, rowY + 1.5, cellW - 3, cellH - 3);

          if (hoverCell.layer === l && hoverCell.token === t) {
            ctx.strokeStyle = '#171A1D';
            ctx.lineWidth = 1.6;
            ctx.strokeRect(x + 1.5, rowY + 1.5, cellW - 3, cellH - 3);
          }
        }
      }

      // Token labels on X axis
      ctx.fillStyle = '#747B82';
      ctx.font = '500 9px "Cascadia Mono", Consolas, monospace';
      for (let t = 0; t < TOKENS; t++) {
        const x = left + t * cellW + 3;
        ctx.fillText(TOKEN_LABELS[t], x, h - 12, cellW - 4);
      }

      ctx.restore();
    };

    draw();
    window.addEventListener('resize', draw);
    return () => window.removeEventListener('resize', draw);
  }, [mode, hoverCell]);

  const handleMove = (event) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const left = 46;
    const top = 26;
    const right = 18;
    const bottom = 36;
    const gridW = rect.width - left - right;
    const gridH = rect.height - top - bottom;
    if (x < left || x > rect.width - right || y < top || y > rect.height - bottom) return;
    const t = Math.min(TOKENS - 1, Math.max(0, Math.floor(((x - left) / gridW) * TOKENS)));
    const l = Math.min(LAYERS - 1, Math.max(0, LAYERS - 1 - Math.floor(((y - top) / gridH) * LAYERS)));
    setHoverCell({ layer: l, token: t });
  };

  const activeVal = cellValue(hoverCell.layer, hoverCell.token, mode);

  return (
    <div className="overflow-hidden rounded-md border border-[#DCDDD6] bg-white">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#DCDDD6] bg-[#F5F5F0] px-4 py-2.5">
        <span className="font-mono text-[11px] font-semibold text-[#171A1D]">
          FIG. 02 · {copy.title}
        </span>
        <div className="inline-flex rounded border border-[#DCDDD6] bg-white p-0.5 font-mono text-[11px]">
          <button
            type="button"
            onClick={() => setMode('baseline')}
            className={`rounded px-2.5 py-1 transition-colors ${
              mode === 'baseline' ? 'bg-[#171A1D] text-white' : 'text-[#747B82] hover:text-[#171A1D]'
            }`}
          >
            {copy.baselineBtn}
          </button>
          <button
            type="button"
            onClick={() => setMode('intervention')}
            className={`rounded px-2.5 py-1 transition-colors ${
              mode === 'intervention' ? 'bg-[#325EBA] text-white' : 'text-[#747B82] hover:text-[#171A1D]'
            }`}
          >
            {copy.interventionBtn}
          </button>
        </div>
      </div>

      <canvas
        ref={canvasRef}
        onMouseMove={handleMove}
        className="block h-[260px] w-full cursor-crosshair"
        aria-label={copy.aria}
      />

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#DCDDD6] bg-[#F5F5F0] px-4 py-2 font-mono text-[11px] text-[#747B82]">
        <span>
          PROBE: <strong className="text-[#171A1D]">L{hoverCell.layer}</strong> ·{' '}
          <strong className="text-[#171A1D]">{TOKEN_LABELS[hoverCell.token]}</strong> ·{' '}
          <strong className="text-[#325EBA]">
            {mode === 'intervention' && activeVal >= 0 ? '+' : ''}
            {activeVal.toFixed(2)}
          </strong>
        </span>
        <span>{copy.note}</span>
      </div>
    </div>
  );
}
