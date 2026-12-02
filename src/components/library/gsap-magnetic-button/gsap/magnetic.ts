import gsap from 'gsap';

export interface MagneticOptions {
  strength?: number;
}

export function initMagneticElement(element: HTMLElement, options: MagneticOptions = {}) {
  if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
    return () => {};
  }

  const strength = options.strength || 0.35;
  const xTo = gsap.quickTo(element, 'x', { duration: 0.3, ease: 'power2.out' });
  const yTo = gsap.quickTo(element, 'y', { duration: 0.3, ease: 'power2.out' });

  const handleMouseMove = (e: MouseEvent) => {
    const { clientX, clientY } = e;
    const { left, top, width, height } = element.getBoundingClientRect();
    const x = (clientX - (left + width / 2)) * strength;
    const y = (clientY - (top + height / 2)) * strength;
    xTo(x);
    yTo(y);
  };

  const handleMouseLeave = () => {
    xTo(0);
    yTo(0);
  };

  element.addEventListener('mousemove', handleMouseMove);
  element.addEventListener('mouseleave', handleMouseLeave);

  return () => {
    element.removeEventListener('mousemove', handleMouseMove);
    element.removeEventListener('mouseleave', handleMouseLeave);
  };
}
