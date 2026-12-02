import gsap from 'gsap';
import { MorphSVGPlugin } from 'gsap/MorphSVGPlugin';

gsap.registerPlugin(MorphSVGPlugin);

export interface PreloaderAnimationOptions {
  onComplete?: () => void;
  groupSelector?: string;
}

export function initSynthexPreloader(container: HTMLElement | string, options: PreloaderAnimationOptions = {}) {
  const root = typeof container === 'string' ? document.querySelector(container) : container;
  if (!root) return null;

  const targets = [
    '#target-bracket-left',
    '#target-slash',
    '#target-bracket-right',
    '#target-char-s',
    '#target-char-y',
    '#target-char-n',
    '#target-char-t',
    '#target-char-h',
    '#target-char-e',
    '#target-char-x',
  ];

  const group = root.querySelector(options.groupSelector || '#preloader-morph-group') as HTMLElement | null;

  if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
    targets.forEach((targetSelector, index) => {
      const shape = root.querySelector(`#morph-shape-${index}`);
      const targetD = root.querySelector(targetSelector)?.getAttribute('d');
      if (shape && targetD) {
        shape.setAttribute('d', targetD);
      }
    });
    if (group) {
      group.style.opacity = '1';
    }
    options.onComplete?.();
    return null;
  }

  const tl = gsap.timeline({
    onComplete: options.onComplete,
    overwrite: 'auto',
  });

  if (group) {
    tl.to(group, { opacity: 1, duration: 0.35, ease: 'power2.out' });
  }

  targets.forEach((targetSelector, index) => {
    const shape = root.querySelector(`#morph-shape-${index}`);
    if (shape) {
      tl.to(
        shape,
        {
          morphSVG: targetSelector,
          duration: 0.85,
          ease: 'power2.inOut',
        },
        0.2 + index * 0.035
      );
    }
  });

  return tl;
}
