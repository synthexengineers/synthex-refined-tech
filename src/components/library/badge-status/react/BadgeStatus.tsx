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
    success: 'bg-pistachio',
    warning: 'bg-amber-500',
    error: 'bg-red-500',
    neutral: 'bg-muted',
  }[status];

  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-mono bg-slateSurface text-pistachio border border-slateBorder ${className}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${dotColor}`}></span>
      {label}
    </span>
  );
};
