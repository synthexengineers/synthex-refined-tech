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
    warning: 'bg-gold',
    error: 'bg-red-400',
    neutral: 'bg-muted',
  }[status];

  const textColor = {
    success: 'text-pistachio',
    warning: 'text-gold',
    error: 'text-red-400',
    neutral: 'text-snow',
  }[status];

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-mono bg-slateSurface border border-slateBorder ${textColor} ${className}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${dotColor}`}></span>
      {label}
    </span>
  );
};
