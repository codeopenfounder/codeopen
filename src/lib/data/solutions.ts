export interface Solution {
  slug: string;
  title: string;
  heroTitle: string;
  heroDescription: string;
  accent: 'neon' | 'electric' | 'warm' | 'signal';
  icon: string;
  problemTitle: string;
  problemItems: string[];
  featuresTitle: string;
  features: { icon: string; title: string; description: string }[];
  faqs: { question: string; answer: string }[];
  ctaTitle: string;
}

const svgGlobe = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10A15.3 15.3 0 0 1 12 2z"/></svg>`;

const svgSmartphone = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>`;

const svgMonitor = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>`;

const svgDatabase = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>`;

const svgBrain = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a7 7 0 0 1 7 7c0 2.38-1.19 4.47-3 5.74V17a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-2.26C6.19 13.47 5 11.38 5 9a7 7 0 0 1 7-7z"/><line x1="9" y1="22" x2="15" y2="22"/><line x1="10" y1="2" x2="10" y2="7"/><line x1="14" y1="2" x2="14" y2="7"/></svg>`;

const svgZap = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`;

const svgCheck = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`;

const svgLayers = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`;

const svgShield = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`;

const svgClock = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`;

const svgBarChart = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="20" x2="12" y2="10"/><line x1="18" y1="20" x2="18" y2="4"/><line x1="6" y1="20" x2="6" y2="16"/></svg>`;

const svgSettings = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09a1.65 1.65 0 0 0-1.08-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09a1.65 1.65 0 0 0 1.51-1.08 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1.08 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.604.852.997 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1.08z"/></svg>`;

const svgTrendingUp = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>`;

const svgRefresh = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/></svg>`;

const svgCode = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`;

const svgUsers = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`;

const svgSearch = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`;

const svgLink = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>`;

const svgTarget = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>`;

export const solutions: Solution[] = [
  {
    slug: 'sitios-web',
    title: 'Sitios Web Estratégicos',
    heroTitle: 'Sitios web que convierten visitantes en clientes',
    heroDescription:
      'Diseñamos y desarrollamos landing pages, sitios corporativos y tiendas e-commerce optimizadas para rendimiento, SEO y conversión. Cada pixel tiene un propósito.',
    accent: 'neon',
    icon: svgGlobe,
    problemTitle: '¿Tu sitio web está frenando tu crecimiento?',
    problemItems: [
      'Tu sitio carga lento y los usuarios abandonan antes de ver tu oferta, perdiendo hasta el 53% de las visitas móviles.',
      'No apareces en Google porque tu web no está optimizada para motores de búsqueda ni para dispositivos móviles.',
      'Tu diseño actual no refleja la profesionalidad de tu marca y genera desconfianza en los visitantes.',
    ],
    featuresTitle: 'Todo lo que necesitas para una presencia web impactante',
    features: [
      {
        icon: svgZap,
        title: 'Rendimiento extremo',
        description:
          'Sitios que cargan en menos de 1 segundo con arquitecturas modernas como Astro, Next.js y optimización de Core Web Vitals.',
      },
      {
        icon: svgSearch,
        title: 'SEO técnico avanzado',
        description:
          'Estructura semántica, meta tags dinámicos, schema markup y sitemap automatizado para máxima visibilidad orgánica.',
      },
      {
        icon: svgSmartphone,
        title: 'Diseño responsive',
        description:
          'Experiencia impecable en cualquier dispositivo, desde smartphones hasta pantallas de escritorio de alta resolución.',
      },
      {
        icon: svgShield,
        title: 'Seguridad integrada',
        description:
          'Certificados SSL, headers de seguridad, protección contra inyecciones y cumplimiento de normativas de datos.',
      },
      {
        icon: svgBarChart,
        title: 'Analytics y conversión',
        description:
          'Integración con Google Analytics 4, eventos personalizados y embudos de conversión para medir cada interacción.',
      },
      {
        icon: svgSettings,
        title: 'CMS headless',
        description:
          'Gestión de contenido flexible con Strapi, Sanity o WordPress headless para que tu equipo actualice sin depender de desarrolladores.',
      },
    ],
    faqs: [
      {
        question: '¿Cuánto tiempo toma desarrollar un sitio web?',
        answer:
          'Una landing page puede estar lista en 2-3 semanas. Un sitio corporativo completo toma entre 4 y 8 semanas, dependiendo de la complejidad del diseño y las integraciones requeridas.',
      },
      {
        question: '¿Qué tecnologías utilizan?',
        answer:
          'Trabajamos con Astro, Next.js, Nuxt y React según las necesidades del proyecto. Para e-commerce usamos Shopify, WooCommerce o soluciones headless con Medusa.',
      },
      {
        question: '¿Incluyen hosting y mantenimiento?',
        answer:
          'Sí, ofrecemos planes de hosting en Vercel, Netlify o AWS con monitoreo 24/7, actualizaciones de seguridad y soporte técnico continuo.',
      },
      {
        question: '¿Pueden rediseñar mi sitio existente?',
        answer:
          'Absolutamente. Hacemos auditorías completas de tu sitio actual, identificamos oportunidades de mejora y ejecutamos el rediseño sin perder tu posicionamiento SEO existente.',
      },
    ],
    ctaTitle: 'Lleva tu presencia digital al siguiente nivel',
  },
  {
    slug: 'apps-moviles',
    title: 'Apps Móviles',
    heroTitle: 'Apps móviles que tus usuarios van a amar',
    heroDescription:
      'Desarrollamos aplicaciones nativas e híbridas para iOS y Android con React Native y Flutter. Desde la idea inicial hasta la publicación en las tiendas.',
    accent: 'electric',
    icon: svgSmartphone,
    problemTitle: '¿Necesitas llegar a tus usuarios donde están?',
    problemItems: [
      'Tus clientes esperan una experiencia móvil fluida y tu sitio web responsive no es suficiente para retenerlos.',
      'La competencia ya tiene app y está capturando la atención y fidelidad de los usuarios que podrían ser tuyos.',
      'Procesos internos que dependen de formularios web o llamadas podrían resolverse con una app en segundos.',
    ],
    featuresTitle: 'Desarrollo móvil completo, de principio a fin',
    features: [
      {
        icon: svgCode,
        title: 'Cross-platform eficiente',
        description:
          'Un solo código base con React Native o Flutter que funciona en iOS y Android, reduciendo costos y tiempo de desarrollo hasta un 40%.',
      },
      {
        icon: svgZap,
        title: 'Rendimiento nativo',
        description:
          'Animaciones fluidas a 60fps, acceso a APIs nativas del dispositivo y experiencia indistinguible de una app nativa.',
      },
      {
        icon: svgRefresh,
        title: 'Actualizaciones OTA',
        description:
          'Despliega actualizaciones de contenido y correcciones sin pasar por la revisión de las tiendas, usando CodePush o EAS Updates.',
      },
      {
        icon: svgShield,
        title: 'Seguridad móvil',
        description:
          'Encriptación de datos locales, autenticación biométrica, certificate pinning y cumplimiento de estándares OWASP Mobile.',
      },
      {
        icon: svgBarChart,
        title: 'Analytics integrado',
        description:
          'Firebase Analytics, eventos personalizados, funnels de conversión y crash reporting para entender y mejorar la experiencia.',
      },
      {
        icon: svgTrendingUp,
        title: 'Publicación gestionada',
        description:
          'Nos encargamos de todo el proceso de publicación en App Store y Google Play, incluyendo ASO para maximizar descargas orgánicas.',
      },
    ],
    faqs: [
      {
        question: '¿App nativa o híbrida?',
        answer:
          'Recomendamos React Native o Flutter para el 90% de los casos, ya que ofrecen rendimiento casi nativo con un solo código base. Solo sugerimos desarrollo nativo puro cuando se requiere acceso profundo a hardware específico.',
      },
      {
        question: '¿Cuánto cuesta desarrollar una app?',
        answer:
          'El costo varía según la complejidad. Una app básica empieza desde $15,000 USD y una app compleja con backend puede alcanzar $50,000-80,000 USD. Ofrecemos desarrollo por fases para distribuir la inversión.',
      },
      {
        question: '¿Cuánto tiempo toma desarrollar una app?',
        answer:
          'Un MVP funcional puede estar listo en 8-12 semanas. Una app completa con todas las funcionalidades toma entre 4 y 6 meses, incluyendo pruebas y publicación.',
      },
      {
        question: '¿Ofrecen mantenimiento post-lanzamiento?',
        answer:
          'Sí, todos nuestros proyectos incluyen soporte post-lanzamiento. Ofrecemos planes de mantenimiento mensual que cubren actualizaciones de OS, corrección de bugs y mejoras continuas.',
      },
    ],
    ctaTitle: 'Construyamos la app que tu negocio necesita',
  },
  {
    slug: 'apps-escritorio',
    title: 'Apps de Escritorio',
    heroTitle: 'Software de escritorio moderno y potente',
    heroDescription:
      'Creamos aplicaciones de escritorio multiplataforma con Electron y Tauri que funcionan en Windows, macOS y Linux. Rendimiento nativo con tecnologías web.',
    accent: 'neon',
    icon: svgMonitor,
    problemTitle: '¿Tus herramientas de escritorio se quedaron en el pasado?',
    problemItems: [
      'Tu software legacy es difícil de mantener, no se integra con servicios modernos y los usuarios evitan usarlo.',
      'Necesitas una aplicación que funcione offline con alto rendimiento, pero no quieres desarrollar tres veces para cada sistema operativo.',
      'Las herramientas genéricas del mercado no se adaptan a tus flujos de trabajo específicos y terminan ralentizando a tu equipo.',
    ],
    featuresTitle: 'Aplicaciones de escritorio para la era moderna',
    features: [
      {
        icon: svgLayers,
        title: 'Multiplataforma real',
        description:
          'Un solo proyecto que genera ejecutables nativos para Windows, macOS y Linux con Electron o Tauri, según tus prioridades.',
      },
      {
        icon: svgZap,
        title: 'Tauri para rendimiento',
        description:
          'Apps ultraligeras con Tauri que consumen hasta 10x menos memoria que las alternativas, usando Rust para el backend y web para la UI.',
      },
      {
        icon: svgDatabase,
        title: 'Modo offline completo',
        description:
          'Bases de datos locales con SQLite o IndexedDB y sincronización inteligente cuando recuperas conexión a internet.',
      },
      {
        icon: svgShield,
        title: 'Actualizaciones automáticas',
        description:
          'Sistema de auto-update integrado para que tus usuarios siempre tengan la última versión sin intervención manual.',
      },
      {
        icon: svgLink,
        title: 'Integraciones nativas',
        description:
          'Acceso al sistema de archivos, impresoras, dispositivos USB, notificaciones del sistema y atajos de teclado nativos.',
      },
      {
        icon: svgSettings,
        title: 'Instaladores profesionales',
        description:
          'Generación automatizada de instaladores firmados digitalmente para distribución empresarial o pública.',
      },
    ],
    faqs: [
      {
        question: '¿Electron o Tauri?',
        answer:
          'Tauri produce apps más ligeras y rápidas (5-10 MB vs 100+ MB de Electron), pero Electron tiene un ecosistema más maduro. Recomendamos Tauri para nuevos proyectos y Electron cuando necesitas compatibilidad máxima con librerías existentes.',
      },
      {
        question: '¿Puedo migrar mi app legacy a tecnología moderna?',
        answer:
          'Sí, realizamos migraciones incrementales. Podemos envolver tu app existente o reconstruirla modularmente, manteniendo la funcionalidad mientras modernizamos la experiencia.',
      },
      {
        question: '¿Cómo se distribuyen las actualizaciones?',
        answer:
          'Implementamos auto-update con Squirrel (Electron) o el updater nativo de Tauri. Las actualizaciones se descargan en segundo plano y se aplican al reiniciar la app.',
      },
      {
        question: '¿Es posible integrar hardware específico?',
        answer:
          'Absolutamente. Hemos integrado lectores de códigos de barras, impresoras térmicas, balanzas industriales y dispositivos médicos a través de APIs nativas y drivers personalizados.',
      },
    ],
    ctaTitle: 'Moderniza tus herramientas de escritorio',
  },
  {
    slug: 'sistemas',
    title: 'Sistemas Internos',
    heroTitle: 'Sistemas a medida que potencian tu operación',
    heroDescription:
      'Diseñamos ERPs, CRMs, dashboards y herramientas internas que se adaptan a tus procesos, no al revés. Tecnología que trabaja como tu equipo piensa.',
    accent: 'electric',
    icon: svgDatabase,
    problemTitle: '¿Tus sistemas internos limitan tu crecimiento?',
    problemItems: [
      'Tu equipo pierde horas al día en tareas manuales porque tus sistemas no están conectados entre sí.',
      'Usas Excel o Google Sheets como base de datos y la información está dispersa, desactualizada y propensa a errores.',
      'El software genérico te obliga a adaptar tus procesos a la herramienta en lugar de que la herramienta se adapte a ti.',
    ],
    featuresTitle: 'Sistemas diseñados para tu forma de trabajar',
    features: [
      {
        icon: svgLayers,
        title: 'Arquitectura modular',
        description:
          'Sistemas construidos con microservicios que crecen contigo. Activa solo los módulos que necesitas y añade nuevos sin reconstruir todo.',
      },
      {
        icon: svgBarChart,
        title: 'Dashboards en tiempo real',
        description:
          'Paneles ejecutivos con KPIs actualizados al instante, visualizaciones interactivas y alertas automáticas cuando algo requiere atención.',
      },
      {
        icon: svgUsers,
        title: 'Roles y permisos granulares',
        description:
          'Control de acceso detallado por usuario, equipo o departamento. Cada persona ve exactamente lo que necesita para su función.',
      },
      {
        icon: svgLink,
        title: 'Integraciones API',
        description:
          'Conectamos tu sistema con facturación electrónica, bancos, servicios de envío, CRMs existentes y cualquier servicio con API.',
      },
      {
        icon: svgRefresh,
        title: 'Flujos de aprobación',
        description:
          'Workflows configurables para órdenes de compra, solicitudes, vacaciones o cualquier proceso que requiera múltiples niveles de aprobación.',
      },
      {
        icon: svgShield,
        title: 'Auditoría completa',
        description:
          'Registro detallado de cada acción realizada en el sistema, con trazabilidad total para cumplimiento normativo y resolución de disputas.',
      },
    ],
    faqs: [
      {
        question: '¿Cuánto cuesta un sistema a medida vs. un SaaS?',
        answer:
          'La inversión inicial es mayor, pero a mediano plazo un sistema propio elimina las licencias mensuales por usuario que escalan rápidamente. Para equipos de 20+ personas, el ROI se alcanza típicamente en 12-18 meses.',
      },
      {
        question: '¿Pueden integrarlo con nuestro software actual?',
        answer:
          'Sí, diseñamos con integración en mente. Conectamos con SAP, Salesforce, QuickBooks, sistemas de facturación locales y prácticamente cualquier software que tenga API o permita exportación de datos.',
      },
      {
        question: '¿Qué pasa si nuestros procesos cambian?',
        answer:
          'Los sistemas que construimos son configurables sin código para cambios menores. Para cambios estructurales, ofrecemos contratos de evolución continua con sprints mensuales de desarrollo.',
      },
      {
        question: '¿Cómo manejan la migración de datos existentes?',
        answer:
          'Realizamos un proceso de ETL (Extract, Transform, Load) con validación y limpieza de datos. Ejecutamos migraciones en paralelo para verificar integridad antes del switch definitivo.',
      },
    ],
    ctaTitle: 'Transforma tu operación con tecnología a medida',
  },
  {
    slug: 'inteligencia-artificial',
    title: 'Integración con IA',
    heroTitle: 'Inteligencia artificial aplicada a tu negocio',
    heroDescription:
      'Implementamos chatbots inteligentes, análisis predictivo y automatización cognitiva que transforman datos en decisiones. IA práctica, no buzzwords.',
    accent: 'warm',
    icon: svgBrain,
    problemTitle: '¿Estás aprovechando el poder de la IA?',
    problemItems: [
      'Tu equipo dedica horas a analizar datos manualmente cuando un modelo de IA podría entregar insights en segundos.',
      'Tus clientes esperan atención inmediata 24/7 pero tu capacidad de soporte es limitada y costosa de escalar.',
      'Sabes que la IA puede mejorar tu negocio, pero no tienes claro por dónde empezar ni cómo integrarlo con tus sistemas.',
    ],
    featuresTitle: 'IA que genera resultados reales',
    features: [
      {
        icon: svgUsers,
        title: 'Chatbots con LLMs',
        description:
          'Asistentes virtuales potenciados por GPT-4, Claude o modelos open source, entrenados con tus datos y tu tono de marca.',
      },
      {
        icon: svgTrendingUp,
        title: 'Análisis predictivo',
        description:
          'Modelos de machine learning que predicen demanda, churn de clientes, precios óptimos y oportunidades de venta.',
      },
      {
        icon: svgSearch,
        title: 'Búsqueda semántica',
        description:
          'Sistemas RAG que permiten buscar información en documentos, bases de conocimiento y registros usando lenguaje natural.',
      },
      {
        icon: svgBarChart,
        title: 'Visión por computadora',
        description:
          'Clasificación de imágenes, detección de defectos, OCR inteligente y análisis de documentos para automatizar procesos visuales.',
      },
      {
        icon: svgCode,
        title: 'APIs de IA personalizadas',
        description:
          'Endpoints propios que encapsulan modelos de IA para que tus sistemas existentes los consuman sin reescribir código.',
      },
      {
        icon: svgShield,
        title: 'IA responsable',
        description:
          'Implementación con guardrails, monitoreo de sesgos, explicabilidad de decisiones y cumplimiento de regulaciones de privacidad.',
      },
    ],
    faqs: [
      {
        question: '¿Necesito grandes volúmenes de datos para empezar?',
        answer:
          'No necesariamente. Con técnicas de fine-tuning y few-shot learning podemos obtener resultados con datasets pequeños. Para chatbots con RAG, solo necesitas tus documentos existentes.',
      },
      {
        question: '¿Usan modelos propios o de terceros?',
        answer:
          'Depende del caso. Usamos OpenAI, Anthropic o Google para tareas generales, y modelos open source como LLaMA o Mistral cuando necesitas control total, privacidad de datos o reducir costos a escala.',
      },
      {
        question: '¿Cómo se integra con nuestros sistemas existentes?',
        answer:
          'Creamos APIs intermedias que conectan los modelos de IA con tu ERP, CRM o base de datos. La integración es transparente para tus usuarios, que simplemente ven funcionalidades nuevas en sus herramientas habituales.',
      },
      {
        question: '¿Cuánto cuesta mantener un modelo de IA en producción?',
        answer:
          'Los costos de inferencia dependen del volumen de uso. Un chatbot para 1,000 conversaciones/día puede costar $200-500 USD/mes con GPT-4. Con modelos self-hosted, el costo fijo de infraestructura suele ser más predecible.',
      },
    ],
    ctaTitle: 'Empieza a usar IA donde realmente importa',
  },
  {
    slug: 'automatizacion',
    title: 'Automatización',
    heroTitle: 'Automatiza lo repetitivo, enfócate en lo estratégico',
    heroDescription:
      'Diseñamos flujos de trabajo automatizados, integraciones entre sistemas y bots RPA que eliminan tareas manuales y reducen errores humanos.',
    accent: 'signal',
    icon: svgZap,
    problemTitle: '¿Tu equipo pierde tiempo en tareas repetitivas?',
    problemItems: [
      'Procesos manuales como copiar datos entre sistemas, generar reportes o enviar notificaciones consumen horas productivas cada semana.',
      'Los errores humanos en la entrada de datos generan inconsistencias que afectan la toma de decisiones y la confianza en la información.',
      'La falta de integración entre tus herramientas crea silos de información que obligan a tu equipo a ser el "middleware" humano.',
    ],
    featuresTitle: 'Automatización inteligente de extremo a extremo',
    features: [
      {
        icon: svgRefresh,
        title: 'Flujos de trabajo (Workflows)',
        description:
          'Orquestación de procesos multi-paso con n8n, Temporal o soluciones custom que conectan personas, sistemas y decisiones.',
      },
      {
        icon: svgTarget,
        title: 'RPA (Robotic Process Automation)',
        description:
          'Bots que replican acciones humanas en interfaces web y de escritorio para automatizar procesos en sistemas sin API.',
      },
      {
        icon: svgLink,
        title: 'Integración de APIs',
        description:
          'Conectamos tus herramientas entre sí: facturación con CRM, e-commerce con inventario, email con tareas y más.',
      },
      {
        icon: svgClock,
        title: 'Tareas programadas',
        description:
          'Jobs automatizados para generación de reportes, respaldos de datos, sincronización de inventarios y limpieza de bases de datos.',
      },
      {
        icon: svgCheck,
        title: 'Validación automática',
        description:
          'Reglas de negocio que verifican datos en tiempo real, detectan anomalías y previenen errores antes de que impacten tu operación.',
      },
      {
        icon: svgBarChart,
        title: 'Monitoreo y alertas',
        description:
          'Dashboards de estado de automatizaciones con alertas por email, Slack o SMS cuando algo falla o requiere atención humana.',
      },
    ],
    faqs: [
      {
        question: '¿Qué procesos se pueden automatizar?',
        answer:
          'Cualquier proceso que sea repetitivo, basado en reglas y que involucre sistemas digitales. Los más comunes son: facturación, onboarding de clientes, reportes, sincronización de datos y notificaciones.',
      },
      {
        question: '¿Cuánto tiempo se ahorra con automatización?',
        answer:
          'En promedio, nuestros clientes recuperan entre 15 y 30 horas semanales por equipo. Un proceso que tomaba 2 horas diarias de trabajo manual puede reducirse a 5 minutos supervisados.',
      },
      {
        question: '¿Qué pasa si un proceso automatizado falla?',
        answer:
          'Implementamos reintentos automáticos, colas de mensajes muertos (DLQ) y alertas inmediatas. Cada flujo tiene manejo de errores robusto y logs detallados para diagnóstico rápido.',
      },
      {
        question: '¿Pueden automatizar procesos en sistemas legacy?',
        answer:
          'Sí, usamos RPA para interactuar con interfaces de sistemas antiguos y screen scraping cuando no hay APIs disponibles. También creamos capas de API sobre sistemas legacy para facilitar futuras integraciones.',
      },
    ],
    ctaTitle: 'Libera a tu equipo de las tareas manuales',
  },
];
