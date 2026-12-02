import gsap from 'gsap';

export interface FooterBounceOptions {
  triggerElement?: string;
  targetPathId?: string;
}

export function initFooterBounce(options: FooterBounceOptions = {}) {
  const pathId = options.targetPathId || 'bouncy-path';
  const bouncyPath = document.getElementById(pathId);
  if (!bouncyPath) return;

  const rest = 'M 0,160 Q 720,160 1440,160 L 1440,320 L 0,320 Z';
  const down = 'M 0,160 Q 720,310 1440,160 L 1440,320 L 0,320 Z';

  if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
    bouncyPath.setAttribute('d', rest);
    return null;
  }

  return gsap.fromTo(
    bouncyPath,
    { attr: { d: down } },
    {
      duration: 2.2,
      attr: { d: rest },
      ease: 'elastic.out(1.8, 0.22)',
      overwrite: 'auto',
    }
  );
}
