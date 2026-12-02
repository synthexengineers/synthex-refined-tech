import React, { useEffect, useMemo, useState } from 'react';

export interface CommandPaletteItem {
  id: string;
  category: string;
  label: string;
  hint?: string;
  href?: string;
  copyValue?: string;
  action?: string;
}

export interface CommandPaletteModalProps {
  isOpen: boolean;
  onClose: () => void;
  items?: CommandPaletteItem[];
  placeholder?: string;
  emptyText?: string;
  ariaLabel?: string;
  theme?: 'dark' | 'light';
  onSelect?: (item: CommandPaletteItem) => void;
  className?: string;
}

const DEFAULT_ITEMS: CommandPaletteItem[] = [
  { id: 'nav-overview', category: 'Navegación', label: 'Ir al Panel Principal', hint: '#overview', href: '#overview' },
  { id: 'act-copy-hash', category: 'Acciones', label: 'Copiar hash SHA-256', hint: 'Clipboard', copyValue: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855' },
];

export const CommandPaletteModal: React.FC<CommandPaletteModalProps> = ({
  isOpen,
  onClose,
  items = DEFAULT_ITEMS,
  placeholder = 'Buscar comandos o acciones…',
  emptyText = 'Sin resultados para',
  ariaLabel = 'Paleta de comandos Spotlight',
  theme = 'dark',
  onSelect,
  className = '',
}) => {
  const [query, setQuery] = useState('');
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const isLight = theme === 'light';

  useEffect(() => {
    if (!isOpen) return;
    setQuery('');
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  const filteredGrouped = useMemo(() => {
    const term = query.trim().toLowerCase();
    const filtered = !term
      ? items
      : items.filter((item) => item.label.toLowerCase().includes(term) || item.category.toLowerCase().includes(term));

    return filtered.reduce<Record<string, CommandPaletteItem[]>>((acc, item) => {
      if (!acc[item.category]) acc[item.category] = [];
      acc[item.category].push(item);
      return acc;
    }, {});
  }, [items, query]);

  const handleItemClick = (item: CommandPaletteItem) => {
    if (item.copyValue && typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(item.copyValue).catch(() => {});
      setToastMsg(`Copiado: ${item.label}`);
      setTimeout(() => setToastMsg(null), 2200);
    }
    onSelect?.(item);
    onClose();
  };

  return (
    <>
      {isOpen && (
        <div
          className={`fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-start justify-center pt-20 sm:pt-28 p-4 font-sans overscroll-contain ${className}`}
          role="dialog"
          aria-modal="true"
          aria-label={ariaLabel}
          onClick={onClose}
        >
          <div
            className={`w-full max-w-xl border rounded-2xl overflow-hidden ${
              isLight ? 'bg-surfaceLight border-borderLight shadow-elevated-light' : 'bg-charcoal border-slateBorder shadow-2xl'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-4 flex items-center gap-3">
              <svg className={`w-5 h-5 shrink-0 ${isLight ? 'text-pistachio-ink' : 'text-pistachio'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={placeholder}
                aria-label="Buscar comandos"
                autoFocus
                className={`w-full bg-transparent text-base focus-visible:outline-none focus-visible:ring-2 rounded-md font-sans ${
                  isLight ? 'text-inkLight placeholder-mutedLight focus-visible:ring-pistachio-ink/40' : 'text-white placeholder-muted focus-visible:ring-pistachio/60'
                }`}
                autoComplete="off"
                spellCheck={false}
              />
              <kbd
                className={`hidden sm:inline-flex items-center justify-center h-5 px-2 text-xs font-mono border rounded shrink-0 ${
                  isLight ? 'text-mutedLight bg-surfaceLightMuted border-borderLight' : 'text-white/70 bg-slateSurface border-slateBorder'
                }`}
              >
                ESC
              </kbd>
            </div>

            <div className={`max-h-palette overflow-y-auto overscroll-contain p-2 space-y-1 border-t ${isLight ? 'border-borderLight' : 'border-slateBorder'}`}>
              {Object.keys(filteredGrouped).length === 0 ? (
                <div className={`py-8 px-4 text-center text-xs sm:text-sm font-mono ${isLight ? 'text-mutedLight' : 'text-muted'}`}>
                  {emptyText} "<span className={`font-semibold ${isLight ? 'text-pistachio-ink' : 'text-pistachio'}`}>{query}</span>"
                </div>
              ) : (
                Object.entries(filteredGrouped).map(([category, groupItems]) => (
                  <div key={category}>
                    <div className={`px-3 pt-2.5 pb-1 text-xs font-mono font-semibold tracking-wider uppercase ${isLight ? 'text-mutedLight' : 'text-muted'}`}>
                      {category}
                    </div>
                    {groupItems.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleItemClick(item)}
                        className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-colors text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 ${
                          isLight
                            ? 'text-inkLight hover:bg-surfaceLightMuted focus-visible:ring-pistachio-ink/40'
                            : 'text-white/80 hover:text-white hover:bg-slateSurface focus-visible:ring-pistachio/60'
                        }`}
                      >
                        <span>{item.label}</span>
                        {item.hint && <span className={`text-xs font-mono ${isLight ? 'text-mutedLight' : 'text-muted'}`}>{item.hint}</span>}
                      </button>
                    ))}
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {toastMsg && (
        <div
          className="fixed bottom-6 right-6 z-50 px-4 py-2.5 rounded-full bg-pistachio text-charcoal text-xs sm:text-sm font-mono font-bold shadow-lg flex items-center gap-2"
          role="status"
          aria-live="polite"
        >
          <span>{toastMsg}</span>
        </div>
      )}
    </>
  );
};
