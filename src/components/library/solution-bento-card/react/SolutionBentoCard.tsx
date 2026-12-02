import React from 'react';

export interface SolutionBentoCardProps {
  title: string;
  description: string;
  badge?: string;
  bulletPoints?: string[];
  ctaText?: string;
  ctaHref?: string;
  icon?: React.ReactNode;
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
  className = '',
}) => {
  return (
    <article className={`p-8 sm:p-10 rounded-3xl bg-slateSurface/80 border border-slateBorder hover:border-pistachio/40 transition-surface duration-300 flex flex-col justify-between group shadow-sm font-sans h-full ${className}`}>
      <div>
        <div className="flex items-center justify-between mb-6">
          <div className="w-12 h-12 rounded-xl bg-pistachio/10 border border-pistachio/20 flex items-center justify-center text-pistachio group-hover:scale-105 transition-transform">
            {icon || (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
              </svg>
            )}
          </div>
          {badge && (
            <span className="px-3 py-1 rounded-full bg-slateCard text-pistachio text-sm font-mono font-semibold border border-slateBorder">
              {badge}
            </span>
          )}
        </div>

        <h3 className="text-2xl sm:text-3xl font-display font-bold text-white mb-4 group-hover:text-pistachio transition-colors">
          {title}
        </h3>

        <p className="text-sm sm:text-base text-muted font-sans leading-relaxed mb-8">
          {description}
        </p>

        {bulletPoints.length > 0 && (
          <ul className="space-y-3 mb-10 text-sm font-sans text-white/80">
            {bulletPoints.map((point, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-pistachio mt-2 shrink-0"></span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div>
        <a
          href={ctaHref}
          className="inline-flex items-center justify-between w-full px-5 py-3.5 rounded-xl bg-slateCard hover:bg-slateBorder/80 text-white hover:text-pistachio border border-slateBorder hover:border-pistachio/50 font-display font-semibold text-sm transition-colors duration-200 group/btn focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pistachio/60"
        >
          <span>{ctaText}</span>
          <svg className="w-4 h-4 text-pistachio transform group-hover/btn:translate-x-1 transition-transform" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </a>
      </div>
    </article>
  );
};
