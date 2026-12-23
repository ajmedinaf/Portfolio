import fs from 'node:fs';
import path from 'node:path';
import { CONTENT, LINKS } from '../src/data/content.js';

/**
 * Build-time pages:
 *  - dist/index.html      English entry (also serves /)
 *  - dist/es/index.html   Spanish entry (serves /es/), with its own lang, canonical and OG tags
 *
 * Both embed a static copy of the hero (`data-static-hero`). The browser paints it before the
 * JavaScript bundle runs, so the LCP text no longer waits for React. `main.jsx` detects the shell and
 * React takes over without replaying the hero entrance animation.
 */

const SITE = 'https://medinafdzz.is-a.dev';

const SPANISH_HEAD = [
  [
    '<html lang="en" class="dark">',
    '<html lang="es" class="dark">',
  ],
  [
    '<link rel="canonical" href="https://medinafdzz.is-a.dev/" />',
    '<link rel="canonical" href="https://medinafdzz.is-a.dev/es/" />',
  ],
  [
    '<meta name="description" content="Alejandro Medina (ajmedinaf) — AI Research &amp; Systems Engineer building deterministic AI verification (CodeGuardian) and mechanistic interpretability tools (Biprism). First Prize Cátedra INDRA (9.82/10)." />',
    '<meta name="description" content="Alejandro Medina (ajmedinaf) — ingeniero de investigación y sistemas de IA. Desarrolla verificación determinista de IA (CodeGuardian) e interpretabilidad mecanística (Biprism). Primer premio Cátedra INDRA (9,82/10)." />',
  ],
  [
    '<meta property="og:locale" content="en_US" />',
    '<meta property="og:locale" content="es_ES" />',
  ],
  [
    '<meta property="og:locale:alternate" content="es_ES" />',
    '<meta property="og:locale:alternate" content="en_US" />',
  ],
  [
    '<meta property="og:url" content="https://medinafdzz.is-a.dev/" />',
    '<meta property="og:url" content="https://medinafdzz.is-a.dev/es/" />',
  ],
  [
    '<meta property="og:title" content="Alejandro Medina — AI Research &amp; Systems Engineering" />',
    '<meta property="og:title" content="Alejandro Medina — Ingeniería de sistemas de IA" />',
  ],
  [
    '<meta property="og:description" content="Engineering reliable AI: deterministic verification tooling (CodeGuardian), mechanistic interpretability research (Biprism), and technical reports." />',
    '<meta property="og:description" content="Ingeniería de IA fiable: herramientas de verificación determinista (CodeGuardian), investigación en interpretabilidad mecanística (Biprism) e informes técnicos." />',
  ],
  [
    '<meta name="twitter:title" content="Alejandro Medina — AI Research &amp; Systems Engineering" />',
    '<meta name="twitter:title" content="Alejandro Medina — Ingeniería de sistemas de IA" />',
  ],
  [
    '<meta name="twitter:description" content="Tools for verifying, evaluating, and understanding AI systems. Creator of CodeGuardian and Biprism." />',
    '<meta name="twitter:description" content="Herramientas para verificar, evaluar y comprender sistemas de IA. Creador de CodeGuardian y Biprism." />',
  ],
  [
    '<title>Alejandro Medina — AI Research &amp; Systems Engineering</title>',
    '<title>Alejandro Medina — Ingeniería de sistemas de IA</title>',
  ],
  [
    '<meta property="og:image" content="https://medinafdzz.is-a.dev/images/og-card.png" />',
    '<meta property="og:image" content="https://medinafdzz.is-a.dev/images/og-card-es.png" />',
  ],
  [
    '<meta name="twitter:image" content="https://medinafdzz.is-a.dev/images/og-card.png" />',
    '<meta name="twitter:image" content="https://medinafdzz.is-a.dev/images/og-card-es.png" />',
  ],
  [
    '<meta property="og:image:alt" content="Alejandro Medina — AI Research & Systems Engineering" />',
    '<meta property="og:image:alt" content="Alejandro Medina — Ingeniería de sistemas de IA" />',
  ],
  [
    '<meta name="twitter:image:alt" content="Alejandro Medina — AI Research & Systems Engineering" />',
    '<meta name="twitter:image:alt" content="Alejandro Medina — Ingeniería de sistemas de IA" />',
  ],
];

const ROOT_PLACEHOLDER = '<div id="root"></div>';

function esc(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function replaceExact(html, from, to) {
  if (!html.includes(from)) {
    throw new Error(`static-pages: expected to find in index.html: ${from.slice(0, 80)}…`);
  }
  return html.replace(from, to);
}

/** Markup mirrors the hero block of App.jsx so the static paint matches the mounted layout. */
export function heroShell(copy) {
  const h = copy.hero;
  const focus = h.focusAreas
    .map(
      (area) => `
                    <li class="inline-flex items-center gap-2">
                      <span class="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" aria-hidden="true"></span>
                      <span class="font-medium text-[var(--ink)]">${esc(area)}</span>
                    </li>`
    )
    .join('');

  return `<div id="top" data-static-hero class="min-h-[100dvh] bg-[var(--bg)] text-[var(--ink)]">
      <div class="h-16" aria-hidden="true"></div>
      <main id="main-content">
        <section class="relative border-b border-[var(--border)] bg-[var(--bg)] lg:flex lg:min-h-[calc(100dvh-4rem)] lg:flex-col lg:justify-center">
          <div class="flex min-h-[calc(100dvh-4rem)] flex-col">
            <div class="flex flex-1 items-center py-8 sm:py-12 lg:py-14">
              <div class="section-shell grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
                <div class="min-w-0 lg:col-span-7">
                  <p class="text-sm font-medium text-[var(--accent)]">${esc(h.eyebrow)}</p>
                  <h1 class="mt-4 break-words text-[clamp(2.35rem,4.4vw,4.35rem)] leading-[1.05] tracking-tight text-[var(--ink)]"><span class="font-bold tracking-tight">${esc(h.lead)}</span> <span class="font-editorial font-normal">${esc(h.statement)}</span></h1>
                  <p class="mt-5 max-w-[46ch] text-[clamp(1.05rem,1.35vw,1.25rem)] leading-relaxed text-[var(--ink-secondary)]">${esc(h.subtitle)}</p>
                  <ul class="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[var(--ink-secondary)]" aria-label="${esc(h.focusAria)}">${focus}
                  </ul>
                  <div class="mt-8 flex flex-wrap items-center gap-x-2.5 gap-y-2">
                    <a href="#work" class="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-full bg-[var(--ink)] px-5 text-sm font-semibold text-[var(--bg)]">${esc(h.primaryCta)}</a>
                    <a href="${LINKS.cv}" target="_blank" rel="noopener noreferrer" class="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-5 text-sm font-semibold text-[var(--ink)]">${esc(h.cvCta)}</a>
                    <a href="${LINKS.github}" target="_blank" rel="noopener noreferrer" class="inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap px-2 text-sm font-medium text-[var(--ink-secondary)]">GitHub</a>
                    <a href="${LINKS.linkedin}" target="_blank" rel="noopener noreferrer" class="inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap px-2 text-sm font-medium text-[var(--ink-secondary)]">LinkedIn</a>
                  </div>
                </div>
                <div class="min-w-0 lg:col-span-5">
                  <div class="mx-auto max-w-[380px] overflow-hidden rounded-md border border-[var(--border)] bg-[var(--surface)] lg:ml-auto lg:mr-0 xl:max-w-[430px]">
                    <picture>
                      <source srcset="/images/portrait-430.webp 430w, /images/portrait.webp 768w" sizes="(min-width: 1024px) 430px, 100vw" type="image/webp" />
                      <img src="/images/portrait.jpg" alt="${esc(h.portraitAlt)}" width="430" height="468" loading="eager" decoding="async" fetchpriority="high" class="block aspect-[4/4.35] w-full object-cover object-[center_22%] dark:brightness-[0.86] dark:contrast-[1.06]" />
                    </picture>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>`;
}

const SPANISH_NOSCRIPT = `<noscript>
    <main style="max-width:740px;margin:48px auto;padding:0 20px;font-family:system-ui,sans-serif;line-height:1.6;">
      <h1>Alejandro Medina — Ingeniería de IA fiable.</h1>
      <p>Construyo herramientas para verificar, evaluar y comprender sistemas de IA.</p>
      <ul>
        <li><a href="https://github.com/ajmedinaf/CodeGuardian">CodeGuardian</a> — Revisión de seguridad del código con reglas deterministas y parches aprobados por una persona.</li>
        <li><a href="https://github.com/ajmedinaf/Biprism">Biprism</a> — Investigación en interpretabilidad mecanística de modelos de lenguaje.</li>
        <li><a href="/papers/beyond-compilation-llm-verification.html">Beyond Compilation: Empirical Failure Modes of Bounded LLM Code Patches</a> (<a href="/papers/beyond-compilation-llm-verification.pdf">PDF</a>)</li>
        <li><a href="/papers/local-first-credential-free-verification.html">Local-First, Credential-Free Verification</a> (<a href="/papers/local-first-credential-free-verification.pdf">PDF</a>)</li>
        <li><a href="/papers/biprism-causal-interpretability-protocol.html">Biprism: Internal-State Predictive Gains and Causal Protocol</a> (<a href="/papers/biprism-causal-interpretability-protocol.pdf">PDF</a>)</li>
        <li><a href="/CV.pdf">Descargar CV</a> · <a href="https://www.linkedin.com/in/ajmedinaf/">LinkedIn</a> · <a href="mailto:amedinaf.it@gmail.com">amedinaf.it@gmail.com</a></li>
      </ul>
    </main>
  </noscript>`;

function buildSpanishHead(html) {
  let out = html;
  for (const [from, to] of SPANISH_HEAD) out = replaceExact(out, from, to);
  out = out.replace(/<noscript>[\s\S]*?<\/noscript>/, SPANISH_NOSCRIPT);
  return out;
}

export default function staticPages() {
  let outDir = 'dist';

  return {
    name: 'static-pages',
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir);
    },
    configureServer(server) {
      // Dev: /es/ serves the same app; the language is read from the path in App.jsx.
      server.middlewares.use((req, _res, next) => {
        if (/^\/es\/?(\?.*)?$/.test(req.url || '')) req.url = '/';
        next();
      });
    },
    closeBundle() {
      const indexPath = path.join(outDir, 'index.html');
      const base = fs.readFileSync(indexPath, 'utf8');
      if (!base.includes(ROOT_PLACEHOLDER)) {
        throw new Error('static-pages: #root placeholder not found in built index.html');
      }

      const en = base.replace(ROOT_PLACEHOLDER, `<div id="root">${heroShell(CONTENT.en)}</div>`);
      fs.writeFileSync(indexPath, en, 'utf8');

      const esHtml = buildSpanishHead(base).replace(
        ROOT_PLACEHOLDER,
        `<div id="root">${heroShell(CONTENT.es)}</div>`
      );
      const esDir = path.join(outDir, 'es');
      fs.mkdirSync(esDir, { recursive: true });
      fs.writeFileSync(path.join(esDir, 'index.html'), esHtml, 'utf8');
    },
  };
}

export { SITE };
