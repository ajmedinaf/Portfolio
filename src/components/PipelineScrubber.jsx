import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const TOTAL_FRAMES = 120;

function drawBlueprintFrame(canvas, progress) {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const cssW = canvas.clientWidth || 720;
  const cssH = canvas.clientHeight || 420;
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

  // Background
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, w, h);

  // Subtle technical coordinate grid
  ctx.strokeStyle = '#EFEFE9';
  ctx.lineWidth = 1;
  const step = 28;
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

  // Header metadata bar inside canvas
  ctx.fillStyle = '#F5F5F0';
  ctx.fillRect(0, 0, w, 34);
  ctx.strokeStyle = '#DCDDD6';
  ctx.beginPath();
  ctx.moveTo(0, 34);
  ctx.lineTo(w, 34);
  ctx.stroke();

  ctx.fillStyle = '#171A1D';
  ctx.font = '600 10.5px "Cascadia Mono", Consolas, monospace';
  ctx.fillText('FIG. 01 · CODEGUARDIAN EXECUTION & ISOLATION PIPELINE', 16, 21);

  ctx.fillStyle = '#325EBA';
  const counter = `FRAME ${String(frameNum).padStart(3, '0')} / ${TOTAL_FRAMES}  ·  STAGE 0${activeStage + 1}/04`;
  const cw = ctx.measureText(counter).width;
  ctx.fillText(counter, w - cw - 16, 21);

  // Layout geometry for 4 nodes
  const padX = Math.max(18, w * 0.045);
  const gap = Math.max(12, w * 0.025);
  const nodeW = (w - padX * 2 - gap * 3) / 4;
  const nodeH = 112;
  const topY = 78;

  const nodes = [
    { idx: '01', title: 'STATIC SCAN', sub1: 'OpenGrep / Sonar', sub2: 'Pinned Git HEAD', dashed: false },
    { idx: '02', title: 'BOUNDED LLM', sub1: 'Ollama / OpenAI', sub2: 'No Write · No Exec', dashed: true },
    { idx: '03', title: 'DOCKER SANDBOX', sub1: 'UID 10001 · No Net', sub2: 'Read-Only Root', dashed: false },
    { idx: '04', title: 'HUMAN PROOF', sub1: '4,132 JUnit Tests', sub2: 'No Auto-Merge', dashed: false },
  ];

  // Draw connecting arrows with animated cobalt progress
  for (let i = 0; i < 3; i++) {
    const x1 = padX + i * (nodeW + gap) + nodeW;
    const x2 = x1 + gap;
    const y = topY + nodeH / 2;
    const segProgress = Math.max(0, Math.min(1, (p - i * 0.25) / 0.25));

    ctx.strokeStyle = '#DCDDD6';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(x1, y);
    ctx.lineTo(x2, y);
    ctx.stroke();

    if (segProgress > 0) {
      ctx.strokeStyle = '#325EBA';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(x1, y);
      ctx.lineTo(x1 + (x2 - x1) * segProgress, y);
      ctx.stroke();
    }
  }

  // Draw 4 stage nodes
  nodes.forEach((node, i) => {
    const x = padX + i * (nodeW + gap);
    const stageStart = i * 0.25;
    const localP = Math.max(0, Math.min(1, (p - stageStart) / 0.22));
    const isCurrent = i === activeStage;
    const isReached = p >= stageStart - 0.02;

    const lift = isCurrent ? -4 * Math.sin(localP * Math.PI * 0.5) : 0;
    const ny = topY + lift;

    ctx.save();
    ctx.fillStyle = isCurrent ? '#FFFFFF' : isReached ? '#FAFBF9' : '#F5F5F0';
    ctx.strokeStyle = isCurrent ? '#325EBA' : isReached ? '#171A1D' : '#DCDDD6';
    ctx.lineWidth = isCurrent ? 2 : 1.25;
    if (node.dashed) ctx.setLineDash([5, 4]);
    ctx.beginPath();
    ctx.roundRect(x, ny, nodeW, nodeH, 6);
    ctx.fill();
    ctx.stroke();
    ctx.setLineDash([]);

    // Stage index pill
    ctx.fillStyle = isCurrent ? '#325EBA' : isReached ? '#171A1D' : '#DCDDD6';
    ctx.fillRect(x + 12, ny + 12, 24, 16);
    ctx.fillStyle = isReached || isCurrent ? '#FFFFFF' : '#747B82';
    ctx.font = '700 9.5px "Cascadia Mono", Consolas, monospace';
    ctx.fillText(node.idx, x + 17, ny + 23.5);

    // Titles
    ctx.fillStyle = isReached || isCurrent ? '#171A1D' : '#747B82';
    ctx.font = '700 11px "Satoshi", sans-serif';
    ctx.fillText(node.title, x + 12, ny + 52, nodeW - 24);

    ctx.fillStyle = '#747B82';
    ctx.font = '500 10px "Cascadia Mono", Consolas, monospace';
    ctx.fillText(node.sub1, x + 12, ny + 74, nodeW - 24);
    ctx.fillText(node.sub2, x + 12, ny + 92, nodeW - 24);
    ctx.restore();
  });

  // Lower verification telemetry panel (interpolates per stage)
  const panelY = topY + nodeH + 34;
  const panelH = h - panelY - 22;
  ctx.fillStyle = '#F5F5F0';
  ctx.strokeStyle = '#DCDDD6';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.roundRect(padX, panelY, w - padX * 2, panelH, 6);
  ctx.fill();
  ctx.stroke();

  const stageSpecs = [
    {
      label: 'STAGE 01 · DETERMINISTIC DETECTION & REVISION PINNING',
      metrics: [
        ['SCANNER', 'OpenGrep (offline rules) / SonarQube'],
        ['REVISION', 'Isolated detached HEAD · hooks disabled'],
        ['BOUNDARY', 'CodeGuardian pins exact file, line & AST scope'],
      ],
    },
    {
      label: 'STAGE 02 · QUARANTINED LLM PATCH SYNTHESIS',
      metrics: [
        ['PRIVILEGES', 'Zero host write · Zero code execution'],
        ['INFERENCE', 'Local Ollama (RAM/VRAM tiered) / opt-in OpenAI'],
        ['STATIC GATE', 'AST & signature check → atomic review.json'],
      ],
    },
    {
      label: 'STAGE 03 · CREDENTIAL-FREE DOCKER VERIFICATION',
      metrics: [
        ['ENV WIPE', 'del environment before spawning verify.py'],
        ['SANDBOX', 'UID 10001 · --read-only · --network none · --cap-drop ALL'],
        ['GATES', 'Clean baseline compile+tests required before candidate'],
      ],
    },
    {
      label: 'STAGE 04 · EMPIRICAL EVIDENCE & HUMAN APPROVAL',
      metrics: [
        ['APACHE PROOF', '4,132 JUnit tests · 0 failures · 0 errors (offline)'],
        ['REJECTIONS', '3 of 4 compiling patches failed JUnit → blocked'],
        ['AUTHORITY', 'Original tree untouched · no auto-PR / auto-merge'],
      ],
    },
  ];

  const spec = stageSpecs[activeStage];
  ctx.fillStyle = '#325EBA';
  ctx.font = '700 10.5px "Cascadia Mono", Consolas, monospace';
  ctx.fillText(spec.label, padX + 16, panelY + 24);

  // Animated progress bar inside telemetry panel
  const barX = padX + 16;
  const barY = panelY + 34;
  const barW = w - padX * 2 - 32;
  ctx.fillStyle = '#DCDDD6';
  ctx.fillRect(barX, barY, barW, 3);
  ctx.fillStyle = '#325EBA';
  ctx.fillRect(barX, barY, barW * p, 3);

  spec.metrics.forEach(([k, v], idx) => {
    const ry = panelY + 62 + idx * 28;
    if (ry > panelY + panelH - 10) return;
    ctx.fillStyle = '#747B82';
    ctx.font = '700 10px "Cascadia Mono", Consolas, monospace';
    ctx.fillText(k, barX, ry);
    ctx.fillStyle = '#171A1D';
    ctx.font = '500 11.5px "Satoshi", sans-serif';
    ctx.fillText(v, barX + 112, ry, barW - 116);
  });

  ctx.restore();
}

export default function PipelineScrubber({ stages, labels }) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const progressRef = useRef(0.05);
  const [activeStage, setActiveStage] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    drawBlueprintFrame(canvasRef.current, reduced ? 0.99 : progressRef.current);

    const onResize = () => drawBlueprintFrame(canvasRef.current, progressRef.current);
    window.addEventListener('resize', onResize);

    if (reduced || !containerRef.current) {
      return () => window.removeEventListener('resize', onResize);
    }

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: 'top 18%',
        end: 'bottom 80%',
        scrub: 0.45,
        onUpdate: (self) => {
          progressRef.current = self.progress;
          drawBlueprintFrame(canvasRef.current, self.progress);
          const nextStage = Math.min(3, Math.floor(self.progress * 4));
          setActiveStage((prev) => (prev === nextStage ? prev : nextStage));
        },
      });
    }, containerRef);

    return () => {
      ctx.revert();
      window.removeEventListener('resize', onResize);
    };
  }, []);

  const jumpToStage = (index) => {
    const targetP = Math.min(0.98, index * 0.25 + 0.12);
    progressRef.current = targetP;
    setActiveStage(index);
    drawBlueprintFrame(canvasRef.current, targetP);
  };

  return (
    <div ref={containerRef} className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
      {/* Left progressive narrative chapters */}
      <div className="space-y-4 lg:col-span-5 lg:py-4">
        {stages.map((stage, index) => {
          const isActive = index === activeStage;
          return (
            <button
              key={stage.index}
              type="button"
              onClick={() => jumpToStage(index)}
              className={`block w-full rounded-md border p-5 text-left transition-all duration-200 ${
                isActive
                  ? 'border-[#325EBA] bg-white shadow-sm'
                  : 'border-[#DCDDD6] bg-[#F5F5F0]/60 opacity-75 hover:opacity-100'
              }`}
            >
              <div className="flex items-center justify-between gap-2 font-mono text-xs">
                <span className={isActive ? 'font-bold text-[#325EBA]' : 'text-[#747B82]'}>
                  {stage.index}
                </span>
                <span className="text-[11px] text-[#747B82]">{stage.tag}</span>
              </div>
              <h3 className="mt-2 text-base font-bold text-[#171A1D]">{stage.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#747B82]">{stage.body}</p>
            </button>
          );
        })}
      </div>

      {/* Right sticky Canvas frame scrubber (Apple-style) */}
      <div className="lg:col-span-7">
        <div className="lg:sticky lg:top-24">
          <div className="overflow-hidden rounded-md border border-[#DCDDD6] bg-white">
            <canvas
              ref={canvasRef}
              className="block h-[360px] w-full sm:h-[400px]"
              aria-label={labels.canvasAria}
            />
          </div>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[#747B82]">
            <span>{labels.scrollHint}</span>
            <span>CodeGuardian v1.0.0 · Apache Commons Compress 1.28.0</span>
          </div>
        </div>
      </div>
    </div>
  );
}
