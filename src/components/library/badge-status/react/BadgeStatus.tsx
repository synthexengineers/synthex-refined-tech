import React from 'react';

export interface BadgeStatusProps {
  label: string;
  status?: 'success' | 'warning' | 'error' | 'neutral';
  theme?: 'dark' | 'light';
  className?: string;
}

export const BadgeStatus: React.FC<BadgeStatusProps> = ({
  label,
  status = 'success',
  theme = 'dark',
  className = '',
}) => {
  const isLight = theme === 'light';

  const containerColor = isLight
    ? status === 'success'
      ? 'bg-pistachio-tint border-borderLightStrong'
      : 'bg-surfaceLight border-borderLight shadow-card-light'
    : 'bg-slateSurface border-slateBorder';

  const dotColor = isLight
    ? {
        success: 'bg-pistachio-ink',
        warning: 'bg-status-warning-light',
        error: 'bg-status-danger-light',
        neutral: 'bg-mutedLight',
      }[status]
    : {
        success: 'bg-pistachio',
        warning: 'bg-gold',
        error: 'bg-red-400',
        neutral: 'bg-muted',
      }[status];

  const textColor = isLight
    ? {
        success: 'text-pistachio-ink',
        warning: 'text-status-warning-light',
        error: 'text-status-danger-light',
        neutral: 'text-inkLight',
      }[status]
    : {
        success: 'text-pistachio',
        warning: 'text-gold',
        error: 'text-red-400',
        neutral: 'text-snow',
      }[status];

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono border ${containerColor} ${textColor} ${className}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${dotColor}`}></span>
      {label}
    </span>
  );
};
