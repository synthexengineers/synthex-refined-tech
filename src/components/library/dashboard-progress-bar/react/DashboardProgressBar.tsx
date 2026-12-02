import React from 'react';
import {
  calculateUtilizationPercentage,
  clampPercentage,
  getProgressToneClasses,
  resolveProgressTone,
  type ProgressTone,
} from '../shared/progress-utils';

export type { ProgressTone };

export interface DashboardProgressBarProps {
  label: string;
  value?: number;
  max?: number;
  unit?: string;
  subtitle?: string;
  showPercentage?: boolean;
  showWarning?: boolean;
  warningThreshold?: number;
  className?: string;
}

export const DashboardProgressBar: React.FC<DashboardProgressBarProps> = ({
  label,
  value = 0,
  max = 100,
  unit = '',
  subtitle = '',
  showPercentage = true,
  showWarning = true,
  warningThreshold = 80,
  className = '',
}) => {
  const percentage = calculateUtilizationPercentage(value, max);
  const barWidth = clampPercentage(percentage);
  const tone = resolveProgressTone(percentage, { showWarning, warningThreshold });
  const toneClasses = getProgressToneClasses(tone);

  return (
    <div
      className={`w-full p-4 rounded-xl bg-charcoal-surface border border-slateBorder flex flex-col gap-2.5 font-sans ${className}`}
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 min-w-0">
          <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${toneClasses.dotClass}`}></span>
          <span className="text-xs font-medium text-snow truncate">{label}</span>
        </div>

        <div className="flex items-center gap-2 shrink-0 font-mono text-xs tabular-nums">
          {unit && (
            <span className="text-muted">
              {value}
              {unit} / {max}
              {unit}
            </span>
          )}
          {showPercentage && (
            <span className={`font-semibold ${toneClasses.textClass}`}>{percentage}%</span>
          )}
        </div>
      </div>

      <div
        className="w-full h-2 rounded-full bg-charcoal border border-slateBorder overflow-hidden"
        role="progressbar"
        aria-label={label}
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={max}
      >
        <div
          className={`h-full rounded-full transition-width duration-300 ease-out motion-reduce:transition-none ${toneClasses.barClass}`}
          style={{ width: `${barWidth}%` }}
        ></div>
      </div>

      {subtitle && <p className="text-xs font-mono text-muted">{subtitle}</p>}
    </div>
  );
};
