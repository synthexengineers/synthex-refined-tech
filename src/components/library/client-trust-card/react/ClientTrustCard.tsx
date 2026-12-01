import React from 'react';

export interface ClientTrustCardProps {
  clientName?: string;
  kicker?: string;
  summary?: string;
  href?: string;
  logoSrc?: string;
  className?: string;
}

export const ClientTrustCard: React.FC<ClientTrustCardProps> = ({
  clientName = 'Acme Industrial GmbH',
  kicker = 'Caso en producción',
  summary = 'Plataforma B2B de analítica operativa y automatización de procesos en producción con arquitectura limpia y disponibilidad continua.',
  href = 'https://example.com',
  logoSrc = '',
  className = '',
}) => {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${clientName} - ${kicker}`}
      className={`group block rounded-2xl bg-slateSurface/70 border border-slateBorder hover:border-pistachio/40 p-6 sm:p-8 shadow-sm transition-colors transition-shadow duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pistachio/60 font-sans ${className}`}
    >
      <div className="flex items-center justify-between gap-3 pb-4 mb-6 border-b border-slateBorder">
        <span className="font-mono text-xs uppercase tracking-widest text-pistachio font-semibold">
          {kicker}
        </span>
        <span
          aria-hidden="true"
          className="font-mono text-xs text-muted group-hover:text-pistachio transition-transform transition-colors duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        >
          ↗
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-center">
        <div className="md:col-span-4 bg-charcoal/90 border border-slateBorder group-hover:border-pistachio/25 rounded-xl p-6 sm:p-7 flex items-center justify-center min-h-28 transition-colors duration-300">
          {logoSrc ? (
            <img
              src={logoSrc}
              alt={clientName}
              className="h-11 sm:h-12 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
              width={160}
              height={48}
              loading="lazy"
              decoding="async"
            />
          ) : (
            <div className="flex items-center gap-3 text-pistachio transition-transform duration-300 group-hover:scale-105">
              <svg className="w-9 h-9" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                <rect x="2" y="2" width="28" height="28" rx="8" stroke="#E0F9B5" strokeOpacity="0.35" strokeWidth="1.5" />
                <path d="M8 21L13 15L17 18L24 10" stroke="#E0F9B5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="24" cy="10" r="2" fill="#E0F9B5" />
              </svg>
              <span className="font-display font-bold text-lg tracking-tight text-white">ACME</span>
            </div>
          )}
        </div>

        <div className="md:col-span-8 flex flex-col gap-2.5 text-left">
          <h3 className="text-xl sm:text-2xl font-display font-bold text-white tracking-tight leading-snug group-hover:text-pistachio transition-colors duration-300">
            {clientName}
          </h3>
          <p className="text-sm sm:text-base text-white/75 font-sans leading-relaxed">
            {summary}
          </p>
        </div>
      </div>
    </a>
  );
};
