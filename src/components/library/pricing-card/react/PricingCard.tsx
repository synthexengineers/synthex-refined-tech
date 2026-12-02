import React from 'react';

export interface PricingCardProps {
  title: string;
  subtitle?: string;
  badge?: string;
  secondaryMeta?: string;
  price: string;
  priceSuffix?: string;
  priceNote?: string;
  features?: string[];
  featured?: boolean;
  featuredLabel?: string;
  ctaText?: string;
  ctaHref?: string;
  onCtaClick?: () => void;
  theme?: 'dark' | 'light';
  className?: string;
  children?: React.ReactNode;
}

export const PricingCard: React.FC<PricingCardProps> = ({
  title,
  subtitle,
  badge,
  secondaryMeta,
  price,
  priceSuffix,
  priceNote,
  features = [],
  featured = false,
  featuredLabel = 'Recomendado',
  ctaText = 'Solicitar',
  ctaHref,
  onCtaClick,
  theme = 'dark',
  className = '',
  children,
}) => {
  const isLight = theme === 'light';

  const cardThemeClass = isLight
    ? featured
      ? 'bg-surfaceLight border-charcoal ring-1 ring-charcoal/10 shadow-elevated-light'
      : 'bg-surfaceLight border-borderLight hover:border-borderLightStrong shadow-card-light'
    : featured
      ? 'bg-slateSurface border-pistachio shadow-glowPistachio'
      : 'bg-slateSurface/80 border-slateBorder hover:border-pistachio/40 shadow-sm';

  const ctaThemeClass = isLight
    ? featured
      ? 'bg-charcoal hover:bg-black text-pistachio focus-visible:ring-charcoal/40'
      : 'bg-surfaceLightMuted hover:bg-charcoal text-inkLight hover:text-pistachio border border-borderLightStrong hover:border-charcoal focus-visible:ring-charcoal/40'
    : featured
      ? 'bg-pistachio hover:bg-snow text-charcoal focus-visible:ring-pistachio/60'
      : 'bg-slateCard hover:bg-slateBorder text-white hover:text-pistachio border border-slateBorder hover:border-pistachio/40 focus-visible:ring-pistachio/60';

  return (
    <article
      className={`p-8 rounded-3xl border transition-surface duration-300 flex flex-col relative h-full font-sans ${cardThemeClass} ${className}`}
    >
      {featured && featuredLabel && (
        <div
          className={`absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-sm font-mono font-bold shadow-md whitespace-nowrap z-20 ${
            isLight ? 'bg-charcoal text-pistachio' : 'bg-pistachio text-charcoal'
          }`}
        >
          {featuredLabel}
        </div>
      )}

      <div className="flex-1 flex flex-col space-y-6">
        {(badge || secondaryMeta) && (
          <div className="flex items-center justify-between gap-3">
            {badge && (
              <span
                className={`inline-flex items-center px-3.5 py-1.5 rounded-full text-sm font-mono font-bold border whitespace-nowrap ${
                  isLight
                    ? 'bg-pistachio-tint text-inkLight border-borderLight'
                    : 'bg-pistachio/15 text-pistachio border-pistachio/30'
                }`}
              >
                {badge}
              </span>
            )}
            {secondaryMeta && (
              <span className={`text-sm font-mono whitespace-nowrap ${isLight ? 'text-mutedLight' : 'text-muted'}`}>
                {secondaryMeta}
              </span>
            )}
          </div>
        )}

        <div className="space-y-2">
          <h3 className={`text-2xl sm:text-3xl font-display font-bold tracking-tight ${isLight ? 'text-inkLight' : 'text-white'}`}>
            {title}
          </h3>
          {subtitle && (
            <p className={`text-base font-sans leading-relaxed ${isLight ? 'text-mutedLight' : 'text-muted'}`}>
              {subtitle}
            </p>
          )}
        </div>

        <div
          className={`p-5 sm:p-6 rounded-2xl border space-y-2 ${
            isLight ? 'bg-surfaceLightMuted border-borderLight' : 'bg-charcoal border-slateBorder'
          }`}
        >
          <div className="flex items-baseline gap-2">
            <span
              className={`text-3xl sm:text-4xl font-mono font-bold tracking-tight whitespace-nowrap tabular-nums ${
                isLight ? 'text-inkLight' : 'text-white'
              }`}
            >
              {price}
            </span>
            {priceSuffix && (
              <span className={`text-sm font-mono whitespace-nowrap ${isLight ? 'text-mutedLight' : 'text-muted'}`}>
                {priceSuffix}
              </span>
            )}
          </div>
          {priceNote && (
            <div
              className={`text-sm font-mono font-semibold whitespace-nowrap pt-2 border-t ${
                isLight ? 'text-inkLight border-borderLight' : 'text-pistachio border-slateBorder'
              }`}
            >
              {priceNote}
            </div>
          )}
        </div>

        {features.length > 0 && (
          <ul className={`space-y-3 pt-1 text-sm sm:text-base font-sans ${isLight ? 'text-mutedLight' : 'text-white/80'}`}>
            {features.map((feat, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <span
                  className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                    isLight ? 'bg-pistachio-tint' : 'bg-pistachio/15'
                  }`}
                >
                  <svg
                    className={`w-3.5 h-3.5 ${isLight ? 'text-status-success-light' : 'text-pistachio'}`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2.5}
                    aria-hidden="true"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </span>
                <span className="flex-1 leading-relaxed">{feat}</span>
              </li>
            ))}
          </ul>
        )}

        {children}
      </div>

      <div className="mt-auto pt-6">
        {ctaHref ? (
          <a
            href={ctaHref}
            className={`w-full py-3.5 px-6 rounded-full font-display font-bold text-base transition-colors duration-200 shadow-sm flex items-center justify-center gap-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 ${ctaThemeClass}`}
          >
            <span>{ctaText}</span>
            <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </a>
        ) : (
          <button
            type="button"
            onClick={onCtaClick}
            className={`w-full py-3.5 px-6 rounded-full font-display font-bold text-base transition-colors duration-200 shadow-sm flex items-center justify-center gap-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 ${ctaThemeClass}`}
          >
            <span>{ctaText}</span>
            <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </button>
        )}
      </div>
    </article>
  );
};
