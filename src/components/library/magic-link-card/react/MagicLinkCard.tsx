import React from 'react';

export interface MagicLinkCardProps {
  email: string;
  onResend?: () => void;
  className?: string;
}

export const MagicLinkCard: React.FC<MagicLinkCardProps> = ({
  email,
  onResend,
  className = '',
}) => {
  return (
    <div
      className={`p-6 rounded-2xl bg-slateSurface-card border border-slateBorder max-w-sm w-full text-center flex flex-col items-center gap-3 font-sans ${className}`}
    >
      <div className="w-10 h-10 rounded-xl bg-pistachio/10 border border-pistachio/20 flex items-center justify-center text-pistachio">
        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
          />
        </svg>
      </div>

      <h3 className="text-sm font-semibold text-white">Revisa tu bandeja de entrada</h3>
      <p className="text-xs text-muted leading-relaxed">
        Hemos enviado un enlace de acceso seguro a <span className="text-white font-mono">{email}</span>.
      </p>

      <button
        type="button"
        onClick={onResend}
        className="mt-2 text-xs text-pistachio hover:underline cursor-pointer rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pistachio/60"
      >
        Reenviar enlace de acceso
      </button>
    </div>
  );
};

export default MagicLinkCard;
