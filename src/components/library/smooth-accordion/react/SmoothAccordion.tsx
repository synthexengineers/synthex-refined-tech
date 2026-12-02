import React, { useState } from 'react';

export interface SmoothAccordionItem {
  id?: string;
  title: string;
  content: string;
  defaultOpen?: boolean;
}

export interface SmoothAccordionProps {
  items: SmoothAccordionItem[];
  allowMultiple?: boolean;
  theme?: 'dark' | 'light';
  className?: string;
}

export const SmoothAccordion: React.FC<SmoothAccordionProps> = ({
  items,
  allowMultiple = true,
  theme = 'dark',
  className = '',
}) => {
  const isLight = theme === 'light';
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false);

  const [openIndices, setOpenIndices] = useState<number[]>(() =>
    items.reduce<number[]>((acc, item, idx) => (item.defaultOpen ? [...acc, idx] : acc), []),
  );

  const toggleIndex = (idx: number) => {
    setOpenIndices((prev) => {
      const isOpen = prev.includes(idx);
      if (isOpen) return prev.filter((i) => i !== idx);
      return allowMultiple ? [...prev, idx] : [idx];
    });
  };

  return (
    <div className={`space-y-3.5 font-sans ${className}`}>
      {items.map((item, idx) => {
        const isOpen = openIndices.includes(idx);
        return (
          <div
            key={item.id ?? idx}
            className={`rounded-2xl border transition-colors duration-200 overflow-hidden text-left ${
              isLight
                ? 'bg-surfaceLight border-borderLight hover:border-borderLightStrong shadow-card-light'
                : 'bg-slateSurface/70 border-slateBorder hover:border-pistachio/30'
            }`}
          >
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => toggleIndex(idx)}
              className={`w-full p-5 sm:p-6 flex items-center justify-between gap-4 cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 text-left ${
                isLight ? 'focus-visible:ring-pistachio-ink/40' : 'focus-visible:ring-pistachio/60'
              }`}
            >
              <span
                className={`text-base sm:text-lg font-display font-bold transition-colors ${
                  isLight
                    ? isOpen
                      ? 'text-pistachio-ink'
                      : 'text-inkLight'
                    : isOpen
                      ? 'text-pistachio'
                      : 'text-white'
                }`}
              >
                {item.title}
              </span>
              <span
                className={`w-8 h-8 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                  isLight
                    ? isOpen
                      ? 'bg-pistachio-tint border-borderLightStrong'
                      : 'bg-canvasLight border-borderLight'
                    : isOpen
                      ? 'bg-pistachio/15 border-pistachio/30'
                      : 'bg-charcoal border-slateBorder'
                }`}
              >
                <svg
                  className={`w-4 h-4 ${
                    prefersReducedMotion ? '' : 'transition-transform duration-300 ease-out '
                  }motion-reduce:transition-none ${
                    isLight
                      ? isOpen
                        ? 'text-pistachio-ink rotate-180'
                        : 'text-mutedLight'
                      : isOpen
                        ? 'text-pistachio rotate-180'
                        : 'text-muted'
                  }`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </span>
            </button>

            {isOpen && (
              <div
                className={`px-5 sm:px-6 pb-5 sm:pb-6 pt-3 text-sm sm:text-base font-sans leading-relaxed border-t ${
                  isLight ? 'text-mutedLight border-borderLight' : 'text-white/80 border-slateBorder/50'
                }`}
              >
                <p>{item.content}</p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
