import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { MorphSVGPlugin } from 'gsap/MorphSVGPlugin';

export interface PreloaderProps {
  onFinish?: () => void;
  className?: string;
}

export const Preloader: React.FC<PreloaderProps> = ({ onFinish, className = '' }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  const initialPaths = [
    'M 18 50 L 44 32 L 44 68 Z',
    'M 54 30 L 63 30 L 63 70 L 54 70 Z',
    'M 96 50 L 70 68 L 70 32 Z',
    'M 135 34 A 16 16 0 1 0 135 66 A 16 16 0 1 0 135 34 Z',
    'M 152 40 L 180 40 L 166 75 Z',
    'M 183 41 L 209 41 L 209 67 L 183 67 Z',
    'M 215 31 L 229 31 L 229 68 L 215 68 Z',
    'M 235 29 L 261 29 L 261 68 L 235 68 Z',
    'M 278 41 A 14 14 0 1 0 278 69 A 14 14 0 1 0 278 41 Z',
    'M 308 41 L 322 55 L 308 69 L 294 55 Z',
  ];

  const targets = [
    '#st-target-bracket-left',
    '#st-target-slash',
    '#st-target-bracket-right',
    '#st-target-char-s',
    '#st-target-char-y',
    '#st-target-char-n',
    '#st-target-char-t',
    '#st-target-char-h',
    '#st-target-char-e',
    '#st-target-char-x',
  ];

  const restart = () => {
    const el = containerRef.current;
    if (!el) return;

    if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      targets.forEach((targetSelector, i) => {
        const shape = el.querySelector(`.st-shape-${i}`);
        const targetD = el.querySelector(targetSelector)?.getAttribute('d');
        if (shape && targetD) {
          shape.setAttribute('d', targetD);
        }
      });
      const group = el.querySelector('.st-morph-group') as HTMLElement | null;
      if (group) {
        group.style.opacity = '1';
      }
      onFinish?.();
      return;
    }

    try {
      gsap.registerPlugin(MorphSVGPlugin);
    } catch {
      // plugin may already be registered
    }

    initialPaths.forEach((path, i) => {
      const shape = el.querySelector(`.st-shape-${i}`);
      if (shape) {
        shape.setAttribute('d', path);
      }
    });

    const group = el.querySelector('.st-morph-group');
    const tl = gsap.timeline({
      onComplete: () => onFinish?.(),
      overwrite: 'auto',
    });

    tl.fromTo(group, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: 'power2.out' });

    targets.forEach((targetSelector, i) => {
      tl.to(
        el.querySelector(`.st-shape-${i}`),
        {
          morphSVG: targetSelector,
          duration: 0.85,
          ease: 'power2.inOut',
        },
        0.15 + i * 0.035
      );
    });
  };

  useEffect(() => {
    restart();
  }, []);

  return (
    <div
      ref={containerRef}
      className={`p-6 bg-charcoal border border-slateBorder rounded-xl flex flex-col items-center justify-center gap-4 w-full ${className}`}
    >
      <svg viewBox="0 0 350 100" className="w-full max-w-preloader-sm overflow-visible select-none" aria-hidden="true">
        <defs>
          <path id="st-target-bracket-left" d="M 40 29 L 18 50 L 40 71 L 44.5 66.5 L 27 50 L 44.5 33.5 Z" />
          <path id="st-target-slash" d="M 50.5 70 L 64.5 30 L 68.5 31.5 L 54.5 71.5 Z" />
          <path id="st-target-bracket-right" d="M 74 29 L 96 50 L 74 71 L 69.5 66.5 L 87 50 L 69.5 33.5 Z" />
          <path
            id="st-target-char-s"
            d="M135.12 68.59L135.12 68.59Q130.42 68.59 127.02 67.08Q123.62 65.57 120.86 62.38L120.86 62.38L126.37 56.93Q128.21 59.09 130.42 60.22Q132.64 61.36 135.66 61.36L135.66 61.36Q138.36 61.36 139.84 60.39Q141.33 59.41 141.33 57.69L141.33 57.69Q141.33 55.90 140.03 54.82Q138.74 53.74 136.71 53.02Q134.69 52.29 132.39 51.45Q130.10 50.61 128.05 49.34Q125.99 48.07 124.72 45.97Q123.46 43.86 123.46 40.51L123.46 40.51Q123.46 37.00 125.16 34.49Q126.86 31.98 129.88 30.63Q132.91 29.28 136.85 29.28L136.85 29.28Q140.84 29.28 144.16 30.71Q147.49 32.14 149.65 34.52L149.65 34.52L144.14 39.97Q142.41 38.19 140.66 37.33Q138.90 36.46 136.69 36.46L136.69 36.46Q134.42 36.46 133.15 37.30Q131.88 38.14 131.88 39.70L131.88 39.70Q131.88 41.38 133.15 42.35Q134.42 43.32 136.47 44.05Q138.52 44.78 140.82 45.62Q143.11 46.45 145.14 47.78Q147.16 49.10 148.46 51.29Q149.75 53.47 149.75 56.93L149.75 56.93Q149.75 62.44 145.87 65.52Q141.98 68.59 135.12 68.59Z"
          />
          <path id="st-target-char-y" d="M164.23 79.07L155.75 79.07L161.69 66.22L151.70 41.76L160.61 41.76L165.85 57.74L171.19 41.76L180.10 41.76L168.87 68.11L164.23 79.07Z" />
          <path
            id="st-target-char-n"
            d="M191.50 68L183.23 68L183.23 41.76L191.50 41.76L191.50 43.86Q194.41 41.22 198.84 41.22L198.84 41.22Q201.70 41.22 203.97 42.59Q206.24 43.97 207.53 46.24Q208.83 48.51 208.83 51.21L208.83 51.21L208.83 68L200.57 68L200.57 53.04Q200.57 50.99 199.30 49.72Q198.03 48.45 196.09 48.45L196.09 48.45Q194.09 48.45 192.79 49.72Q191.50 50.99 191.50 53.04L191.50 53.04L191.50 68Z"
          />
          <path
            id="st-target-char-t"
            d="M226.11 68L217.85 68L217.85 48.78L211.91 48.78L211.91 41.76L217.85 41.76L217.85 30.90L226.11 30.90L226.11 41.76L232.05 41.76L232.05 48.78L226.11 48.78L226.11 68Z"
          />
          <path
            id="st-target-char-h"
            d="M243.93 68L235.67 68L235.67 28.80L243.93 28.80L243.93 43.70Q246.74 41.22 251.00 41.22L251.00 41.22Q254.03 41.22 256.35 42.48Q258.67 43.75 259.97 46.02Q261.26 48.29 261.26 51.21L261.26 51.21L261.26 68L253.00 68L253.00 53.04Q253.00 50.99 251.73 49.72Q250.46 48.45 248.52 48.45L248.52 48.45Q246.52 48.45 245.23 49.72Q243.93 50.99 243.93 53.04L243.93 53.04L243.93 68Z"
          />
          <path
            id="st-target-char-e"
            d="M279.52 68.59L279.52 68.59Q275.25 68.59 271.93 66.84Q268.61 65.08 266.72 61.98Q264.83 58.87 264.83 54.88L264.83 54.88Q264.83 50.94 266.69 47.86Q268.55 44.78 271.74 42.97Q274.93 41.16 278.92 41.16L278.92 41.16Q282.76 41.16 285.75 42.86Q288.75 44.56 290.45 47.51Q292.15 50.45 292.15 54.28L292.15 54.28Q292.15 55.74 291.77 57.58L291.77 57.58L272.98 57.63Q273.63 59.85 275.30 61.03Q276.98 62.22 279.46 62.22L279.46 62.22Q283.40 62.22 285.73 59.52L285.73 59.52L290.26 64.06Q288.32 66.33 285.56 67.46Q282.81 68.59 279.52 68.59ZM278.98 47.48L278.98 47.48Q276.71 47.48 275.14 48.67Q273.58 49.86 272.98 51.96L272.98 51.96L284.43 51.91Q283.40 47.48 278.98 47.48Z"
          />
          <path id="st-target-char-x" d="M302.52 68L293.50 68L302.90 54.61L293.99 41.76L303.65 41.76L308.03 48.88L312.46 41.76L321.42 41.76L312.67 54.45L321.96 68L312.40 68L307.54 60.17L302.52 68Z" />
        </defs>

        <g className="st-morph-group">
          <path className="st-shape-0" d="M 18 50 L 44 32 L 44 68 Z" fill="#E0F9B5" />
          <path className="st-shape-1" d="M 54 30 L 63 30 L 63 70 L 54 70 Z" fill="#E0F9B5" />
          <path className="st-shape-2" d="M 96 50 L 70 68 L 70 32 Z" fill="#E0F9B5" />
          <path className="st-shape-3" d="M 135 34 A 16 16 0 1 0 135 66 A 16 16 0 1 0 135 34 Z" fill="#FFFFFF" />
          <path className="st-shape-4" d="M 152 40 L 180 40 L 166 75 Z" fill="#FFFFFF" />
          <path className="st-shape-5" d="M 183 41 L 209 41 L 209 67 L 183 67 Z" fill="#FFFFFF" />
          <path className="st-shape-6" d="M 215 31 L 229 31 L 229 68 L 215 68 Z" fill="#FFFFFF" />
          <path className="st-shape-7" d="M 235 29 L 261 29 L 261 68 L 235 68 Z" fill="#FFFFFF" />
          <path className="st-shape-8" d="M 278 41 A 14 14 0 1 0 278 69 A 14 14 0 1 0 278 41 Z" fill="#FFFFFF" />
          <path className="st-shape-9" d="M 308 41 L 322 55 L 308 69 L 294 55 Z" fill="#FFFFFF" />
        </g>
      </svg>
      <button
        type="button"
        onClick={restart}
        className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-slateSurface hover:bg-slateBorder text-white border border-slateBorder hover:border-pistachio/50 text-xs font-mono transition-colors cursor-pointer shadow-sm active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pistachio/60"
      >
        <svg className="w-3.5 h-3.5 text-pistachio" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
        </svg>
        <span>Recargar animación</span>
      </button>
    </div>
  );
};

export default Preloader;
