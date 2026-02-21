import { gsap, ScrollTrigger, SplitText } from './gsap-init';

/** Staggered reveal for cards, grid items */
export function createStaggerReveal(selector: string, options?: {
  stagger?: number;
  y?: number;
  start?: string;
}) {
  const { stagger = 0.15, y = 60, start = 'top 85%' } = options || {};
  const elements = gsap.utils.toArray(selector);
  if (!elements.length) return;

  gsap.from(elements, {
    scrollTrigger: {
      trigger: elements[0] as Element,
      start,
      toggleActions: 'play none none none',
    },
    y,
    opacity: 0,
    duration: 0.8,
    stagger,
    ease: 'power3.out',
  });
}

/** Section header text split animation */
export function createHeaderReveal(selector: string) {
  const elements = document.querySelectorAll(selector);
  elements.forEach((el) => {
    const split = new SplitText(el, { type: 'chars,words' });
    gsap.from(split.chars, {
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
        toggleActions: 'play none none none',
      },
      y: 30,
      opacity: 0,
      rotateX: -40,
      stagger: 0.02,
      duration: 0.6,
      ease: 'power3.out',
    });
  });
}

/** Fade up reveal for simple elements */
export function createFadeUp(selector: string, options?: {
  y?: number;
  delay?: number;
  start?: string;
}) {
  const { y = 40, delay = 0, start = 'top 85%' } = options || {};
  const elements = gsap.utils.toArray(selector);

  elements.forEach((el) => {
    gsap.from(el as Element, {
      scrollTrigger: {
        trigger: el as Element,
        start,
        toggleActions: 'play none none none',
      },
      y,
      opacity: 0,
      duration: 0.8,
      delay,
      ease: 'power3.out',
    });
  });
}

/** Draw SVG border trace animation */
export function createDrawBorder(selector: string) {
  const elements = gsap.utils.toArray(selector);
  elements.forEach((el) => {
    gsap.from(el as Element, {
      scrollTrigger: {
        trigger: el as Element,
        start: 'top 80%',
        toggleActions: 'play none none none',
      },
      drawSVG: '0%',
      duration: 1,
      ease: 'power2.inOut',
    });
  });
}

/** Module loading effect for process steps */
export function createModuleLoad(selector: string) {
  const steps = gsap.utils.toArray(selector);

  steps.forEach((step, i) => {
    const el = step as HTMLElement;
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: el,
        start: 'top 80%',
        toggleActions: 'play none none none',
      },
    });

    tl.from(el, {
      scale: 0.95,
      opacity: 0,
      y: 30,
      duration: 0.6,
      ease: 'back.out(1.4)',
    });

    const numberEl = el.querySelector('.step-number');
    if (numberEl) {
      const targetNum = parseInt(numberEl.textContent || '0');
      tl.from(numberEl, {
        textContent: 0,
        duration: 0.5,
        snap: { textContent: 1 },
        ease: 'power1.out',
      }, '-=0.3');
    }

    const borderSvg = el.querySelector('.step-border');
    if (borderSvg) {
      tl.from(borderSvg, {
        drawSVG: '0%',
        duration: 0.8,
        ease: 'power2.inOut',
      }, '-=0.4');
    }
  });
}

/** Animated counter */
export function createCounter(selector: string) {
  const elements = gsap.utils.toArray(selector);
  elements.forEach((el) => {
    const htmlEl = el as HTMLElement;
    const target = parseInt(htmlEl.dataset.target || '0');

    gsap.from(htmlEl, {
      scrollTrigger: {
        trigger: htmlEl,
        start: 'top 85%',
        toggleActions: 'play none none none',
      },
      textContent: 0,
      duration: 2,
      snap: { textContent: 1 },
      ease: 'power1.out',
    });
  });
}
