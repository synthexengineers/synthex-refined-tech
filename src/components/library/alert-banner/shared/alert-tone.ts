export type AlertVariant = 'info' | 'success' | 'warning' | 'danger';

export interface AlertToneConfig {
  dotClass: string;
  accentTextClass: string;
}

const ALERT_TONES: Record<AlertVariant, AlertToneConfig> = {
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

export function getAlertToneConfig(variant: AlertVariant): AlertToneConfig {
  return ALERT_TONES[variant] ?? ALERT_TONES.info;
}

export function resolveAlertRole(variant: AlertVariant): 'alert' | 'status' {
  return variant === 'warning' || variant === 'danger' ? 'alert' : 'status';
}
