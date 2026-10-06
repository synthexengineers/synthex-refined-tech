import React from 'react';

export interface BentoGridCardProps {
  title: string;
  description: string;
  icon?: React.ReactNode;
  className?: string;
}

export const BentoGridCard: React.FC<BentoGridCardProps> = ({
  title,
  description,
  icon,
  className = '',
}) => {
  return (
    <div className={`p-5 rounded-2xl bg-slateSurface-card border border-slateBorder hover:border-pistachio/40 transition-all flex flex-col gap-2 w-64 font-sans ${className}`}>
      <div className="w-7 h-7 rounded-lg bg-pistachio/10 border border-pistachio/20 flex items-center justify-center text-pistachio">
        {icon || (
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>
        )}
      </div>
      <h4 className="text-xs font-semibold text-white">{title}</h4>
      <p className="text-xs text-muted leading-relaxed">{description}</p>
    </div>
  );
};
