import React from 'react';

export interface BadgeStatusProps {
  label: string;
  status?: 'success' | 'warning' | 'error' | 'neutral';
  className?: string;
}

export const BadgeStatus: React.FC<BadgeStatusProps> = ({
  label,
  status = 'success',
  className = '',
}) => {
  const dotColor = {
    success: 'bg-[#E0F9B5]',
    warning: 'bg-[#F59E0B]',
    error: 'bg-[#EF4444]',
    neutral: 'bg-[#8E8E93]',
  }[status];

  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-mono bg-[#1E1E1E] text-[#E0F9B5] border border-[#2A2A2A] ${className}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${dotColor}`}></span>
      {label}
    </span>
  );
};
