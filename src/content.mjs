// Todo el texto del sitio, en español e inglés.
// Regla: solo hechos verificables en los repositorios o dichos por Santiago.
// Fechas de experiencia dadas por Santiago (12-dic-2026). Nada de certificaciones ni resultados que no existan.

export const site = {
  url: 'https://santyxswc.github.io/',
  name: 'Santiago Caicedo',
  github: 'https://github.com/santyxswc',
  linkedin: 'https://www.linkedin.com/in/santiago-caicedo-orozco-5695942bb/',
  repo: 'https://github.com/santyxswc/santyxswc.github.io',
};

const gh = (r) => `https://github.com/santyxswc/${r}`;

// Proyectos: los textos van por idioma; lo técnico (tags) es común.
const projects = [
  {
    id: 'tailjump',
    name: 'tailjump',
    code: gh('tailjump'),
    release: true,
    tags: ['Rust', 'x86-64', 'ELF', 'UPX', 'Landlock', 'seccomp'],
    es: {
      what: 'Emulador de x86-64 en modo usuario y desempaquetador genérico de ELF: el binario empaquetado se desempaqueta solo dentro del emulador, sin correr en la máquina real, y tailjump reconstruye el ejecutable original.',
      points: [
        'Recuperó los 576 programas de prueba empaquetados con UPX, muchos con cabeceras o stubs modificados; upx -d recuperó 339. Son muestras del propio repositorio: no se ha medido con malware real.',
        '6,9 millones de casos de una instrucción comparados con un procesador real y con Unicorn, sin diferencias sin explicar.',
        'Compilación reproducible, SBOM y procedencia firmada; publicado en crates.io y ghcr.io, con la insignia OpenSSF Best Practices.',
      ],
      doc: ['Artículo técnico', gh('tailjump/blob/main/docs/writeup/finding-the-oep-of-upx.es.md')],
    },
    en: {
      what: 'An x86-64 user-mode emulator and generic ELF unpacker: the packed binary unpacks itself inside the emulator, never on the host, and tailjump rebuilds the original executable.',
      points: [
        'It recovered all 576 test programs packed with UPX, many with modified headers or stubs; upx -d recovered 339. The samples are the repository’s own: it has not been measured on real malware.',
        '6.9 million single-instruction cases compared with a real processor and with Unicorn, with no unexplained difference.',
        'Reproducible build, SBOM and signed provenance; published on crates.io and ghcr.io, with the OpenSSF Best Practices badge.',
      ],
      doc: ['Writeup', gh('tailjump/blob/main/docs/writeup/finding-the-oep-of-upx.en.md')],
    },
  },
  {
    id: 'sink-php',
    name: 'sink-php',
    code: gh('sink-php'),
    release: true,
    tags: ['Go', 'SAST', 'Taint analysis', 'PHP', 'Laravel', 'tree-sitter', 'SARIF'],
    es: {
      what: 'Análisis estático de seguridad (SAST) para PHP y Laravel: sigue los datos no confiables entre funciones, métodos y archivos hasta el punto peligroso, en un solo binario de Go.',
      points: [
        'Siete tipos de falla, entre ellos inyección SQL, XSS e inyección de comandos, cada hallazgo con su traza completa.',
        'En DVWA, 84,9 % de precisión y 95,4 % de recall sobre 65 puntos vulnerables. Es la aplicación con la que se afinó; en proyectos grandes la precisión aún es baja, y está documentado.',
        'Se integra a CI con SARIF y una GitHub Action; cada versión trae SBOM y atestaciones firmadas.',
      ],
      doc: ['Artículo técnico', gh('sink-php/blob/main/docs/writeup.es.md')],
    },
    en: {
      what: 'Static security analysis (SAST) for PHP and Laravel: it follows untrusted data across functions, methods and files to the dangerous call, in a single Go binary.',
      points: [
        'Seven kinds of flaw, including SQL injection, XSS and command injection, each finding with its full trace.',
        'On DVWA, 84.9% precision and 95.4% recall over 65 vulnerable locations. That is the application it was tuned on; precision on large projects is still low, and documented.',
        'It fits into CI through SARIF and a GitHub Action; every release ships an SBOM and signed attestations.',
      ],
      doc: ['Writeup', gh('sink-php/blob/main/docs/writeup.md')],
    },
  },
  {
    id: 'shellwatch',
    name: 'shellwatch',
    code: gh('shellwatch'),
    release: true,
    tags: ['eBPF', 'C', 'Go', 'CO-RE', 'MITRE ATT&CK', 'Kubernetes', 'systemd'],
    es: {
      what: 'Sensor de seguridad en tiempo de ejecución para Linux: detecta reverse shells y escaladas de privilegios comprobando el estado del kernel, no secuencias de llamadas al sistema.',
      points: [
        'Once detecciones. Alerta en 53 de las 58 formas de obtener una shell por red de su propio corpus; las cinco que se le escapan están documentadas.',
        'Se prueba en máquinas virtuales con seis series de kernel, de la 5.15 a la 7.3, y está comparado con Falco, Tracee y Tetragon.',
        'Funciona como servicio sin privilegios una vez que empieza a vigilar. En etapa inicial: aún no es para proteger máquinas en producción.',
      ],
      doc: ['Comparación (en inglés)', gh('shellwatch/blob/main/docs/comparison.md')],
    },
    en: {
      what: 'A runtime security sensor for Linux: it detects reverse shells and privilege escalation by checking kernel state, not sequences of system calls.',
      points: [
        'Eleven detections. It alerts on 53 of the 58 ways of getting a shell over the network in its own corpus; the five it misses are documented.',
        'Tested in virtual machines on six kernel series, from 5.15 to 7.3, and compared with Falco, Tracee and Tetragon.',
        'It runs as a service that drops its privileges once it is watching. Early stage: not yet meant to protect production machines.',
      ],
      doc: ['Comparison', gh('shellwatch/blob/main/docs/comparison.md')],
    },
  },
  {
    id: 'splicefuzz',
    name: 'splicefuzz',
    code: gh('splicefuzz'),
    release: true,
    tags: ['Rust', 'C', 'Fuzzing', 'clang', 'AddressSanitizer', 'SARIF'],
    es: {
      what: 'Fuzzer guiado por cobertura para programas en C y C++ en Linux, con el motor escrito desde cero en Rust. En desarrollo, antes de la 1.0.',
      points: [
        'Agrupa los fallos que probablemente son el mismo error, reduce la entrada que los causa y escribe informes en Markdown, JSON y SARIF.',
        'En dos programas pequeños alcanza el 89 % de las ejecuciones por segundo de AFL++ con forkserver, y entre el 54 % y el 60 % en modo persistente; en libxml2 baja al 77 % y al 45 %.',
        'Compilación reproducible, SBOM y procedencia firmada. La evaluación completa frente a AFL++ y libFuzzer está pendiente.',
      ],
      doc: ['Mediciones (en inglés)', gh('splicefuzz/blob/main/docs/performance.md')],
    },
    en: {
      what: 'A coverage-guided fuzzer for C and C++ programs on Linux, with its engine written from scratch in Rust. In development, before 1.0.',
      points: [
        'It groups crashes that are probably the same bug, shrinks the input that causes them and writes reports in Markdown, JSON and SARIF.',
        'On two small programs it reaches 89% of the executions per second of AFL++ with a forkserver, and 54% to 60% in persistent mode; on libxml2 it drops to 77% and 45%.',
        'Reproducible build, SBOM and signed provenance. The full evaluation against AFL++ and libFuzzer is still pending.',
      ],
      doc: ['Measurements', gh('splicefuzz/blob/main/docs/performance.md')],
    },
  },
  {
    id: 'pipeline',
    name: 'secure-pipeline-template',
    code: gh('secure-pipeline-template'),
    tags: ['GitHub Actions', 'gitleaks', 'Semgrep', 'Dependency-Check', 'Trivy', 'CycloneDX', 'OWASP ZAP'],
    kind: 'pipeline',
    es: {
      what: 'Plantilla de pipeline DevSecOps reutilizable para GitHub Actions, con una API de ejemplo como objetivo real del escaneo.',
      points: [
        'Siete jobs: secretos en todo el historial, SAST, SCA, Trivy sobre código e imagen, SBOM y DAST contra el contrato OpenAPI.',
        'Acciones fijadas por SHA, imágenes por digest y token de solo lectura por defecto.',
        'Rompe el build de verdad: cada excepción queda escrita, con su motivo y fecha de vencimiento.',
      ],
    },
    en: {
      what: 'A reusable DevSecOps pipeline for GitHub Actions, with a sample API as a real scan target.',
      points: [
        'Seven jobs: secrets across the whole history, SAST, SCA, Trivy on code and image, SBOM, and DAST against the OpenAPI contract.',
        'Actions pinned by SHA, images pinned by digest, and a read-only token by default.',
        'It really fails the build: every exception is written down with a reason and an expiry date.',
      ],
    },
  },
  {
    id: 'streaming',
    name: 'streaming-Sntx',
    code: gh('streaming-Sntx'),
    demo: 'https://streaming-sntx.vercel.app',
    img: 'streaming.webp',
    tags: ['Next.js 16', 'React 19', 'Tauri 2', 'PostgreSQL (Neon)', 'Firebase Auth', 'CodeQL', 'Vitest'],
    es: {
      what: 'Catálogo de más de 100.000 películas y series para descubrirlas por sus tráilers oficiales, con búsqueda en lenguaje natural asistida por IA.',
      alt: 'Portada de streaming-Sntx con un tráiler de fondo y la búsqueda con IA',
      points: [
        'App web y cliente de escritorio que consumen la misma API.',
        'CI con CodeQL y escaneo de secretos; contraseñas validadas en el servidor.',
      ],
    },
    en: {
      what: 'A catalog of 100,000+ movies and series to discover through their official trailers, with AI-assisted natural-language search.',
      alt: 'streaming-Sntx home page with a trailer in the background and the AI search',
      points: [
        'A web app and a desktop client on the same API.',
        'CI with CodeQL and secret scanning; passwords validated server-side.',
      ],
    },
  },
  {
    id: 'reviglosas',
    name: 'ReviGlosas',
    private: true,
    site: 'https://reviglosas.eviglosas-web-site.workers.dev/',
    img: 'reviglosas.webp',
    tags: ['Kotlin', 'Spring Boot 4', 'Spring Modulith', 'Go', 'Python (ML)', 'PostgreSQL', 'Temporal', 'Keycloak', 'Cerbos'],
    es: {
      what: 'Pre-auditoría de cuentas médicas y defensa de glosas para IPS de Colombia: detecta antes de radicar lo que el pagador va a objetar.',
      points: [
        'Monolito modular hexagonal con fronteras verificadas en cada compilación (ArchUnit) y 26 decisiones de arquitectura registradas.',
        'Agente en Go con cola local cifrada y envío por mTLS; identidad con Keycloak y autorización con Cerbos.',
        'Pipeline de seguridad propio: Semgrep, Dependency-Check, Trivy, SBOM y ZAP contra la API.',
      ],
      alt: 'Portada del sitio web de ReviGlosas',
      arch: ['HIS de la IPS', 'Agente Go · mTLS', 'Núcleo Kotlin', 'PostgreSQL · S3 cifrado'],
    },
    en: {
      what: 'Pre-audit of medical claims and denial management for Colombian healthcare providers: it catches what the payer will object to before the claim is filed.',
      points: [
        'Hexagonal modular monolith whose boundaries are verified on every build (ArchUnit), with 26 recorded architecture decisions.',
        'A Go agent with an encrypted local queue and mTLS transport; identity with Keycloak and authorization with Cerbos.',
        'Its own security pipeline: Semgrep, Dependency-Check, Trivy, SBOM, and ZAP against the API.',
      ],
      alt: 'ReviGlosas website home page',
      arch: ['Hospital system', 'Go agent · mTLS', 'Kotlin core', 'PostgreSQL · encrypted S3'],
    },
  },
  {
    id: 'pos',
    name: 'SistemaPOS',
    code: gh('SistemaPOS'),
    img: 'sistemapos.webp',
    tags: ['Python', 'Flask', 'React + TypeScript', 'SQLite'],
    es: {
      what: 'Punto de venta para tiendas, minimercados y restaurantes en Colombia: funciona sin internet y se adapta a cada negocio activando módulos.',
      alt: 'Pantalla de venta de SistemaPOS',
      points: [
        'Arquitectura limpia en cuatro capas; 246 pruebas automáticas.',
        'Caja con arqueo, kárdex inmutable, roles y permisos, impresión térmica ESC/POS.',
      ],
    },
    en: {
      what: 'Point of sale for shops, mini-markets and restaurants in Colombia: it works offline and adapts to each business by switching modules on.',
      alt: 'SistemaPOS sales screen',
      points: [
        'Clean architecture in four layers; 246 automated tests.',
        'Cash reconciliation, immutable stock ledger, roles and permissions, ESC/POS thermal printing.',
      ],
    },
  },
  {
    id: 'farmacia',
    name: 'FarmaciaApp',
    code: gh('FarmaciaApp'),
    img: 'farmacia.webp',
    tags: ['.NET 10', 'Avalonia', 'ASP.NET Core', 'JWT', 'Oracle', 'Dapper', 'Docker'],
    es: {
      what: 'Gestión de una farmacia: ventas con facturación, inventario, clientes, proveedores, promociones y turnos.',
      alt: 'Inicio de FarmaciaApp como administrador',
      points: [
        'Escritorio multiplataforma y API REST con JWT y OpenAPI sobre las mismas reglas de negocio.',
        'Todo el entorno se levanta con un docker compose; CI con CodeQL.',
      ],
    },
    en: {
      what: 'Pharmacy management: invoiced sales, inventory, customers, suppliers, promotions and staff shifts.',
      alt: 'FarmaciaApp home screen as administrator',
      points: [
        'A cross-platform desktop app and a REST API with JWT and OpenAPI on the same business rules.',
        'The whole environment starts with one docker compose; CI with CodeQL.',
      ],
    },
  },
  {
    id: 'turnocare',
    name: 'TurnoCare',
    code: gh('CuadroDeTurnos'),
    img: 'turnocare.webp',
    tags: ['Electron', 'React 19', 'NestJS 11', 'TypeScript', 'Vitest'],
    es: {
      what: 'App de escritorio para que un equipo de enfermería maneje turnos, marcaciones, recargos nocturnos, vacaciones y chat.',
      alt: 'Página principal de TurnoCare',
      points: [
        'Motor de reglas laborales en TypeScript puro, sin dependencias y con pruebas.',
        'Instalador para Windows que trae su propio servidor.',
      ],
    },
    en: {
      what: 'A desktop app for a nursing team to manage shifts, clock-ins, night surcharges, vacations and team chat.',
      alt: 'TurnoCare home page',
      points: [
        'A labor-rules engine in plain TypeScript, with no dependencies and with tests.',
        'A Windows installer that ships its own server.',
      ],
    },
  },
  {
    id: 'bridge',
    name: 'telegram-bridge',
    code: gh('Claude-Remote-Control'),
    tags: ['TypeScript', 'Bun', 'Telegram Bot API', 'Threat model'],
    es: {
      what: 'Controla una sesión de Claude Code de tu PC desde Telegram: instrucciones, permisos con botones y avisos.',
      points: [
        'Modelo de amenazas escrito; el texto saliente pasa por un filtro de secretos.',
        'Lo destructivo pide un segundo toque. Es un MVP con pruebas automáticas, aún sin validar en vivo.',
      ],
    },
    en: {
      what: 'Drive a Claude Code session on your own PC from Telegram: instructions, permission buttons and alerts.',
      points: [
        'A written threat model; outgoing text goes through a secret filter.',
        'Destructive actions need a second tap. It is an MVP with automated tests, not yet validated live.',
      ],
    },
  },
  {
    id: 'banco',
    name: 'Banco de Preguntas',
    code: gh('Banco_preguntas-ISoftII'),
    tags: ['Java 21', 'PostgreSQL', 'Flyway', 'Keycloak', 'Hexagonal', 'Scrum'],
    es: {
      what: 'Proyecto en equipo: gestión y revisión por pares de preguntas tipo Saber Pro.',
      points: [
        'Evoluciona de monolito en capas a microservicios con eventos y arquitectura hexagonal.',
        'Trabajo con Scrum en Jira, diagramas C4 y pruebas en CI.',
      ],
    },
    en: {
      what: 'Team project: managing and peer-reviewing Saber Pro style exam questions.',
      points: [
        'It evolves from a layered monolith to event-driven microservices with hexagonal architecture.',
        'Scrum in Jira, C4 diagrams and tests in CI.',
      ],
    },
  },
  {
    id: 'veredicta',
    name: 'Veredicta',
    private: true,
    tags: ['Python 3.12', 'FastAPI', 'PostgreSQL', 'PyMuPDF', 'Claude API'],
    es: {
      what: 'Copiloto de licitaciones públicas: ingiere a diario los procesos de SECOP II, lee el pliego y dice si la empresa está habilitada, con la página que lo respalda.',
      points: ['Monolito modular hexagonal, tipos estrictos y reglas de arquitectura en CI. En desarrollo.'],
    },
    en: {
      what: 'A public-tender copilot: it ingests Colombian SECOP II tenders daily, reads the specs and says whether the company qualifies, citing the page.',
      points: ['Hexagonal modular monolith, strict typing and architecture rules in CI. In development.'],
    },
  },
  {
    id: 'blackjack',
    name: 'BlackJack-CS',
    code: gh('BlackJack-CS'),
    img: 'blackjack.webp',
    imgPos: 'center',
    tags: ['C#', '.NET 10', 'Avalonia', 'xUnit', 'GitHub Actions'],
    es: {
      what: 'Blackjack de escritorio contra la banca, con cuentas de jugador que guardan saldo y estadísticas entre partidas. Windows, Linux y macOS.',
      alt: 'Mesa de BlackJack-CS con la mano del jugador y la de la banca',
      points: [
        'Capas con dependencias hacia el dominio: reglas sin interfaz ni disco, persistencia e interfaz aparte.',
        'Contraseñas con PBKDF2-SHA256 y sal, y guardado atómico para no dañar los datos.',
        '38 pruebas con xUnit y barajas en orden fijo para reproducir manos.',
      ],
    },
    en: {
      what: 'A desktop blackjack game against the dealer, with player accounts that keep balance and stats between games. Windows, Linux and macOS.',
      alt: 'BlackJack-CS table with the player and dealer hands',
      points: [
        'Layers with dependencies pointing to the domain: rules know nothing of UI or disk.',
        'Passwords hashed with salted PBKDF2-SHA256, and atomic saves so data is never left corrupted.',
        '38 xUnit tests with fixed-order decks to replay hands.',
      ],
    },
  },
];

const others = [
  { name: 'Lab_ing_softwareII', url: gh('Lab_ing_softwareII'), es: 'Microkernel y tuberías y filtros, con API REST en Spring Boot', en: 'Microkernel and pipes and filters, with a Spring Boot REST API' },
  { name: 'GestionTaller', url: gh('GestionTaller'), es: 'Repuestos e inventario de un taller de carros, en .NET y SQLite', en: 'Parts and inventory for a car repair shop, in .NET and SQLite' },
  { name: 'graficadoraFunciones-py', url: gh('graficadoraFunciones-py'), es: 'Gráficas de funciones y relaciones binarias en Python', en: 'Function plots and binary relations in Python' },
  { name: 'ArquitecturaComputacional', url: gh('ArquitecturaComputacional'), es: 'Control de acceso y ambiental', en: 'Access and environmental control' },
  { name: 'almacen-c', url: gh('almacen-c'), es: 'POO en C++', en: 'OOP in C++' },
];

const stages = [
  ['gitleaks', { es: 'Secretos', en: 'Secrets' }],
  ['Semgrep', { es: 'SAST', en: 'SAST' }],
  ['Dependency-Check', { es: 'SCA', en: 'SCA' }],
  ['Trivy fs', { es: 'Config. e IaC', en: 'Config & IaC' }],
  ['Trivy image', { es: 'Contenedor', en: 'Container' }],
  ['CycloneDX', { es: 'SBOM', en: 'SBOM' }],
  ['OWASP ZAP', { es: 'DAST', en: 'DAST' }],
];

const skills = {
  sec: [
    ['propias', 'Análisis de taint (SAST) · sensores eBPF · fuzzing guiado por cobertura · emulación x86-64 y desempaquetado de ELF', 'Taint analysis (SAST) · eBPF sensors · coverage-guided fuzzing · x86-64 emulation and ELF unpacking'],
    ['ofensiva', 'Burp Suite · Nmap · Wireshark · Kali Linux · CTF en TryHackMe y Hack The Box · bug bounty', 'Burp Suite · Nmap · Wireshark · Kali Linux · CTFs on TryHackMe and Hack The Box · bug bounty'],
    ['devsecops', 'gitleaks · Semgrep · CodeQL · OWASP Dependency-Check · Trivy · CycloneDX · OWASP ZAP · Dependabot · SARIF · procedencia firmada', 'gitleaks · Semgrep · CodeQL · OWASP Dependency-Check · Trivy · CycloneDX · OWASP ZAP · Dependabot · SARIF · signed provenance'],
    ['acceso', 'Keycloak · Cerbos · JWT · mTLS · modelos de amenazas', 'Keycloak · Cerbos · JWT · mTLS · threat modeling'],
  ],
  dev: [
    ['lenguajes', 'TypeScript · Go · Rust · Kotlin · Java · Python · JavaScript · C# · C++ · C · Bash', 'TypeScript · Go · Rust · Kotlin · Java · Python · JavaScript · C# · C++ · C · Bash'],
    ['backend', 'Spring Boot · Go (chi) · NestJS · FastAPI · Flask · ASP.NET Core', 'Spring Boot · Go (chi) · NestJS · FastAPI · Flask · ASP.NET Core'],
    ['frontend', 'React · Next.js · Tailwind · Vite · Electron · Tauri · Avalonia', 'React · Next.js · Tailwind · Vite · Electron · Tauri · Avalonia'],
    ['datos', 'PostgreSQL · MySQL · Oracle · SQLite · Firebase', 'PostgreSQL · MySQL · Oracle · SQLite · Firebase'],
    ['infra', 'Docker · Terraform · GitHub Actions · Vercel · Linux (Arch)', 'Docker · Terraform · GitHub Actions · Vercel · Linux (Arch)'],
    ['arquitectura', 'Hexagonal · monolito modular · microservicios con eventos · ADR · C4 · SOLID', 'Hexagonal · modular monolith · event-driven microservices · ADRs · C4 · SOLID'],
  ],
};

export const shared = { projects, others, stages, skills };

export const i18n = {
  es: {
    lang: 'es',
    locale: 'es_CO',
    other: 'en',
    otherLabel: 'English',
    otherShort: 'EN',
    title: 'Santiago Caicedo · Ciberseguridad y DevSecOps',
    description: 'Portafolio de Santiago Caicedo, ciberseguridad y DevSecOps: herramientas de seguridad propias en Go, Rust y C, pipelines, pentesting y desarrollo de software. Estudiante de Ingeniería de Sistemas en la Universidad del Cauca, Colombia.',
    skip: 'Saltar al contenido',
    nav: [['seguridad', 'Seguridad'], ['proyectos', 'Proyectos'], ['habilidades', 'Habilidades'], ['experiencia', 'Experiencia'], ['contacto', 'Contacto']],
    role: 'Ciberseguridad · DevSecOps · Desarrollo',
    lead: 'Construyo herramientas de seguridad y aplicaciones completas, de la arquitectura al despliegue, con controles automáticos en cada cambio.',
    intro: 'Programo desde 2019 y estudio Ingeniería de Sistemas en la Universidad del Cauca, en Colombia. Practico pentesting en TryHackMe y Hack The Box y busco mi lugar en ciberseguridad y desarrollo.',
    ctaProjects: 'Ver proyectos',
    pill: 'Abierto a roles en ciberseguridad y desarrollo',
    visit: 'Ver sitio',
    facts: [['Desde 2019', 'programando'], ['14 proyectos', 'destacados en este sitio'], ['7 controles', 'de seguridad en cada cambio'], ['Español e inglés', 'nativo · B1–B2']],
    termTitle: 'security.yml · GitHub Actions',
    photoAlt: 'Foto de Santiago Caicedo',
    termPass: '7 de 7 jobs en verde',
    secTitle: 'La seguridad va|dentro del pipeline',
    secLead: 'Cada cambio pasa por siete revisiones automáticas antes de llegar a la rama principal. Si alguna encuentra algo grave, el build se rompe.',
    figures: [['7/7', 'jobs del pipeline en verde'], ['114', 'reglas de ZAP sin avisos'], ['445.000+', 'CVE de la NVD contra las que se revisan las dependencias']],
    caseTitle: 'Un fallo real, corregido',
    caseText: 'En la primera corrida de la plantilla, Trivy encontró 9 vulnerabilidades graves con parche en la imagen oficial de Python y otras 5 en librerías que trae pip. Rehice la imagen en dos etapas, con los parches del sistema y sin pip, y dejé el porqué documentado. Ahora pasa limpia.',
    decisionsTitle: 'Decisiones que tomo',
    decisions: [
      'Acciones fijadas por SHA e imágenes por digest: una etiqueta se puede reapuntar, un hash no.',
      'Token de GitHub de solo lectura por defecto y credenciales que no quedan en el runner.',
      'Corridas semanales, porque una dependencia limpia ayer puede tener una CVE hoy.',
    ],
    offTitle: 'Práctica ofensiva',
    offText: 'Resuelvo máquinas y retos CTF en TryHackMe y Hack The Box desde mi Arch Linux, y estoy entrando en programas de bug bounty. Lo que aprendo atacando vuelve a mis pipelines como reglas.',
    projTitle: 'Proyectos|que he construido',
    projLead: 'Primero las herramientas de seguridad, después las aplicaciones. Los privados se describen sin código ni datos de clientes.',
    code: 'Código',
    release: 'Última versión',
    demo: 'Ver en vivo',
    privateLabel: 'Repositorio privado',
    othersLabel: 'Más en GitHub',
    skillsTitle: 'Habilidades|y herramientas',
    skillsSec: 'Seguridad',
    skillsDev: 'Desarrollo',
    expTitle: 'Experiencia|y formación',
    exp: [
      ['2026 – hoy', 'Desarrollador y arquitecto de software', 'Proyectos propios', 'Diseño, construyo y aseguro productos como ReviGlosas, Veredicta y SistemaPOS.'],
      ['abr. 2024 – hoy', 'Tutor de desarrollo de videojuegos', 'Kodland', 'Enseño programación con Python, Roblox Studio y Unity a estudiantes de 13 a 15 años.'],
      ['2022 – hoy', 'Desarrollador freelance', 'Independiente', 'Proyectos de software a la medida para clientes.'],
      ['2022 – hoy', 'Ciberseguridad', 'Aprendizaje autodidacta', 'Pentesting y CTF en TryHackMe y Hack The Box, controles DevSecOps en mis propios proyectos y herramientas de seguridad de código abierto.'],
      ['2022 – 2023', 'Sistemas de gestión', 'Proyectos', 'Construí sistemas de farmacia, de turnos y de inventario para almacén.'],
      ['2019', 'Primeros programas', 'Autodidacta', 'Empecé a programar por mi cuenta.'],
      ['En curso', 'Ingeniería de Sistemas', 'Universidad del Cauca', 'Popayán, Colombia.'],
    ],
    langsTitle: 'Idiomas',
    langs: 'Español nativo · Inglés B1–B2',
    contactTitle: '¿Trabajamos|juntos?',
    contactText: 'Busco oportunidades en ciberseguridad, DevSecOps y desarrollo, remotas o en Colombia. Escríbeme por LinkedIn o mira mi código en GitHub.',
    footer: 'Sitio estático hecho a mano: sin JavaScript, sin rastreadores y con política de seguridad de contenido.',
    source: 'Código del sitio',
    notFound: 'Esta página no existe.',
    back: 'Volver al inicio',
  },
  en: {
    lang: 'en',
    locale: 'en_US',
    other: 'es',
    otherLabel: 'Español',
    otherShort: 'ES',
    title: 'Santiago Caicedo · Cybersecurity and DevSecOps',
    description: 'Portfolio of Santiago Caicedo, cybersecurity and DevSecOps: his own security tools in Go, Rust and C, pipelines, pentesting and software development. Systems Engineering student at Universidad del Cauca, Colombia.',
    skip: 'Skip to content',
    nav: [['seguridad', 'Security'], ['proyectos', 'Projects'], ['habilidades', 'Skills'], ['experiencia', 'Experience'], ['contacto', 'Contact']],
    role: 'Cybersecurity · DevSecOps · Development',
    lead: 'I build security tools and complete applications, from architecture to deployment, with automated checks on every change.',
    intro: 'I have been programming since 2019 and I study Systems Engineering at Universidad del Cauca, Colombia. I practice pentesting on TryHackMe and Hack The Box and I am looking for my place in cybersecurity and development.',
    ctaProjects: 'See projects',
    pill: 'Open to cybersecurity and development roles',
    visit: 'Visit site',
    facts: [['Since 2019', 'writing code'], ['14 projects', 'featured on this site'], ['7 security checks', 'on every change'], ['Spanish and English', 'native · B1–B2']],
    termTitle: 'security.yml · GitHub Actions',
    photoAlt: 'Photo of Santiago Caicedo',
    termPass: '7 of 7 jobs passing',
    secTitle: 'Security lives|inside the pipeline',
    secLead: 'Every change goes through seven automated checks before it reaches the main branch. If any of them finds something serious, the build breaks.',
    figures: [['7/7', 'pipeline jobs passing'], ['114', 'ZAP rules with no warnings'], ['445,000+', 'NVD CVEs that dependencies are checked against']],
    caseTitle: 'A real failure, fixed',
    caseText: 'On the template’s first run, Trivy found 9 serious, already-patched vulnerabilities in the official Python image and 5 more in libraries bundled with pip. I rebuilt the image in two stages, with system patches and without pip, and documented why. It now passes clean.',
    decisionsTitle: 'Decisions I make',
    decisions: [
      'Actions pinned by SHA and images by digest: a tag can be repointed, a hash cannot.',
      'A read-only GitHub token by default, and credentials that never stay on the runner.',
      'Weekly runs, because a dependency that was clean yesterday can have a CVE today.',
    ],
    offTitle: 'Offensive practice',
    offText: 'I solve machines and CTF challenges on TryHackMe and Hack The Box from my Arch Linux box, and I am getting into bug bounty programs. What I learn by attacking goes back into my pipelines as rules.',
    projTitle: 'Projects|I have built',
    projLead: 'Security tools first, then applications. Private ones are described without code or client data.',
    code: 'Code',
    release: 'Latest release',
    demo: 'Live demo',
    privateLabel: 'Private repository',
    othersLabel: 'More on GitHub',
    skillsTitle: 'Skills|and tools',
    skillsSec: 'Security',
    skillsDev: 'Development',
    expTitle: 'Experience|and education',
    exp: [
      ['2026 – now', 'Software developer and architect', 'Own projects', 'I design, build and secure products such as ReviGlosas, Veredicta and SistemaPOS.'],
      ['Apr 2024 – now', 'Game development tutor', 'Kodland', 'I teach programming with Python, Roblox Studio and Unity to students aged 13 to 15.'],
      ['2022 – now', 'Freelance developer', 'Independent', 'Custom software projects for clients.'],
      ['2022 – now', 'Cybersecurity', 'Self-taught', 'Pentesting and CTFs on TryHackMe and Hack The Box, DevSecOps controls in my own projects, and open-source security tools.'],
      ['2022 – 2023', 'Business systems', 'Projects', 'I built pharmacy, shift-scheduling and warehouse inventory systems.'],
      ['2019', 'First programs', 'Self-taught', 'I started programming on my own.'],
      ['In progress', 'B.Sc. Systems Engineering', 'Universidad del Cauca', 'Popayán, Colombia.'],
    ],
    langsTitle: 'Languages',
    langs: 'Spanish (native) · English B1–B2',
    contactTitle: 'Shall we|work together?',
    contactText: 'I am looking for opportunities in cybersecurity, DevSecOps and development, remote or in Colombia. Message me on LinkedIn or browse my code on GitHub.',
    footer: 'Hand-made static site: no JavaScript, no trackers, and a content security policy.',
    source: 'Site source',
    notFound: 'This page does not exist.',
    back: 'Back to home',
  },
};

// Etiquetas de los grupos de habilidades.
export const skillNames = {
  es: { propias: 'Herramientas propias', ofensiva: 'Ofensiva', devsecops: 'DevSecOps', acceso: 'Identidad y acceso', lenguajes: 'Lenguajes', backend: 'Backend', frontend: 'Frontend y escritorio', datos: 'Datos', infra: 'Infraestructura', arquitectura: 'Arquitectura' },
  en: { propias: 'My own tools', ofensiva: 'Offensive', devsecops: 'DevSecOps', acceso: 'Identity and access', lenguajes: 'Languages', backend: 'Backend', frontend: 'Frontend and desktop', datos: 'Data', infra: 'Infrastructure', arquitectura: 'Architecture' },
};
