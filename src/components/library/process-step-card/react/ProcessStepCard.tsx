import React from 'react';

export interface ProcessStepCardProps {
  stepNumber?: string;
  title: string;
  description: string;
  badge?: string;
  icon?: React.ReactNode;
  className?: string;
}

export const ProcessStepCard: React.FC<ProcessStepCardProps> = ({
  stepNumber = '01',
  title,
  description,
  badge,
  icon,
  className = '',
}) => {
  return (
    <article className={`p-8 rounded-3xl bg-slateSurface/80 border border-slateBorder hover:border-pistachio/40 transition-colors transition-shadow duration-300 flex flex-col justify-between group shadow-sm font-sans h-full ${className}`}>
      <div>
        <div className="flex items-center justify-between mb-6">
          <span className="text-2xl sm:text-3xl font-mono font-bold text-pistachio tracking-tight">
            {stepNumber}
          </span>
          <div className="w-8 h-8 rounded-lg bg-pistachio/10 border border-pistachio/20 flex items-center justify-center text-pistachio">
            {icon || (
              <svg className="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
              </svg>
            )}
          </div>
        </div>

        <h3 className="text-xl font-display font-bold text-white mb-3 group-hover:text-pistachio transition-colors">
          {title}
        </h3>

        <p className="text-sm text-muted font-sans leading-relaxed">
          {description}
        </p>
      </div>

      {badge && (
        <div className="mt-8 pt-4 border-t border-slateBorder/50 text-sm font-mono text-muted">
          {badge}
        </div>
      )}
    </article>
  );
};
