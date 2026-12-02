import React from 'react';

export interface SolutionBentoCardProps {
  title: string;
  description: string;
  badge?: string;
  bulletPoints?: string[];
  ctaText?: string;
  ctaHref?: string;
  icon?: React.ReactNode;
  theme?: 'dark' | 'light';
  className?: string;
}

export const SolutionBentoCard: React.FC<SolutionBentoCardProps> = ({
  title,
  description,
  badge,
  bulletPoints = [],
  ctaText = 'Ver tarifas',
  ctaHref = '/servicios/',
  icon,
  theme = 'dark',
  className = '',
}) => {
  const isLight = theme === 'light';
  return (
    <article className={`p-8 sm:p-10 rounded-3xl border transition-surface duration-300 flex flex-col justify-between group font-sans h-full ${
      isLight
        ? 'bg-surfaceLight border-borderLight hover:border-borderLightStrong shadow-card-light'
        : 'bg-slateSurface/80 border-slateBorder hover:border-pistachio/40 shadow-sm'
    } ${className}`}>
      <div>
        <div className="flex items-center justify-between mb-6">
          <div className={`w-12 h-12 rounded-xl border flex items-center justify-center group-hover:scale-105 transition-transform ${
            isLight
              ? 'bg-pistachio-tint border-borderLight text-inkLight'
              : 'bg-pistachio/10 border-pistachio/20 text-pistachio'
          }`}>
            {icon || (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
              </svg>
            )}
          </div>
          {badge && (
            <span className={`px-3 py-1 rounded-full text-sm font-mono font-semibold border ${
              isLight
                ? 'bg-pistachio-tint text-inkLight border-borderLight'
                : 'bg-slateCard text-pistachio border-slateBorder'
            }`}>
              {badge}
            </span>
          )}
        </div>

        <h3 className={`text-2xl sm:text-3xl font-display font-bold mb-4 transition-colors ${
          isLight ? 'text-inkLight' : 'text-white group-hover:text-pistachio'
        }`}>
          {title}
        </h3>

        <p className={`text-sm sm:text-base font-sans leading-relaxed mb-8 ${isLight ? 'text-mutedLight' : 'text-muted'}`}>
          {description}
        </p>

        {bulletPoints.length > 0 && (
          <ul className={`space-y-3 mb-10 text-sm font-sans ${isLight ? 'text-mutedLight' : 'text-white/80'}`}>
            {bulletPoints.map((point, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <span className={`w-1.5 h-1.5 rounded-full mt-2 shrink-0 ${isLight ? 'bg-status-success-light' : 'bg-pistachio'}`}></span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div>
        <a
          href={ctaHref}
          className={`inline-flex items-center justify-between w-full px-5 py-3.5 rounded-xl border font-display font-semibold text-sm transition-colors duration-200 group/btn focus-visible:outline-none focus-visible:ring-2 ${
            isLight
              ? 'bg-surfaceLightMuted hover:bg-charcoal text-inkLight hover:text-pistachio border-borderLightStrong hover:border-charcoal focus-visible:ring-charcoal/40'
              : 'bg-slateCard hover:bg-slateBorder/80 text-white hover:text-pistachio border-slateBorder hover:border-pistachio/50 focus-visible:ring-pistachio/60'
          }`}
        >
          <span>{ctaText}</span>
          <svg className={`w-4 h-4 transform group-hover/btn:translate-x-1 transition-transform ${isLight ? 'text-inkLight group-hover/btn:text-pistachio' : 'text-pistachio'}`} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </a>
      </div>
    </article>
  );
};
