export type ProgressTone = 'normal' | 'warning' | 'exceeded';

export interface ProgressToneOptions {
  showWarning?: boolean;
  warningThreshold?: number;
}

export interface ProgressToneClasses {
  barClass: string;
  dotClass: string;
  textClass: string;
}

export function calculateUtilizationPercentage(value: number, max: number): number {
  if (!Number.isFinite(value) || !Number.isFinite(max) || max <= 0) {
    return 0;
  }
  return Math.max(0, Math.round((value / max) * 1000) / 10);
}

export function clampPercentage(percentage: number): number {
  if (!Number.isFinite(percentage)) {
    return 0;
  }
  return Math.min(100, Math.max(0, percentage));
}

export function resolveProgressTone(
  percentage: number,
  options: ProgressToneOptions = {},
): ProgressTone {
  const showWarning = options.showWarning ?? true;
  const warningThreshold = options.warningThreshold ?? 80;

  if (!showWarning) {
    return 'normal';
  }
  if (percentage > 100) {
    return 'exceeded';
  }
  if (percentage >= warningThreshold) {
    return 'warning';
  }
  return 'normal';
}

const PROGRESS_TONE_CLASSES: Record<ProgressTone, ProgressToneClasses> = {
  normal: {
    barClass: 'bg-pistachio',
    dotClass: 'bg-pistachio',
    textClass: 'text-pistachio',
  },
  warning: {
    barClass: 'bg-gold',
    dotClass: 'bg-gold',
    textClass: 'text-gold',
  },
  exceeded: {
    barClass: 'bg-red-400',
    dotClass: 'bg-red-400',
    textClass: 'text-red-400',
  },
};

export function getProgressToneClasses(tone: ProgressTone): ProgressToneClasses {
  return PROGRESS_TONE_CLASSES[tone];
}
