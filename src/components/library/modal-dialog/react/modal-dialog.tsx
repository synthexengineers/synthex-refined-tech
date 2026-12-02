import React from 'react';

export interface ModalDialogProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  theme?: 'dark' | 'light';
  showCloseButton?: boolean;
  closeOnBackdrop?: boolean;
  children: React.ReactNode;
  footer?: React.ReactNode;
}

export const ModalDialog: React.FC<ModalDialogProps> = ({
  isOpen,
  onClose,
  title,
  subtitle,
  size = 'md',
  theme = 'dark',
  showCloseButton = true,
  closeOnBackdrop = true,
  children,
  footer,
}) => {
  if (!isOpen) return null;

  const isLight = theme === 'light';
  const sizeClasses = {
    sm: 'max-w-md',
    md: 'max-w-lg',
    lg: 'max-w-2xl',
    xl: 'max-w-3xl',
    '2xl': 'max-w-4xl',
  };

  return (
    <div
      className="fixed inset-0 w-full h-full z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overscroll-contain"
      onClick={(e) => {
        if (closeOnBackdrop && e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className={`w-full border rounded-2xl overflow-hidden flex flex-col max-h-modal ${
          isLight
            ? 'bg-surfaceLight border-borderLight text-inkLight shadow-elevated-light'
            : 'bg-charcoal-card border-slateBorder text-white shadow-2xl'
        } ${sizeClasses[size] || 'max-w-lg'}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className={`px-6 py-4 sm:px-7 sm:py-5 border-b flex items-center justify-between gap-4 ${
            isLight ? 'border-borderLight' : 'border-slateBorder-subtle'
          }`}
        >
          <div className="min-w-0">
            <h2 className={`text-lg sm:text-xl font-bold font-display tracking-tight truncate ${isLight ? 'text-inkLight' : 'text-white'}`}>
              {title}
            </h2>
            {subtitle && (
              <p className={`text-xs mt-0.5 truncate ${isLight ? 'text-mutedLight' : 'text-muted'}`}>{subtitle}</p>
            )}
          </div>

          {showCloseButton && (
            <button
              type="button"
              onClick={onClose}
              className={`w-8 h-8 rounded-lg transition-colors flex items-center justify-center cursor-pointer flex-shrink-0 focus-visible:outline-none focus-visible:ring-2 ${
                isLight
                  ? 'text-mutedLight hover:text-inkLight hover:bg-surfaceLightMuted focus-visible:ring-pistachio-ink/40'
                  : 'text-muted hover:text-white hover:bg-slateBorder-subtle focus-visible:ring-pistachio/60'
              }`}
              title="Cerrar modal"
              aria-label="Cerrar modal"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
                <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          )}
        </div>

        <div className="p-6 sm:p-7 overflow-y-auto overscroll-contain flex-1 space-y-4">
          {children}
        </div>

        {footer && (
          <div
            className={`px-6 py-4 border-t ${
              isLight ? 'border-borderLight bg-canvasLight' : 'border-slateBorder-subtle bg-charcoal'
            }`}
          >
            {footer}
          </div>
        )}
      </div>
    </div>
  );
};
