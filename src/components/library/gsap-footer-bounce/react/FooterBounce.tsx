import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';

export interface FooterBounceProps {
  color?: string;
  className?: string;
}

export const FooterBounce: React.FC<FooterBounceProps> = ({
  color = '#E0F9B5',
  className = '',
}) => {
  const pathRef = useRef<SVGPathElement>(null);

  const triggerBounce = () => {
    if (!pathRef.current) return;
    if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      pathRef.current.setAttribute('d', 'M 0,160 Q 720,160 1440,160 L 1440,320 L 0,320 Z');
      return;
    }
    gsap.fromTo(
      pathRef.current,
      { attr: { d: 'M 0,160 Q 720,310 1440,160 L 1440,320 L 0,320 Z' } },
      {
        duration: 2.2,
        attr: { d: 'M 0,160 Q 720,160 1440,160 L 1440,320 L 0,320 Z' },
        ease: 'elastic.out(1.8, 0.22)',
        overwrite: 'auto',
      }
    );
  };

  useEffect(() => {
    triggerBounce();
  }, []);

  return (
    <div
      className={`relative w-full overflow-hidden bg-charcoal border border-slateBorder rounded-xl p-4 flex flex-col items-center justify-center gap-3 ${className}`}
    >
      <svg className="w-full h-16" viewBox="0 0 1440 320" preserveAspectRatio="none" aria-hidden="true">
        <path
          ref={pathRef}
          fill={color}
          d="M 0,160 Q 720,160 1440,160 L 1440,320 L 0,320 Z"
        />
      </svg>
      <button
        type="button"
        onClick={triggerBounce}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slateSurface hover:bg-slateBorder text-white border border-slateBorder text-xs font-mono transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pistachio/60"
      >
        <svg className="w-3.5 h-3.5 text-pistachio" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
          />
        </svg>
        <span>Recargar animación</span>
      </button>
    </div>
  );
};

export default FooterBounce;
