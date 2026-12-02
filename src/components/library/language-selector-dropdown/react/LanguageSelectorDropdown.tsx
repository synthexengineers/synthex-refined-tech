import React, { useState, useRef, useEffect } from 'react';

export interface LanguageSelectorDropdownProps {
  currentLang?: 'es' | 'en';
  onLangChange?: (lang: 'es' | 'en') => void;
  className?: string;
}

export const LanguageSelectorDropdown: React.FC<LanguageSelectorDropdownProps> = ({
  currentLang = 'es',
  onLangChange,
  className = '',
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.addEventListener('click', handleClickOutside);
    }
    return () => document.removeEventListener('click', handleClickOutside);
  }, [isOpen]);

  const selectLang = (lang: 'es' | 'en') => {
    setIsOpen(false);
    if (lang !== currentLang) {
      onLangChange?.(lang);
    }
  };

  return (
    <div ref={containerRef} className={`relative inline-block text-left shrink-0 font-sans ${className}`}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-mono font-medium text-white/80 hover:text-white bg-slateSurface hover:bg-slateBorder/80 border border-slateBorder hover:border-pistachio/50 transition-colors cursor-pointer shadow-sm group select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pistachio/60"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-label={`Idioma: ${currentLang.toUpperCase()}`}
      >
        <span className="w-1.5 h-1.5 rounded-full bg-pistachio shrink-0"></span>
        <span className="tracking-wider uppercase text-pistachio font-bold">
          {currentLang}
        </span>
        <svg
          className={`w-3.5 h-3.5 text-white/50 transition-transform duration-200 ease-out group-hover:text-white shrink-0 ${isOpen ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path d="M19 9l-7 7-7-7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {isOpen && (
        <div
          className="absolute right-0 mt-2 w-44 bg-charcoal border border-slateBorder rounded-xl shadow-2xl py-1.5 z-50 overflow-hidden origin-top"
          role="listbox"
        >
          <div className="px-3 py-1 text-xs font-mono text-muted uppercase tracking-wider border-b border-slateBorder/50">
            Idioma / Language
          </div>

          <button
            type="button"
            onClick={() => selectLang('es')}
            className="w-full text-left px-3 py-2 hover:bg-slateBorder flex items-center justify-between text-xs font-mono transition-colors cursor-pointer text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pistachio/60"
          >
            <div className="flex items-center gap-2">
              <span className="text-white/60 font-mono text-xs">ES</span>
              <span className={currentLang === 'es' ? 'font-medium text-white' : 'text-white/70'}>
                Español
              </span>
            </div>
            {currentLang === 'es' && <span className="text-pistachio font-bold">✓</span>}
          </button>

          <button
            type="button"
            onClick={() => selectLang('en')}
            className="w-full text-left px-3 py-2 hover:bg-slateBorder flex items-center justify-between text-xs font-mono transition-colors cursor-pointer text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pistachio/60"
          >
            <div className="flex items-center gap-2">
              <span className="text-white/60 font-mono text-xs">EN</span>
              <span className={currentLang === 'en' ? 'font-medium text-white' : 'text-white/70'}>
                English
              </span>
            </div>
            {currentLang === 'en' && <span className="text-pistachio font-bold">✓</span>}
          </button>
        </div>
      )}
    </div>
  );
};
