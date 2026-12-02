import React, { useState, useRef, useEffect } from 'react';
import { type DropdownItem, filterDropdownItems } from '../shared/dropdown-filter';

export type { DropdownItem };

export interface AnimatedDropdownProps {
  items: DropdownItem[];
  value: any;
  onChange: (value: any) => void;
  placeholder?: string;
  header?: string;
  disabled?: boolean;
  searchable?: boolean;
  searchPlaceholder?: string;
  theme?: 'dark' | 'light';
}

export const AnimatedDropdown: React.FC<AnimatedDropdownProps> = ({
  items,
  value,
  onChange,
  placeholder = 'Seleccionar…',
  header = 'Opciones Disponibles',
  disabled = false,
  searchable = false,
  searchPlaceholder = 'Buscar…',
  theme = 'dark',
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);
  const isLight = theme === 'light';

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
        setSearchQuery('');
      }
    };
    document.addEventListener('click', handleOutsideClick);
    return () => document.removeEventListener('click', handleOutsideClick);
  }, []);

  const toggleDropdown = () => {
    if (disabled) return;
    setIsOpen((prev) => {
      const next = !prev;
      if (!next) {
        setSearchQuery('');
      }
      return next;
    });
  };

  const handleSelectItem = (item: DropdownItem) => {
    if (item.disabled) return;
    onChange(item.value);
    setIsOpen(false);
    setSearchQuery('');
  };

  const selectedItem = items.find((it) => it.value === value);
  const filteredItems = searchable ? filterDropdownItems(items, searchQuery) : items;

  const triggerClass = isLight
    ? 'bg-surfaceLight border border-borderLight hover:border-borderLightStrong text-inkLight shadow-card-light focus-visible:border-pistachio-ink focus-visible:ring-pistachio-ink/30'
    : 'bg-charcoal border border-slateBorder hover:border-slateBorder-focus text-white shadow-inner focus-visible:border-pistachio focus-visible:ring-pistachio/60';
  const menuClass = isLight
    ? 'bg-surfaceLight border border-borderLight shadow-elevated-light'
    : 'bg-slateSurface-card border border-slateBorder shadow-2xl';
  const optionHoverClass = isLight
    ? 'hover:bg-surfaceLightMuted text-inkLight focus-visible:ring-pistachio-ink/40'
    : 'hover:bg-slateBorder text-white focus-visible:ring-pistachio/60';

  return (
    <div ref={containerRef} className="relative inline-block w-full font-sans text-left">
      <button
        type="button"
        disabled={disabled}
        onClick={toggleDropdown}
        className={`w-full min-h-input flex items-center justify-between gap-3 px-4 py-2.5 rounded-xl text-sm focus-visible:outline-none focus-visible:ring-2 disabled:opacity-60 disabled:cursor-not-allowed transition-colors duration-base cursor-pointer group ${triggerClass}`}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
      >
        <div className="flex items-center gap-2 truncate">
          <span className={`w-2 h-2 rounded-full shrink-0 ${isLight ? 'bg-pistachio-ink' : 'bg-pistachio'}`}></span>
          <span className="truncate">{selectedItem ? selectedItem.label : placeholder}</span>
        </div>
        <svg
          className={`w-4 h-4 transition-transform duration-200 ease-out shrink-0 ${
            isLight ? 'text-mutedLight group-hover:text-inkLight' : 'text-muted group-hover:text-white'
          } ${isOpen ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path d="M19 9l-7 7-7-7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      <div
        className={`absolute left-0 mt-2 w-full rounded-xl py-1.5 z-40 overflow-hidden transition-opacity duration-200 ease-out origin-top motion-reduce:transition-none ${menuClass} ${
          isOpen
            ? 'opacity-100 scale-100 pointer-events-auto'
            : 'opacity-0 scale-95 pointer-events-none'
        }`}
        role="listbox"
      >
        {header && (
          <div
            className={`px-3.5 py-1.5 text-xs font-mono uppercase tracking-wider border-b ${
              isLight ? 'text-mutedLight border-borderLight' : 'text-muted border-slateBorder/50'
            }`}
          >
            {header}
          </div>
        )}
        {searchable && (
          <div
            className={`px-3 py-2 border-b ${isLight ? 'border-borderLight' : 'border-slateBorder/50'}`}
            onClick={(e) => e.stopPropagation()}
          >
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onClick={(e) => e.stopPropagation()}
              placeholder={searchPlaceholder}
              aria-label={searchPlaceholder}
              className={`w-full rounded-lg px-3 py-1.5 text-xs focus-visible:outline-none focus-visible:ring-2 transition-colors ${
                isLight
                  ? 'bg-canvasLight border border-borderLight text-inkLight placeholder:text-mutedLight focus-visible:border-pistachio-ink focus-visible:ring-pistachio-ink/30'
                  : 'bg-charcoal border border-slateBorder text-snow placeholder:text-muted focus-visible:border-pistachio focus-visible:ring-pistachio/60'
              }`}
            />
          </div>
        )}
        <div className="max-h-64 overflow-y-auto">
          {filteredItems.map((item) => (
            <button
              key={String(item.value)}
              type="button"
              role="option"
              aria-selected={item.value === value}
              disabled={item.disabled}
              onClick={() => handleSelectItem(item)}
              className={`w-full text-left px-3.5 py-2.5 flex items-center justify-between text-xs transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 ${optionHoverClass}`}
            >
              <span
                className={
                  item.value === value
                    ? isLight
                      ? 'font-medium text-inkLight'
                      : 'font-medium text-white'
                    : isLight
                      ? 'text-mutedLight'
                      : 'text-muted'
                }
              >
                {item.label}
              </span>
              {item.value === value && (
                <span className={`font-bold ${isLight ? 'text-pistachio-ink' : 'text-pistachio'}`}>✓</span>
              )}
            </button>
          ))}
          {searchable && filteredItems.length === 0 && (
            <div className={isLight ? 'text-xs text-mutedLight px-3.5 py-2.5' : 'text-xs text-muted px-3.5 py-2.5'}>Sin resultados</div>
          )}
        </div>
      </div>
    </div>
  );
};
