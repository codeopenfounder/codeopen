import { useState, useRef, useEffect, useCallback } from 'react';

/* ── Pipeline steps ── */
const PIPELINE_STEPS = [
  {
    title: 'Análisis',
    accent: '#00E5FF',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
        <circle cx="11" cy="11" r="7" />
        <path strokeLinecap="round" d="M16 16l4.5 4.5" />
      </svg>
    ),
  },
  {
    title: 'Diseño',
    accent: '#7C5CFC',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 20h4l10.5-10.5a2.121 2.121 0 00-3-3L5 17v3zM13.5 6.5l3 3" />
      </svg>
    ),
  },
  {
    title: 'Construcción',
    accent: '#FF6B35',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
  {
    title: 'Resultado',
    accent: '#22D46B',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 006.16-12.12A14.98 14.98 0 009.631 8.41m5.96 5.96a14.926 14.926 0 01-5.841 2.58m-.119-8.54a6 6 0 00-7.381 5.84h4.8m2.581-5.84a14.927 14.927 0 00-2.58 5.84m2.699 2.7c-.103.021-.207.041-.311.06a15.09 15.09 0 01-2.448-2.448 14.9 14.9 0 01.06-.312m-2.24 2.39a4.493 4.493 0 00-1.757 4.306 4.493 4.493 0 004.306-1.758M16.5 9a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
      </svg>
    ),
  },
];

const EXAMPLE_PROMPTS = [
  'Automatizar mis ventas',
  'App para mis clientes',
  'Sistema de gestión interno',
  'Integrar IA en mi negocio',
];

/* ── Spinner SVG ── */
const Spinner = ({ color }: { color: string }) => (
  <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
    <circle className="opacity-25" cx="12" cy="12" r="10" stroke={color} strokeWidth="3" />
    <path className="opacity-75" fill={color} d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
  </svg>
);

/* ── Green check SVG ── */
const Check = () => (
  <svg className="w-5 h-5 text-[#22D46B]" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
  </svg>
);

/* ══════════════════════════════════════════════════════
   Component
   ══════════════════════════════════════════════════════ */
export default function AIInteractive() {
  const [input, setInput] = useState('');
  const [isAnimating, setIsAnimating] = useState(false);
  const [currentStep, setCurrentStep] = useState(-1);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [showResult, setShowResult] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  /* Reset helper */
  const reset = useCallback(() => {
    setCurrentStep(-1);
    setCompletedSteps([]);
    setShowResult(false);
  }, []);

  /* Run the 4-step pipeline animation */
  const runDemo = useCallback(async () => {
    if (isAnimating) return;
    reset();
    setIsAnimating(true);

    for (let i = 0; i < PIPELINE_STEPS.length; i++) {
      setCurrentStep(i);
      await new Promise((r) => setTimeout(r, 1200));
      setCompletedSteps((prev) => [...prev, i]);
    }

    setCurrentStep(-1);
    setShowResult(true);
    setIsAnimating(false);
  }, [isAnimating, reset]);

  /* Submit handler */
  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      if (isAnimating) return;
      if (!input.trim()) {
        setInput(EXAMPLE_PROMPTS[Math.floor(Math.random() * EXAMPLE_PROMPTS.length)]);
      }
      runDemo();
    },
    [input, isAnimating, runDemo],
  );

  /* Pill click handler */
  const handlePillClick = useCallback(
    (prompt: string) => {
      if (isAnimating) return;
      setInput(prompt);
      reset();
      setTimeout(() => runDemo(), 200);
    },
    [isAnimating, reset, runDemo],
  );

  return (
    <section
      ref={containerRef}
      className="relative py-24 px-6 md:px-20 overflow-hidden"
      id="ai-interactive"
    >
      {/* Subtle radial glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 70% 40% at 50% 40%, rgba(0,229,255,0.04), transparent 70%)',
        }}
      />

      <div className="relative max-w-[1440px] mx-auto flex flex-col items-center gap-14">
        {/* ── Header ── */}
        <div className="flex flex-col items-center gap-5 text-center">
          <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-[#00E5FF]/20 bg-[#00E5FF]/5 text-sm font-medium text-[#00E5FF] font-[Outfit,sans-serif]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00E5FF] shadow-[0_0_6px_#00E5FF]" />
            Pruébalo tú mismo
          </span>
          <h2 className="font-display font-bold text-3xl md:text-[44px] leading-tight text-[#E8ECF4]">
            Experimenta el proceso{' '}
            <span className="bg-gradient-to-r from-[#00E5FF] to-[#7C5CFC] bg-clip-text text-transparent">
              en vivo
            </span>
          </h2>
        </div>

        {/* ── Search input ── */}
        <form onSubmit={handleSubmit} className="w-full max-w-2xl">
          <div className="relative group">
            {/* Outer glow on focus */}
            <div className="absolute -inset-[1px] rounded-2xl bg-gradient-to-r from-[#00E5FF]/20 via-[#7C5CFC]/20 to-[#00E5FF]/20 opacity-0 group-focus-within:opacity-100 transition-opacity duration-500 blur-sm" />

            <div className="relative flex items-center gap-3 rounded-2xl border border-[#1E2A4A] bg-[#0C1022] px-5 py-3 transition-colors duration-300 group-focus-within:border-[#00E5FF]/30">
              {/* Search icon */}
              <svg className="w-5 h-5 text-[#6B7A99] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                <circle cx="11" cy="11" r="7" />
                <path strokeLinecap="round" d="M16 16l4.5 4.5" />
              </svg>

              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Describe tu reto de negocio..."
                className="flex-1 bg-transparent text-[#E8ECF4] placeholder:text-[#6B7A99] focus:outline-none font-[Outfit,sans-serif] text-base"
              />

              <button
                type="submit"
                disabled={isAnimating}
                className="flex-shrink-0 px-5 py-2.5 rounded-xl font-semibold text-sm text-white transition-all duration-300 hover:scale-[1.03] active:scale-[0.98] disabled:opacity-40 disabled:hover:scale-100 font-[Outfit,sans-serif]"
                style={{
                  background: 'linear-gradient(135deg, #00E5FF, #7C5CFC)',
                }}
              >
                {isAnimating ? <Spinner color="#fff" /> : 'Analizar'}
              </button>
            </div>
          </div>
        </form>

        {/* ── Example pills ── */}
        <div className="flex flex-wrap gap-2.5 justify-center max-w-2xl">
          {EXAMPLE_PROMPTS.map((prompt) => (
            <button
              key={prompt}
              onClick={() => handlePillClick(prompt)}
              disabled={isAnimating}
              className="text-xs px-4 py-2 rounded-full border border-[#1E2A4A] bg-[#141830]/60 text-[#6B7A99] hover:border-[#00E5FF]/30 hover:text-[#E8ECF4] hover:bg-[#141830] transition-all duration-300 disabled:opacity-40 font-[Outfit,sans-serif]"
            >
              {prompt}
            </button>
          ))}
        </div>

        {/* ── 4-Step Pipeline ── */}
        <div className="w-full max-w-3xl">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-0">
            {PIPELINE_STEPS.map((step, i) => {
              const isCompleted = completedSteps.includes(i);
              const isCurrent = currentStep === i;
              const isActive = isCurrent || isCompleted;

              return (
                <div key={i} className="flex flex-col items-center relative">
                  {/* Connecting line (not on first) */}
                  {i > 0 && (
                    <div className="hidden md:block absolute top-7 -left-1/2 w-full h-[2px]">
                      <div
                        className="h-full transition-all duration-700 ease-out"
                        style={{
                          background: isActive
                            ? `linear-gradient(90deg, ${PIPELINE_STEPS[i - 1].accent}, ${step.accent})`
                            : '#1E2A4A',
                          opacity: isActive ? 1 : 0.3,
                        }}
                      />
                    </div>
                  )}
                  {/* Vertical connector for mobile */}
                  {i > 0 && (
                    <div className="md:hidden w-[2px] h-6 -mt-0 mb-0">
                      <div
                        className="w-full h-full transition-all duration-500"
                        style={{
                          background: isActive ? step.accent : '#1E2A4A',
                          opacity: isActive ? 0.6 : 0.2,
                        }}
                      />
                    </div>
                  )}

                  {/* Step circle */}
                  <div
                    className="relative w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-500 z-10"
                    style={{
                      background: isActive ? `${step.accent}15` : '#141830',
                      border: `2px solid ${isCurrent ? step.accent : isCompleted ? '#22D46B' : '#1E2A4A'}`,
                      boxShadow: isCurrent
                        ? `0 0 20px ${step.accent}30, 0 0 40px ${step.accent}10`
                        : isCompleted
                          ? '0 0 16px rgba(34,212,107,0.15)'
                          : 'none',
                    }}
                  >
                    {isCurrent && isAnimating ? (
                      <Spinner color={step.accent} />
                    ) : isCompleted ? (
                      <Check />
                    ) : (
                      <span
                        className="transition-colors duration-300"
                        style={{ color: isActive ? step.accent : '#6B7A99' }}
                      >
                        {step.icon}
                      </span>
                    )}
                  </div>

                  {/* Label */}
                  <span
                    className="mt-3 text-sm font-semibold font-[Outfit,sans-serif] transition-colors duration-300"
                    style={{
                      color: isCurrent
                        ? step.accent
                        : isCompleted
                          ? '#22D46B'
                          : '#6B7A99',
                    }}
                  >
                    {step.title}
                  </span>

                  {/* Step number */}
                  <span
                    className="text-[10px] mt-1 font-[Outfit,sans-serif] transition-colors duration-300"
                    style={{ color: isActive ? '#6B7A99' : '#1E2A4A' }}
                  >
                    Paso {i + 1}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* ── Result card ── */}
        <div
          className="w-full max-w-2xl overflow-hidden transition-all duration-700 ease-out"
          style={{
            maxHeight: showResult ? '400px' : '0',
            opacity: showResult ? 1 : 0,
            transform: showResult ? 'translateY(0)' : 'translateY(20px)',
          }}
        >
          <div
            className="p-6 md:p-8 rounded-2xl border border-[#22D46B]/30 bg-[#0C1022]"
            style={{
              boxShadow: '0 0 30px rgba(34,212,107,0.08), 0 0 60px rgba(34,212,107,0.04)',
            }}
          >
            {/* Success header */}
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-[#22D46B]/10 flex items-center justify-center">
                <svg className="w-5 h-5 text-[#22D46B]" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                </svg>
              </div>
              <div>
                <h4 className="font-display font-bold text-lg text-[#E8ECF4]">
                  Solución lista para implementar
                </h4>
                <p className="text-xs text-[#6B7A99] font-[Outfit,sans-serif]">
                  Proceso completado en 4 pasos
                </p>
              </div>
            </div>

            <p className="text-[#6B7A99] text-sm leading-relaxed mb-6 font-[Outfit,sans-serif]">
              Basado en tu necesidad, diseñamos una arquitectura personalizada con integración de
              inteligencia artificial. Tiempo estimado: 6-8 semanas con entregas parciales cada
              sprint.
            </p>

            {/* CTA button (btn-warm style: orange gradient) */}
            <a
              href="#contacto"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-white text-sm transition-all duration-300 hover:scale-[1.03] active:scale-[0.98] font-[Outfit,sans-serif]"
              style={{
                background: 'linear-gradient(135deg, #FF6B35, #FF8F65)',
                boxShadow: '0 4px 20px rgba(255,107,53,0.25)',
              }}
            >
              Cotizar este proyecto
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
