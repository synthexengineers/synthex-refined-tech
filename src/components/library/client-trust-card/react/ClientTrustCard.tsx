import React from 'react';

export interface ClientTrustCardProps {
  clientName?: string;
  location?: string;
  href?: string;
  logoSrc?: string;
  className?: string;
}

export const ClientTrustCard: React.FC<ClientTrustCardProps> = ({
  clientName = 'SD-M GmbH',
  location = 'Alemania',
  href = 'https://sd-kpi.com/',
  logoSrc = '/brand/sd-m-logo-dark.png',
  className = '',
}) => {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`group inline-flex items-center gap-4 sm:gap-5 px-6 sm:px-8 py-3.5 sm:py-4 rounded-2xl bg-slateSurface/60 border border-slateBorder hover:border-pistachio/50 hover:bg-slateCard/80 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 shadow-sm cursor-pointer font-sans ${className}`}
      aria-label={`${clientName}${location ? ` - ${location}` : ''}`}
    >
      {logoSrc ? (
        <img
          src={logoSrc}
          alt={clientName}
          className="h-7 sm:h-8 w-auto object-contain opacity-90 group-hover:opacity-100 transition-opacity"
          width="120"
          height="44"
          loading="lazy"
        />
      ) : (
        <div className="w-8 h-8 rounded-lg bg-slateSurface border border-slateBorder flex items-center justify-center text-pistachio shrink-0">
          <svg className="w-5 h-5 text-pistachio transition-transform duration-300 group-hover:scale-105" viewBox="0 0 32 32" fill="none">
            <path d="M7 21L12 16L16 19L24 10" stroke="#E0F9B5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
            <circle cx="24" cy="10" r="2" fill="#E0F9B5" />
            <path d="M19 10H24V15" stroke="#E0F9B5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </div>
      )}

      <div className="text-left border-l border-slateBorder/60 pl-4 sm:pl-5">
        <span className="block font-display font-bold text-base sm:text-lg text-white group-hover:text-pistachio transition-colors leading-tight">
          {clientName}
        </span>
        {location && (
          <span className="block text-sm font-sans text-muted leading-tight mt-0.5">
            {location}
          </span>
        )}
      </div>
    </a>
  );
};
