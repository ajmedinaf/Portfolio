export const LINKS = {
  pulse: 'https://github.com/ajmedinaf/Pulse',
  pulseRelease: 'https://github.com/ajmedinaf/Pulse/releases/tag/v1.4.0',
  pulseDocs: 'https://github.com/ajmedinaf/Pulse/blob/v1.4.0/docs/user-guide.md',
  pulseEvidence: 'https://github.com/ajmedinaf/Pulse/blob/v1.4.0/docs/enterprise-test.md',
  biprismStudy:
    'https://github.com/ajmedinaf/Biprism/blob/main/docs/validation/closure-report-2026-12-22.md',
  github: 'https://github.com/ajmedinaf',
  linkedin: 'https://www.linkedin.com/in/ajmedinaf/',
  email: 'mailto:amedinaf.it@gmail.com',
  emailRaw: 'amedinaf.it@gmail.com',
  cv: '/CV.pdf',
  resolution:
    'https://www.funiovi.org/empresas/noticias/-/asset_publisher/wBPvnuGZI84p/content/catedra-ind-8',
  thesisRecord: '/docs/Acta-TFG-Alejandro-Medina.pdf',
  codeguardian: 'https://github.com/ajmedinaf/CodeGuardian',
  codeguardianRelease: 'https://github.com/ajmedinaf/CodeGuardian/releases/tag/v2.0.0',
  codeguardianApache:
    'https://github.com/ajmedinaf/CodeGuardian/blob/main/examples/apache-commons-compress/README.md',
  codeguardianQuickstart:
    'https://github.com/ajmedinaf/CodeGuardian/blob/main/README.md#quickstart',
  noteCompilation: '/notes/why-compilation-is-insufficient.html',
  biprism: 'https://github.com/ajmedinaf/Biprism',
  biprismRepro: 'https://github.com/ajmedinaf/Biprism/blob/main/docs/reproducibility.md',
  dbutils: 'https://github.com/ajmedinaf/commons-dbutils',
  securityTxt: '/.well-known/security.txt',
};

export const CONTENT = {
  en: {
    skip: 'Skip to content',
    nav: {
      projects: 'Projects',
      experience: 'Experience',
      skills: 'Skills',
      writing: 'Notes',
      contact: 'Contact',
      menu: 'Open menu',
      close: 'Close menu',
      switchLight: 'Switch to light mode',
      switchDark: 'Switch to dark mode',
      primaryAria: 'Primary navigation',
      mobileAria: 'Mobile navigation',
      languageAria: 'Language',
    },
    hero: {
      eyebrow: 'AI research & systems engineering',
      lead: 'Engineering',
      statement: 'reliable AI.',
      subtitle: 'I build tools for verifying, evaluating, and understanding AI systems.',
      focusAria: 'Focus areas',
      focusAreas: [
        'AI verification',
        'Mechanistic interpretability',
        'AI safety & evaluation',
      ],
      primaryCta: 'View projects',
      cvCta: 'Download CV',
      portraitAlt: 'Black-and-white outdoor portrait of Alejandro Medina',
    },
    achievements: {
      heading: 'Selected achievements',
      items: [
        {
          title: 'First Prize, University of Oviedo',
          subtitle: 'Cátedra INDRA Awards (2025–2026)',
          detail:
            'Awarded to CodeGuardian with a 9.82/10 evaluation score, ranking first among 22 valued bachelor’s and master’s candidacies.',
          href: LINKS.resolution,
          linkLabel: 'Read official resolution',
        },
        {
          title: 'Thesis graded 10/10',
          subtitle: 'B.Sc. in Computer Engineering, University of Oviedo',
          detail:
            'Top grade at the Escuela Politécnica de Ingeniería de Gijón, proposed for Honors (Matrícula de Honor) by the examining board on 22 July 2026.',
          href: LINKS.thesisRecord,
          linkLabel: 'View official thesis grade record',
        },
        {
          title: 'M.Sc. in Artificial Intelligence',
          subtitle: 'In progress (2026–2027)',
          detail:
            'Graduate focus on mechanistic interpretability, LLM safety evaluation, and AI control.',
        },
      ],
    },
    overview: {
      heading: 'Selected engineering & research',
      subtitle:
        'Completed verification tooling alongside ongoing mechanistic interpretability research.',
      cards: [
        {
          id: 'codeguardian',
          status: 'Open source · v2.0.0',
          name: 'CodeGuardian',
          focus: 'Deterministic AI verification',
          summary:
            'Security code review with deterministic rules, SARIF import and optional AI. Four-column local review app with standalone executables; you approve every diff.',
          jumpHref: '#codeguardian',
          jumpLabel: 'Read case study',
          repoHref: LINKS.codeguardian,
          repoLabel: 'GitHub',
        },
        {
          id: 'biprism',
          status: 'Independent research · Preprint complete',
          name: 'Biprism',
          focus: 'Mechanistic interpretability & AI safety',
          summary:
            'Preregistered studies across four open models testing what LLM internal states add beyond outputs, causal steering, LEACE erasure and Spanish RAG transfer.',
          jumpHref: '#biprism',
          jumpLabel: 'Explore research',
          repoHref: LINKS.biprism,
          repoLabel: 'GitHub',
        },
        {
          id: 'pulse',
          status: 'Open source · v1.4.0',
          name: 'Pulse',
          focus: 'AI Infrastructure & Performance Engineering',
          summary: 'Cost, latency and capacity planning for company LLMs, with a native Rust load tester.',
          jumpHref: '#pulse',
          jumpLabel: 'Explore Pulse',
          repoHref: LINKS.pulse,
          repoLabel: 'GitHub',
        },
      ],
    },
    codeguardian: {
      eyebrow: 'Case study · v2.0.0 & thesis audit',
      title: 'CodeGuardian',
      problem:
        'AI-generated patches often compile while introducing behavioral regressions. Unconstrained coding agents also mix detection, file edits, and test execution inside a privileged environment.',
      inspectRepo: 'Inspect repository',
      openBlueprint: 'Open blueprint',
      closeBlueprint: 'Close blueprint',
      blueprintTitle: 'CodeGuardian system architecture blueprint',
      openFullImage: 'Open full image',
      apacheEvidenceLabel: 'Apache evidence',
      quickstartLabel: 'Quickstart',
      labels: {
        canvasAria: 'Interactive four-stage CodeGuardian verification pipeline diagram',
        tablistAria: 'Verification stages',
        scrollHint: 'Select a step to inspect it.',
        pauseLabel: 'Pause animation',
        playLabel: 'Play animation',
      },
      stages: [
        {
          index: 'Step 1',
          tag: 'OpenGrep / SonarQube',
          title: 'Deterministic detection and Git pinning',
          body: 'Clones committed HEAD into an isolated checkout with Git hooks disabled. Offline OpenGrep rules (or optional SonarQube) pin the exact file, line, and function bounds.',
        },
        {
          index: 'Step 2',
          tag: 'Ollama / OpenAI',
          title: 'Bounded patch synthesis without execution',
          body: 'Local Ollama models (Qwen2.5-Coder) or opt-in OpenAI propose bounded diffs only. AST and signature checks validate syntax before writing review.json, leaving the working tree untouched.',
        },
        {
          index: 'Step 3',
          tag: 'UID 10001 · No network',
          title: 'Credential-free Docker verification',
          body: 'API tokens are cleared before launching verify.py. An offline, read-only container with dropped capabilities compiles and tests a clean baseline before testing each candidate.',
        },
        {
          index: 'Step 4',
          tag: 'Fail-closed · Human review',
          title: 'Empirical proof and human acceptance',
          body: 'Zero executed tests, fewer passing tests, or extra skipped tests fail verification. Automatic pull requests and merges remain disabled.',
        },
      ],
      highlights: [
        { value: '4,132', label: 'JUnit tests verified offline (0 failures, 0 errors)' },
        { value: '3 of 4', label: 'Compiling batch patches caught failing JUnit tests' },
        { value: '0', label: 'Host files modified or credentials passed to Docker' },
      ],
      evidenceTitle: 'Recorded runs on Django & Apache Commons Compress',
      evidenceNote:
        'Measured on Django (commit bb4be85, 3,054 files) in v2.0.0 and Apache Commons Compress 1.28.0 (commit 852d9c23). Passing tests is evidence, not formal proof of semantic equivalence.',
      evidenceRows: [
        {
          run: 'Django codebase audit (v2.0.0 · 3,054 files)',
          observation:
            'First scan in ~9 s (63 MB RAM); incremental accept in 0.6 s. 235 findings (65 in source code); 2 rule fixes applied with 0 new failures across 20,152 Django tests.',
          takeaway: 'An unsafe MD5-to-SHA-256 rule broke 2 tests and was guarded off.',
        },
        {
          run: 'Isolated Docker verifier (Apache 1.28.0)',
          observation:
            'Baseline and historical java:S9354 patch compiled and ran 4,132 JUnit tests (0 failures, 0 errors, 30 skipped) offline.',
          takeaway: 'End-to-end credential-free proof with an unchanged original checkout.',
        },
        {
          run: 'Jenkins #7 batch audit (35 attempts)',
          observation:
            'Six proposals accepted and four compiled. In post-build JUnit, three of the four compiling patches failed tests and one had no matching test.',
          takeaway: 'Compilation alone misses behavioral regressions.',
        },
      ],
      tradeoffsTitle: 'Trade-offs and current limits',
      tradeoffs: [
        'Bundled rules and bounded patches currently target Python and Java. Automated Docker proof supports Maven (pom.xml) and Python standard-library unittest.',
        'Docker isolation hardens local verification (non-root, read-only, no network) but does not replace VM-grade isolation for hostile repositories.',
        'A VALIDATED result certifies compatibility with the observed test suite, not formal semantic equivalence.',
      ],
      reproTitle: 'Run locally',
      reproCmd:
        'git clone https://github.com/ajmedinaf/CodeGuardian\ncd CodeGuardian\npython -m codeguardian demo',
    },
    pulse: {
      "status": "Open source · v1.4.0",
      "focus": "AI Infrastructure & Performance Engineering",
      "summary": "Cost, latency and capacity planning for company LLMs, with a native Rust load tester and standalone binaries.",
      "jump": "Explore Pulse",
      "body": "Pulse compares a hosted API with your own GPUs on cost, latency, concurrency and VRAM. Double-click the v1.4.0 binary (or run cargo run --release -- studio) to open the local Pulse Studio across six company scenarios, or use the native Rust load tester (capacity, compare, plan --calibrate) against Ollama and OpenAI-compatible servers.",
      "evidence": "Tested on a real Qwen2.5 1.5B server (4-core CPU, ticket-classification workload): throughput saturated at 0.5 req/s, steady 0.4 req/s pushed p95 time-to-first-token to 28.8 s against a 3 s target, and a 3M tickets/day peak requires >170 such servers.",
      "alt": "Pulse Studio dark interface comparing hosted API against owned GPUs on 24-month cost, latency and hardware",
      "docs": "User guide",
      "study": "Enterprise load test"
    },
    biprism: {
      "eyebrow": "Independent research · Preprint & open data",
      "title": "Biprism",
      "summary": "Preregistered, commit-frozen tests of what linear readouts of LLM internal states add beyond behavior — across correctness prediction, causal steering, key-letter erasure and Spanish RAG transfer.",
      "plainSummary": "Internal states beat output, sampling and P(True) baselines on Gemma 3 4B IT (+0.0484 beyond P(True), AUROC 0.706 → 0.831), yet add little on Qwen3-4B / TriviaQA (+0.0042, κ = 0.946 human-validated rule), steering stays within ±0.03, and Spanish RAG transfer is inconclusive under a fixed threshold.",
      "sourceLabel": "Read the closure report",
      "inspectRepo": "Inspect repository",
      "reproLink": "Reproducibility notes",
      "verdicts": [
        [
          "Prediction vs P(True) (Gemma vs Qwen)",
          "Supported on Gemma 3 4B IT (+0.0325 replicated; +0.0521 vs sampling; +0.0484 descriptive beyond P(True), AUROC 0.706 → 0.831). Not supported on Qwen3-4B / TriviaQA (+0.0042 on 4,320 questions, human-validated κ = 0.946)."
        ],
        [
          "Causal intervention",
          "Bounded negative: all six ±2σ steering intervals stayed inside the preregistered ±0.03 tolerance despite changing 30%–51% of answers."
        ],
        [
          "Instructed task, LEACE & Qwen3-4B",
          "Supported on Gemma (+0.1260), not supported on Qwen3-4B (−0.0083). Rank-3 erasure failed its gate (0.9415); exploratory LEACE drops key accuracy to chance (0.241) with 77% of Gemma’s gain remaining."
        ],
        [
          "Spanish RAG & human judge audit",
          "Inconclusive (+13.2 pts BOE, +2.5 pts Debian vs 6.6 needed); only black-box kept 90% accuracy at a fixed threshold (90.4% vs 84.2%). Author blind audit (100 rows): 97/97 (κ = 1.000) vs blind labels; Phi judge accepted 17/31 (55%) wrong answers."
        ]
      ],
      "resultsPanel": {
        "title": "Recorded study results",
        "modeAria": "Result view",
        "prediction": "Prediction",
        "ptrue": "vs P(True)",
        "causal": "Steering",
        "erasure": "INLP / LEACE",
        "rag": "RAG transfer",
        "predictContext": "Gemma 3 4B IT · NQ-Open replication · Layer 17 · Brier score (lower is better)",
        "series": [
          "Output only",
          "Output + question state",
          "Output + internal readout"
        ],
        "gain": "lower Brier",
        "predictNote": "than output + question state. Predictive, not causal.",
        "ptrueContext": "PRE-REL-002 (Qwen3-4B, TriviaQA, n = 1,745) & PRE-MIS-006 (Gemma 3 4B, NQ-Open, n = 1,874)",
        "ptrueAlt": "Two-panel comparison showing internal-state Brier gain and AUROC with and without P(True) on Qwen3-4B versus Gemma 3 4B IT",
        "ptrueNote": "On Qwen3-4B, P(True) alone reaches AUROC 0.859 and the state adds only +0.0042 (not supported). On Gemma 3 4B IT, P(True) alone is 0.648 and the state adds +0.0484 (descriptive).",
        "causalContext": "Gemma 3 4B IT · NQ-Open · Layers 13, 17 and 21 · ±2σ steering",
        "causalLine": "All six 95% intervals stayed inside the preregistered ±0.03 margin.",
        "metric": "Difference in proportion correct, +2σ vs. −2σ.",
        "targetsKey": "A = answer-state direction; Q = question-state direction.",
        "exact": "Show estimates and 95% intervals",
        "target": "Target",
        "estimate": "Estimate",
        "interval": "95% interval",
        "causalNote": "The result is limited to these directions, layers and doses. It does not show that the effect is zero.",
        "erasureContext": "Gemma 3 4B IT (n = 2,497) & Qwen3-4B (n = 597) · Exploratory INLP vs LEACE",
        "erasureAlt": "Two-panel chart showing INLP leaving Gemma key-probe accuracy at 0.479 after 360 directions while LEACE drops it to 0.241 and preserves 77% of Brier gain",
        "erasureNote": "INLP reaches 360 directions on Gemma with the key still at 0.479. LEACE brings it to 0.241 (chance) while 77% of the Brier gain remains (+0.1020).",
        "ragContext": "PRE-RAG-001 · Spanish BOE laws (n = 351) & Debian handbook (n = 315)",
        "ragAlt": "Risk versus coverage operating points on Spanish laws and Debian handbook comparing black-box and probe models under fixed calibration thresholds",
        "ragNote": "With thresholds fixed on calibration data, black-box kept its 90% accuracy promise (90.4% BOE, 94.0% Debian) while the probe dropped to 84.2% on BOE.",
        "source": "Source and methodology"
      }
    },
    experience: {
      heading: 'Experience & education',
      expHeading: 'Professional experience',
      eduHeading: 'Education',
      roles: [
        {
          role: 'Software Engineer',
          org: 'Indra Sistemas · Air Traffic Management (ATM)',
          period: 'Aug 2026 – Present',
          par: [
            {
              k: 'Context',
              v: 'Safety-critical Air Traffic Management software where unverified regressions and silent failures are unacceptable.',
            },
            {
              k: 'Work',
              v: 'Build internal tooling, backend components, static quality gates, and CI/CD verification pipelines in Java, C, Python, Shell, Jenkins, and SonarQube.',
            },
            {
              k: 'Transfer',
              v: 'Applies high-assurance verification habits (determinism, isolation, reproducible checks) to probabilistic AI systems.',
            },
          ],
          stack: ['Java', 'C', 'Python', 'Shell', 'Jenkins', 'SonarQube'],
        },
        {
          role: 'Software Engineer Intern',
          org: 'Indra Sistemas · Air Traffic Management (ATM)',
          period: 'Jan 2026 – Jul 2026',
          par: [
            {
              k: 'Work',
              v: 'Developed engineering automation and static-analysis verification tooling for ATM delivery pipelines.',
            },
          ],
          stack: ['Java', 'Python', 'Jenkins', 'SonarQube', 'Git'],
        },
      ],
      education: [
        {
          degree: 'M.Sc. in Artificial Intelligence',
          institution: 'Universidad Alfonso X el Sabio, Madrid',
          period: '2026 – 2027 (In progress)',
          note: 'Independent open-source research: Biprism.',
        },
        {
          degree: 'B.Sc. in Computer Engineering (IT)',
          institution: 'University of Oviedo · EPI Gijón',
          period: '2021 – 2026',
          note: 'Thesis: CodeGuardian (10/10, proposed for Matrícula de Honor; First Prize, Cátedra INDRA Awards 2025–2026, 9.82/10).',
        },
        {
          degree: 'Erasmus Exchange in Computer Science',
          institution: 'Università degli Studi di Salerno, Italy',
          period: '2024 – 2025',
          note: 'Coursework in distributed systems and software architecture.',
        },
      ],
    },
    capabilities: {
      heading: 'Technical skills',
      subtitle:
        'Core methods, frameworks, and systems infrastructure for AI research, evaluation, and verification.',
      evidenceLabel: 'See the work',
      tiers: [
        {
          index: '01',
          title: 'Mechanistic interpretability',
          claim: 'Probing residual-stream representations and testing causal interventions in transformer models.',
          basis: 'Biprism',
          href: '#biprism',
          items: [
            'PyTorch',
            'TransformerLens',
            'NNsight',
            'Activation steering and ablation',
            'Linear probing',
            'Residual stream analysis',
          ],
        },
        {
          index: '02',
          title: 'AI safety, evals & control',
          claim: 'Preregistered evaluation harnesses, calibration scoring, and bounded agent governance under hard constraints.',
          basis: 'CodeGuardian & Biprism',
          href: '#codeguardian',
          items: [
            'Inspect AI',
            'LLM evaluation harnesses',
            'Brier & calibration metrics',
            'AI control',
            'Bounded coding agents',
            'Structured outputs',
            'Red-teaming',
            'Model Context Protocol (MCP)',
          ],
        },
        {
          index: '03',
          title: 'Post-training & ML systems',
          claim: 'Model adaptation, high-throughput inference serving, and reproducible experiment pipelines.',
          basis: 'Applied ML & research infrastructure',
          items: [
            'Hugging Face Transformers',
            'vLLM',
            'PEFT / LoRA',
            'CUDA / Triton',
            'NumPy / SciPy',
            'scikit-learn',
            'Weights & Biases',
            'Ollama',
          ],
        },
        {
          index: '04',
          title: 'Verification & core systems',
          claim: 'Deterministic sandboxing, static analysis, and fail-closed execution boundaries for high-assurance software.',
          basis: 'ATM tooling & open-source verification',
          items: [
            'Python',
            'C / C++',
            'Java',
            'Linux',
            'Docker sandboxing',
            'Static analysis & AST',
            'OpenGrep',
            'Fail-closed CI/CD',
          ],
        },
      ],
    },
    writing: {
      heading: 'Research & technical writing',
      subtitle:
        'Technical reports, architecture documentation, and ongoing research protocols accompanying open-source work.',
    },
    contact: {
      heading: 'Contact',
      lead: 'Open to AI research, safety, and systems roles.',
      detail:
        'Available for technical interviews, research collaborations, and engineering discussions in Europe or internationally.',
      emailCta: 'Send email',
      copyEmail: 'Copy email',
      copiedEmail: 'Copied',
      cvCta: 'Download CV',
      resolutionLink: 'Official award resolution',
    },
    footer: {
      copyright: '© 2026 Alejandro Medina · MIT License',
      privacySecurity: 'Privacy & security',
      securityTxt: 'security.txt',
    },
    privacy: {
      title: 'Privacy, cookies & security',
      close: 'Close',
      prefToggleLabel: 'Remember language and theme with first-party cookies',
      prefToggleNote:
        'No cookies are set on page load. Enabling this stores only cg_portfolio_lang and cg_portfolio_theme (SameSite=Lax, Secure, 180 days).',
      sections: [
        {
          heading: 'Zero third-party tracking',
          body: 'No analytics scripts, advertising pixels, or external font CDNs are loaded. All fonts (Satoshi) and assets are self-hosted.',
        },
        {
          heading: 'Optional first-party preferences',
          body: 'No cookies are created automatically on arrival. You can opt in below to remember your language and light/dark theme across visits.',
        },
        {
          heading: 'Browser and transport hardening',
          body: 'Strict Content-Security-Policy (default-src self, no unsafe-eval, frame-ancestors none), HSTS preload, X-Content-Type-Options: nosniff, Referrer-Policy, Permissions-Policy, COOP/CORP, and RFC 9116 /.well-known/security.txt.',
        },
      ],
    },
  },
  es: {
    skip: 'Saltar al contenido',
    nav: {
      projects: 'Proyectos',
      experience: 'Experiencia',
      skills: 'Skills',
      writing: 'Notas',
      contact: 'Contacto',
      menu: 'Abrir menú',
      close: 'Cerrar menú',
      switchLight: 'Cambiar a modo claro',
      switchDark: 'Cambiar a modo oscuro',
      primaryAria: 'Navegación principal',
      mobileAria: 'Navegación móvil',
      languageAria: 'Idioma',
    },
    hero: {
      eyebrow: 'Investigación e ingeniería de sistemas de IA',
      lead: 'Ingeniería de',
      statement: 'IA fiable.',
      subtitle: 'Construyo herramientas para verificar, evaluar y comprender sistemas de IA.',
      focusAria: 'Áreas de enfoque',
      focusAreas: [
        'Verificación de IA',
        'Interpretabilidad mecanística',
        'AI Safety y evaluación',
      ],
      primaryCta: 'Ver proyectos',
      cvCta: 'Descargar CV',
      portraitAlt: 'Retrato en blanco y negro de Alejandro Medina en exterior',
    },
    achievements: {
      heading: 'Logros seleccionados',
      items: [
        {
          title: 'Primer Premio, Universidad de Oviedo',
          subtitle: 'Premios Cátedra INDRA (2025–2026)',
          detail:
            'Concedido a CodeGuardian con una puntuación de 9,82/10, la más alta entre 22 TFG y TFM valorados.',
          href: LINKS.resolution,
          linkLabel: 'Leer resolución oficial',
        },
        {
          title: 'TFG calificado con 10/10',
          subtitle: 'Grado en Ingeniería Informática, Universidad de Oviedo',
          detail:
            'Máxima calificación académica en la Escuela Politécnica de Ingeniería de Gijón, con propuesta de Matrícula de Honor del tribunal el 22 de julio de 2026.',
          href: LINKS.thesisRecord,
          linkLabel: 'Ver acta oficial del TFG',
        },
        {
          title: 'Máster en Inteligencia Artificial',
          subtitle: 'En curso (2026–2027)',
          detail:
            'Especialización en interpretabilidad mecanística, evaluación de seguridad en LLMs y AI Control.',
        },
      ],
    },
    overview: {
      heading: 'Ingeniería e investigación seleccionadas',
      subtitle:
        'Herramientas de verificación completadas junto a investigación activa en interpretabilidad mecanística.',
      cards: [
        {
          id: 'codeguardian',
          status: 'Código abierto · v2.0.0',
          name: 'CodeGuardian',
          focus: 'Verificación determinista de IA',
          summary:
            'Revisión de seguridad del código con reglas deterministas, importación SARIF e IA opcional. Interfaz local de 4 columnas con ejecutables descargables; tú apruebas cada diff.',
          jumpHref: '#codeguardian',
          jumpLabel: 'Leer caso de estudio',
          repoHref: LINKS.codeguardian,
          repoLabel: 'GitHub',
        },
        {
          id: 'biprism',
          status: 'Investigación independiente · Preprint cerrado',
          name: 'Biprism',
          focus: 'Interpretabilidad mecanística y AI safety',
          summary:
            'Estudios prerregistrados en cuatro modelos abiertos sobre qué aportan las activaciones más allá de la salida, steering causal, borrado LEACE y transferencia en RAG en español.',
          jumpHref: '#biprism',
          jumpLabel: 'Explorar investigación',
          repoHref: LINKS.biprism,
          repoLabel: 'GitHub',
        },
        {
          id: 'pulse',
          status: 'Código abierto · v1.4.0',
          name: 'Pulse',
          focus: 'Infraestructura de IA e ingeniería de rendimiento',
          summary: 'Planificación de coste, latencia y capacidad para LLM de empresa, con un medidor de carga nativo en Rust.',
          jumpHref: '#pulse',
          jumpLabel: 'Ver Pulse',
          repoHref: LINKS.pulse,
          repoLabel: 'GitHub',
        },
      ],
    },
    codeguardian: {
      eyebrow: 'Caso de estudio · v2.0.0 y auditoría del TFG',
      title: 'CodeGuardian',
      problem:
        'Los parches generados por IA suelen compilar mientras introducen regresiones de comportamiento. Además, los agentes sin límites mezclan detección, edición y ejecución en un entorno con privilegios.',
      inspectRepo: 'Inspeccionar repositorio',
      openBlueprint: 'Abrir plano',
      closeBlueprint: 'Cerrar plano',
      blueprintTitle: 'Plano de arquitectura de CodeGuardian',
      openFullImage: 'Abrir imagen completa',
      apacheEvidenceLabel: 'Evidencia Apache',
      quickstartLabel: 'Guía rápida',
      labels: {
        canvasAria: 'Diagrama interactivo de las cuatro etapas de verificación de CodeGuardian',
        tablistAria: 'Etapas de verificación',
        scrollHint: 'Selecciona un paso para inspeccionarlo.',
        pauseLabel: 'Pausar animación',
        playLabel: 'Reproducir animación',
      },
      stages: [
        {
          index: 'Paso 1',
          tag: 'OpenGrep / SonarQube',
          title: 'Detección determinista y commit fijado',
          body: 'Clona el HEAD confirmado en una copia aislada con hooks de Git desactivados. Las reglas offline de OpenGrep (o SonarQube opcional) fijan archivo, línea y función.',
        },
        {
          index: 'Paso 2',
          tag: 'Ollama / OpenAI',
          title: 'Síntesis acotada sin ejecución',
          body: 'Modelos locales en Ollama (Qwen2.5-Coder) u OpenAI bajo consentimiento solo proponen diffs acotados. Puertas de AST y firma validan la sintaxis antes de escribir review.json sin editar el árbol original.',
        },
        {
          index: 'Paso 3',
          tag: 'UID 10001 · Sin red',
          title: 'Verificación Docker sin credenciales',
          body: 'Los tokens API se eliminan antes de lanzar verify.py. Un contenedor offline en solo lectura y sin capacidades compila y ejecuta primero un baseline limpio y luego cada candidato.',
        },
        {
          index: 'Paso 4',
          tag: 'Fail-closed · Control humano',
          title: 'Prueba empírica y aceptación humana',
          body: 'Cero tests ejecutados, menos tests que el baseline o más tests omitidos hacen fallar la verificación. Los PRs y merges automáticos permanecen desactivados.',
        },
      ],
      highlights: [
        { value: '4.132', label: 'Tests JUnit verificados offline (0 fallos, 0 errores)' },
        { value: '3 de 4', label: 'Parches compilados bloqueados por fallar tests JUnit' },
        { value: '0', label: 'Archivos modificados o credenciales enviadas a Docker' },
      ],
      evidenceTitle: 'Ejecuciones registradas en Django y Apache Commons Compress',
      evidenceNote:
        'Medido sobre Django (commit bb4be85, 3.054 archivos) en v2.0.0 y Apache Commons Compress 1.28.0 (commit 852d9c23). Pasar tests es evidencia empírica, no prueba formal de equivalencia semántica.',
      evidenceRows: [
        {
          run: 'Auditoría sobre Django (v2.0.0 · 3.054 archivos)',
          observation:
            'Primer escaneo en ~9 s (63 MB RAM); aceptar un parche en 0,6 s. 235 hallazgos (65 en código fuente); 2 parches por regla aplicados con 0 fallos nuevos en 20.152 tests de Django.',
          takeaway: 'Una regla insegura de MD5 a SHA-256 rompió 2 tests y se bloqueó.',
        },
        {
          run: 'Verificador Docker aislado (Apache 1.28.0)',
          observation:
            'Baseline y parche histórico java:S9354 compilaron y ejecutaron 4.132 tests JUnit (0 fallos, 0 errores, 30 omitidos) offline.',
          takeaway: 'Prueba reproducible sin credenciales manteniendo intacto el checkout original.',
        },
        {
          run: 'Auditoría Jenkins #7 (35 intentos)',
          observation:
            'Seis propuestas aceptadas y cuatro compiladas. En JUnit posterior, tres de los cuatro parches compilados fallaron tests y uno no tenía test asociado.',
          takeaway: 'Compilar no detecta regresiones de comportamiento.',
        },
      ],
      tradeoffsTitle: 'Compromisos y límites actuales',
      tradeoffs: [
        'Las reglas y parches acotados cubren actualmente Python y Java. La prueba Docker automática soporta Maven (pom.xml) y unittest de librería estándar.',
        'Docker endurece la verificación local (sin root, solo lectura, sin red), pero no sustituye aislamiento de máquina virtual ante repositorios hostiles.',
        'Un resultado VALIDATED certifica compatibilidad con la suite observada, no equivalencia semántica formal.',
      ],
      reproTitle: 'Ejecutar en local',
      reproCmd:
        'git clone https://github.com/ajmedinaf/CodeGuardian\ncd CodeGuardian\npython -m codeguardian demo',
    },
    pulse: {
      "status": "Código abierto · v1.4.0",
      "focus": "Infraestructura de IA e ingeniería de rendimiento",
      "summary": "Planificación de coste, latencia y capacidad para LLM de empresa, con medidor de carga en Rust y binarios descargables.",
      "jump": "Ver Pulse",
      "body": "Pulse compara una API alojada con GPU propias en coste, latencia, concurrencia y VRAM. Haz doble clic en el ejecutable v1.4.0 (o ejecuta cargo run --release -- studio) para abrir Pulse Studio en modo oscuro con seis escenarios empresariales, o usa el medidor nativo en Rust (capacity, compare, plan --calibrate) sobre Ollama y servidores compatibles con OpenAI.",
      "evidence": "Probado en un servidor real con Qwen2.5 1.5B (CPU de 4 núcleos, clasificación de tickets): se satura en 0,5 req/s, mantener 0,4 req/s dispara el p95 del primer token a 28,8 s frente a un objetivo de 3 s, y 3 millones de tickets al día requieren >170 servidores.",
      "alt": "Interfaz oscura de Pulse Studio comparando API alojada frente a GPU propias en coste a 24 meses, latencia y hardware",
      "docs": "Guía de uso",
      "study": "Prueba empresarial real"
    },
    biprism: {
      "eyebrow": "Investigación independiente · Preprint y datos abiertos",
      "title": "Biprism",
      "summary": "Estudios prerregistrados y congelados por hash sobre qué aportan las lecturas lineales de los estados internos de un LLM más allá de su salida: predicción, steering causal, borrado de clave y transferencia en RAG en español.",
      "plainSummary": "Los estados internos superan a salida, muestreo y P(True) en Gemma 3 4B IT (+0,0484 sobre P(True), AUROC 0,706 → 0,831), pero añaden muy poco en Qwen3-4B / TriviaQA (+0,0042, regla validada a ciegas κ = 0,946), el steering queda dentro de ±0,03 y el RAG en español queda inconcluso con umbral fijo.",
      "sourceLabel": "Leer el informe de cierre",
      "inspectRepo": "Inspeccionar repositorio",
      "reproLink": "Notas de reproducibilidad",
      "verdicts": [
        [
          "Predicción frente a P(True) (Gemma vs Qwen)",
          "Respaldado en Gemma 3 4B IT (+0,0325 replicado; +0,0521 frente a muestreo; +0,0484 descriptivo sobre P(True), AUROC 0,706 → 0,831). No respaldado en Qwen3-4B / TriviaQA (+0,0042 en 4.320 preguntas, regla humana κ = 0,946)."
        ],
        [
          "Intervención causal",
          "Negativo acotado: los seis intervalos de ±2σ quedaron dentro de la tolerancia prerregistrada de ±0,03 pese a cambiar el 30 %–51 % de las respuestas."
        ],
        [
          "Tarea instruida, LEACE y Qwen3-4B",
          "Respaldado en Gemma (+0,1260), no respaldado en Qwen3-4B (−0,0083). El borrado de rango 3 falló su compuerta (0,9415); LEACE exploratorio baja la clave al azar (0,241) conservando el 77 % de la ganancia en Gemma."
        ],
        [
          "RAG en español y auditoría humana del juez",
          "Inconcluso (+13,2 pts BOE, +2,5 pts Debian frente a 6,6 necesarios); con umbral fijo solo la caja negra mantuvo el 90 % (90,4 % vs 84,2 %). Auditoría humana a ciegas (100 filas): 97/97 (κ = 1,000); el juez Phi aceptó 17/31 (55 %) respuestas erróneas."
        ]
      ],
      "resultsPanel": {
        "title": "Resultados del estudio",
        "modeAria": "Vista de resultados",
        "prediction": "Predicción",
        "ptrue": "vs P(True)",
        "causal": "Steering",
        "erasure": "INLP / LEACE",
        "rag": "RAG español",
        "predictContext": "Gemma 3 4B IT · Réplica en NQ-Open · Capa 17 · Brier (menor es mejor)",
        "series": [
          "Solo salida",
          "Salida + estado de la pregunta",
          "Salida + lectura interna"
        ],
        "gain": "menos en Brier",
        "predictNote": "que salida + estado de la pregunta. Resultado predictivo, no causal.",
        "ptrueContext": "PRE-REL-002 (Qwen3-4B, TriviaQA, n = 1.745) y PRE-MIS-006 (Gemma 3 4B, NQ-Open, n = 1.874)",
        "ptrueAlt": "Comparación de dos paneles mostrando la ganancia de Brier y el AUROC del estado interno con y sin P(True) en Qwen3-4B frente a Gemma 3 4B IT",
        "ptrueNote": "En Qwen3-4B, P(True) solo alcanza AUROC 0,859 y el estado añade solo +0,0042 (no respaldado). En Gemma 3 4B IT, P(True) solo da 0,648 y el estado añade +0,0484 (descriptivo).",
        "causalContext": "Gemma 3 4B IT · NQ-Open · Capas 13, 17 y 21 · Intervención de ±2σ",
        "causalLine": "Los seis intervalos del 95 % quedaron dentro del margen prerregistrado de ±0,03.",
        "metric": "Diferencia en la proporción de aciertos: +2σ frente a −2σ.",
        "targetsKey": "A = dirección de respuesta; Q = dirección de pregunta.",
        "exact": "Ver estimaciones e intervalos del 95 %",
        "target": "Objetivo",
        "estimate": "Estimación",
        "interval": "Intervalo 95 %",
        "causalNote": "Solo para las direcciones, capas y dosis probadas. No demuestra que el efecto sea cero.",
        "erasureContext": "Gemma 3 4B IT (n = 2.497) y Qwen3-4B (n = 597) · INLP frente a LEACE (exploratorio)",
        "erasureAlt": "Gráfica de dos paneles mostrando que INLP deja la sonda de clave de Gemma en 0,479 tras 360 direcciones mientras LEACE la baja a 0,241 y conserva el 77 % de la ganancia de Brier",
        "erasureNote": "INLP llega a 360 direcciones en Gemma con la clave aún en 0,479. LEACE la lleva a 0,241 (azar) mientras se conserva el 77 % de la ganancia de Brier (+0,1020).",
        "ragContext": "PRE-RAG-001 · Leyes BOE (n = 351) y Manual de Debian (n = 315)",
        "ragAlt": "Puntos operativos de riesgo frente a cobertura en leyes españolas y manual de Debian comparando caja negra y sonda bajo umbrales fijos de calibración",
        "ragNote": "Con umbrales fijados en calibración, la caja negra mantuvo su promesa del 90 % de acierto (90,4 % en BOE, 94,0 % en Debian) mientras la sonda bajó al 84,2 % en BOE.",
        "source": "Fuente y metodología"
      }
    },
    experience: {
      heading: 'Experiencia y formación',
      expHeading: 'Experiencia profesional',
      eduHeading: 'Formación',
      roles: [
        {
          role: 'Ingeniero de Software',
          org: 'Indra Sistemas · Air Traffic Management (ATM)',
          period: 'Ago 2026 – Actualidad',
          par: [
            {
              k: 'Contexto',
              v: 'Software crítico de Gestión de Tráfico Aéreo donde las regresiones sin verificar y los fallos silenciosos son inaceptables.',
            },
            {
              k: 'Trabajo',
              v: 'Desarrollo herramientas internas, componentes backend, puertas estáticas de calidad y flujos CI/CD con Java, C, Python, Shell, Jenkins y SonarQube.',
            },
            {
              k: 'Transferencia',
              v: 'Aplicación de hábitos de verificación determinista, aislamiento y reproducibilidad a sistemas probabilísticos de IA.',
            },
          ],
          stack: ['Java', 'C', 'Python', 'Shell', 'Jenkins', 'SonarQube'],
        },
        {
          role: 'Ingeniero de Software (Prácticas)',
          org: 'Indra Sistemas · Air Traffic Management (ATM)',
          period: 'Ene 2026 – Jul 2026',
          par: [
            {
              k: 'Trabajo',
              v: 'Automatización de ingeniería y herramientas de verificación estática para procesos de entrega en sistemas ATM.',
            },
          ],
          stack: ['Java', 'Python', 'Jenkins', 'SonarQube', 'Git'],
        },
      ],
      education: [
        {
          degree: 'Máster en Inteligencia Artificial',
          institution: 'Universidad Alfonso X el Sabio, Madrid',
          period: '2026 – 2027 (En curso)',
          note: 'Investigación independiente de código abierto: Biprism.',
        },
        {
          degree: 'Grado en Ingeniería Informática (TI)',
          institution: 'Universidad de Oviedo · EPI Gijón',
          period: '2021 – 2026',
          note: 'TFG: CodeGuardian (10/10, propuesto para Matrícula de Honor; Primer Premio Cátedra INDRA 2025–2026, 9,82/10).',
        },
        {
          degree: 'Intercambio Erasmus en Ingeniería Informática',
          institution: 'Università degli Studi di Salerno, Italia',
          period: '2024 – 2025',
          note: 'Asignaturas en sistemas distribuidos y arquitectura de software.',
        },
      ],
    },
    capabilities: {
      heading: 'Skills técnicas',
      subtitle:
        'Métodos, frameworks e infraestructura de sistemas para investigación, evaluación y verificación de IA.',
      evidenceLabel: 'Ver el trabajo',
      tiers: [
        {
          index: '01',
          title: 'Interpretabilidad mecanística',
          claim: 'Sondas del residual stream e intervenciones causales en modelos transformer.',
          basis: 'Biprism',
          href: '#biprism',
          items: [
            'PyTorch',
            'TransformerLens',
            'NNsight',
            'Steering y ablación de activaciones',
            'Linear probing',
            'Análisis del residual stream',
          ],
        },
        {
          index: '02',
          title: 'AI safety, evals y control',
          claim: 'Arneses de evaluación prerregistrados, calibración empírica y gobierno de agentes bajo límites estrictos.',
          basis: 'CodeGuardian y Biprism',
          href: '#codeguardian',
          items: [
            'Inspect AI',
            'LLM evaluation harnesses',
            'Métricas Brier y calibración',
            'AI control',
            'Agentes de código acotados',
            'Salidas estructuradas',
            'Red-teaming',
            'Model Context Protocol (MCP)',
          ],
        },
        {
          index: '03',
          title: 'Post-training y sistemas ML',
          claim: 'Adaptación de modelos, inferencia de alto rendimiento y pipelines de experimentación reproducibles.',
          basis: 'Infraestructura ML e investigación aplicada',
          items: [
            'Hugging Face Transformers',
            'vLLM',
            'PEFT / LoRA',
            'CUDA / Triton',
            'NumPy / SciPy',
            'scikit-learn',
            'Weights & Biases',
            'Ollama',
          ],
        },
        {
          index: '04',
          title: 'Verificación y sistemas troncales',
          claim: 'Sandboxing determinista, análisis estático y fronteras de ejecución fail-closed para software crítico.',
          basis: 'Herramientas ATM y verificación open source',
          items: [
            'Python',
            'C / C++',
            'Java',
            'Linux',
            'Docker sandboxing',
            'Análisis estático y AST',
            'OpenGrep',
            'CI/CD fail-closed',
          ],
        },
      ],
    },
    writing: {
      heading: 'Investigación y escritura técnica',
      subtitle:
        'Informes técnicos, documentación de arquitectura y protocolos de investigación en curso asociados a los repositorios.',
    },
    contact: {
      heading: 'Contacto',
      lead: 'Abierto a roles de investigación, seguridad y sistemas de IA.',
      detail:
        'Disponible para entrevistas técnicas, colaboraciones de investigación y conversaciones de ingeniería en Europa e internacional.',
      emailCta: 'Enviar correo',
      copyEmail: 'Copiar correo',
      copiedEmail: 'Copiado',
      cvCta: 'Descargar CV',
      resolutionLink: 'Resolución oficial del premio',
    },
    footer: {
      copyright: '© 2026 Alejandro Medina · Licencia MIT',
      privacySecurity: 'Privacidad y seguridad',
      securityTxt: 'security.txt',
    },
    privacy: {
      title: 'Privacidad, cookies y seguridad',
      close: 'Cerrar',
      prefToggleLabel: 'Recordar idioma y tema con cookies propias',
      prefToggleNote:
        'No se establece ninguna cookie al cargar. Activar esto guarda solo cg_portfolio_lang y cg_portfolio_theme (SameSite=Lax, Secure, 180 días).',
      sections: [
        {
          heading: 'Cero rastreo de terceros',
          body: 'No se cargan scripts de analítica, píxeles ni tipografías externas. Las fuentes (Satoshi) y todos los recursos se sirven desde este origen.',
        },
        {
          heading: 'Preferencias propias opcionales',
          body: 'No se crea ninguna cookie automáticamente al entrar. Puedes activar abajo el guardado opcional de idioma y modo claro/oscuro.',
        },
        {
          heading: 'Endurecimiento de navegador y transporte',
          body: 'Content-Security-Policy estricto (default-src self, sin unsafe-eval, frame-ancestors none), HSTS preload, X-Content-Type-Options: nosniff, Referrer-Policy, Permissions-Policy, COOP/CORP y RFC 9116 /.well-known/security.txt.',
        },
      ],
    },
  },
};
