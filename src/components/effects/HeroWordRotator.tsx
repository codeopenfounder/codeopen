import { useState, useEffect, useRef, useCallback } from 'react';

const words = [
  'Plataformas Web',
  'Apps Móviles',
  'Automatización IA',
  'Software a Medida',
];

const colors = [
  'from-[#00E5FF] to-[#7C5CFC]',
  'from-[#7C5CFC] to-[#FF6B35]',
  'from-[#22D46B] to-[#00E5FF]',
  'from-[#FF6B35] to-[#00E5FF]',
];

export default function HeroWordRotator() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const wordRef = useRef<HTMLSpanElement>(null);

  const animateWord = useCallback(async () => {
    if (!wordRef.current) return;

    setIsAnimating(true);

    // Fade out + slide up
    wordRef.current.style.transition = 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)';
    wordRef.current.style.opacity = '0';
    wordRef.current.style.transform = 'translateY(-16px)';

    await new Promise((r) => setTimeout(r, 400));

    // Change word
    setCurrentIndex((prev) => (prev + 1) % words.length);

    // Reset position below
    wordRef.current.style.transition = 'none';
    wordRef.current.style.transform = 'translateY(16px)';

    // Force reflow
    void wordRef.current.offsetHeight;

    // Fade in + slide up to center
    wordRef.current.style.transition = 'all 0.5s cubic-bezier(0.16, 1, 0.3, 1)';
    wordRef.current.style.opacity = '1';
    wordRef.current.style.transform = 'translateY(0)';

    await new Promise((r) => setTimeout(r, 500));
    setIsAnimating(false);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      if (!isAnimating) animateWord();
    }, 3000);
    return () => clearInterval(interval);
  }, [isAnimating, animateWord]);

  return (
    <span className="inline-block relative">
      <span
        ref={wordRef}
        className={`inline-block bg-gradient-to-r ${colors[currentIndex]} bg-clip-text text-transparent font-bold`}
        style={{ willChange: 'transform, opacity' }}
      >
        {words[currentIndex]}
      </span>
      {/* Subtle glow behind the word */}
      <span
        className="absolute inset-0 blur-2xl opacity-20 pointer-events-none"
        style={{
          background: currentIndex % 2 === 0
            ? 'linear-gradient(135deg, #00E5FF, #7C5CFC)'
            : 'linear-gradient(135deg, #7C5CFC, #FF6B35)',
        }}
      />
    </span>
  );
}
