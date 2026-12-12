export const LINKS = {
  pulse: 'https://github.com/ajmedinaf/Pulse',
  pulseRelease: 'https://github.com/ajmedinaf/Pulse/releases/tag/v1.3.0-rc.1',
  pulseDocs: 'https://github.com/ajmedinaf/Pulse/blob/v1.3.0-rc.1/docs/user-guide.md',
  pulseEvidence: 'https://github.com/ajmedinaf/Pulse/blob/v1.3.0-rc.1/docs/compute-validation.md',
  biprismStudy:
    'https://github.com/ajmedinaf/Biprism/blob/main/docs/validation/closure-report.md',
  github: 'https://github.com/ajmedinaf',
  linkedin: 'https://www.linkedin.com/in/ajmedinaf/',
  email: 'mailto:amedinaf.it@gmail.com',
  emailRaw: 'amedinaf.it@gmail.com',
  cv: '/CV.pdf',
  resolution:
    'https://www.funiovi.org/empresas/noticias/-/asset_publisher/wBPvnuGZI84p/content/catedra-ind-8',
  thesisRecord: '/docs/Acta-TFG-Alejandro-Medina.pdf',
  codeguardian: 'https://github.com/ajmedinaf/CodeGuardian',
  codeguardianApache:
    'https://github.com/ajmedinaf/CodeGuardian/blob/main/examples/apache-commons-compress/README.md',
  codeguardianQuickstart:
    'https://github.com/ajmedinaf/CodeGuardian/blob/main/docs/developer-quickstart.md',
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
          title: 'Thesis Honors (10/10)',
          subtitle: 'B.Sc. in Computer Engineering, University of Oviedo',
          detail:
            'Top academic distinction at the Escuela Politécnica de Ingeniería de Gijón, proposed for Honors (Matrícula de Honor) by the examining board on 22 July 2026.',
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
          status: 'Completed engineering · Open source',
          name: 'CodeGuardian',
          focus: 'Deterministic AI verification',
          summary:
            'Local-first code review tool that pairs offline static analysis with bounded LLM patches and credential-free Docker testing before human approval.',
          jumpHref: '#codeguardian',
          jumpLabel: 'Read case study',
          repoHref: LINKS.codeguardian,
          repoLabel: 'GitHub',
        },
        {
          id: 'biprism',
          status: 'Independent research · Study complete',
          name: 'Biprism',
          focus: 'Mechanistic interpretability & AI safety',
          summary:
            'Independent study testing what LLM activations add to predictions of answer correctness, and whether intervening on those signals changes correctness.',
          jumpHref: '#biprism',
          jumpLabel: 'Explore research',
          repoHref: LINKS.biprism,
          repoLabel: 'GitHub',
        },
        {
          id: 'pulse',
          status: 'Open source · Release candidate',
          name: 'Pulse',
          focus: 'AI Infrastructure & Performance Engineering',
          summary: 'Native Rust tooling for measuring streaming LLM inference, finding capacity within a latency budget, and catching regressions.',
          jumpHref: '#pulse',
          jumpLabel: 'Explore Pulse',
          repoHref: LINKS.pulse,
          repoLabel: 'GitHub',
        },
      ],
    },
    codeguardian: {
      eyebrow: 'Case study',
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
      evidenceTitle: 'Recorded runs on Apache Commons Compress 1.28.0',
      evidenceNote:
        'Pinned commit 852d9c23. Each row reflects a separate recorded run. Small-sample audits are not generalized into fix rates, and passing tests does not prove semantic correctness.',
      evidenceRows: [
        {
          run: 'Isolated Docker verifier (rc3)',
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
        {
          run: 'Fresh Ollama replay (java:S9354)',
          observation:
            'Proposed Integer::compare, passed static formatting checks, failed Maven compilation (COMPILE_FAILED), and restored the file byte-for-byte.',
          takeaway: 'Negative case confirming fail-closed rejection of invalid edits.',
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
        'python -m pip install ./codeguardian-core\ncodeguardian-app\npython examples/apache-commons-compress/demo.py verify',
    },
    pulse: {
      "status": "Open source · Release candidate",
      "focus": "AI Infrastructure & Performance Engineering",
      "summary": "Native Rust tooling for measuring streaming LLM inference, finding capacity within a latency budget, and catching regressions.",
      "jump": "Explore Pulse",
      "body": "Pulse is a native Rust CLI for testing a running inference server. With Ollama running locally, start with pulse gemma3:4b. Add --tui to watch latency and throughput in the terminal, then use capacity or compare to check where the server misses its targets or regresses.",
      "evidence": "In a paired Gemma 3 4B study on one host, raising GPU client concurrency from 4 to 8 slightly improved short-prompt goodput (7.69 → 7.96 req/s) but reduced it for long prompts (5.09 → 4.46 req/s). This is a workload-specific result, not a universal concurrency recommendation.",
      "alt": "Pulse terminal showing a capacity study with observed concurrency and latency objectives",
      "docs": "User guide",
      "study": "Benchmark evidence"
    },
    biprism: {
      "eyebrow": "Independent research · Study complete",
      "title": "Biprism",
      "summary": "Three preregistered research lines on whether signals inside a language model help predict correct answers and whether changing those signals changes correctness.",
      "plainSummary": "Activations improved prediction in the main Gemma 3 4B IT experiment on NQ-Open. Most of the gain was already available from the question state, and it did not transfer reliably across the other models.",
      "sourceLabel": "Read the closure report",
      "inspectRepo": "Inspect repository",
      "reproLink": "Reproducibility notes",
      "verdicts": [
        [
          "Prediction",
          "Supported in the tested Gemma 3 4B IT and NQ-Open setting."
        ],
        [
          "Causal intervention",
          "No effect above the prespecified margin for the tested directions and doses."
        ],
        [
          "Instructed wrong choice",
          "A prompt-time signal added predictive information in this setting. It does not show detection of objective following."
        ]
      ],
      "resultsPanel": {
        "title": "Recorded study results",
        "modeAria": "Result view",
        "prediction": "Prediction",
        "causal": "Interventions",
        "predictContext": "Gemma 3 4B IT · NQ-Open replication · Layer 17 · Brier score (lower is better)",
        "series": [
          "Output only",
          "Output + question state",
          "Output + internal readout"
        ],
        "gain": "lower Brier",
        "predictNote": "than output + question state. Predictive, not causal.",
        "causalContext": "Gemma 3 4B IT · NQ-Open · Layers 13, 17 and 21 · ±2σ steering",
        "causalLine": "All six 95% intervals stayed inside the preregistered ±0.03 margin.",
        "metric": "Difference in proportion correct, +2σ vs. −2σ.",
        "targetsKey": "A = answer-state direction; Q = question-state direction.",
        "exact": "Show estimates and 95% intervals",
        "target": "Target",
        "estimate": "Estimate",
        "interval": "95% interval",
        "causalNote": "The result is limited to these directions, layers and doses. It does not show that the effect is zero.",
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
          note: 'Thesis: CodeGuardian (10/10 Honors; First Prize, Cátedra INDRA Awards 2025–2026, 9.82/10).',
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
          title: 'Matrícula de Honor TFG (10/10)',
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
          status: 'Ingeniería completada · Open source',
          name: 'CodeGuardian',
          focus: 'Verificación determinista de IA',
          summary:
            'Herramienta local-first de revisión de código que combina análisis estático offline, parches acotados con LLM y pruebas aisladas en Docker antes de la aprobación humana.',
          jumpHref: '#codeguardian',
          jumpLabel: 'Leer caso de estudio',
          repoHref: LINKS.codeguardian,
          repoLabel: 'GitHub',
        },
        {
          id: 'biprism',
          status: 'Investigación independiente · Estudio cerrado',
          name: 'Biprism',
          focus: 'Interpretabilidad mecanística y AI safety',
          summary:
            'Estudio independiente sobre qué aportan las activaciones al predecir aciertos y si intervenir sobre esas señales cambia el resultado.',
          jumpHref: '#biprism',
          jumpLabel: 'Explorar investigación',
          repoHref: LINKS.biprism,
          repoLabel: 'GitHub',
        },
        {
          id: 'pulse',
          status: 'Código abierto · Versión candidata',
          name: 'Pulse',
          focus: 'Infraestructura de IA e ingeniería de rendimiento',
          summary: 'Herramienta nativa en Rust para medir inferencia de LLM en streaming, estimar capacidad con límites de latencia y detectar regresiones.',
          jumpHref: '#pulse',
          jumpLabel: 'Ver Pulse',
          repoHref: LINKS.pulse,
          repoLabel: 'GitHub',
        },
      ],
    },
    codeguardian: {
      eyebrow: 'Caso de estudio',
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
      evidenceTitle: 'Ejecuciones registradas en Apache Commons Compress 1.28.0',
      evidenceNote:
        'Commit fijado 852d9c23. Cada fila corresponde a una ejecución independiente. Los lotes pequeños no se extrapolan a tasas generales y pasar tests no demuestra corrección semántica.',
      evidenceRows: [
        {
          run: 'Verificador Docker aislado (rc3)',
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
        {
          run: 'Replay fresco con Ollama (java:S9354)',
          observation:
            'Propuso Integer::compare, pasó formato estático, falló la compilación Maven (COMPILE_FAILED) y restauró el archivo byte a byte.',
          takeaway: 'Caso negativo que confirma bloqueo fail-closed de ediciones inválidas.',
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
        'python -m pip install ./codeguardian-core\ncodeguardian-app\npython examples/apache-commons-compress/demo.py verify',
    },
    pulse: {
      "status": "Código abierto · Versión candidata",
      "focus": "Infraestructura de IA e ingeniería de rendimiento",
      "summary": "Herramienta nativa en Rust para medir inferencia de LLM en streaming, estimar capacidad con límites de latencia y detectar regresiones.",
      "jump": "Ver Pulse",
      "body": "Pulse es una herramienta en Rust para medir el rendimiento de un servidor de inferencia. Con Ollama en marcha, empieza con pulse gemma3:4b. Añade --tui para ver la latencia y el ritmo de respuestas en la terminal, y usa capacity o compare para detectar cuándo deja de cumplir sus objetivos o pierde rendimiento.",
      "evidence": "En un estudio emparejado con Gemma 3 4B en un solo equipo, subir la concurrencia de cliente en GPU de 4 a 8 mejoró ligeramente las solicitudes por segundo dentro del objetivo con prompts cortos (7,69 → 7,96), pero las redujo con prompts largos (5,09 → 4,46). El resultado describe esta carga, no una recomendación universal.",
      "alt": "Terminal de Pulse con un estudio de capacidad, concurrencia observada y objetivos de latencia",
      "docs": "Guía de uso",
      "study": "Evidencia del benchmark"
    },
    biprism: {
      "eyebrow": "Investigación independiente · Estudio cerrado",
      "title": "Biprism",
      "summary": "Tres líneas prerregistradas para comprobar si las señales internas de un modelo ayudan a predecir aciertos y si cambiarlas afecta a la corrección de sus respuestas.",
      "plainSummary": "Las activaciones mejoraron la predicción en el estudio principal con Gemma 3 4B IT en NQ-Open. La mayor parte de la mejora ya estaba disponible en el estado de la pregunta y no se trasladó de forma fiable a los otros modelos.",
      "sourceLabel": "Leer el informe de cierre",
      "inspectRepo": "Inspeccionar repositorio",
      "reproLink": "Notas de reproducibilidad",
      "verdicts": [
        [
          "Predicción",
          "Resultado respaldado para Gemma 3 4B IT en NQ-Open."
        ],
        [
          "Intervención causal",
          "No se detectó un efecto superior al margen fijado en las direcciones y dosis probadas."
        ],
        [
          "Instrucción de responder mal",
          "Una señal anterior a la respuesta añadió información predictiva en este caso. No demuestra detección del seguimiento del objetivo."
        ]
      ],
      "resultsPanel": {
        "title": "Resultados del estudio",
        "modeAria": "Vista de resultados",
        "prediction": "Predicción",
        "causal": "Intervenciones",
        "predictContext": "Gemma 3 4B IT · Réplica en NQ-Open · Capa 17 · Brier (menor es mejor)",
        "series": [
          "Solo salida",
          "Salida + estado de la pregunta",
          "Salida + lectura interna"
        ],
        "gain": "menos en Brier",
        "predictNote": "que salida + estado de la pregunta. Resultado predictivo, no causal.",
        "causalContext": "Gemma 3 4B IT · NQ-Open · Capas 13, 17 y 21 · Intervención de ±2σ",
        "causalLine": "Los seis intervalos del 95 % quedaron dentro del margen prerregistrado de ±0,03.",
        "metric": "Diferencia en la proporción de aciertos: +2σ frente a −2σ.",
        "targetsKey": "A = dirección de respuesta; Q = dirección de pregunta.",
        "exact": "Ver estimaciones e intervalos del 95 %",
        "target": "Objetivo",
        "estimate": "Estimación",
        "interval": "Intervalo 95 %",
        "causalNote": "Solo para las direcciones, capas y dosis probadas. No demuestra que el efecto sea cero.",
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
          note: 'TFG: CodeGuardian (10/10 Matrícula de Honor; Primer Premio Cátedra INDRA 2025–2026, 9,82/10).',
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
