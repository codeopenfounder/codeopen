import { gsap, SplitText } from './gsap-init';

/** Hero title entrance with character reveal */
export function heroTitleReveal(selector: string, delay = 0.4) {
  const el = document.querySelector(selector);
  if (!el) return;

  const split = new SplitText(el, { type: 'chars,words,lines' });

  gsap.from(split.chars, {
    y: 40,
    opacity: 0,
    rotateX: -60,
    stagger: 0.02,
    duration: 0.7,
    delay,
    ease: 'power3.out',
  });

  return split;
}

/** Subtitle fade up */
export function subtitleReveal(selector: string, delay = 0.8) {
  const el = document.querySelector(selector);
  if (!el) return;

  gsap.from(el, {
    y: 30,
    opacity: 0,
    duration: 0.8,
    delay,
    ease: 'power3.out',
  });
}

/** Badge slide down */
export function badgeReveal(selector: string, delay = 0.2) {
  const el = document.querySelector(selector);
  if (!el) return;

  gsap.from(el, {
    y: -20,
    opacity: 0,
    duration: 0.6,
    delay,
    ease: 'power3.out',
  });
}

/** CTA buttons slide up with stagger */
export function ctaReveal(selector: string, delay = 1.0) {
  const elements = gsap.utils.toArray(selector);
  if (!elements.length) return;

  gsap.from(elements, {
    y: 30,
    opacity: 0,
    duration: 0.6,
    delay,
    stagger: 0.1,
    ease: 'power3.out',
  });
}

/** Typing effect for AI section */
export function typeText(el: HTMLElement, text: string, speed = 30): Promise<void> {
  return new Promise((resolve) => {
    let i = 0;
    el.textContent = '';
    const interval = setInterval(() => {
      if (i < text.length) {
        el.textContent += text[i];
        i++;
      } else {
        clearInterval(interval);
        resolve();
      }
    }, speed);
  });
}
