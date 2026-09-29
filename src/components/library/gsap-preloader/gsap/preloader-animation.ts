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

  const tl = gsap.timeline({
    onComplete: options.onComplete,
    overwrite: 'auto',
  });

  const group = root.querySelector(options.groupSelector || '#preloader-morph-group');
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
