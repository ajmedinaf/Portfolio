export const LINKS = {
  github: 'https://github.com/medinafdzz',
  linkedin: 'https://www.linkedin.com/in/medinafdzz',
  email: 'mailto:amedinaf.it@gmail.com',
  emailRaw: 'amedinaf.it@gmail.com',
  cv: '/CV.pdf',
  resolution:
    'https://www.funiovi.org/empresas/noticias/-/asset_publisher/wBPvnuGZI84p/content/catedra-ind-8',
  codeguardian: 'https://github.com/medinafdzz/CodeGuardian',
  biprism: 'https://github.com/medinafdzz/Biprism',
  dbutils: 'https://github.com/medinafdzz/commons-dbutils',
  securityTxt: '/.well-known/security.txt',
};

export const CONTENT = {
  en: {
    skip: 'Skip to content',
    nav: {
      work: 'Work',
      background: 'Background',
      stack: 'Stack',
      contact: 'Contact',
      menu: 'Menu',
      close: 'Close',
      themeDark: 'Switch to light theme',
      themeLight: 'Switch to dark theme',
    },
    hero: {
      eyebrow: 'Safety-Critical Systems & Applied AI',
      title: 'Deterministic engineering around language models.',
      subtitle:
        'Software Engineer in Air Traffic Management (ATM) building sandboxed verification, AI control tooling, and mechanistic interpretability platforms.',
      primaryCta: 'Download CV',
      secondaryCta: 'Email me',
      dossierTitle: 'ENGINEERING DOSSIER',
      dossierStatus: 'Oviedo / Gijón, ES · EN / ES',
      dossierRows: [
        { label: 'Current Role', value: 'Software Engineer · Indra (ATM)' },
        { label: 'Graduate Study', value: 'M.S. Artificial Intelligence · UAX' },
        { label: 'Recognition', value: '1st Prize Cátedra INDRA (9.82 / 10)' },
        { label: 'Focus', value: 'AI Control · Sandboxing · Evals' },
      ],
    },
    metrics: [
      {
        value: '9.82 / 10',
        label: '1st Prize Cátedra INDRA',
        detail: 'Highest score among 22 BSc & MSc theses (UniOvi 2025–2026)',
        href: LINKS.resolution,
      },
      {
        value: '4,132',
        label: 'JUnit Tests Verified Offline',
        detail: 'Zero failures in isolated Docker on Apache Commons Compress 1.28.0',
        href: LINKS.codeguardian,
      },
      {
        value: '10 / 10',
        label: 'B.S. Thesis Honors',
        detail: 'Computer Engineering · Escuela Politécnica de Ingeniería de Gijón',
        href: LINKS.codeguardian,
      },
      {
        value: 'ATM',
        label: 'Safety-Critical Aviation',
        detail: 'Production software engineering for Air Traffic Management at Indra',
      },
    ],
    work: {
      eyebrow: 'Selected Engineering & Research',
      title: 'Systems built for proof, not guesswork.',
      subtitle:
        'Inspectable repositories with reproducible evidence, strict privilege boundaries, and documented limitations.',
      inspectRepo: 'Inspect repository',
      viewArchitecture: 'Inspect architecture blueprint',
      closeModal: 'Close blueprint',
      projects: [
        {
          id: 'codeguardian',
          name: 'CodeGuardian',
          tag: 'AI Control · Automated Program Repair · 1st Prize Cátedra INDRA',
          summary:
            'Local-first code review architecture separating deterministic static analysis (OpenGrep / SonarQube), bounded LLM patch synthesis (Ollama / OpenAI with zero write or execution privileges), and credential-free offline Docker verification.',
          proof: [
            'Two-process isolation: API credentials are wiped before spawning the Docker verifier worker.',
            'Hardened sandbox: non-root UID 10001, read-only root filesystem, --network none, --cap-drop ALL, no .git or docker.sock mount.',
            'Evaluated on Apache Commons Compress 1.28.0: 4,132 JUnit tests passing on a verified patch plus recorded rejections of compiling patches that broke tests.',
          ],
          stack: ['Python 3.11', 'OpenGrep', 'SonarQube', 'Ollama', 'Docker', 'Maven / JUnit', 'unittest'],
          repo: LINKS.codeguardian,
          hasBlueprint: true,
        },
        {
          id: 'biprism',
          name: 'Biprism',
          tag: 'Mechanistic Interpretability · AI Safety',
          summary:
            'Research platform for inspecting large language model internals, surfacing potential safety risks, and studying model behavior through structured causal interventions.',
          proof: [
            'Designed to move beyond black-box prompt evaluation by observing internal activations and causal pathways.',
            'Built to support reproducible safety experiments and transparent model-behavior diagnostics.',
            'Bridges empirical AI safety research with clean, modular software engineering.',
          ],
          stack: ['Python', 'PyTorch', 'Transformers', 'Causal Interventions', 'AI Safety'],
          repo: LINKS.biprism,
          hasBlueprint: false,
        },
        {
          id: 'dbutils',
          name: 'Apache Commons DbUtils Study',
          tag: 'Software Quality · Mutation & Regression Testing',
          summary:
            'Empirical software quality and test-adequacy study on Apache Commons DbUtils combining automated regression generation, branch coverage analysis, and mutation testing.',
          proof: [
            'Benchmarked test suite effectiveness beyond line coverage using JaCoCo and PiTest mutation scores.',
            'Documented methodology, failure modes, and boundaries of automated test generation.',
            'Grounded the verification philosophy later applied to AI-generated patches in CodeGuardian.',
          ],
          stack: ['Java', 'Maven', 'JUnit', 'JaCoCo', 'PiTest'],
          repo: LINKS.dbutils,
          hasBlueprint: false,
        },
      ],
    },
    background: {
      eyebrow: 'Trajectory',
      title: 'Experience & Education',
      experienceTitle: 'Engineering Experience',
      educationTitle: 'Academic Formation',
      experience: [
        {
          role: 'Software Engineer',
          org: 'Indra Sistemas · Air Traffic Management (ATM)',
          period: 'Aug 2026 — Present',
          summary:
            'Developing tooling and backend components for safety-critical Air Traffic Management systems, focused on automation, static quality gates, and reliable delivery pipelines.',
          stack: ['Java', 'C', 'Python', 'Shell', 'Jenkins', 'SonarQube'],
        },
        {
          role: 'Software Engineer Intern',
          org: 'Indra Sistemas · Air Traffic Management (ATM)',
          period: 'Jan 2026 — Jul 2026',
          summary:
            'Built internal engineering automation and CI/CD quality verification workflows for mission-critical ATM software environments.',
          stack: ['Java', 'Python', 'Jenkins', 'SonarQube', 'Git'],
        },
      ],
      education: [
        {
          degree: 'M.S. in Artificial Intelligence',
          institution: 'Universidad Alfonso X el Sabio',
          period: '2026 — Present',
          note: 'Focus on deep learning, LLM evaluation, AI control, and mechanistic interpretability.',
        },
        {
          degree: 'B.S. in Computer Engineering (IT)',
          institution: 'Escuela Politécnica de Ingeniería de Gijón · University of Oviedo',
          period: '2021 — 2026',
          note: 'Thesis: CodeGuardian (Honors 10/10 · 1st Prize Cátedra INDRA 2025–2026, 9.82/10).',
        },
        {
          degree: 'Erasmus Exchange · Computer Science',
          institution: 'Università degli Studi di Salerno, Italy',
          period: '2024 — 2025',
          note: 'International engineering coursework in distributed systems and software architecture.',
        },
      ],
    },
    stack: {
      eyebrow: 'Capabilities',
      title: 'Technical Focus & Stack',
      groups: [
        {
          title: 'AI Safety, Evals & LLMs',
          items: [
            'AI Control',
            'Mechanistic Interpretability',
            'Agentic Evaluation Harnesses',
            'Automated Red-Teaming',
            'Model Context Protocol (MCP)',
            'PyTorch',
            'Hugging Face Transformers',
            'SFT / LoRA',
            'Constrained Decoding',
            'Ollama',
            'MLflow',
          ],
        },
        {
          title: 'Sandboxing & Verification',
          items: [
            'Docker (Non-Root / Offline)',
            'Static Analysis & AST',
            'OpenGrep',
            'SonarQube',
            'Mutation Testing (PiTest)',
            'JaCoCo',
            'GitHub Actions',
            'Jenkins',
            'Kubernetes',
          ],
        },
        {
          title: 'Systems & Languages',
          items: ['Python', 'Java', 'C', 'C++', 'SQL', 'Bash', 'Linux', 'Git'],
        },
        {
          title: 'Data & Web',
          items: ['PostgreSQL', 'MySQL', 'MariaDB', 'React', 'Tailwind CSS', 'REST APIs'],
        },
      ],
    },
    contact: {
      eyebrow: 'Contact',
      title: 'Open to high-assurance AI & systems conversations.',
      subtitle:
        'Interested in AI safety, evaluation infrastructure, coding agents, or safety-critical software engineering? Reach out directly.',
      emailCta: 'Email me',
      cvCta: 'Download CV',
      resolutionLink: 'Official Award Resolution',
    },
    footer: {
      copyright: '© 2026 Alejandro Medina · MIT License',
      cookieSettings: 'Cookie Settings',
      privacySecurity: 'Privacy & Security',
      securityTxt: 'security.txt',
    },
    cookies: {
      title: 'Privacy & Cookie Preferences',
      body: 'This site uses zero third-party trackers or advertising cookies. First-party cookies are only used to record your consent and, if you allow it, remember your language and theme.',
      acceptAll: 'Accept preferences',
      essentialOnly: 'Essential only',
      customize: 'Customize',
      save: 'Save preferences',
      essentialLabel: 'Essential cookies (Always active)',
      essentialDesc: 'Stores your consent choice (cg_portfolio_consent) with SameSite=Lax and Secure flags.',
      prefLabel: 'Functional preferences (Optional)',
      prefDesc: 'Remembers your selected language (EN/ES) and color theme (Dark/Light) across visits.',
    },
    privacy: {
      title: 'Privacy, Cookies & Security Posture',
      close: 'Close',
      sections: [
        {
          heading: '1. Zero Third-Party Tracking',
          body: 'No Google Analytics, Meta pixels, third-party fonts, or cross-site ad trackers are loaded. All fonts (Satoshi) and assets are self-hosted from this origin.',
        },
        {
          heading: '2. First-Party Cookies Used',
          body: 'cg_portfolio_consent (Essential, 180 days): records your privacy decision. cg_portfolio_lang & cg_portfolio_theme (Optional, 180 days): only set when you enable Functional preferences.',
        },
        {
          heading: '3. Transport & Browser Hardening',
          body: 'Served with strict Content-Security-Policy (default-src self, no unsafe-eval, frame-ancestors none), HSTS preload, X-Content-Type-Options: nosniff, Referrer-Policy, Permissions-Policy, and RFC 9116 /.well-known/security.txt.',
        },
      ],
    },
  },
  es: {
    skip: 'Saltar al contenido',
    nav: {
      work: 'Proyectos',
      background: 'Trayectoria',
      stack: 'Stack',
      contact: 'Contacto',
      menu: 'Menú',
      close: 'Cerrar',
      themeDark: 'Cambiar a tema claro',
      themeLight: 'Cambiar a tema oscuro',
    },
    hero: {
      eyebrow: 'Sistemas Críticos e IA Aplicada',
      title: 'Ingeniería determinista alrededor de los modelos de lenguaje.',
      subtitle:
        'Ingeniero de Software en Gestión de Tráfico Aéreo (ATM) construyendo verificación aislada, control de IA e interpretabilidad mecanística.',
      primaryCta: 'Descargar CV',
      secondaryCta: 'Escribir por correo',
      dossierTitle: 'PERFIL TÉCNICO',
      dossierStatus: 'Oviedo / Gijón, ES · ES / EN',
      dossierRows: [
        { label: 'Puesto actual', value: 'Software Engineer · Indra (ATM)' },
        { label: 'Posgrado', value: 'Máster en Inteligencia Artificial · UAX' },
        { label: 'Reconocimiento', value: '1er Premio Cátedra INDRA (9,82 / 10)' },
        { label: 'Enfoque', value: 'AI Control · Sandboxing · Evals' },
      ],
    },
    metrics: [
      {
        value: '9,82 / 10',
        label: '1er Premio Cátedra INDRA',
        detail: 'Mayor puntuación entre 22 TFG y TFM (UniOvi 2025–2026)',
        href: LINKS.resolution,
      },
      {
        value: '4.132',
        label: 'Tests JUnit Verificados Offline',
        detail: '0 fallos en Docker aislado sobre Apache Commons Compress 1.28.0',
        href: LINKS.codeguardian,
      },
      {
        value: '10 / 10',
        label: 'Matrícula de Honor TFG',
        detail: 'Ingeniería Informática · Escuela Politécnica de Ingeniería de Gijón',
        href: LINKS.codeguardian,
      },
      {
        value: 'ATM',
        label: 'Sistemas Críticos de Aviación',
        detail: 'Ingeniería de software en producción para Tráfico Aéreo en Indra',
      },
    ],
    work: {
      eyebrow: 'Ingeniería e Investigación',
      title: 'Sistemas construidos para demostrar, no para adivinar.',
      subtitle:
        'Repositorios auditables con evidencia reproducible, separación estricta de privilegios y límites documentados.',
      inspectRepo: 'Ver repositorio',
      viewArchitecture: 'Ampliar plano de arquitectura',
      closeModal: 'Cerrar plano',
      projects: [
        {
          id: 'codeguardian',
          name: 'CodeGuardian',
          tag: 'AI Control · Reparación Automática · 1er Premio Cátedra INDRA',
          summary:
            'Arquitectura local-first de revisión de código que separa análisis estático determinista (OpenGrep / SonarQube), síntesis acotada con LLM (Ollama / OpenAI sin escritura ni ejecución) y verificación offline en Docker sin credenciales.',
          proof: [
            'Aislamiento en dos procesos: las credenciales API se eliminan del entorno antes de lanzar el verificador Docker.',
            'Sandbox endurecido: UID 10001 sin root, raíz en solo lectura, --network none, --cap-drop ALL, sin montar .git ni docker.sock.',
            'Evaluado en Apache Commons Compress 1.28.0: 4.132 tests JUnit pasados en un parche verificado y rechazos registrados de parches que compilaban pero rompían tests.',
          ],
          stack: ['Python 3.11', 'OpenGrep', 'SonarQube', 'Ollama', 'Docker', 'Maven / JUnit', 'unittest'],
          repo: LINKS.codeguardian,
          hasBlueprint: true,
        },
        {
          id: 'biprism',
          name: 'Biprism',
          tag: 'Interpretabilidad Mecanística · AI Safety',
          summary:
            'Plataforma de investigación para inspeccionar el interior de modelos de lenguaje, detectar riesgos de seguridad y estudiar el comportamiento del modelo mediante intervenciones causales.',
          proof: [
            'Diseñada para ir más allá de la evaluación caja negra observando activaciones internas y rutas causales.',
            'Orientada a experimentos reproducibles de seguridad y diagnóstico transparente del comportamiento de LLMs.',
            'Une la investigación empírica en AI Safety con ingeniería de software modular y limpia.',
          ],
          stack: ['Python', 'PyTorch', 'Transformers', 'Intervenciones Causales', 'AI Safety'],
          repo: LINKS.biprism,
          hasBlueprint: false,
        },
        {
          id: 'dbutils',
          name: 'Estudio Apache Commons DbUtils',
          tag: 'Calidad de Software · Mutación y Regresión',
          summary:
            'Estudio empírico de calidad y adecuación de pruebas sobre Apache Commons DbUtils combinando generación de regresión, cobertura de ramas y mutation testing.',
          proof: [
            'Evaluación de la eficacia real de suites de tests más allá de cobertura de líneas con JaCoCo y PiTest.',
            'Metodología documentada con modos de fallo y límites de la generación automática de pruebas.',
            'Sentó las bases de verificación que después se aplicaron a parches generados por IA en CodeGuardian.',
          ],
          stack: ['Java', 'Maven', 'JUnit', 'JaCoCo', 'PiTest'],
          repo: LINKS.dbutils,
          hasBlueprint: false,
        },
      ],
    },
    background: {
      eyebrow: 'Trayectoria',
      title: 'Experiencia y Formación',
      experienceTitle: 'Experiencia en Ingeniería',
      educationTitle: 'Formación Académica',
      experience: [
        {
          role: 'Ingeniero de Software',
          org: 'Indra Sistemas · Air Traffic Management (ATM)',
          period: 'Ago 2026 — Actualidad',
          summary:
            'Desarrollo de herramientas y componentes backend para sistemas críticos de Gestión de Tráfico Aéreo, con foco en automatización, puertas de calidad y entrega fiable.',
          stack: ['Java', 'C', 'Python', 'Shell', 'Jenkins', 'SonarQube'],
        },
        {
          role: 'Ingeniero de Software (Prácticas)',
          org: 'Indra Sistemas · Air Traffic Management (ATM)',
          period: 'Ene 2026 — Jul 2026',
          summary:
            'Construcción de automatización interna y flujos de verificación de calidad CI/CD en entornos críticos ATM.',
          stack: ['Java', 'Python', 'Jenkins', 'SonarQube', 'Git'],
        },
      ],
      education: [
        {
          degree: 'Máster Universitario en Inteligencia Artificial',
          institution: 'Universidad Alfonso X el Sabio',
          period: '2026 — Actualidad',
          note: 'Enfoque en deep learning, evaluación de LLMs, AI Control e interpretabilidad mecanística.',
        },
        {
          degree: 'Grado en Ingeniería Informática (TI)',
          institution: 'Escuela Politécnica de Ingeniería de Gijón · Universidad de Oviedo',
          period: '2021 — 2026',
          note: 'TFG: CodeGuardian (Matrícula de Honor 10/10 · 1er Premio Cátedra INDRA 2025–2026, 9,82/10).',
        },
        {
          degree: 'Intercambio Erasmus · Ingeniería Informática',
          institution: 'Università degli Studi di Salerno, Italia',
          period: '2024 — 2025',
          note: 'Asignaturas internacionales en sistemas distribuidos y arquitectura de software.',
        },
      ],
    },
    stack: {
      eyebrow: 'Capacidades',
      title: 'Enfoque Técnico y Stack',
      groups: [
        {
          title: 'AI Safety, Evals y LLMs',
          items: [
            'AI Control',
            'Interpretabilidad Mecanística',
            'Agentic Evaluation Harnesses',
            'Red-Teaming Automatizado',
            'Model Context Protocol (MCP)',
            'PyTorch',
            'Hugging Face Transformers',
            'SFT / LoRA',
            'Constrained Decoding',
            'Ollama',
            'MLflow',
          ],
        },
        {
          title: 'Sandboxing y Verificación',
          items: [
            'Docker (Sin root / Offline)',
            'Análisis Estático y AST',
            'OpenGrep',
            'SonarQube',
            'Mutation Testing (PiTest)',
            'JaCoCo',
            'GitHub Actions',
            'Jenkins',
            'Kubernetes',
          ],
        },
        {
          title: 'Sistemas y Lenguajes',
          items: ['Python', 'Java', 'C', 'C++', 'SQL', 'Bash', 'Linux', 'Git'],
        },
        {
          title: 'Datos y Web',
          items: ['PostgreSQL', 'MySQL', 'MariaDB', 'React', 'Tailwind CSS', 'REST APIs'],
        },
      ],
    },
    contact: {
      eyebrow: 'Contacto',
      title: 'Abierto a conversaciones sobre IA fiable y sistemas.',
      subtitle:
        'Si trabajas en AI Safety, infraestructura de evaluación, agentes de código o sistemas críticos, escríbeme directamente.',
      emailCta: 'Escribir por correo',
      cvCta: 'Descargar CV',
      resolutionLink: 'Resolución oficial del premio',
    },
    footer: {
      copyright: '© 2026 Alejandro Medina · Licencia MIT',
      cookieSettings: 'Configurar cookies',
      privacySecurity: 'Privacidad y seguridad',
      securityTxt: 'security.txt',
    },
    cookies: {
      title: 'Privacidad y preferencias de cookies',
      body: 'Esta web no usa rastreadores de terceros ni cookies publicitarias. Solo utiliza cookies propias para guardar tu decisión y, si lo aceptas, recordar tu idioma y tema.',
      acceptAll: 'Aceptar preferencias',
      essentialOnly: 'Solo esenciales',
      customize: 'Personalizar',
      save: 'Guardar selección',
      essentialLabel: 'Cookies esenciales (Siempre activas)',
      essentialDesc: 'Guarda tu consentimiento (cg_portfolio_consent) con banderas SameSite=Lax y Secure.',
      prefLabel: 'Preferencias funcionales (Opcional)',
      prefDesc: 'Recuerda el idioma (ES/EN) y el tema visual (Oscuro/Claro) entre visitas.',
    },
    privacy: {
      title: 'Privacidad, Cookies y Seguridad',
      close: 'Cerrar',
      sections: [
        {
          heading: '1. Cero rastreo de terceros',
          body: 'No se cargan Google Analytics, píxeles publicitarios ni tipografías externas. Tanto las fuentes (Satoshi) como todos los recursos se sirven desde el propio origen.',
        },
        {
          heading: '2. Cookies propias utilizadas',
          body: 'cg_portfolio_consent (Esencial, 180 días): registra tu decisión de consentimiento. cg_portfolio_lang y cg_portfolio_theme (Opcional, 180 días): solo se crean si aceptas preferencias funcionales.',
        },
        {
          heading: '3. Endurecimiento de transporte y navegador',
          body: 'Cabeceras estrictas Content-Security-Policy (default-src self, sin unsafe-eval, frame-ancestors none), HSTS preload, X-Content-Type-Options: nosniff, Referrer-Policy, Permissions-Policy y RFC 9116 /.well-known/security.txt.',
        },
      ],
    },
  },
};
