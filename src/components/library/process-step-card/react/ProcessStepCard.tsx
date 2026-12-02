import React from 'react';

export interface ProcessStepCardProps {
  stepNumber?: string;
  title: string;
  description: string;
  badge?: string;
  icon?: React.ReactNode;
  theme?: 'dark' | 'light';
  className?: string;
}

export const ProcessStepCard: React.FC<ProcessStepCardProps> = ({
  stepNumber = '01',
  title,
  description,
  badge,
  icon,
  theme = 'dark',
  className = '',
}) => {
  const isLight = theme === 'light';
  return (
    <article className={`p-8 rounded-3xl border transition-surface duration-300 flex flex-col justify-between group font-sans h-full ${
      isLight
        ? 'bg-surfaceLight border-borderLight hover:border-borderLightStrong shadow-card-light'
        : 'bg-slateSurface/80 border-slateBorder hover:border-pistachio/40 shadow-sm'
    } ${className}`}>
      <div>
        <div className="flex items-center justify-between mb-6">
          <span className={`text-2xl sm:text-3xl font-mono font-bold tracking-tight ${isLight ? 'text-inkLight' : 'text-pistachio'}`}>
            {stepNumber}
          </span>
          <div className={`w-8 h-8 rounded-lg border flex items-center justify-center ${
            isLight
              ? 'bg-pistachio-tint border-borderLight text-inkLight'
              : 'bg-pistachio/10 border-pistachio/20 text-pistachio'
          }`}>
            {icon || (
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
              </svg>
            )}
          </div>
        </div>

        <h3 className={`text-xl font-display font-bold mb-3 transition-colors ${
          isLight ? 'text-inkLight' : 'text-white group-hover:text-pistachio'
        }`}>
          {title}
        </h3>

        <p className={`text-sm font-sans leading-relaxed ${isLight ? 'text-mutedLight' : 'text-muted'}`}>
          {description}
        </p>
      </div>

      {badge && (
        <div className={`mt-8 pt-4 border-t ${isLight ? 'border-borderLight' : 'border-slateBorder/50'}`}>
          <span className={isLight
            ? 'inline-flex px-3 py-1 rounded-full bg-pistachio-tint border border-borderLight text-inkLight text-xs font-mono font-semibold'
            : 'text-sm font-mono text-muted'
          }>
            {badge}
          </span>
        </div>
      )}
    </article>
  );
};
