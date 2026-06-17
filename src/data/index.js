export const skills = [
  { category: 'Diseño & UX/UI', tags: ['Figma', 'Prototipado', 'UX / UI', 'Interfaces'] },
  { category: 'Front-End', tags: ['Vue.js', 'React', 'JavaScript', 'TypeScript'] },
  { category: 'Maquetación', tags: ['Tailwind', 'Vuetify', 'Bootstrap', 'CSS'] },
  { category: 'Backend & Datos', tags: ['APIs REST', 'MongoDB', 'Bases de datos'] },
  { category: 'Metodologías & QA', tags: ['Scrum', 'Git', 'Pruebas / QA', 'Documentación'] },
  {
    category: 'Habilidades Blandas',
    tags: ['Trabajo en equipo', 'Comunicación asertiva', 'Atención al detalle', 'Gestión del tiempo'],
  },
]

export const experience = [
  {
    company: 'Aloux',
    role: 'Desarrolladora Frontend & Diseñadora UX/UI',
    context: 'Estadías profesionales · 7 proyectos en dos periodos',
    periods: [
      {
        date: 'Enero 2026 – Abril 2026 · 4 proyectos',
        items: [
          'Optimicé el rendimiento de un e-commerce reduciendo los tiempos de carga a ~2 segundos, e implementé un módulo dinámico de envíos conectado a su API.',
          'Maqueté componentes reutilizables para los módulos de un sistema CRM y ejecuté el mantenimiento continuo de un sistema de quinielas.',
          'Llevé a cabo pruebas funcionales (QA), documentando incidencias y elaborando manuales técnicos de usuario.',
        ],
      },
      {
        date: 'Mayo 2024 – Agosto 2024 · 3 proyectos',
        items: [
          'Diseñé prototipos de alta fidelidad (UI/UX) en Figma para aplicaciones web empresariales.',
          'Desarrollé el front-end de un sistema integral de gestión escolar y ejecuté la migración y optimización de una landing page existente a Vue.js.',
        ],
      },
    ],
  },
  {
    company: 'BlackCoders',
    role: 'Desarrolladora Frontend & Diseñadora UX/UI',
    context: 'Equipo de proyectos universitarios · UT de Tecamachalco',
    periods: [
      {
        date: '2022 – 2026',
        items: [
          'Desarrollé desde cero el front-end de un sistema de gestión y control de inventario para empacadoras utilizando React.',
          'Diseñé, maqueté e integré con APIs una landing page corporativa y un gestor de archivos conectado a OneDrive para una consultoría jurídica.',
          'Colaboré en la arquitectura de información y diseño visual de la página institucional de la Universidad Tecnológica de Tecamachalco.',
        ],
      },
    ],
  },
]

export const projects = [
  {
    name: 'Crobitrack',
    subtitle: 'Gestión y geolocalización de cobros',
    description:
      'Herramienta diseñada bajo un enfoque UX que permite gestionar clientes, automatizar el control de pagos de forma ordenada y ubicar puntos de recolección mediante mapas. Optimizado para reducir hasta en un 40% el tiempo de registro manual diario.',
    role: 'Diseñé la interfaz de usuario completa en Figma. Programé el Front-End en React consumiendo APIs de geolocalización y estructuré la base de datos no relacional con MongoDB para un almacenamiento ágil.',
    tags: ['React', 'MongoDB', 'API REST', 'Geolocation API'],
    status: null,
  },
  {
    name: 'Sitebloom',
    subtitle: 'Constructor visual con IA',
    description:
      'Constructor visual dinámico al estilo Canva que integra modelos de lenguaje para generar la estructura, componentes y contenido de una página web de forma automática a partir de una descripción escrita por el usuario.',
    role: 'Desarrolladora Front-End encargada de la lógica interactiva del constructor en React, la maquetación responsiva con Tailwind y la integración de servicios de Inteligencia Artificial mediante APIs.',
    tags: ['React', 'Gemini API', 'Tailwind CSS'],
    status: 'En desarrollo',
  },
]

export const education = [
  {
    iconKey: 'graduation',
    degree: 'Ingeniería en Desarrollo y Gestión de Software',
    school: 'Universidad Tecnológica de Tecamachalco',
    year: '2024 – 2026 · Recién egresada (en trámite de título)',
  },
  {
    iconKey: 'book',
    degree: 'TSU en Desarrollo de Software Multiplataforma',
    school: 'Universidad Tecnológica de Tecamachalco',
    year: '2022 – 2024',
  },
  {
    iconKey: 'laptop',
    degree: 'Técnico en Programación',
    school: 'CECyTE Puebla',
    year: '2019 – 2022',
  },
]

export const certifications = [
  { iconKey: 'shield', name: 'Ciberseguridad', issuer: 'Google' },
  { iconKey: 'database', name: 'Análisis de Bases de Datos', issuer: 'Capacítate para el Empleo' },
  { iconKey: 'sync', name: 'Scrum — Nivel 1', issuer: 'Certificación' },
]

export const events = [
  { name: 'México Siglo XXI', org: 'Fundación Telmex Telcel · Ciudad de México' },
  { name: 'Evento de Blockchain 2025 — Cardano', org: null },
]

export const languages = [
  { name: 'Español', level: 'Nativo' },
  { name: 'Inglés', level: 'Intermedio' },
]
