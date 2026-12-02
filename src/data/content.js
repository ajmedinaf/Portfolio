export const LINKS = {
  github: 'https://github.com/medinafdzz',
  linkedin: 'https://www.linkedin.com/in/medinafdzz',
  email: 'mailto:amedinaf.it@gmail.com',
  emailRaw: 'amedinaf.it@gmail.com',
  cv: '/CV.pdf',
  resolution:
    'https://www.funiovi.org/empresas/noticias/-/asset_publisher/wBPvnuGZI84p/content/catedra-ind-8',
  codeguardian: 'https://github.com/medinafdzz/CodeGuardian',
  codeguardianApache:
    'https://github.com/medinafdzz/CodeGuardian/blob/main/examples/apache-commons-compress/README.md',
  codeguardianQuickstart:
    'https://github.com/medinafdzz/CodeGuardian/blob/main/docs/developer-quickstart.md',
  biprism: 'https://github.com/medinafdzz/Biprism',
  biprismRepro: 'https://github.com/medinafdzz/Biprism/blob/main/docs/reproducibility.md',
  dbutils: 'https://github.com/medinafdzz/commons-dbutils',
  securityTxt: '/.well-known/security.txt',
};

export const CONTENT = {
  en: {
    skip: 'Skip to content',
    nav: {
      work: 'Selected Work',
      codeguardian: 'CodeGuardian',
      biprism: 'Biprism',
      experience: 'Experience',
      capabilities: 'Capabilities',
      writing: 'Notes',
      contact: 'Contact',
      menu: 'Menu',
      close: 'Close',
    },
    hero: {
      eyebrow: 'AI Research & Systems Engineering',
      lead: 'Engineering AI systems',
      statement: 'we can trust.',
      subtitle:
        'Independent focus on reliable and verifiable artificial intelligence — combining mechanistic interpretability, LLM internals, empirical evaluation, and deterministic software verification.',
      focusAreas: [
        'AI Research Engineering',
        'AI Systems Engineering',
        'Mechanistic Interpretability',
        'AI Safety & Evaluation',
        'LLM Internals',
        'Reliable & Verifiable AI',
      ],
      primaryCta: 'Selected work',
      cvCta: 'Download CV',
      emailCta: 'Email me',
      portraitCaption: 'Alejandro Medina · Asturias, Spain',
    },
    achievements: {
      eyebrow: 'Selected Achievements',
      items: [
        {
          title: 'First Prize — University of Oviedo',
          subtitle: 'Cátedra INDRA Awards (2025–2026)',
          detail: 'Awarded to CodeGuardian with a 9.82/10 evaluation score — highest among 22 B.Sc. and M.Sc. submissions.',
          href: LINKS.resolution,
          linkLabel: 'Official resolution',
        },
        {
          title: 'Thesis Honors — 10/10',
          subtitle: 'B.Sc. in Computer Engineering · University of Oviedo',
          detail: 'Escuela Politécnica de Ingeniería de Gijón — top academic distinction for undergraduate thesis.',
        },
        {
          title: 'M.Sc. in Artificial Intelligence',
          subtitle: 'In progress · 2026–2027',
          detail: 'Graduate specialization focused on mechanistic interpretability, LLM safety evaluation, and AI control.',
        },
      ],
    },
    overview: {
      eyebrow: 'Selected Engineering & Research',
      title: 'Two complementary initiatives.',
      subtitle:
        'Separating completed deterministic verification infrastructure from ongoing mechanistic interpretability research.',
      cards: [
        {
          id: 'codeguardian',
          status: 'Completed Engineering · Open Source',
          name: 'CodeGuardian',
          focus: 'Deterministic AI Verification',
          summary:
            'Local-first code review architecture combining offline static analysis, bounded LLM patch proposals, and credential-free isolated Docker verification under human control.',
          jumpHref: '#codeguardian',
          jumpLabel: 'Read case study',
          repoHref: LINKS.codeguardian,
          repoLabel: 'GitHub',
        },
        {
          id: 'biprism',
          status: 'Ongoing Research · M.Sc. Thesis',
          name: 'Biprism',
          focus: 'Mechanistic Interpretability & AI Safety',
          summary:
            'Early-stage research initiative studying internal language model representations, sparse autoencoders, and causal activation patching to understand model behavior beyond black-box outputs.',
          jumpHref: '#biprism',
          jumpLabel: 'Explore research',
          repoHref: LINKS.biprism,
          repoLabel: 'GitHub',
        },
      ],
    },
    codeguardian: {
      eyebrow: 'Case Study · Deterministic AI Verification',
      lead: 'CodeGuardian.',
      statement: 'Verifying bounded model patches in isolation.',
      problem:
        'AI-generated patches frequently compile while silently introducing behavioral regressions. Unconstrained coding agents also conflate detection, file mutation, and test execution inside the developer’s privileged environment.',
      inspectRepo: 'Inspect repository',
      openBlueprint: 'Architecture blueprint',
      closeBlueprint: 'Close blueprint',
      labels: {
        canvasAria: 'Interactive CodeGuardian four-stage verification pipeline diagram',
        scrollHint: 'Scroll or select a stage to inspect execution flow',
      },
      stages: [
        {
          index: 'Stage 01',
          tag: 'OpenGrep / SonarQube',
          title: 'Deterministic Detection & Git Pinning',
          body: 'Snapshots committed HEAD in an isolated checkout with Git hooks disabled. Offline OpenGrep rules (or optional SonarQube) pin exact file, line, and function scope so the model never invents findings.',
        },
        {
          index: 'Stage 02',
          tag: 'Ollama / OpenAI · No Exec',
          title: 'Quarantined Bounded Patch Synthesis',
          body: 'Local hardware-tiered Ollama models (Qwen2.5-Coder) or opt-in OpenAI propose bounded diffs only. AST and signature checks validate syntax before writing atomic review.json — zero working-tree edits.',
        },
        {
          index: 'Stage 03',
          tag: 'UID 10001 · --network none',
          title: 'Credential-Free Docker Verification',
          body: 'Scanner and model tokens are wiped from the environment before launching verify.py. An offline, read-only container (--cap-drop ALL, no .git or docker.sock) runs a clean baseline before testing each candidate.',
        },
        {
          index: 'Stage 04',
          tag: 'Fail-Closed · Human Gate',
          title: 'Empirical Proof & Human Acceptance',
          body: 'Zero executed tests, reduced test counts, or increased skipped tests fail verification. Original repository state remains untouched; automatic PRs and merges remain disabled.',
        },
      ],
      highlights: [
        { value: '4,132', label: 'JUnit tests verified offline (0 failures, 0 errors)' },
        { value: '3 / 4', label: 'Compiling batch patches caught failing JUnit tests' },
        { value: '0', label: 'Host files modified or credentials passed to Docker' },
      ],
      evidenceTitle: 'Empirical Evidence — Apache Commons Compress 1.28.0',
      evidenceNote:
        'Pinned commit 852d9c23. Each row reflects a distinct recorded run; small-sample batch audits are not extrapolated into general model fix rates, and test-suite passage does not prove semantic correctness.',
      evidenceRows: [
        {
          run: 'Isolated Docker verifier (rc3)',
          observation: 'Baseline & historical java:S9354 patch compiled and ran 4,132 JUnit tests (0 failures, 0 errors, 30 skipped) offline.',
          takeaway: 'Demonstrates end-to-end credential-free proof with unchanged original checkout.',
        },
        {
          run: 'Jenkins #7 batch audit (35 attempts)',
          observation: '6 suggestions accepted, 4 compiled, 2 failed compile; in post-build JUnit, 3 of 4 compiling patches failed tests and 1 lacked a matching test.',
          takeaway: 'Compilation is necessary but insufficient; behavioral tests catch regressions.',
        },
        {
          run: 'Fresh Ollama replay (java:S9354)',
          observation: 'Model proposed Integer::compare; passed static formatting checks but failed Maven compilation (COMPILE_FAILED) and restored source byte-for-byte.',
          takeaway: 'Explicit negative rejection proves fail-closed blocking of invalid generated edits.',
        },
      ],
      tradeoffsTitle: 'Engineering Trade-offs & Current Limitations',
      tradeoffs: [
        'Language & build scope: bundled rules and bounded patches currently target Python (.py) and Java (.java); automated Docker proof supports Maven (pom.xml) and Python standard-library unittest.',
        'Trust boundary: Docker isolation hardens local verification (non-root, read-only, no network) but is explicitly documented as not a substitute for VM-grade isolation against hostile repositories.',
        'Semantic honesty: VALIDATED certifies compatibility with an observed baseline test suite, never formal semantic equivalence or deployment approval.',
      ],
      reproTitle: 'Reproduce locally (offline evidence check & app)',
      reproCmd: 'python -m pip install ./codeguardian-core && codeguardian-app\npython examples/apache-commons-compress/demo.py verify',
    },
    biprism: {
      eyebrow: 'Ongoing Research · Mechanistic Interpretability & AI Safety',
      lead: 'Biprism.',
      statement: 'See beyond behavior in large language models.',
      summary:
        'Early-stage research investigating whether internal representations in large language models provide predictive and causal safety signal beyond black-box behavioral evaluation.',
      inspectRepo: 'Inspect repository',
      reproLink: 'Reproducibility notes',
      statusColumns: [
        {
          label: 'Implemented Today',
          tone: 'cobalt',
          items: [
            'Installable Python 3.12 package namespace (src/biprism/) with locked uv dependencies.',
            'Cross-platform CI workflow (Windows, Linux, Apple Silicon macOS) running ruff check, ruff format, and pytest without accelerators.',
            'Apache 2.0 licensing, CITATION.cff, SECURITY.md, and separated research-runtime reproducibility docs.',
          ],
        },
        {
          label: 'Planned Research & Experiments',
          tone: 'steel',
          items: [
            'Residual stream activation inspection and linear probing across transformer layers.',
            'Sparse autoencoder (SAE) feature decomposition grounded in Gemma Scope 2 protocols.',
            'Controlled causal activation patching (following Zhang & Nanda, 2023) compared against behavioral baselines.',
          ],
        },
      ],
      hypothesisLabel: 'Open Research Hypothesis',
      hypothesisBody:
        'Whether internal representations add predictive information about answer correctness and safety-relevant failure modes beyond behavioral baselines remains an open empirical question. No Biprism benchmarks or safety claims are published yet.',
      heatmap: {
        title: 'Causal Activation Intervention Matrix (Conceptual / Simulated)',
        baselineBtn: 'Baseline',
        interventionBtn: 'Causal Patch Δ',
        aria: 'Conceptual layer-by-token activation heatmap illustrating Biprism causal patching methodology',
        note: 'Conceptual illustration only — not experimental Biprism benchmark data',
      },
    },
    experience: {
      eyebrow: 'Professional Experience & Academic Background',
      title: 'High-assurance systems engineering in practice.',
      expHeading: 'Professional Experience',
      eduHeading: 'Education',
      roles: [
        {
          role: 'Software Engineer',
          org: 'Indra Sistemas · Air Traffic Management (ATM)',
          period: 'Aug 2026 — Present',
          par: [
            {
              k: 'Context',
              v: 'Safety-critical Air Traffic Management software environments where silent failures and unverified regressions are unacceptable.',
            },
            {
              k: 'Engineering Focus',
              v: 'Develop internal tooling, backend components, static quality gates, and automated CI/CD verification workflows across Java, C, Python, Shell, Jenkins, and SonarQube.',
            },
            {
              k: 'Connection to AI Assurance',
              v: 'Applies high-assurance verification discipline — determinism, strict isolation, and reproducible evidence — to probabilistic language models.',
            },
          ],
          stack: ['Java', 'C', 'Python', 'Shell', 'Jenkins', 'SonarQube'],
        },
        {
          role: 'Software Engineer Intern',
          org: 'Indra Sistemas · Air Traffic Management (ATM)',
          period: 'Jan 2026 — Jul 2026',
          par: [
            {
              k: 'Contribution',
              v: 'Built engineering automation and static-analysis verification tooling supporting reliable delivery pipelines for ATM software.',
            },
          ],
          stack: ['Java', 'Python', 'Jenkins', 'SonarQube', 'Git'],
        },
      ],
      education: [
        {
          degree: 'M.Sc. in Artificial Intelligence',
          institution: 'Universidad Alfonso X el Sabio · Madrid, Spain',
          period: '2026 — 2027 (In progress)',
          note: 'Thesis direction: Mechanistic Interpretability for Safety Assurance in Large Language Models (Biprism).',
        },
        {
          degree: 'B.Sc. in Computer Engineering (IT)',
          institution: 'University of Oviedo · Escuela Politécnica de Ingeniería de Gijón',
          period: '2021 — 2026',
          note: 'Thesis: CodeGuardian — 10/10 Honors · First Prize, Cátedra INDRA Awards (2025–2026, 9.82/10).',
        },
        {
          degree: 'Erasmus Exchange · Computer Science',
          institution: 'Università degli Studi di Salerno · Italy',
          period: '2024 — 2025',
          note: 'International coursework in distributed systems and software architecture.',
        },
      ],
    },
    capabilities: {
      eyebrow: 'Technical Capabilities',
      title: 'Evidence-backed depth over buzzwords.',
      subtitle:
        'Organized strictly by verified usage — separating production and repository-proven competencies from active research and prioritized development milestones.',
      tiers: [
        {
          title: 'Core Engineering Competencies',
          basis: 'Verified in production ATM tooling & public repositories',
          items: [
            'Python',
            'Java',
            'C',
            'C++',
            'Bash / Shell',
            'SQL',
            'Linux',
            'Git',
            'Static Analysis & AST',
            'OpenGrep',
            'SonarQube',
            'Docker Isolation',
            'Maven',
            'JUnit',
            'pytest',
            'JaCoCo',
            'PiTest (Mutation Testing)',
            'Jenkins',
            'GitHub Actions',
          ],
        },
        {
          title: 'Applied AI & Verification Tooling',
          basis: 'Implemented in CodeGuardian & software systems',
          items: [
            'Ollama (Local Inference)',
            'OpenAI API (Opt-in)',
            'Structured Outputs / JSON Schema',
            'Bounded Coding Agents',
            'Fail-Closed Verification Gates',
            'Model Context Protocol (MCP)',
            'PostgreSQL / MySQL / MariaDB',
            'React & Tailwind CSS',
            'Security Headers & CSP',
          ],
        },
        {
          title: 'Active Research & Experimentation',
          basis: 'M.Sc. AI specialization & Biprism thesis direction',
          items: [
            'PyTorch',
            'Hugging Face Transformers',
            'NumPy / SciPy / scikit-learn',
            'Residual Stream Analysis',
            'Sparse Autoencoders (SAEs)',
            'Causal Activation Patching',
            'LLM Evaluation Harnesses',
            'AI Control',
            'uv & ruff Reproducible Tooling',
          ],
        },
        {
          title: 'Targeted Development Roadmap',
          basis: 'Prioritized next milestones (not claimed as mastered)',
          items: [
            'TransformerLens',
            'NNsight',
            'SAELens & Gemma Scope',
            'Inspect AI',
            'vLLM & Inference Optimization',
            'PEFT / LoRA / QLoRA',
            'CUDA / Triton Basics',
            'Weights & Biases / MLflow',
            'Kubernetes & Terraform',
          ],
        },
      ],
    },
    writing: {
      eyebrow: 'Technical Reports & Research Notes',
      title: 'Writing grounded in code and evidence.',
      subtitle:
        'Published technical documentation backed by real repositories, clearly distinguished from planned notes currently in preparation.',
      items: [
        {
          status: 'Available · Technical Report',
          title: 'Apache Commons Compress 1.28.0: Reproducible Verification Evidence',
          summary:
            'Documents the isolated Docker rc3 proof (4,132 JUnit tests), the Jenkins #7 batch audit (3/4 compiling patches failing tests), and the negative Ollama compilation rejection.',
          href: LINKS.codeguardianApache,
          cta: 'Read report on GitHub',
        },
        {
          status: 'Available · Architecture Doc',
          title: 'CodeGuardian Local-First Architecture & Consent Model',
          summary:
            'Details the two-process credential boundary, SHA-256-verified scanner installation, hardware-aware Ollama tiering, and fail-closed verification constraints.',
          href: LINKS.codeguardianQuickstart,
          cta: 'Read documentation',
        },
        {
          status: 'Available · Research Plan',
          title: 'Biprism: Mechanistic Interpretability & Reproducibility Protocol',
          summary:
            'Outlines the Master’s thesis research hypothesis, candidate SAE and activation-patching protocols, and separation between dev checks and accelerator runtimes.',
          href: LINKS.biprismRepro,
          cta: 'Read protocol',
        },
        {
          status: 'In Preparation · Research Note',
          title: 'Why Compilation Is Insufficient for Verifying AI-Generated Code',
          summary:
            'Upcoming engineering note synthesizing empirical failure modes observed when evaluating bounded LLM patches against real-world Java and Python test suites.',
        },
      ],
    },
    contact: {
      eyebrow: 'Contact',
      lead: 'Open to high-assurance AI roles.',
      statement:
        'AI Research Engineering, AI Safety Engineering, LLM Evaluation, and Systems Engineering.',
      detail:
        'Available for technical interviews, research collaborations, and engineering discussions across Europe and international roles.',
      emailCta: 'Email me',
      cvCta: 'Download CV',
      resolutionLink: 'Official Award Resolution',
    },
    footer: {
      copyright: '© 2026 Alejandro Medina · MIT License',
      privacySecurity: 'Privacy, Cookies & Security',
      securityTxt: 'security.txt',
    },
    privacy: {
      title: 'Privacy, Cookies & Security Posture',
      close: 'Close',
      prefToggleLabel: 'Remember language preference (EN/ES) via first-party cookie',
      prefToggleNote:
        'No cookies are set on page load. Enabling this writes only cg_portfolio_lang (SameSite=Lax, Secure, 180 days).',
      sections: [
        {
          heading: '1. Zero Third-Party Tracking & Zero Cookies on Load',
          body: 'This portfolio loads zero third-party analytics, advertising pixels, or external font CDNs. No cookies are set automatically when you visit; all fonts (Satoshi) and assets are self-hosted.',
        },
        {
          heading: '2. Optional First-Party Preference Cookie',
          body: 'Only if you opt in below, a single first-party cookie (cg_portfolio_lang) stores your chosen language with SameSite=Lax and Secure flags. Disabling it deletes the cookie immediately.',
        },
        {
          heading: '3. Transport & Browser Hardening',
          body: 'Configured with strict Content-Security-Policy (default-src self, no unsafe-eval, frame-ancestors none), HSTS preload, X-Content-Type-Options: nosniff, Referrer-Policy, Permissions-Policy, COOP/CORP, and RFC 9116 /.well-known/security.txt.',
        },
      ],
    },
  },
  es: {
    skip: 'Saltar al contenido',
    nav: {
      work: 'Trabajo',
      codeguardian: 'CodeGuardian',
      biprism: 'Biprism',
      experience: 'Experiencia',
      capabilities: 'Capacidades',
      writing: 'Notas',
      contact: 'Contacto',
      menu: 'Menú',
      close: 'Cerrar',
    },
    hero: {
      eyebrow: 'Investigación e Ingeniería de Sistemas de IA',
      lead: 'Ingeniería de sistemas de IA',
      statement: 'en los que podamos confiar.',
      subtitle:
        'Enfoque independiente en inteligencia artificial fiable y verificable — combinando interpretabilidad mecanística, análisis interno de LLMs, evaluación empírica y verificación determinista de software.',
      focusAreas: [
        'AI Research Engineering',
        'AI Systems Engineering',
        'Interpretabilidad Mecanística',
        'AI Safety y Evaluación',
        'LLM Internals',
        'IA Fiable y Verificable',
      ],
      primaryCta: 'Ver proyectos',
      cvCta: 'Descargar CV',
      emailCta: 'Escribir correo',
      portraitCaption: 'Alejandro Medina · Asturias, España',
    },
    achievements: {
      eyebrow: 'Logros Seleccionados',
      items: [
        {
          title: 'Primer Premio — Universidad de Oviedo',
          subtitle: 'Premios Cátedra INDRA (2025–2026)',
          detail: 'Concedido a CodeGuardian con una puntuación de 9,82/10 — la más alta entre 22 TFG y TFM valorados.',
          href: LINKS.resolution,
          linkLabel: 'Resolución oficial',
        },
        {
          title: 'Matrícula de Honor TFG — 10/10',
          subtitle: 'Grado en Ingeniería Informática · Universidad de Oviedo',
          detail: 'Escuela Politécnica de Ingeniería de Gijón — máxima calificación académica en Trabajo Fin de Grado.',
        },
        {
          title: 'Máster en Inteligencia Artificial',
          subtitle: 'En curso · 2026–2027',
          detail: 'Especialización de posgrado orientada a interpretabilidad mecanística, evaluación de seguridad en LLMs y AI Control.',
        },
      ],
    },
    overview: {
      eyebrow: 'Ingeniería e Investigación Seleccionadas',
      title: 'Dos iniciativas complementarias.',
      subtitle:
        'Diferenciando claramente infraestructura de verificación determinista completada de investigación activa en interpretabilidad mecanística.',
      cards: [
        {
          id: 'codeguardian',
          status: 'Ingeniería Completada · Open Source',
          name: 'CodeGuardian',
          focus: 'Verificación Determinista de IA',
          summary:
            'Arquitectura local-first de revisión de código que combina análisis estático offline, parches acotados con LLM y verificación aislada en Docker sin credenciales bajo control humano.',
          jumpHref: '#codeguardian',
          jumpLabel: 'Ver caso de estudio',
          repoHref: LINKS.codeguardian,
          repoLabel: 'GitHub',
        },
        {
          id: 'biprism',
          status: 'Investigación Activa · TFM',
          name: 'Biprism',
          focus: 'Interpretabilidad Mecanística y AI Safety',
          summary:
            'Iniciativa de investigación centrada en representaciones internas de modelos de lenguaje, sparse autoencoders y activation patching causal más allá de la evaluación caja negra.',
          jumpHref: '#biprism',
          jumpLabel: 'Explorar investigación',
          repoHref: LINKS.biprism,
          repoLabel: 'GitHub',
        },
      ],
    },
    codeguardian: {
      eyebrow: 'Caso de Estudio · Verificación Determinista de IA',
      lead: 'CodeGuardian.',
      statement: 'Verificando parches acotados de modelos en aislamiento.',
      problem:
        'El código generado por IA suele compilar mientras introduce regresiones de comportamiento. Además, los agentes sin restricciones mezclan detección, edición de archivos y ejecución de comandos dentro del entorno privilegiado del desarrollador.',
      inspectRepo: 'Ver repositorio',
      openBlueprint: 'Plano de arquitectura',
      closeBlueprint: 'Cerrar plano',
      labels: {
        canvasAria: 'Diagrama interactivo de las cuatro etapas de verificación de CodeGuardian',
        scrollHint: 'Haz scroll o selecciona una etapa para inspeccionar el flujo',
      },
      stages: [
        {
          index: 'Etapa 01',
          tag: 'OpenGrep / SonarQube',
          title: 'Detección Determinista y Commit Fijado',
          body: 'Clona el HEAD confirmado en una copia aislada con hooks de Git desactivados. Reglas offline de OpenGrep (o SonarQube opcional) fijan archivo, línea y alcance para que el modelo nunca invente hallazgos.',
        },
        {
          index: 'Etapa 02',
          tag: 'Ollama / OpenAI · Sin Exec',
          title: 'Síntesis Acotada en Cuarentena',
          body: 'Modelos locales en Ollama (Qwen2.5-Coder) u OpenAI bajo consentimiento solo proponen un diff acotado. Puertas de AST y firma validan la sintaxis antes de emitir review.json sin tocar el repositorio original.',
        },
        {
          index: 'Etapa 03',
          tag: 'UID 10001 · --network none',
          title: 'Verificación Docker Sin Credenciales',
          body: 'Los tokens de escáner y modelo se eliminan del entorno antes de lanzar verify.py. Un contenedor offline en solo lectura (--cap-drop ALL, sin .git ni docker.sock) ejecuta un baseline limpio antes de cada candidato.',
        },
        {
          index: 'Etapa 04',
          tag: 'Fail-Closed · Control Humano',
          title: 'Evidencia Empírica y Aceptación Humana',
          body: 'Cero tests ejecutados, menos tests que el baseline o más tests omitidos hacen fallar la verificación. El árbol original queda intacto y los PRs/merges automáticos están deshabilitados.',
        },
      ],
      highlights: [
        { value: '4.132', label: 'Tests JUnit verificados offline (0 fallos, 0 errores)' },
        { value: '3 / 4', label: 'Parches compilados bloqueados por fallar tests JUnit' },
        { value: '0', label: 'Archivos modificados o credenciales enviadas a Docker' },
      ],
      evidenceTitle: 'Evidencia Empírica — Apache Commons Compress 1.28.0',
      evidenceNote:
        'Commit fijado 852d9c23. Cada fila corresponde a una ejecución registrada independiente; los lotes pequeños no se extrapolan a tasas generales y pasar tests no demuestra corrección semántica formal.',
      evidenceRows: [
        {
          run: 'Verificador Docker aislado (rc3)',
          observation: 'Baseline y parche histórico java:S9354 compilaron y ejecutaron 4.132 tests JUnit (0 fallos, 0 errores, 30 omitidos) offline.',
          takeaway: 'Demuestra prueba reproducible sin credenciales manteniendo intacto el checkout original.',
        },
        {
          run: 'Auditoría por lote Jenkins #7 (35 intentos)',
          observation: '6 propuestas aceptadas, 4 compilaron, 2 fallaron; en JUnit posterior, 3 de los 4 parches compilados fallaron tests y 1 carecía de test asociado.',
          takeaway: 'Compilar es necesario pero insuficiente; los tests de comportamiento detectan regresiones.',
        },
        {
          run: 'Replay fresco con Ollama (java:S9354)',
          observation: 'El modelo propuso Integer::compare; pasó formato estático pero falló la compilación Maven (COMPILE_FAILED) y restauró el fuente byte a byte.',
          takeaway: 'Caso negativo registrado que demuestra bloqueo fail-closed de ediciones inválidas.',
        },
      ],
      tradeoffsTitle: 'Compromisos de Ingeniería y Limitaciones Actuales',
      tradeoffs: [
        'Alcance de lenguajes y builds: las reglas incluidas y parches acotados cubren actualmente Python (.py) y Java (.java); la prueba Docker automática soporta Maven (pom.xml) y unittest de librería estándar.',
        'Frontera de confianza: Docker endurece la verificación local (sin root, solo lectura, sin red), pero se documenta explícitamente que no sustituye aislamiento a nivel de VM frente a repositorios hostiles.',
        'Honestidad semántica: VALIDATED certifica compatibilidad con la suite de tests observada, nunca equivalencia semántica formal ni aprobación automática de despliegue.',
      ],
      reproTitle: 'Reproducir en local (verificación offline y app)',
      reproCmd: 'python -m pip install ./codeguardian-core && codeguardian-app\npython examples/apache-commons-compress/demo.py verify',
    },
    biprism: {
      eyebrow: 'Investigación Activa · Interpretabilidad Mecanística y AI Safety',
      lead: 'Biprism.',
      statement: 'Ver más allá del comportamiento en modelos de lenguaje.',
      summary:
        'Investigación inicial orientada a estudiar si las representaciones internas de los modelos de lenguaje aportan señal predictiva y causal de seguridad más allá de la evaluación caja negra.',
      inspectRepo: 'Ver repositorio',
      reproLink: 'Notas de reproducibilidad',
      statusColumns: [
        {
          label: 'Implementado Hoy',
          tone: 'cobalt',
          items: [
            'Paquete Python 3.12 instalable (src/biprism/) con lockfile de dependencias en uv.',
            'CI multiplataforma (Windows, Linux y macOS Apple Silicon) ejecutando ruff check, ruff format y pytest sin acelerador.',
            'Licencia Apache 2.0, CITATION.cff, SECURITY.md y documentación de reproducibilidad separando entorno de desarrollo y ejecución.',
          ],
        },
        {
          label: 'Investigación y Experimentos Planificados',
          tone: 'steel',
          items: [
            'Inspección de activaciones del residual stream y sondas lineales por capa.',
            'Descomposición de características con Sparse Autoencoders (SAE) siguiendo protocolos de Gemma Scope 2.',
            'Activation patching causal controlado (Zhang y Nanda, 2023) comparado frente a baselines de comportamiento.',
          ],
        },
      ],
      hypothesisLabel: 'Hipótesis de Investigación Abierta',
      hypothesisBody:
        'Si las representaciones internas añaden información predictiva sobre corrección y modos de fallo de seguridad más allá de baselines de comportamiento es una cuestión empírica abierta. Aún no se publican benchmarks ni afirmaciones de seguridad en Biprism.',
      heatmap: {
        title: 'Matriz de Intervención Causal de Activaciones (Conceptual / Simulada)',
        baselineBtn: 'Baseline',
        interventionBtn: 'Parche Causal Δ',
        aria: 'Mapa conceptual de activaciones capa por token ilustrando la metodología de Biprism',
        note: 'Ilustración conceptual — no corresponde a datos experimentales de Biprism',
      },
    },
    experience: {
      eyebrow: 'Experiencia Profesional y Formación Académica',
      title: 'Ingeniería de sistemas críticos en la práctica.',
      expHeading: 'Experiencia Profesional',
      eduHeading: 'Formación',
      roles: [
        {
          role: 'Ingeniero de Software',
          org: 'Indra Sistemas · Air Traffic Management (ATM)',
          period: 'Ago 2026 — Actualidad',
          par: [
            {
              k: 'Contexto',
              v: 'Entornos críticos de software de Gestión de Tráfico Aéreo donde los fallos silenciosos y las regresiones sin verificar son inaceptables.',
            },
            {
              k: 'Foco técnico',
              v: 'Desarrollo de herramientas internas, componentes backend, puertas estáticas de calidad y flujos CI/CD de verificación con Java, C, Python, Shell, Jenkins y SonarQube.',
            },
            {
              k: 'Puente hacia AI Assurance',
              v: 'Traslado de la disciplina de verificación determinista, aislamiento estricto y evidencia reproducible al trabajo con modelos de lenguaje probabilísticos.',
            },
          ],
          stack: ['Java', 'C', 'Python', 'Shell', 'Jenkins', 'SonarQube'],
        },
        {
          role: 'Ingeniero de Software (Prácticas)',
          org: 'Indra Sistemas · Air Traffic Management (ATM)',
          period: 'Ene 2026 — Jul 2026',
          par: [
            {
              k: 'Contribución',
              v: 'Automatización de ingeniería y flujos de verificación estática para procesos de entrega fiables en sistemas ATM.',
            },
          ],
          stack: ['Java', 'Python', 'Jenkins', 'SonarQube', 'Git'],
        },
      ],
      education: [
        {
          degree: 'Máster Universitario en Inteligencia Artificial',
          institution: 'Universidad Alfonso X el Sabio · Madrid, España',
          period: '2026 — 2027 (En curso)',
          note: 'Línea TFM: Mechanistic Interpretability for Safety Assurance in Large Language Models (Biprism).',
        },
        {
          degree: 'Grado en Ingeniería Informática (TI)',
          institution: 'Universidad de Oviedo · Escuela Politécnica de Ingeniería de Gijón',
          period: '2021 — 2026',
          note: 'TFG: CodeGuardian — 10/10 Matrícula de Honor · Primer Premio, Cátedra INDRA (2025–2026, 9,82/10).',
        },
        {
          degree: 'Intercambio Erasmus · Ingeniería Informática',
          institution: 'Università degli Studi di Salerno · Italia',
          period: '2024 — 2025',
          note: 'Asignaturas internacionales en sistemas distribuidos y arquitectura de software.',
        },
      ],
    },
    capabilities: {
      eyebrow: 'Capacidades Técnicas',
      title: 'Profundidad con evidencia antes que etiquetas.',
      subtitle:
        'Organizadas por nivel real de evidencia — separando competencias probadas en producción y repositorios de la investigación activa y la hoja de ruta técnica.',
      tiers: [
        {
          title: 'Competencias Troncales de Ingeniería',
          basis: 'Verificadas en herramientas ATM y repositorios públicos',
          items: [
            'Python',
            'Java',
            'C',
            'C++',
            'Bash / Shell',
            'SQL',
            'Linux',
            'Git',
            'Análisis Estático y AST',
            'OpenGrep',
            'SonarQube',
            'Aislamiento Docker',
            'Maven',
            'JUnit',
            'pytest',
            'JaCoCo',
            'PiTest (Mutation Testing)',
            'Jenkins',
            'GitHub Actions',
          ],
        },
        {
          title: 'IA Aplicada y Herramientas de Verificación',
          basis: 'Implementadas en CodeGuardian y sistemas propios',
          items: [
            'Ollama (Inferencia Local)',
            'OpenAI API (Opt-in)',
            'Salidas Estructuradas / JSON Schema',
            'Agentes de Código Acotados',
            'Puertas Fail-Closed',
            'Model Context Protocol (MCP)',
            'PostgreSQL / MySQL / MariaDB',
            'React y Tailwind CSS',
            'Cabeceras de Seguridad y CSP',
          ],
        },
        {
          title: 'Investigación y Experimentación Activa',
          basis: 'Especialización de Máster en IA y línea Biprism',
          items: [
            'PyTorch',
            'Hugging Face Transformers',
            'NumPy / SciPy / scikit-learn',
            'Análisis del Residual Stream',
            'Sparse Autoencoders (SAEs)',
            'Causal Activation Patching',
            'LLM Evaluation Harnesses',
            'AI Control',
            'Flujos reproducibles con uv y ruff',
          ],
        },
        {
          title: 'Hoja de Ruta Técnica Priorizada',
          basis: 'Siguientes hitos prácticos (no reclamados como dominio)',
          items: [
            'TransformerLens',
            'NNsight',
            'SAELens y Gemma Scope',
            'Inspect AI',
            'vLLM y Optimización de Inferencia',
            'PEFT / LoRA / QLoRA',
            'Fundamentos CUDA / Triton',
            'Weights & Biases / MLflow',
            'Kubernetes y Terraform',
          ],
        },
      ],
    },
    writing: {
      eyebrow: 'Informes Técnicos y Notas de Investigación',
      title: 'Escritura respaldada por código y evidencia.',
      subtitle:
        'Documentación técnica publicada junto a los repositorios reales, diferenciada explícitamente de las notas planificadas en preparación.',
      items: [
        {
          status: 'Disponible · Informe Técnico',
          title: 'Apache Commons Compress 1.28.0: Evidencia Reproducible de Verificación',
          summary:
            'Documenta la prueba Docker aislada rc3 (4.132 tests JUnit), la auditoría Jenkins #7 (3/4 parches compilados fallando tests) y el rechazo negativo en compilación con Ollama.',
          href: LINKS.codeguardianApache,
          cta: 'Leer informe en GitHub',
        },
        {
          status: 'Disponible · Documentación de Arquitectura',
          title: 'Arquitectura Local-First y Modelo de Consentimiento de CodeGuardian',
          summary:
            'Detalla el aislamiento en dos procesos, la instalación verificada por SHA-256, la selección de modelos por hardware en Ollama y las restricciones fail-closed.',
          href: LINKS.codeguardianQuickstart,
          cta: 'Leer documentación',
        },
        {
          status: 'Disponible · Plan de Investigación',
          title: 'Biprism: Interpretabilidad Mecanística y Protocolo de Reproducibilidad',
          summary:
            'Define la hipótesis del TFM, los protocolos candidatos de SAE y activation patching y la separación entre checks de desarrollo y entornos con acelerador.',
          href: LINKS.biprismRepro,
          cta: 'Leer protocolo',
        },
        {
          status: 'En Preparación · Nota de Investigación',
          title: 'Por qué compilar no basta para verificar código generado por IA',
          summary:
            'Próxima nota técnica sintetizando los modos de fallo empíricos observados al evaluar parches acotados de LLMs frente a suites reales de Java y Python.',
        },
      ],
    },
    contact: {
      eyebrow: 'Contacto',
      lead: 'Abierto a roles de IA fiable y sistemas.',
      statement:
        'AI Research Engineering, AI Safety Engineering, Evaluación de LLMs e Ingeniería de Sistemas.',
      detail:
        'Disponible para entrevistas técnicas, colaboraciones de investigación y conversaciones de ingeniería en Europa e internacional.',
      emailCta: 'Escribir correo',
      cvCta: 'Descargar CV',
      resolutionLink: 'Resolución oficial del premio',
    },
    footer: {
      copyright: '© 2026 Alejandro Medina · Licencia MIT',
      privacySecurity: 'Privacidad, Cookies y Seguridad',
      securityTxt: 'security.txt',
    },
    privacy: {
      title: 'Privacidad, Cookies y Seguridad',
      close: 'Cerrar',
      prefToggleLabel: 'Recordar preferencia de idioma (ES/EN) con cookie propia',
      prefToggleNote:
        'No se establece ninguna cookie al cargar la página. Activar esta opción guarda únicamente cg_portfolio_lang (SameSite=Lax, Secure, 180 días).',
      sections: [
        {
          heading: '1. Cero rastreo de terceros y cero cookies al cargar',
          body: 'Este portfolio no carga analítica de terceros, píxeles ni tipografías externas. No se crea ninguna cookie automáticamente al entrar; todas las fuentes (Satoshi) y recursos se sirven desde el propio origen.',
        },
        {
          heading: '2. Cookie propia opcional de preferencia',
          body: 'Solo si la activas abajo, una única cookie propia (cg_portfolio_lang) recuerda tu idioma con SameSite=Lax y Secure. Desactivarla la borra al instante.',
        },
        {
          heading: '3. Endurecimiento de navegador y transporte',
          body: 'Cabeceras estrictas Content-Security-Policy (default-src self, sin unsafe-eval, frame-ancestors none), HSTS preload, X-Content-Type-Options: nosniff, Referrer-Policy, Permissions-Policy, COOP/CORP y RFC 9116 /.well-known/security.txt.',
        },
      ],
    },
  },
};
