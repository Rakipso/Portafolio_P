export const profileData = {
  name: 'Joaquín Vicente Jerez Flores',
  role: 'Analista Programador (En Formación) · Desarrollo Backend, Fullstack & Móvil',
  location: 'Maipú, Región Metropolitana, Chile',
  availability: 'Habilitado para Práctica Profesional',
  bio: 'Estudiante de último año de Analista Programador en Duoc UC (Sede Maipú), habilitado para iniciar mi Práctica Profesional. Cuento con experiencia práctica desarrollando microservicios en Java 21 y Spring Boot 3, aplicaciones móviles nativas en Kotlin/Android y pruebas automatizadas con PostgreSQL en entornos CI/CD. Acostumbrado al trabajo colaborativo con clientes reales bajo flujos ágiles (Git, Forgejo, Jira).',
  email: 'joaquinvicentejerezflores@gmail.com',
  phone: '+56 9 4855 3980',
  phoneHref: 'tel:+56948553980',
  cvUrl: '/cv_practica_ti_joaquin_jerez.pdf',
  github: 'https://github.com/Rakipso',
  linkedin: 'https://www.linkedin.com/in/joaqu%C3%ADn-jerez-flores-5844b3233/?isSelfProfile=true'
};

export const projects = [
  {
    id: 1,
    title: 'Ecosistema Educativo MPAZ (MPAZ_QUIZ & API_MPAZ)',
    year: '2026',
    subtitle: 'Proyecto Integrado con Socio Formador (Escuela Marcela Paz)',
    description:
      'Desarrollo de navegación docente y pantalla de vista previa de evaluaciones en Android (Kotlin), asegurando fidelidad visual exacta entre la previsualización en pantalla y el documento PDF final. Unificación de lógica de paginación y desarrollo del modo de adaptación PIE (reorganización automática a 3 alternativas con espacio de desarrollo), controles de zoom, formas A/B, copias y estados vacíos. Implementación de pruebas de contingencia y suites end-to-end (E2E) conectadas a PostgreSQL en CI/CD.',
    tags: ['Kotlin', 'Android', 'PostgreSQL', 'CI/CD', 'Git/Forgejo', 'Jira'],
    imageSrc: null,
    bannerTag: 'MPAZ_QUIZ & API_MPAZ',
    bannerRole: 'Android Nativo · PostgreSQL · Pruebas E2E'
  },
  {
    id: 2,
    title: 'Plataforma E-commerce DevilMay.stV5',
    year: '2026',
    subtitle: 'Arquitectura de Microservicios Backend',
    description:
      'Desarrollo de microservicios de negocio y control transaccional de inventario utilizando Java 21 y Spring Boot 3, integrando enrutamiento mediante API Gateway y optimización de consultas relacionales para mejorar los tiempos de respuesta.',
    tags: ['Java 21', 'Spring Boot 3', 'API Gateway', 'Maven', 'SQL'],
    imageSrc: 'pro3',
    githubLink: 'https://github.com/Ignaciomirmor3/Proyecto-Devilmay.st'
  },
  {
    id: 3,
    title: 'Portal de Beneficios del Estado (Portal BES)',
    year: '2026',
    subtitle: 'Aplicación Web Fullstack',
    description:
      'Implementación de flujos web de consulta ciudadana, consumo de APIs REST y estructuración de bases de datos relacionales.',
    tags: ['Desarrollo Fullstack', 'APIs REST', 'Bases de Datos Relacionales'],
    imageSrc: 'pro1',
    githubLink: 'https://github.com/Rakipso/Portal_Bes'
  }
];

export const skillCategories = [
  {
    id: 'languages',
    title: 'Lenguajes y Frameworks',
    skills: [
      'Java 21',
      'Spring Boot 3',
      'Kotlin (Android)',
      'SQL',
      'HTML5',
      'CSS3',
      'JavaScript',
      'Python'
    ]
  },
  {
    id: 'databases-qa-cloud',
    title: 'Bases de Datos, Calidad y Cloud',
    skills: [
      'PostgreSQL',
      'Oracle SQL',
      'PL/SQL',
      'Soluciones Cloud',
      'Modelado relacional',
      'Pruebas de integración y E2E',
      'CI/CD'
    ]
  },
  {
    id: 'tools-methods',
    title: 'Herramientas y Metodologías',
    skills: [
      'Git',
      'GitHub',
      'Forgejo',
      'Jira',
      'Maven',
      'Android Studio',
      'Linux',
      'Scrum / Kanban'
    ]
  }
];

export const experiences = [
  {
    id: 1,
    empresa: 'Servicio Electoral de Chile (SERVEL)',
    cargo: 'Ayudante Técnico PESE',
    fechaInicio: 'Noviembre 2025',
    fechaTermino: 'Diciembre 2025'
  },
  {
    id: 2,
    empresa: 'Servicios Independientes',
    cargo: 'Soporte Técnico de Hardware',
    fechaInicio: '2024',
    fechaTermino: 'Presente'
  },
  {
    id: 3,
    empresa: 'Edificio Residencial',
    cargo: 'Conserjería y Monitoreo de Seguridad (CCTV)',
    fechaInicio: 'Enero 2026',
    fechaTermino: 'Febrero 2026'
  }
];

export const educationData = [
  {
    id: 1,
    title: 'Analista Programador',
    institution: 'Instituto Profesional Duoc UC, Sede Maipú',
    year: '2025 – Presente',
    status: '4° semestre aprobado · Habilitado para Práctica Profesional',
    description:
      'Formación técnica enfocada en desarrollo backend con Java 21 y Spring Boot 3, desarrollo móvil nativo en Kotlin/Android, modelado de bases de datos relacionales y aseguramiento de calidad en entornos ágiles.'
  },
  {
    id: 2,
    title: 'Enseñanza Media Completa',
    institution: 'Liceo Nacional de Maipú',
    year: '2017 – 2022'
  }
];

export const certificationsData = [
  {
    id: 1,
    title: 'Big Data Professional Certification (BDPC)',
    issuer: 'Certiprof',
    status: 'Vigencia hasta oct. 2028',
    inProgress: false
  },
  {
    id: 2,
    title: 'Programa de Formación: Fundamentos de Programación y Desarrollo Web',
    issuer: 'Platzi',
    status: 'Completado',
    inProgress: false
  },
  {
    id: 3,
    title: 'JavaScript 1',
    issuer: 'BiblioRedes (Servicio Nacional del Patrimonio Cultural)',
    status: 'Completado',
    inProgress: false
  },
  {
    id: 4,
    title: 'Taller de Ciberseguridad para Prevenir Ataques Informáticos',
    issuer: 'Platzi',
    status: 'Completado',
    inProgress: false
  },
  {
    id: 5,
    title: 'Introduction to Linux (LFS101)',
    issuer: 'The Linux Foundation',
    status: 'En curso',
    inProgress: true
  },
  {
    id: 6,
    title: 'Google Cybersecurity Certificate',
    issuer: 'Google',
    status: 'En curso',
    inProgress: true
  }
];
