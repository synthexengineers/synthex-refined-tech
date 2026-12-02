export type AlertVariant = 'info' | 'success' | 'warning' | 'danger';
export type AlertTheme = 'dark' | 'light';

export interface AlertToneConfig {
  dotClass: string;
  accentTextClass: string;
}

const ALERT_TONES_DARK: Record<AlertVariant, AlertToneConfig> = {
  info: {
    dotClass: 'bg-snow',
    accentTextClass: 'text-snow',
  },
  success: {
    dotClass: 'bg-pistachio',
    accentTextClass: 'text-pistachio',
  },
  warning: {
    dotClass: 'bg-gold',
    accentTextClass: 'text-gold',
  },
  danger: {
    dotClass: 'bg-red-400',
    accentTextClass: 'text-red-400',
  },
};

const ALERT_TONES_LIGHT: Record<AlertVariant, AlertToneConfig> = {
  info: {
    dotClass: 'bg-status-info-light',
    accentTextClass: 'text-status-info-light',
  },
  success: {
    dotClass: 'bg-pistachio-ink',
    accentTextClass: 'text-pistachio-ink',
  },
  warning: {
    dotClass: 'bg-status-warning-light',
    accentTextClass: 'text-status-warning-light',
  },
  danger: {
    dotClass: 'bg-status-danger-light',
    accentTextClass: 'text-status-danger-light',
  },
};

export function getAlertToneConfig(
  variant: AlertVariant,
  theme: AlertTheme = 'dark',
): AlertToneConfig {
  const palette = theme === 'light' ? ALERT_TONES_LIGHT : ALERT_TONES_DARK;
  return palette[variant] ?? palette.info;
}

export function resolveAlertRole(variant: AlertVariant): 'alert' | 'status' {
  return variant === 'warning' || variant === 'danger' ? 'alert' : 'status';
}
