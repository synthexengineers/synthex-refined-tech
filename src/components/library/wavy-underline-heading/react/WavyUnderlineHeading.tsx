import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';

export interface WavyUnderlineHeadingProps {
  prefixText?: string;
  highlightText?: string;
  strokeColor?: string;
  theme?: 'dark' | 'light';
  className?: string;
  showReload?: boolean;
}

export const WavyUnderlineHeading: React.FC<WavyUnderlineHeadingProps> = ({
  prefixText = 'Ingeniería con',
  highlightText = 'total transparencia.',
  strokeColor,
  theme = 'dark',
  className = '',
  showReload = true,
}) => {
  const isLight = theme === 'light';
  const resolvedStroke = strokeColor ?? (isLight ? '#111111' : '#E0F9B5');
  const pathRef = useRef<SVGPathElement>(null);

  const triggerAnimation = () => {
    if (!pathRef.current) return;
    let length = 320;
    try {
      length = Math.ceil(pathRef.current.getTotalLength()) + 20;
    } catch {
      length = 320;
    }

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false);

    if (prefersReducedMotion) {
      gsap.set(pathRef.current, { strokeDasharray: length, strokeDashoffset: 0, opacity: 1 });
      return;
    }

    gsap.fromTo(
      pathRef.current,
      {
        strokeDasharray: length,
        strokeDashoffset: length,
        opacity: 1,
      },
      {
        strokeDashoffset: 0,
        duration: 0.8,
        ease: 'power2.inOut',
        autoRound: false,
        overwrite: 'auto',
      }
    );
  };

  useEffect(() => {
    triggerAnimation();
  }, []);

  return (
    <div className={`w-full flex flex-col items-center justify-center gap-3 p-4 border rounded-xl font-display text-center ${
      isLight ? 'bg-canvasLight border-borderLight' : 'bg-charcoal border-slateBorder'
    } ${className}`}>
      <h2 className={`text-xl sm:text-2xl md:text-3xl font-bold tracking-tight leading-snug ${isLight ? 'text-inkLight' : 'text-white'}`}>
        {prefixText && <span>{prefixText} </span>}
        <span className={`relative inline-block ${isLight ? 'text-inkLight' : 'text-pistachio'}`}>
          <span className="relative z-10">{highlightText}</span>
          <svg
            className="absolute left-0 -bottom-2 w-full h-3 overflow-visible pointer-events-none"
            viewBox="0 0 300 16"
            preserveAspectRatio="none"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              ref={pathRef}
              d="M2 10 Q 35 2, 75 9 T 150 9 T 225 9 T 298 9"
              stroke={resolvedStroke}
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>
        </span>
      </h2>

      {showReload && (
        <button
          type="button"
          onClick={triggerAnimation}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-mono transition-colors cursor-pointer mt-2 focus-visible:outline-none focus-visible:ring-2 ${
            isLight
              ? 'bg-surfaceLight hover:bg-surfaceLightMuted text-inkLight border-borderLight focus-visible:ring-charcoal/40'
              : 'bg-slateSurface hover:bg-slateBorder text-white border-slateBorder focus-visible:ring-pistachio/60'
          }`}
        >
          <svg className={`w-3.5 h-3.5 ${isLight ? 'text-inkLight' : 'text-pistachio'}`} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          <span>Recargar animación</span>
        </button>
      )}
    </div>
  );
};

export default WavyUnderlineHeading;
