import React from 'react';

export interface BentoGridCardProps {
  title: string;
  description: string;
  icon?: React.ReactNode;
  theme?: 'dark' | 'light';
  className?: string;
}

export const BentoGridCard: React.FC<BentoGridCardProps> = ({
  title,
  description,
  icon,
  theme = 'dark',
  className = '',
}) => {
  const isLight = theme === 'light';
  const cardClass = isLight
    ? 'bg-surfaceLight border-borderLight hover:border-borderLightStrong shadow-card-light'
    : 'bg-slateSurface-card border-slateBorder hover:border-pistachio/40';
  const iconBoxClass = isLight
    ? 'bg-pistachio-tint border-borderLightStrong text-pistachio-ink'
    : 'bg-pistachio/10 border-pistachio/20 text-pistachio';

  return (
    <div className={`p-5 rounded-2xl border transition-colors duration-base flex flex-col gap-2.5 w-full min-w-0 font-sans ${cardClass} ${className}`}>
      <div className={`w-8 h-8 rounded-lg border flex items-center justify-center shrink-0 ${iconBoxClass}`}>
        {icon || (
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
        )}
      </div>
      <h4 className={`text-sm font-semibold ${isLight ? 'text-inkLight' : 'text-white'}`}>{title}</h4>
      <p className={`text-xs leading-relaxed ${isLight ? 'text-mutedLight' : 'text-muted'}`}>{description}</p>
    </div>
  );
};
