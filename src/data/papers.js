import { LINKS } from './content.js';

/**
 * Editorial registry of technical reports, architecture reports, and research protocols.
 * Add new publications here with their year, real PDF, web view, and page-1 thumbnail.
 */
export const PUBLICATIONS = [
  {
    id: 'beyond-compilation-llm-verification',
    year: '2026',
    pdfHref: '/papers/beyond-compilation-llm-verification.pdf',
    webHref: '/papers/beyond-compilation-llm-verification.html',
    thumbSrc: '/papers/thumbs/beyond-compilation-llm-verification.webp',
    evidenceHref: LINKS.codeguardianApache,
    en: {
      date: 'November 2026',
      type: 'Technical report',
      title:
        'Beyond Compilation: Empirical Failure Modes of Bounded LLM Code Patches Under Fail-Closed Verification',
      summary:
        'Examines why compiling LLM patches still introduce behavioral regressions on Apache Commons Compress 1.28.0, where three of four compiling batch edits failed existing JUnit tests, and details how isolated Docker verification catches them before human review.',
      pdfLabel: 'Read PDF',
      webLabel: 'Read technical report',
      evidenceLabel: 'Supporting evidence',
      thumbAlt: 'First page preview of Beyond Compilation technical report PDF',
    },
    es: {
      date: 'Noviembre 2026',
      type: 'Informe técnico',
      title:
        'Beyond Compilation: Empirical Failure Modes of Bounded LLM Code Patches Under Fail-Closed Verification',
      summary:
        'Analiza por qué parches generados por LLMs que compilan siguen introduciendo regresiones en Apache Commons Compress 1.28.0, donde tres de cuatro cambios compilados fallaron tests JUnit, y cómo la verificación aislada en Docker los detiene antes de la revisión humana.',
      pdfLabel: 'Leer PDF',
      webLabel: 'Leer informe técnico',
      evidenceLabel: 'Evidencia de soporte',
      thumbAlt: 'Vista previa de la primera página del PDF Beyond Compilation',
    },
  },
  {
    id: 'local-first-credential-free-verification',
    year: '2026',
    pdfHref: '/papers/local-first-credential-free-verification.pdf',
    webHref: '/papers/local-first-credential-free-verification.html',
    thumbSrc: '/papers/thumbs/local-first-credential-free-verification.webp',
    evidenceHref: LINKS.codeguardianQuickstart,
    en: {
      date: 'November 2026',
      type: 'Architecture report',
      title:
        'Local-First, Credential-Free Verification: Isolating Coding Agents via Two-Process Execution',
      summary:
        'Documents CodeGuardian’s two-process security boundary, separating bounded diff synthesis from offline container test execution so API keys, network access, and host files stay isolated during verification.',
      pdfLabel: 'Read PDF',
      webLabel: 'Read architecture report',
      evidenceLabel: 'Source documentation',
      thumbAlt: 'First page preview of Local-First, Credential-Free Verification architecture report PDF',
    },
    es: {
      date: 'Noviembre 2026',
      type: 'Informe de arquitectura',
      title:
        'Local-First, Credential-Free Verification: Isolating Coding Agents via Two-Process Execution',
      summary:
        'Documenta la frontera de seguridad en dos procesos de CodeGuardian, separando la síntesis de parches acotados de su ejecución en contenedores sin red ni credenciales para proteger el entorno local.',
      pdfLabel: 'Leer PDF',
      webLabel: 'Leer informe de arquitectura',
      evidenceLabel: 'Documentación fuente',
      thumbAlt: 'Vista previa de la primera página del PDF Local-First, Credential-Free Verification',
    },
  },
  {
    id: 'biprism-causal-interpretability-protocol',
    year: '2026',
    pdfHref: '/papers/biprism-causal-interpretability-protocol.pdf',
    webHref: '/papers/biprism-causal-interpretability-protocol.html',
    thumbSrc: '/papers/thumbs/biprism-causal-interpretability-protocol.webp',
    evidenceHref: LINKS.biprismRepro,
    en: {
      date: 'December 2026',
      type: 'Research report · Closure preprint',
      title:
        'Biprism: Internal-State Predictive Gains and Causal Tests in Gemma 3 4B — Closure Report (RP-2026-03)',
      summary:
        'Closure report of three research lines: a predictive gain of internal states for answer correctness on NQ-Open that replicates, an instructed-objective readout supported under its frozen rule, and a bounded causal negative. Preprint, not peer-reviewed.',
      pdfLabel: 'Read PDF',
      webLabel: 'Read closure report',
      evidenceLabel: 'Reproducibility protocol',
      thumbAlt: 'First page preview of the Biprism closure report PDF',
    },
    es: {
      date: 'Diciembre 2026',
      type: 'Informe de investigación · Preprint de cierre',
      title:
        'Biprism: Internal-State Predictive Gains and Causal Tests in Gemma 3 4B — Closure Report (RP-2026-03)',
      summary:
        'Informe de cierre de tres líneas: una ganancia predictiva de los estados internos para la corrección de respuestas en NQ-Open que se replica, un lector de objetivo instruido apoyado bajo su regla congelada y un negativo causal acotado. Preprint, no revisado por pares.',
      pdfLabel: 'Leer PDF',
      webLabel: 'Leer informe de cierre',
      evidenceLabel: 'Protocolo de reproducibilidad',
      thumbAlt: 'Vista previa de la primera página del PDF Biprism',
    },
  },
];
