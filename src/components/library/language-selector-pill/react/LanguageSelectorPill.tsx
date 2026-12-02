import React from 'react';

export interface LanguageSelectorPillProps {
  currentLang?: 'es' | 'en';
  onLangChange?: (lang: 'es' | 'en') => void;
  className?: string;
}

export const LanguageSelectorPill: React.FC<LanguageSelectorPillProps> = ({
  currentLang = 'es',
  onLangChange,
  className = '',
}) => {
  const nextLang = currentLang === 'es' ? 'en' : 'es';

  return (
    <button
      type="button"
      onClick={() => onLangChange?.(nextLang)}
      className={`inline-flex items-center justify-center gap-1.5 h-8 px-3 rounded-lg text-xs font-mono font-medium leading-none text-white/80 hover:text-white bg-slateSurface hover:bg-slateBorder/80 border border-slateBorder hover:border-pistachio/50 transition-colors cursor-pointer shadow-sm group active:scale-95 select-none box-border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pistachio/60 ${className}`}
      aria-label={`Idioma: ${currentLang.toUpperCase()} - Cambiar a ${nextLang.toUpperCase()}`}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-pistachio shrink-0"></span>
      <span className={currentLang === 'es' ? 'text-pistachio font-bold' : 'text-slate-400 group-hover:text-white transition-colors'}>
        ES
      </span>
      <span className="text-slate-300 font-light">/</span>
      <span className={currentLang === 'en' ? 'text-pistachio font-bold' : 'text-slate-400 group-hover:text-white transition-colors'}>
        EN
      </span>
    </button>
  );
};
