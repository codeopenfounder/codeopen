import { useState } from 'react';

/* ──────────────────── Types ──────────────────── */
interface FormData {
  solutionType: string;
  description: string;
  features: string[];
  timeline: string;
  budget: number;
  name: string;
  email: string;
  phone: string;
  company: string;
}

/* ──────────────────── Constants ──────────────────── */
const STEPS = ['Tipo', 'Detalles', 'Timeline', 'Contacto'] as const;

const SOLUTION_TYPES = [
  {
    id: 'web',
    label: 'Sitio Web',
    desc: 'Landing, corporativo o e-commerce',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0 1 12 16.5a17.92 17.92 0 0 1-8.716-2.247m0 0A8.966 8.966 0 0 1 3 12c0-1.97.633-3.793 1.708-5.276" />
      </svg>
    ),
  },
  {
    id: 'mobile',
    label: 'App Móvil',
    desc: 'iOS, Android o multiplataforma',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 1.5H8.25A2.25 2.25 0 0 0 6 3.75v16.5a2.25 2.25 0 0 0 2.25 2.25h7.5A2.25 2.25 0 0 0 18 20.25V3.75a2.25 2.25 0 0 0-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3" />
      </svg>
    ),
  },
  {
    id: 'automation',
    label: 'Automatización',
    desc: 'Workflows, integraciones y bots',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.325.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 0 1 1.37.49l1.296 2.247a1.125 1.125 0 0 1-.26 1.431l-1.003.827c-.293.241-.438.613-.43.992a7.723 7.723 0 0 1 0 .255c-.008.378.137.75.43.991l1.004.827c.424.35.534.955.26 1.43l-1.298 2.248a1.125 1.125 0 0 1-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.47 6.47 0 0 1-.22.128c-.331.183-.581.495-.644.869l-.213 1.281c-.09.543-.56.941-1.11.941h-2.594c-.55 0-1.019-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 0 1-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 0 1-1.369-.49l-1.297-2.247a1.125 1.125 0 0 1 .26-1.431l1.004-.827c.292-.24.437-.613.43-.991a6.932 6.932 0 0 1 0-.255c.007-.38-.138-.751-.43-.992l-1.004-.827a1.125 1.125 0 0 1-.26-1.43l1.297-2.247a1.125 1.125 0 0 1 1.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.086.22-.128.332-.183.582-.495.644-.869l.214-1.28Z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
      </svg>
    ),
  },
  {
    id: 'ai',
    label: 'Inteligencia Artificial',
    desc: 'Chatbots, ML y análisis de datos',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 0 0-2.455 2.456ZM16.894 20.567 16.5 21.75l-.394-1.183a2.25 2.25 0 0 0-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 0 0 1.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 0 0 1.423 1.423l1.183.394-1.183.394a2.25 2.25 0 0 0-1.423 1.423Z" />
      </svg>
    ),
  },
];

const FEATURES_BY_TYPE: Record<string, string[]> = {
  web: [
    'Diseño responsive',
    'SEO optimizado',
    'CMS / Panel de contenido',
    'E-commerce / Carrito de compras',
    'Formularios de contacto',
    'Blog integrado',
    'Multi-idioma',
    'Analíticas y reportes',
  ],
  mobile: [
    'Notificaciones push',
    'Autenticación de usuarios',
    'Geolocalización',
    'Pasarela de pagos',
    'Modo offline',
    'Chat en tiempo real',
    'Cámara / Galería',
    'Integración con APIs externas',
  ],
  automation: [
    'Integración con CRM',
    'Flujos de email automatizados',
    'Conexión con APIs externas',
    'Bots de atención',
    'Sincronización de datos',
    'Reportes automatizados',
    'Webhooks personalizados',
    'Dashboards en tiempo real',
  ],
  ai: [
    'Chatbot inteligente',
    'Análisis predictivo',
    'Procesamiento de lenguaje natural',
    'Clasificación automática',
    'Generación de reportes con IA',
    'Reconocimiento de imágenes',
    'Recomendaciones personalizadas',
    'Integración con modelos propios',
  ],
};

const TIMELINES = [
  { id: 'urgent', label: 'Lo antes posible', desc: 'Menos de 1 mes' },
  { id: 'normal', label: 'Tiempo normal', desc: '1 a 3 meses' },
  { id: 'flexible', label: 'Sin prisa', desc: '3+ meses' },
];

const BUDGET_LABELS: Record<number, string> = {
  0: 'Menos de S/800',
  1: 'S/800 - S/1,500',
  2: 'S/1,500 - S/3,000',
  3: 'S/3,000 - S/5,000',
  4: 'Más de S/5,000',
};

/* ──────────────────── Component ──────────────────── */
export default function QuoterStepper() {
  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState<FormData>({
    solutionType: '',
    description: '',
    features: [],
    timeline: '',
    budget: 1,
    name: '',
    email: '',
    phone: '',
    company: '',
  });

  const canNext = () => {
    if (step === 0) return form.solutionType !== '';
    if (step === 1) return form.description.trim().length > 0;
    if (step === 2) return form.timeline !== '';
    if (step === 3) return form.name.trim() !== '' && form.email.trim() !== '';
    return false;
  };

  const toggleFeature = (f: string) => {
    setForm((prev) => ({
      ...prev,
      features: prev.features.includes(f)
        ? prev.features.filter((x) => x !== f)
        : [...prev.features, f],
    }));
  };

  const handleSubmit = () => {
    setSubmitted(true);
  };

  /* Derived values for Step 4 summary */
  const selectedSolution = SOLUTION_TYPES.find((s) => s.id === form.solutionType);
  const selectedTimeline = TIMELINES.find((t) => t.id === form.timeline);

  /* ──── Success State ──── */
  if (submitted) {
    return (
      <section className="px-6 md:px-20 pb-20">
        <div className="max-w-3xl mx-auto text-center py-16">
          <div className="w-20 h-20 rounded-full bg-gradient-to-r from-[#2563EB] to-[#8B5CF6] flex items-center justify-center mx-auto mb-6">
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
            </svg>
          </div>
          <h2
            className="text-3xl font-bold text-[#E8ECF4] mb-4"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            ¡Cotización enviada!
          </h2>
          <p
            className="text-[#6B7A99] text-lg mb-8 max-w-md mx-auto"
            style={{ fontFamily: 'Outfit, sans-serif' }}
          >
            Revisaremos tu proyecto y te contactaremos en menos de 24 horas con una propuesta personalizada.
          </p>
          <a
            href="/"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-[#2563EB] to-[#8B5CF6] text-white rounded-xl px-8 py-3.5 font-semibold text-sm hover:shadow-lg hover:shadow-[#2563EB]/25 transition-shadow"
            style={{ fontFamily: 'Outfit, sans-serif' }}
          >
            Volver al inicio
          </a>
        </div>
      </section>
    );
  }

  /* ──── Main Render ──── */
  return (
    <section className="px-6 md:px-20 pb-20">
      <div className="max-w-3xl mx-auto">
        {/* ──── Stepper Header ──── */}
        <div className="flex items-center justify-center mb-12">
          {STEPS.map((label, i) => (
            <div key={label} className="flex items-center">
              <button
                onClick={() => i < step && setStep(i)}
                className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-semibold transition-all ${
                  i === step
                    ? 'bg-gradient-to-r from-[#2563EB] to-[#8B5CF6] text-white shadow-lg shadow-[#2563EB]/25'
                    : i < step
                      ? 'bg-[#2563EB] text-white cursor-pointer'
                      : 'bg-[#1E293B] text-[#6B7A99]'
                }`}
              >
                {i < step ? (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                ) : (
                  i + 1
                )}
              </button>
              <span
                className={`ml-2 text-sm font-medium hidden sm:inline ${
                  i === step ? 'text-[#E8ECF4]' : 'text-[#6B7A99]'
                }`}
                style={{ fontFamily: 'Outfit, sans-serif' }}
              >
                {label}
              </span>
              {i < STEPS.length - 1 && (
                <div
                  className={`w-12 md:w-20 h-[2px] mx-3 ${
                    i < step ? 'bg-[#2563EB]' : 'bg-[#1E293B]'
                  }`}
                />
              )}
            </div>
          ))}
        </div>

        {/* Step Content */}
        <div className="min-h-[400px]">
          {/* ──── Step 1: Solution Type ──── */}
          {step === 0 && (
            <div>
              <h2
                className="text-2xl font-bold text-[#E8ECF4] text-center mb-8"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                ¿Qué tipo de solución necesitas?
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {SOLUTION_TYPES.map((sol) => (
                  <button
                    key={sol.id}
                    onClick={() => setForm((p) => ({ ...p, solutionType: sol.id, features: p.solutionType !== sol.id ? [] : p.features }))}
                    className={`flex flex-col items-center gap-4 p-6 rounded-xl border-2 cursor-pointer transition-all text-center ${
                      form.solutionType === sol.id
                        ? 'border-[#2563EB] bg-[#2563EB]/5'
                        : 'border-[#1E293B] bg-[#12121A] hover:border-[#2563EB]/40'
                    }`}
                  >
                    <div
                      className={`w-14 h-14 rounded-full flex items-center justify-center ${
                        form.solutionType === sol.id
                          ? 'bg-[#2563EB]/20 text-[#2563EB]'
                          : 'bg-[#1E293B] text-[#6B7A99]'
                      }`}
                    >
                      {sol.icon}
                    </div>
                    <div>
                      <p
                        className="font-semibold text-[#E8ECF4] text-base"
                        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                      >
                        {sol.label}
                      </p>
                      <p className="text-sm text-[#6B7A99] mt-1" style={{ fontFamily: 'Outfit, sans-serif' }}>
                        {sol.desc}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* ──── Step 2: Details ──── */}
          {step === 1 && (
            <div>
              <h2
                className="text-2xl font-bold text-[#E8ECF4] text-center mb-8"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                Cuéntanos más sobre tu proyecto
              </h2>
              <div className="space-y-6">
                <div>
                  <label
                    className="block text-sm text-[#6B7A99] mb-2"
                    style={{ fontFamily: 'Outfit, sans-serif' }}
                  >
                    Describe brevemente tu proyecto
                  </label>
                  <textarea
                    value={form.description}
                    onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
                    rows={4}
                    placeholder="Ej: Necesitamos una plataforma e-commerce con gestión de inventario..."
                    className="w-full bg-[#12121A] border border-[#1E293B] rounded-xl px-4 py-3 text-[#E8ECF4] text-sm placeholder-[#3D4A63] focus:outline-none focus:border-[#2563EB] transition-colors resize-none"
                    style={{ fontFamily: 'Outfit, sans-serif' }}
                  />
                </div>
                <div>
                  <label
                    className="block text-sm text-[#6B7A99] mb-3"
                    style={{ fontFamily: 'Outfit, sans-serif' }}
                  >
                    Funcionalidades que necesitas (opcional)
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {(FEATURES_BY_TYPE[form.solutionType] ?? []).map((f) => (
                      <label
                        key={f}
                        className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-all ${
                          form.features.includes(f)
                            ? 'border-[#2563EB] bg-[#2563EB]/5'
                            : 'border-[#1E293B] bg-[#12121A] hover:border-[#2563EB]/30'
                        }`}
                      >
                        <div
                          className={`w-5 h-5 rounded flex items-center justify-center flex-shrink-0 ${
                            form.features.includes(f)
                              ? 'bg-[#2563EB] text-white'
                              : 'border border-[#1E293B]'
                          }`}
                        >
                          {form.features.includes(f) && (
                            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={3}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                            </svg>
                          )}
                        </div>
                        <span
                          className="text-sm text-[#E8ECF4]"
                          style={{ fontFamily: 'Outfit, sans-serif' }}
                        >
                          {f}
                        </span>
                        <input
                          type="checkbox"
                          checked={form.features.includes(f)}
                          onChange={() => toggleFeature(f)}
                          className="sr-only"
                        />
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ──── Step 3: Timeline & Budget ──── */}
          {step === 2 && (
            <div>
              <h2
                className="text-2xl font-bold text-[#E8ECF4] text-center mb-8"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                ¿Cuándo lo necesitas?
              </h2>
              <div className="space-y-8">
                <div className="space-y-3">
                  {TIMELINES.map((t) => (
                    <button
                      key={t.id}
                      onClick={() => setForm((p) => ({ ...p, timeline: t.id }))}
                      className={`w-full flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all text-left ${
                        form.timeline === t.id
                          ? 'border-[#2563EB] bg-[#2563EB]/5'
                          : 'border-[#1E293B] bg-[#12121A] hover:border-[#2563EB]/40'
                      }`}
                    >
                      <div
                        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                          form.timeline === t.id ? 'border-[#2563EB]' : 'border-[#1E293B]'
                        }`}
                      >
                        {form.timeline === t.id && (
                          <div className="w-2.5 h-2.5 rounded-full bg-[#2563EB]" />
                        )}
                      </div>
                      <div>
                        <p
                          className="font-semibold text-[#E8ECF4] text-sm"
                          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                        >
                          {t.label}
                        </p>
                        <p className="text-xs text-[#6B7A99]" style={{ fontFamily: 'Outfit, sans-serif' }}>
                          {t.desc}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>

                {/* Budget Slider */}
                <div>
                  <label
                    className="block text-sm text-[#6B7A99] mb-4"
                    style={{ fontFamily: 'Outfit, sans-serif' }}
                  >
                    Rango de presupuesto estimado
                  </label>
                  <input
                    type="range"
                    min={0}
                    max={4}
                    step={1}
                    value={form.budget}
                    onChange={(e) => setForm((p) => ({ ...p, budget: Number(e.target.value) }))}
                    className="w-full h-2 bg-[#1E293B] rounded-lg appearance-none cursor-pointer accent-[#2563EB]"
                  />
                  <p
                    className="text-center text-[#E8ECF4] font-semibold mt-3 text-lg"
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    {BUDGET_LABELS[form.budget]}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* ──── Step 4: Contact ──── */}
          {step === 3 && (
            <div>
              <h2
                className="text-2xl font-bold text-[#E8ECF4] text-center mb-8"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                ¿Cómo te contactamos?
              </h2>
              <div className="space-y-6">
                {/* Summary */}
                <div className="bg-[#12121A] border border-[#1E293B] rounded-xl p-5 space-y-3">
                  <h3
                    className="text-sm font-semibold text-[#6B7A99] uppercase tracking-wider"
                    style={{ fontFamily: 'Outfit, sans-serif' }}
                  >
                    Resumen de tu proyecto
                  </h3>
                  <div className="space-y-2 text-sm" style={{ fontFamily: 'Outfit, sans-serif' }}>
                    <div className="flex justify-between">
                      <span className="text-[#6B7A99]">Tipo</span>
                      <span className="text-[#E8ECF4]">{selectedSolution?.label ?? '—'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#6B7A99]">Timeline</span>
                      <span className="text-[#E8ECF4]">{selectedTimeline?.label ?? '—'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#6B7A99]">Presupuesto</span>
                      <span className="text-[#E8ECF4]">{BUDGET_LABELS[form.budget]}</span>
                    </div>
                    {form.features.length > 0 && (
                      <div className="flex justify-between">
                        <span className="text-[#6B7A99]">Features</span>
                        <span className="text-[#E8ECF4] text-right max-w-[60%]">
                          {form.features.join(', ')}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Contact Fields */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      className="block text-sm text-[#6B7A99] mb-2"
                      style={{ fontFamily: 'Outfit, sans-serif' }}
                    >
                      Nombre *
                    </label>
                    <input
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                      placeholder="Tu nombre"
                      className="w-full bg-[#12121A] border border-[#1E293B] rounded-xl px-4 py-3 text-[#E8ECF4] text-sm placeholder-[#3D4A63] focus:outline-none focus:border-[#2563EB] transition-colors"
                      style={{ fontFamily: 'Outfit, sans-serif' }}
                    />
                  </div>
                  <div>
                    <label
                      className="block text-sm text-[#6B7A99] mb-2"
                      style={{ fontFamily: 'Outfit, sans-serif' }}
                    >
                      Email *
                    </label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                      placeholder="tu@email.com"
                      className="w-full bg-[#12121A] border border-[#1E293B] rounded-xl px-4 py-3 text-[#E8ECF4] text-sm placeholder-[#3D4A63] focus:outline-none focus:border-[#2563EB] transition-colors"
                      style={{ fontFamily: 'Outfit, sans-serif' }}
                    />
                  </div>
                  <div>
                    <label
                      className="block text-sm text-[#6B7A99] mb-2"
                      style={{ fontFamily: 'Outfit, sans-serif' }}
                    >
                      Teléfono
                    </label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                      placeholder="+52 55 1234 5678"
                      className="w-full bg-[#12121A] border border-[#1E293B] rounded-xl px-4 py-3 text-[#E8ECF4] text-sm placeholder-[#3D4A63] focus:outline-none focus:border-[#2563EB] transition-colors"
                      style={{ fontFamily: 'Outfit, sans-serif' }}
                    />
                  </div>
                  <div>
                    <label
                      className="block text-sm text-[#6B7A99] mb-2"
                      style={{ fontFamily: 'Outfit, sans-serif' }}
                    >
                      Empresa
                    </label>
                    <input
                      type="text"
                      value={form.company}
                      onChange={(e) => setForm((p) => ({ ...p, company: e.target.value }))}
                      placeholder="Nombre de tu empresa"
                      className="w-full bg-[#12121A] border border-[#1E293B] rounded-xl px-4 py-3 text-[#E8ECF4] text-sm placeholder-[#3D4A63] focus:outline-none focus:border-[#2563EB] transition-colors"
                      style={{ fontFamily: 'Outfit, sans-serif' }}
                    />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Navigation */}
        <div className="flex justify-between mt-10">
          {step > 0 ? (
            <button
              onClick={() => setStep((s) => s - 1)}
              className="px-8 py-3.5 rounded-xl border border-[#1E2A4A] text-[#6B7A99] font-semibold text-sm hover:border-[#2563EB]/40 hover:text-[#E8ECF4] transition-all"
              style={{ fontFamily: 'Outfit, sans-serif' }}
            >
              Atrás
            </button>
          ) : (
            <div />
          )}
          <button
            onClick={() => {
              if (step < 3) setStep((s) => s + 1);
              else handleSubmit();
            }}
            disabled={!canNext()}
            className={`px-8 py-3.5 rounded-xl font-semibold text-sm transition-all ${
              canNext()
                ? 'bg-gradient-to-r from-[#2563EB] to-[#8B5CF6] text-white hover:shadow-lg hover:shadow-[#2563EB]/25'
                : 'bg-[#1E293B] text-[#3D4A63] cursor-not-allowed'
            }`}
            style={{ fontFamily: 'Outfit, sans-serif' }}
          >
            {step < 3 ? 'Siguiente' : 'Enviar cotización'}
          </button>
        </div>
      </div>
    </section>
  );
}
