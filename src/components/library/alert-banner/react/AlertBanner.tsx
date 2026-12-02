import React from 'react';
import {
  getAlertToneConfig,
  resolveAlertRole,
  type AlertTheme,
  type AlertVariant,
} from '../shared/alert-tone';

export type { AlertTheme, AlertVariant };

export interface AlertBannerProps {
  title?: string;
  message?: string;
  variant?: AlertVariant;
  theme?: AlertTheme;
  dismissible?: boolean;
  onDismiss?: () => void;
  actions?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
}

export const AlertBanner: React.FC<AlertBannerProps> = ({
  title = '',
  message = '',
  variant = 'info',
  theme = 'dark',
  dismissible = false,
  onDismiss,
  actions,
  children,
  className = '',
}) => {
  const tone = getAlertToneConfig(variant, theme);
  const role = resolveAlertRole(variant);
  const isLight = theme === 'light';

  const surfaceClasses = isLight
    ? 'bg-surfaceLight border-borderLight text-inkLight shadow-card-light'
    : 'bg-charcoal-surface border-slateBorder text-snow';
  const messageClass = isLight ? 'text-mutedLight' : 'text-snow/80';
  const closeBtnClass = isLight
    ? 'text-mutedLight hover:text-inkLight hover:bg-surfaceLightMuted focus-visible:ring-pistachio-ink/40'
    : 'text-muted hover:text-snow hover:bg-slateSurface focus-visible:ring-pistachio/60';

  return (
    <div
      role={role}
      className={`w-full p-4 rounded-xl border flex items-start justify-between gap-3 font-sans ${surfaceClasses} ${className}`}
    >
      <div className="flex items-start gap-2.5 min-w-0">
        <span className={`w-1.5 h-1.5 rounded-full mt-1.5 shrink-0 ${tone.dotClass}`}></span>
        <div className="min-w-0 flex flex-col gap-0.5">
          {title && (
            <p className={`text-sm font-semibold tracking-tight ${tone.accentTextClass}`}>
              {title}
            </p>
          )}
          {message && <p className={`text-xs leading-relaxed ${messageClass}`}>{message}</p>}
          {children}
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        {actions}
        {dismissible && (
          <button
            type="button"
            onClick={onDismiss}
            className={`w-7 h-7 rounded-lg transition-colors flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 ${closeBtnClass}`}
            aria-label="Cerrar alerta"
            title="Cerrar alerta"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
              <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
};
