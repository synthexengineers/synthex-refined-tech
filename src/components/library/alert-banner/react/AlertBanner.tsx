import React from 'react';
import {
  getAlertToneConfig,
  resolveAlertRole,
  type AlertVariant,
} from '../shared/alert-tone';

export type { AlertVariant };

export interface AlertBannerProps {
  title?: string;
  message?: string;
  variant?: AlertVariant;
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
  dismissible = false,
  onDismiss,
  actions,
  children,
  className = '',
}) => {
  const tone = getAlertToneConfig(variant);
  const role = resolveAlertRole(variant);

  return (
    <div
      role={role}
      className={`w-full p-4 rounded-xl bg-charcoal-surface border border-slateBorder text-snow flex items-start justify-between gap-3 font-sans ${className}`}
    >
      <div className="flex items-start gap-2.5 min-w-0">
        <span className={`w-1.5 h-1.5 rounded-full mt-1.5 shrink-0 ${tone.dotClass}`}></span>
        <div className="min-w-0 flex flex-col gap-0.5">
          {title && (
            <p className={`text-xs font-semibold tracking-tight ${tone.accentTextClass}`}>
              {title}
            </p>
          )}
          {message && <p className="text-xs text-snow/80 leading-relaxed">{message}</p>}
          {children}
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        {actions}
        {dismissible && (
          <button
            type="button"
            onClick={onDismiss}
            className="w-7 h-7 rounded-lg text-muted hover:text-snow hover:bg-slateSurface transition-colors flex items-center justify-center cursor-pointer"
            aria-label="Cerrar alerta"
            title="Cerrar alerta"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
};
