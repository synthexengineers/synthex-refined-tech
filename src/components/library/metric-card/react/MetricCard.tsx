import React from 'react';

export interface MetricCardProps {
  label: string;
  value: string;
  trend?: string;
  className?: string;
}

export const MetricCard: React.FC<MetricCardProps> = ({
  label,
  value,
  trend,
  className = '',
}) => {
  return (
    <div className={`p-4 rounded-xl bg-slateSurface border border-slateBorder flex flex-col gap-1 w-56 font-sans ${className}`}>
      <span className="text-xs text-muted uppercase font-mono tracking-wider">{label}</span>
      <span className="text-2xl font-bold text-white font-mono">{value}</span>
      {trend && <span className="text-xs text-pistachio font-mono">↑ {trend}</span>}
    </div>
  );
};
