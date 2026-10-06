import React, { useState, useRef, useEffect } from 'react';

export interface DropdownItem<T = any> {
  value: T;
  label: string;
  disabled?: boolean;
}

export interface AnimatedDropdownProps {
  items: DropdownItem[];
  value: any;
  onChange: (value: any) => void;
  placeholder?: string;
  header?: string;
  disabled?: boolean;
}

export const AnimatedDropdown: React.FC<AnimatedDropdownProps> = ({
  items,
  value,
  onChange,
  placeholder = 'Seleccionar...',
  header = 'Opciones Disponibles',
  disabled = false,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('click', handleOutsideClick);
    return () => document.removeEventListener('click', handleOutsideClick);
  }, []);

  const selectedItem = items.find((it) => it.value === value);

  return (
    <div ref={containerRef} className="relative inline-block w-full font-sans text-left">
      <button
        type="button"
        disabled={disabled}
        onClick={() => setIsOpen(!isOpen)}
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
          stroke-width="2"
          viewBox="0 0 24 24"
        >
          <path d="M19 9l-7 7-7-7" stroke-linecap="round" stroke-linejoin="round" />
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
        {items.map((item) => (
          <button
            key={String(item.value)}
            type="button"
            disabled={item.disabled}
            onClick={() => {
              onChange(item.value);
              setIsOpen(false);
            }}
            className="w-full text-left px-3.5 py-2.5 hover:bg-slateBorder text-white flex items-center justify-between text-xs transition-colors cursor-pointer disabled:opacity-40"
          >
            <span className={item.value === value ? 'font-medium text-white' : 'text-muted'}>
              {item.label}
            </span>
            {item.value === value && <span className="text-pistachio font-bold">✓</span>}
          </button>
        ))}
      </div>
    </div>
  );
};
