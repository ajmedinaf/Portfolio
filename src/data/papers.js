import { LINKS } from './content.js';

/**
 * Dynamic registry of IEEE-format technical reports and research protocols.
 * To publish a new paper in the carousel, append one entry to PAPERS and place
 * its standalone HTML file under public/papers/.
 */
export const PAPERS = [
  {
    id: 'TR-2026-01',
    category: 'verification',
    date: 'Nov 2026',
    paperHref: '/papers/beyond-compilation-llm-verification.html',
    repoHref: LINKS.codeguardianApache,
    figuresCount: 2,
    equationsCount: 3,
    equationPreview: 'FAR_compile = 3 / 4 = 0.75  ·  V(R0, Δ) = 1 (4,132 JUnit)',
    en: {
      badge: 'Technical Report · Empirical',
      title: 'Beyond Compilation: Empirical Failure Modes of Bounded LLM Code Patches Under Fail-Closed Verification',
      abstract:
        'Documents archived Jenkins #7 audits (3 of 4 compiling LLM patches failing JUnit), live Ollama type-error replays, Wilson confidence bounds, and isolated Docker rc3 proof across 4,132 JUnit tests on Apache Commons Compress 1.28.0.',
      readCta: 'Read IEEE paper',
      evidenceCta: 'Evidence repo',
    },
    es: {
      badge: 'Informe Técnico · Empírico',
      title: 'Beyond Compilation: Empirical Failure Modes of Bounded LLM Code Patches Under Fail-Closed Verification',
      abstract:
        'Documenta auditorías Jenkins #7 (3 de 4 parches compilados fallando JUnit), replays de Ollama, intervalos de Wilson y la prueba aislada Docker rc3 sobre 4.132 tests JUnit en Apache Commons Compress 1.28.0.',
      readCta: 'Leer paper IEEE',
      evidenceCta: 'Evidencia',
    },
  },
  {
    id: 'TR-2026-02',
    category: 'verification',
    date: 'Nov 2026',
    paperHref: '/papers/local-first-credential-free-verification.html',
    repoHref: LINKS.codeguardianQuickstart,
    figuresCount: 1,
    equationsCount: 3,
    equationPreview: 'Env(P_ver) ∩ K_secrets = ∅  ∧  Net(P_ver) = ∅',
    en: {
      badge: 'Architecture Paper · Systems Security',
      title: 'Local-First, Credential-Free Verification: Isolating Coding Agents via Two-Process Execution',
      abstract:
        'Formalizes CodeGuardian’s two-process trust boundary, AST-bounded method blast-radius ratio, SHA-256 artifact binding, and offline non-root Docker execution (UID 10001) with stripped credentials.',
      readCta: 'Read IEEE paper',
      evidenceCta: 'Architecture docs',
    },
    es: {
      badge: 'Paper de Arquitectura · Seguridad',
      title: 'Local-First, Credential-Free Verification: Isolating Coding Agents via Two-Process Execution',
      abstract:
        'Formaliza la frontera de confianza en dos procesos de CodeGuardian, el radio de impacto acotado por método AST, el encadenado SHA-256 y la ejecución Docker offline sin credenciales (UID 10001).',
      readCta: 'Leer paper IEEE',
      evidenceCta: 'Documentación',
    },
  },
  {
    id: 'RP-2026-03',
    category: 'interpretability',
    date: '2026–2027',
    paperHref: '/papers/biprism-causal-interpretability-protocol.html',
    repoHref: LINKS.biprismRepro,
    figuresCount: 1,
    equationsCount: 4,
    equationPreview: 'L_SAE(x) = ||x − x̂||₂² + λ||z||₁  ·  Δ_patch(ℓ, t)',
    en: {
      badge: 'Research Protocol · Master’s Thesis',
      title: 'Biprism: Causal Attribution and Sparse Feature Decomposition Beyond Black-Box LLM Evaluation',
      abstract:
        'Active master’s thesis protocol pairing residual-stream sparse autoencoders with normalized causal activation patching and dual-runtime reproducibility. Clearly separates implemented specs from planned GPU sweeps.',
      readCta: 'Read IEEE protocol',
      evidenceCta: 'Repro protocol',
    },
    es: {
      badge: 'Protocolo de Investigación · TFM',
      title: 'Biprism: Causal Attribution and Sparse Feature Decomposition Beyond Black-Box LLM Evaluation',
      abstract:
        'Protocolo activo de TFM combinando sparse autoencoders sobre el residual stream con causal activation patching normalizado y reproducibilidad dual CPU/GPU, separando especificación de resultados futuros.',
      readCta: 'Leer protocolo IEEE',
      evidenceCta: 'Protocolo repo',
    },
  },
];

export const PAPER_CATEGORIES = {
  en: [
    { id: 'all', label: 'All papers' },
    { id: 'verification', label: 'AI Verification' },
    { id: 'interpretability', label: 'Interpretability' },
  ],
  es: [
    { id: 'all', label: 'Todos' },
    { id: 'verification', label: 'Verificación de IA' },
    { id: 'interpretability', label: 'Interpretabilidad' },
  ],
};
