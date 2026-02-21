export interface Project {
  slug: string;
  title: string;
  category: string;
  tags: string[];
  description: string;
  gradient: string;
  tagColor: string;
  challenge: string;
  solution: string;
  techStack: string[];
  client: string;
  duration: string;
  team: string;
  metrics: { value: string; label: string }[];
  testimonial: { quote: string; author: string; role: string };
}

export const projects: Project[] = [
  {
    slug: 'erp-cloud',
    title: 'ERP Cloud Solutions',
    category: 'Sistema Web',
    tags: ['Sistema Web', 'Automatización', 'Logística'],
    description:
      'Sistema ERP completo en la nube para una empresa de logística con más de 200 empleados. Gestión de inventarios, órdenes de compra, facturación electrónica y dashboards ejecutivos en tiempo real.',
    gradient: 'bg-gradient-to-br from-blue-600 to-cyan-500',
    tagColor: 'text-blue-300 bg-blue-500/20',
    challenge:
      'El cliente operaba con un ERP legacy de 2008 que no soportaba trabajo remoto, requería un servidor físico dedicado y carecía de integraciones con sus proveedores logísticos. Los reportes tardaban hasta 4 horas en generarse y los errores en la entrada manual de datos les costaban miles de dólares mensuales.',
    solution:
      'Desarrollamos un ERP modular en la nube con Next.js y PostgreSQL, implementando módulos de inventario con lectura de códigos de barras, facturación electrónica integrada con el SRI, y dashboards con métricas actualizadas en tiempo real vía WebSockets. La migración se realizó en fases sin interrumpir la operación.',
    techStack: ['Next.js', 'PostgreSQL', 'Prisma', 'Redis', 'Docker', 'AWS'],
    client: 'TransLogix S.A.',
    duration: '6 meses',
    team: '4 desarrolladores, 1 diseñador UX, 1 PM',
    metrics: [
      { value: '-72%', label: 'Reducción en tiempo de reportes' },
      { value: '+45%', label: 'Productividad del equipo operativo' },
      { value: '-89%', label: 'Errores en entrada de datos' },
    ],
    testimonial: {
      quote:
        'Pasamos de un sistema que odiábamos a uno que realmente nos ayuda. El equipo de CodeOpen entendió nuestro negocio antes de escribir una sola línea de código.',
      author: 'María González',
      role: 'Directora de Operaciones, TransLogix S.A.',
    },
  },
  {
    slug: 'fintrack-mobile',
    title: 'FinTrack Mobile',
    category: 'App Móvil',
    tags: ['App Móvil', 'Fintech', 'React Native'],
    description:
      'Aplicación móvil de finanzas personales con categorización automática de gastos por IA, presupuestos inteligentes y conexión con bancos locales mediante Open Banking.',
    gradient: 'bg-gradient-to-br from-emerald-600 to-teal-500',
    tagColor: 'text-emerald-300 bg-emerald-500/20',
    challenge:
      'Las apps financieras disponibles en la región no se conectaban con bancos latinoamericanos y no entendían las particularidades fiscales locales como el IVA diferenciado, retenciones o facturación electrónica. Los usuarios terminaban registrando gastos manualmente, lo cual abandonaban en pocas semanas.',
    solution:
      'Creamos una app con React Native que se conecta con APIs bancarias locales para importar transacciones automáticamente. Implementamos un modelo de IA para categorización de gastos entrenado con datos de la región, y un sistema de presupuestos que se adapta a los patrones de gasto de cada usuario.',
    techStack: ['React Native', 'Node.js', 'MongoDB', 'TensorFlow Lite', 'Plaid', 'Firebase'],
    client: 'FinTrack (Startup)',
    duration: '5 meses',
    team: '3 desarrolladores, 1 diseñador UI/UX, 1 data scientist',
    metrics: [
      { value: '50K+', label: 'Descargas en los primeros 3 meses' },
      { value: '4.7★', label: 'Rating promedio en App Store' },
      { value: '68%', label: 'Retención a 30 días' },
    ],
    testimonial: {
      quote:
        'CodeOpen no solo construyó nuestra app, nos ayudó a definir el producto. Su experiencia técnica combinada con visión de negocio fue invaluable para nuestro lanzamiento.',
      author: 'Carlos Méndez',
      role: 'CEO & Co-fundador, FinTrack',
    },
  },
  {
    slug: 'logismart-hub',
    title: 'LogiSmart Hub',
    category: 'App Escritorio',
    tags: ['App Escritorio', 'Logística', 'Tauri'],
    description:
      'Centro de control de escritorio para gestión de flotas de transporte con seguimiento GPS en tiempo real, optimización de rutas y despacho automatizado.',
    gradient: 'bg-gradient-to-br from-violet-600 to-purple-500',
    tagColor: 'text-violet-300 bg-violet-500/20',
    challenge:
      'La empresa de transporte gestionaba 120 vehículos usando hojas de cálculo y WhatsApp. Los despachadores no tenían visibilidad en tiempo real, las rutas se asignaban por intuición y el consumo de combustible era un 30% superior al óptimo por rutas ineficientes.',
    solution:
      'Desarrollamos una aplicación de escritorio con Tauri que muestra todos los vehículos en un mapa interactivo con tracking GPS. Implementamos un algoritmo de optimización de rutas que considera tráfico, capacidad y ventanas de entrega. El despacho ahora es semiautomático con sugerencias inteligentes.',
    techStack: ['Tauri', 'React', 'Rust', 'PostgreSQL', 'Mapbox', 'MQTT'],
    client: 'Transportes del Pacífico',
    duration: '4 meses',
    team: '3 desarrolladores, 1 diseñador UX',
    metrics: [
      { value: '-28%', label: 'Reducción en consumo de combustible' },
      { value: '+35%', label: 'Entregas a tiempo' },
      { value: '-60%', label: 'Tiempo de planificación de rutas' },
    ],
    testimonial: {
      quote:
        'La app es increíblemente rápida y ligera. Nuestros despachadores la tienen abierta todo el día y no consume casi recursos. La visibilidad en tiempo real cambió completamente nuestra operación.',
      author: 'Roberto Vargas',
      role: 'Gerente de Logística, Transportes del Pacífico',
    },
  },
  {
    slug: 'greenenergy-launch',
    title: 'GreenEnergy Launch',
    category: 'Landing Page',
    tags: ['Landing Page', 'Energía', 'Astro'],
    description:
      'Sitio web de alto rendimiento para empresa de energía solar con calculadora interactiva de ahorro, generación de leads y blog educativo optimizado para SEO.',
    gradient: 'bg-gradient-to-br from-amber-500 to-orange-600',
    tagColor: 'text-amber-300 bg-amber-500/20',
    challenge:
      'La empresa de paneles solares dependía exclusivamente de vendedores puerta a puerta. Su sitio web era un brochure estático que no generaba leads. El 80% de sus prospectos investigaban online antes de comprar, pero los encontraban en la competencia.',
    solution:
      'Diseñamos un sitio con Astro que logra 100/100 en PageSpeed. La pieza central es una calculadora de ahorro energético que estima el retorno de inversión según la ubicación y consumo del usuario, capturando datos de contacto como lead calificado. El blog con contenido SEO posiciona para búsquedas clave del sector.',
    techStack: ['Astro', 'React', 'Tailwind CSS', 'Sanity CMS', 'Vercel', 'Google Analytics 4'],
    client: 'SolarTech Latinoamérica',
    duration: '3 semanas',
    team: '2 desarrolladores, 1 diseñador, 1 copywriter',
    metrics: [
      { value: '100/100', label: 'PageSpeed score en móvil' },
      { value: '+340%', label: 'Aumento en leads mensuales' },
      { value: '#1', label: 'Posición en Google para "paneles solares" local' },
    ],
    testimonial: {
      quote:
        'En 3 meses nuestro sitio se convirtió en nuestro mejor vendedor. La calculadora de ahorro genera más leads calificados que todo nuestro equipo comercial junto.',
      author: 'Ana Lucía Paredes',
      role: 'Directora Comercial, SolarTech Latinoamérica',
    },
  },
  {
    slug: 'medicontrol-pro',
    title: 'MediControl Pro',
    category: 'App Escritorio',
    tags: ['App Escritorio', 'Salud', 'Electron'],
    description:
      'Sistema de gestión de consultorios médicos con historia clínica electrónica, agendamiento inteligente, recetas digitales e integración con laboratorios.',
    gradient: 'bg-gradient-to-br from-rose-500 to-pink-600',
    tagColor: 'text-rose-300 bg-rose-500/20',
    challenge:
      'Una red de 15 consultorios médicos manejaba historias clínicas en papel y agendas físicas. Los doctores no podían acceder a información de pacientes entre sedes, las dobles reservas eran frecuentes y el cumplimiento de normativas de datos de salud estaba en riesgo.',
    solution:
      'Desarrollamos una app de escritorio con Electron que centraliza toda la información clínica con encriptación AES-256. El sistema de agendamiento predice la duración de consultas basándose en el tipo de visita y sugiere horarios óptimos. Las recetas se generan digitalmente con validación de interacciones medicamentosas.',
    techStack: ['Electron', 'Vue.js', 'Node.js', 'PostgreSQL', 'HL7 FHIR', 'AWS'],
    client: 'Red Médica Integral',
    duration: '5 meses',
    team: '4 desarrolladores, 1 diseñador UX, 1 consultor médico',
    metrics: [
      { value: '-95%', label: 'Reducción en dobles reservas' },
      { value: '+40%', label: 'Pacientes atendidos por día' },
      { value: '100%', label: 'Cumplimiento normativo de datos de salud' },
    ],
    testimonial: {
      quote:
        'Lo que más valoro es que CodeOpen trajo un consultor médico al equipo. Entendieron que el software para salud no es solo código, es el bienestar de los pacientes.',
      author: 'Dr. Fernando Ruiz',
      role: 'Director Médico, Red Médica Integral',
    },
  },
  {
    slug: 'smartpredict-ai',
    title: 'SmartPredict AI',
    category: 'Inteligencia Artificial',
    tags: ['IA', 'Predicción', 'Machine Learning'],
    description:
      'Plataforma de predicción de demanda para retail que utiliza modelos de machine learning para optimizar inventarios, reducir merma y maximizar ventas.',
    gradient: 'bg-gradient-to-br from-indigo-600 to-blue-500',
    tagColor: 'text-indigo-300 bg-indigo-500/20',
    challenge:
      'Una cadena de supermercados con 45 tiendas tenía un 12% de merma en productos perecederos y frecuentes quiebres de stock en productos de alta rotación. Las predicciones de demanda se hacían con promedios simples que no consideraban estacionalidad, promociones ni eventos locales.',
    solution:
      'Implementamos modelos de series temporales con Prophet y redes LSTM que predicen la demanda a nivel SKU-tienda con 7 días de anticipación. El sistema se alimenta de datos POS, clima, calendario de eventos y promociones planificadas. Las órdenes de reposición se generan automáticamente.',
    techStack: ['Python', 'PyTorch', 'Prophet', 'FastAPI', 'PostgreSQL', 'Apache Airflow'],
    client: 'SuperFresh Retail',
    duration: '4 meses',
    team: '2 data scientists, 2 desarrolladores backend, 1 PM',
    metrics: [
      { value: '-62%', label: 'Reducción en merma de perecederos' },
      { value: '-78%', label: 'Quiebres de stock' },
      { value: '+$2.1M', label: 'Ahorro anual estimado' },
    ],
    testimonial: {
      quote:
        'Los números hablan solos. En 6 meses recuperamos toda la inversión y ahora nuestras tiendas tienen los productos correctos en el momento correcto. Es como tener un comprador experto en cada sucursal.',
      author: 'Javier Torres',
      role: 'VP de Supply Chain, SuperFresh Retail',
    },
  },
];
