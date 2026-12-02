import React from 'react';

export interface MetricCardProps {
  label: string;
  value: string;
  trend?: string;
  theme?: 'dark' | 'light';
  className?: string;
}

export const MetricCard: React.FC<MetricCardProps> = ({
  label,
  value,
  trend,
  theme = 'dark',
  className = '',
}) => {
  const isLight = theme === 'light';
  const cardClass = isLight
    ? 'bg-surfaceLight border-borderLight shadow-card-light'
    : 'bg-slateSurface border-slateBorder';

  return (
    <div className={`p-4 rounded-xl border flex flex-col gap-1 w-full min-w-0 font-sans ${cardClass} ${className}`}>
      <span className={`text-xs uppercase font-mono tracking-wider ${isLight ? 'text-mutedLight' : 'text-muted'}`}>{label}</span>
      <span className={`text-2xl font-bold font-mono tabular-nums ${isLight ? 'text-inkLight' : 'text-white'}`}>{value}</span>
      {trend && (
        <span className={`text-xs font-mono ${isLight ? 'text-pistachio-ink' : 'text-pistachio'}`}>↑ {trend}</span>
      )}
    </div>
  );
};
