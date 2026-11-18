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
}

export const AnimatedDropdown: React.FC<AnimatedDropdownProps> = ({
  items,
  value,
  onChange,
  placeholder = 'Seleccionar...',
  header = 'Opciones Disponibles',
  disabled = false,
  searchable = false,
  searchPlaceholder = 'Buscar...',
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);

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

  return (
    <div ref={containerRef} className="relative inline-block w-full font-sans text-left">
      <button
        type="button"
        disabled={disabled}
        onClick={toggleDropdown}
        className="w-full flex items-center justify-between gap-3 bg-charcoal border border-slateBorder hover:border-slateBorder-focus px-4 py-2.5 rounded-xl text-sm text-white focus:outline-none focus:border-pistachio disabled:opacity-60 disabled:cursor-not-allowed transition-all cursor-pointer shadow-inner group"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
      >
        <div className="flex items-center gap-2 truncate">
          <span className="w-2 h-2 rounded-full bg-pistachio shrink-0"></span>
          <span className="truncate">{selectedItem ? selectedItem.label : placeholder}</span>
        </div>
        <svg
          className={`w-4 h-4 text-muted transition-transform duration-200 ease-out group-hover:text-white shrink-0 ${
            isOpen ? 'rotate-180' : ''
          }`}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path d="M19 9l-7 7-7-7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      <div
        className={`absolute left-0 mt-2 w-full bg-slateSurface-card border border-slateBorder rounded-xl shadow-2xl py-1.5 z-40 overflow-hidden transition-all duration-200 ease-out origin-top ${
          isOpen
            ? 'opacity-100 scale-100 pointer-events-auto'
            : 'opacity-0 scale-95 pointer-events-none'
        }`}
        role="listbox"
      >
        {header && (
          <div className="px-3.5 py-1.5 text-xs font-mono text-muted uppercase tracking-wider border-b border-slateBorder/50">
            {header}
          </div>
        )}
        {searchable && (
          <div
            className="px-3 py-2 border-b border-slateBorder/50"
            onClick={(e) => e.stopPropagation()}
          >
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onClick={(e) => e.stopPropagation()}
              placeholder={searchPlaceholder}
              aria-label={searchPlaceholder}
              className="w-full bg-charcoal border border-slateBorder rounded-lg px-3 py-1.5 text-xs text-snow placeholder:text-muted focus:outline-none focus:border-pistachio transition-colors"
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
              className="w-full text-left px-3.5 py-2.5 hover:bg-slateBorder text-white flex items-center justify-between text-xs transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <span className={item.value === value ? 'font-medium text-white' : 'text-muted'}>
                {item.label}
              </span>
              {item.value === value && <span className="text-pistachio font-bold">✓</span>}
            </button>
          ))}
          {searchable && filteredItems.length === 0 && (
            <div className="text-xs text-muted px-3.5 py-2.5">Sin resultados</div>
          )}
        </div>
      </div>
    </div>
  );
};
