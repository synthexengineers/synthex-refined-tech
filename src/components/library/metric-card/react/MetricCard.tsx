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
    <div className={`p-4 rounded-xl bg-[#1E1E1E] border border-[#2A2A2A] flex flex-col gap-1 w-56 font-sans ${className}`}>
      <span className="text-[10px] text-[#8E8E93] uppercase font-mono tracking-wider">{label}</span>
      <span className="text-2xl font-bold text-white font-mono">{value}</span>
      {trend && <span className="text-[11px] text-[#E0F9B5] font-mono">↑ {trend}</span>}
    </div>
  );
};
