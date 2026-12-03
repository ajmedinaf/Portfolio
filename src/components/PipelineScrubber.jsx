import { useEffect, useRef, useState } from 'react';

const TOTAL_FRAMES = 120;
const CYCLE_MS = 4400;

function paletteFor(theme) {
  if (theme === 'dark') {
    return {
      bg: '#121010',
      grid: '#1E1A19',
      headerBg: '#0A0909',
      border: '#2B2624',
      ink: '#F1ECE8',
      muted: '#A8978F',
      accent: '#B8A49B',
      nodeIdle: '#151312',
      nodeActive: '#1C1918',
      panelBg: '#0D0B0B',
      badgeIdle: '#2B2624',
      badgeTextOnAccent: '#0A0909',
    };
  }
  return {
    bg: '#FFFFFF',
    grid: '#EFEAE6',
    headerBg: '#F5F2EF',
    border: '#DDD6D1',
    ink: '#1A1615',
    muted: '#5E5450',
    accent: '#6F5F58',
    nodeIdle: '#F5F2EF',
    nodeActive: '#FFFFFF',
    panelBg: '#F5F2EF',
    badgeIdle: '#DDD6D1',
    badgeTextOnAccent: '#FFFFFF',
  };
}

function drawBlueprintFrame(canvas, progress, theme) {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const pal = paletteFor(theme);
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const cssW = canvas.clientWidth || 720;
  const cssH = canvas.clientHeight || 400;
  if (canvas.width !== Math.round(cssW * dpr) || canvas.height !== Math.round(cssH * dpr)) {
    canvas.width = Math.round(cssW * dpr);
    canvas.height = Math.round(cssH * dpr);
  }

  ctx.save();
  ctx.scale(dpr, dpr);

  const w = cssW;
  const h = cssH;
  const p = Math.max(0, Math.min(1, progress));
  const activeStage = Math.min(3, Math.floor(p * 4));
  const frameNum = Math.min(TOTAL_FRAMES, Math.max(1, Math.round(p * TOTAL_FRAMES)));

  ctx.fillStyle = pal.bg;
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = pal.grid;
  ctx.lineWidth = 1;
  const step = 32;
  for (let x = step; x < w; x += step) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  for (let y = step; y < h; y += step) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }

  const isCompact = w < 520;

  ctx.fillStyle = pal.headerBg;
  ctx.fillRect(0, 0, w, 34);
  ctx.strokeStyle = pal.border;
  ctx.beginPath();
  ctx.moveTo(0, 34);
  ctx.lineTo(w, 34);
  ctx.stroke();

  ctx.fillStyle = pal.ink;
  ctx.font = '600 10.5px "Cascadia Mono", Consolas, monospace';
  ctx.fillText(isCompact ? 'CodeGuardian pipeline' : 'CodeGuardian execution pipeline', 14, 21);

  ctx.fillStyle = pal.accent;
  const counter = isCompact
    ? `Step ${activeStage + 1}/4`
    : `Step ${activeStage + 1} of 4 · Frame ${String(frameNum).padStart(3, '0')}`;
  const cw = ctx.measureText(counter).width;
  ctx.fillText(counter, w - cw - 14, 21);

  const nodes = [
    { idx: '01', title: 'Static scan', sub1: 'OpenGrep / Sonar', sub2: 'Pinned Git HEAD', dashed: false },
    { idx: '02', title: 'Bounded LLM', sub1: 'Ollama / OpenAI', sub2: 'No write, no exec', dashed: true },
    { idx: '03', title: 'Docker sandbox', sub1: 'UID 10001, no net', sub2: 'Read-only root', dashed: false },
    { idx: '04', title: 'Human review', sub1: '4,132 JUnit tests', sub2: 'No auto-merge', dashed: false },
  ];

  const padX = isCompact ? 12 : Math.max(18, w * 0.04);
  let panelY;

  if (isCompact) {
    const gap = 10;
    const nodeW = (w - padX * 2 - gap) / 2;
    const nodeH = 74;
    const topY = 48;

    nodes.forEach((node, i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const x = padX + col * (nodeW + gap);
      const y = topY + row * (nodeH + gap);
      const stageStart = i * 0.25;
      const isCurrent = i === activeStage;
      const isReached = p >= stageStart - 0.02;

      ctx.save();
      ctx.fillStyle = isCurrent ? pal.nodeActive : pal.nodeIdle;
      ctx.strokeStyle = isCurrent ? pal.accent : isReached ? pal.ink : pal.border;
      ctx.lineWidth = isCurrent ? 1.8 : 1.1;
      if (node.dashed) ctx.setLineDash([4, 3]);
      ctx.beginPath();
      ctx.roundRect(x, y, nodeW, nodeH, 6);
      ctx.fill();
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = isCurrent ? pal.accent : isReached ? pal.ink : pal.badgeIdle;
      ctx.fillRect(x + 10, y + 10, 22, 15);
      ctx.fillStyle = isCurrent ? pal.badgeTextOnAccent : isReached ? pal.bg : pal.muted;
      ctx.font = '700 9px "Cascadia Mono", Consolas, monospace';
      ctx.fillText(node.idx, x + 15, y + 21);

      ctx.fillStyle = isReached || isCurrent ? pal.ink : pal.muted;
      ctx.font = '700 11px "Satoshi", sans-serif';
      ctx.fillText(node.title, x + 38, y + 21, nodeW - 46);

      ctx.fillStyle = pal.muted;
      ctx.font = '500 9.5px "Cascadia Mono", Consolas, monospace';
      ctx.fillText(node.sub1, x + 10, y + 44, nodeW - 20);
      ctx.fillText(node.sub2, x + 10, y + 60, nodeW - 20);
      ctx.restore();
    });

    panelY = topY + nodeH * 2 + gap + 14;
  } else {
    const gap = Math.max(10, w * 0.022);
    const nodeW = (w - padX * 2 - gap * 3) / 4;
    const nodeH = h < 330 ? 90 : 104;
    const topY = h < 330 ? 46 : 64;

    for (let i = 0; i < 3; i++) {
      const x1 = padX + i * (nodeW + gap) + nodeW;
      const x2 = x1 + gap;
      const y = topY + nodeH / 2;
      const segProgress = Math.max(0, Math.min(1, (p - i * 0.25) / 0.25));

      ctx.strokeStyle = pal.border;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(x1, y);
      ctx.lineTo(x2, y);
      ctx.stroke();

      if (segProgress > 0) {
        const endX = x1 + (x2 - x1) * segProgress;
        ctx.strokeStyle = pal.accent;
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(x1, y);
        ctx.lineTo(endX, y);
        ctx.stroke();

        if (segProgress < 1) {
          ctx.fillStyle = pal.accent;
          ctx.beginPath();
          ctx.arc(endX, y, 3.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    nodes.forEach((node, i) => {
      const x = padX + i * (nodeW + gap);
      const stageStart = i * 0.25;
      const isCurrent = i === activeStage;
      const isReached = p >= stageStart - 0.02;

      ctx.save();
      ctx.fillStyle = isCurrent ? pal.nodeActive : pal.nodeIdle;
      ctx.strokeStyle = isCurrent ? pal.accent : isReached ? pal.ink : pal.border;
      ctx.lineWidth = isCurrent ? 1.8 : 1.1;
      if (node.dashed) ctx.setLineDash([5, 4]);
      ctx.beginPath();
      ctx.roundRect(x, topY, nodeW, nodeH, 6);
      ctx.fill();
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = isCurrent ? pal.accent : isReached ? pal.ink : pal.badgeIdle;
      ctx.fillRect(x + 10, topY + 10, 22, 15);
      ctx.fillStyle = isCurrent ? pal.badgeTextOnAccent : isReached ? pal.bg : pal.muted;
      ctx.font = '700 9px "Cascadia Mono", Consolas, monospace';
      ctx.fillText(node.idx, x + 15, topY + 21);

      ctx.fillStyle = isReached || isCurrent ? pal.ink : pal.muted;
      ctx.font = '700 11px "Satoshi", sans-serif';
      ctx.fillText(node.title, x + 10, topY + 44, nodeW - 20);

      ctx.fillStyle = pal.muted;
      ctx.font = '500 9.5px "Cascadia Mono", Consolas, monospace';
      ctx.fillText(node.sub1, x + 10, topY + 62, nodeW - 20);
      ctx.fillText(node.sub2, x + 10, topY + 77, nodeW - 20);
      ctx.restore();
    });

    panelY = topY + nodeH + (h < 330 ? 14 : 24);
  }

  const panelH = h - panelY - 12;
  ctx.fillStyle = pal.panelBg;
  ctx.strokeStyle = pal.border;
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.roundRect(padX, panelY, w - padX * 2, panelH, 6);
  ctx.fill();
  ctx.stroke();

  const stageSpecs = [
    {
      label: 'Step 1 · Deterministic detection and revision pinning',
      metrics: [
        ['Scanner', 'OpenGrep offline rules (or optional SonarQube)'],
        ['Revision', 'Isolated detached HEAD with Git hooks disabled'],
        ['Boundary', 'CodeGuardian fixes exact file, line, and function scope'],
      ],
    },
    {
      label: 'Step 2 · Quarantined patch synthesis',
      metrics: [
        ['Privileges', 'No host file writes and no code execution'],
        ['Inference', 'Local Ollama (RAM/VRAM tiered) or opt-in OpenAI'],
        ['Static gate', 'AST and signature checks before writing review.json'],
      ],
    },
    {
      label: 'Step 3 · Credential-free Docker verification',
      metrics: [
        ['Env wipe', 'API tokens cleared before spawning verify.py'],
        ['Sandbox', 'UID 10001, read-only root, no network, cap-drop ALL'],
        ['Baseline', 'Clean compile and test pass required before candidate'],
      ],
    },
    {
      label: 'Step 4 · Empirical proof and human acceptance',
      metrics: [
        ['Apache run', '4,132 JUnit tests passed with 0 failures offline'],
        ['Rejections', '3 of 4 compiling batch patches failed tests and stopped'],
        ['Control', 'Original checkout untouched; no automatic merges'],
      ],
    },
  ];

  const spec = stageSpecs[activeStage];
  const barX = padX + 14;
  const barW = w - padX * 2 - 28;
  ctx.fillStyle = pal.accent;
  ctx.font = '700 10.5px "Cascadia Mono", Consolas, monospace';
  ctx.fillText(spec.label, barX, panelY + 22, barW);

  const barY = panelY + 32;
  ctx.fillStyle = pal.border;
  ctx.fillRect(barX, barY, barW, 2.5);
  ctx.fillStyle = pal.accent;
  ctx.fillRect(barX, barY, barW * p, 2.5);

  const rowStep = isCompact || h < 330 ? 22 : 26;
  const keyColW = isCompact ? 76 : 92;
  spec.metrics.forEach(([k, v], idx) => {
    const ry = panelY + (isCompact || h < 330 ? 52 : 60) + idx * rowStep;
    if (ry > panelY + panelH - 8) return;
    ctx.fillStyle = pal.muted;
    ctx.font = '600 9.5px "Cascadia Mono", Consolas, monospace';
    ctx.fillText(k, barX, ry, keyColW - 6);
    ctx.fillStyle = pal.ink;
    ctx.font = isCompact ? '500 10.5px "Satoshi", sans-serif' : '500 11.5px "Satoshi", sans-serif';
    ctx.fillText(v, barX + keyColW, ry, barW - keyColW);
  });

  ctx.restore();
}

export default function PipelineScrubber({ stages, labels, theme }) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const progressRef = useRef(0.05);
  const themeRef = useRef(theme);
  const [activeStage, setActiveStage] = useState(0);
  const [reducedMotion] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    themeRef.current = theme;
    drawBlueprintFrame(canvasRef.current, progressRef.current, theme);
  }, [theme]);

  useEffect(() => {
    const reduced = reducedMotion;
    if (reduced) {
      progressRef.current = 0.05;
      drawBlueprintFrame(canvasRef.current, 0.05, themeRef.current);
    } else if (paused) {
      drawBlueprintFrame(canvasRef.current, progressRef.current, themeRef.current);
    }

    const onResize = () => drawBlueprintFrame(canvasRef.current, progressRef.current, themeRef.current);
    window.addEventListener('resize', onResize);

    // Reduced motion and an explicit pause both leave a static frame (WCAG 2.2.2).
    if (reduced || paused) {
      return () => window.removeEventListener('resize', onResize);
    }

    let rafId = 0;
    let isVisible = false;
    let lastTs = performance.now();
    let lastDrawTs = 0;

    const stopLoop = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const tick = (now) => {
      if (!isVisible || document.hidden) {
        rafId = 0;
        return;
      }
      const dt = Math.min(100, Math.max(0, now - lastTs));
      lastTs = now;
      const nextP = (progressRef.current + dt / CYCLE_MS) % 1;
      progressRef.current = nextP;

      const isCompact = (canvasRef.current?.clientWidth || 720) < 520;
      if (!isCompact || now - lastDrawTs >= 32) {
        lastDrawTs = now;
        drawBlueprintFrame(canvasRef.current, nextP, themeRef.current);
      }

      const nextStage = Math.min(3, Math.floor(nextP * 4));
      setActiveStage((prev) => (prev === nextStage ? prev : nextStage));
      rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (rafId || !isVisible || document.hidden) return;
      lastTs = performance.now();
      rafId = window.requestAnimationFrame(tick);
    };

    const onVisibility = () => {
      if (document.hidden) stopLoop();
      else startLoop();
    };

    const observer =
      typeof IntersectionObserver !== 'undefined' && containerRef.current
        ? new IntersectionObserver(
            ([entry]) => {
              isVisible = entry.isIntersecting;
              if (isVisible) startLoop();
              else stopLoop();
            },
            { rootMargin: '120px 0px' }
          )
        : null;

    if (observer && containerRef.current) {
      observer.observe(containerRef.current);
    } else {
      isVisible = true;
      startLoop();
    }

    drawBlueprintFrame(canvasRef.current, progressRef.current, themeRef.current);
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      stopLoop();
      if (observer) observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('resize', onResize);
    };
  }, [paused, reducedMotion]);

  const jumpToStage = (index) => {
    const targetP = index * 0.25 + 0.01;
    progressRef.current = targetP;
    setActiveStage(index);
    setPaused(true); // picking a stage means the visitor is inspecting it, so stop advancing
    drawBlueprintFrame(canvasRef.current, targetP, themeRef.current);
  };

  return (
    <div ref={containerRef} className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-stretch lg:gap-6">
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:col-span-6 lg:grid-cols-2" role="group" aria-label={labels.tablistAria}>
        {stages.map((stage, index) => {
          const isActive = index === activeStage;
          return (
            <button
              key={stage.index}
              type="button"
              aria-pressed={isActive}
              onClick={() => jumpToStage(index)}
              className={`flex min-h-[44px] w-full flex-col justify-start rounded-md border p-3 text-left transition-colors ${
                isActive
                  ? 'border-[var(--accent)] bg-[var(--surface)]'
                  : 'border-[var(--border)] bg-transparent hover:border-[var(--border-strong)] hover:bg-[var(--surface)]/50'
              }`}
            >
              <div className="flex items-center justify-between gap-2 font-mono text-xs">
                <span className={isActive ? 'font-semibold text-[var(--accent)]' : 'text-[var(--ink-secondary)]'}>
                  {stage.index}
                </span>
                <span className="truncate text-xs text-[var(--ink-secondary)]">{stage.tag}</span>
              </div>
              <h3 className="mt-1 text-sm font-semibold leading-snug text-[var(--ink)]">{stage.title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">{stage.body}</p>
            </button>
          );
        })}
      </div>

      <div className="flex flex-col lg:col-span-6">
        <div className="flex-1 overflow-hidden rounded-md border border-[var(--border)] bg-[var(--surface)]">
          <canvas
            ref={canvasRef}
            className="block h-[340px] w-full lg:h-[300px]"
            role="img"
            aria-label={labels.canvasAria}
          />
        </div>
        <div className="mt-1.5 flex items-center justify-between gap-3 text-xs text-[var(--ink-secondary)]">
          <p>{labels.scrollHint}</p>
          {!reducedMotion && (
            <button
              type="button"
              onClick={() => setPaused((value) => !value)}
              aria-pressed={paused}
              className="inline-flex min-h-[44px] shrink-0 items-center px-2 font-semibold text-[var(--ink)] underline-offset-4 hover:underline"
            >
              {paused ? labels.playLabel : labels.pauseLabel}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
