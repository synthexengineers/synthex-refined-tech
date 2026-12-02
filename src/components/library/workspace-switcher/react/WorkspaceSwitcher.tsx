import React, { useState, useRef, useEffect } from 'react';

export interface WorkspaceItem {
  id: string;
  name: string;
  isMain?: boolean;
}

export interface WorkspaceSwitcherProps {
  workspaces?: WorkspaceItem[];
  currentWorkspace?: WorkspaceItem;
  onSelect?: (workspace: WorkspaceItem) => void;
  fullWidth?: boolean;
  footer?: React.ReactNode;
  className?: string;
}

export const WorkspaceSwitcher: React.FC<WorkspaceSwitcherProps> = ({
  workspaces = [
    { id: 'synthex', name: 'Synthex Matriz', isMain: true },
    { id: 'filial-de', name: 'Synthex GmbH (Alemania)' },
  ],
  currentWorkspace,
  onSelect,
  fullWidth = false,
  footer,
  className = '',
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState<WorkspaceItem>(
    currentWorkspace || workspaces[0] || { id: 'synthex', name: 'Synthex Matriz', isMain: true }
  );
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (currentWorkspace) {
      setSelected(currentWorkspace);
    }
  }, [currentWorkspace]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleSelect = (item: WorkspaceItem) => {
    setSelected(item);
    setIsOpen(false);
    onSelect?.(item);
  };

  return (
    <div
      ref={containerRef}
      className={`relative ${fullWidth ? 'block w-full' : 'inline-block'} font-sans text-xs ${className}`}
    >
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        className={`flex items-center gap-2 bg-charcoal border border-slateBorder hover:border-pistachio/40 px-3 py-1.5 rounded-lg text-snow transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pistachio/60 ${
          fullWidth ? 'w-full justify-between' : ''
        }`}
      >
        <span className="flex items-center gap-2 min-w-0">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="18" height="18" className="shrink-0" aria-hidden="true">
            <rect x="10" y="10" width="180" height="180" rx="52" fill="#E0F9B5" />
            <g stroke="#111111" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" fill="none" transform="translate(41, 56)">
              <polyline points="40,24 14,46 40,68" />
              <line x1="53" y1="72" x2="69" y2="20" />
              <polyline points="82,24 108,46 82,68" />
            </g>
          </svg>
          <span className="font-medium text-snow truncate">{selected?.name || 'Seleccionar Empresa'}</span>
        </span>
        <span className={`text-muted text-xs font-mono shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`}>▾</span>
      </button>

      {isOpen && (
        <div
          className={`absolute left-0 mt-1 ${
            fullWidth ? 'w-full' : 'w-52'
          } bg-slateSurface-card border border-slateBorder rounded-lg shadow-xl z-50 py-1 overflow-hidden`}
          role="listbox"
        >
          {workspaces.map((item) => (
            <button
              key={item.id}
              type="button"
              role="option"
              aria-selected={item.id === selected?.id}
              onClick={() => handleSelect(item)}
              className="w-full text-left px-3 py-2 hover:bg-slateBorder text-snow flex items-center justify-between text-xs transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pistachio/60"
            >
              <span className="truncate">{item.name}</span>
              {item.id === selected?.id && <span className="text-pistachio shrink-0">✓</span>}
            </button>
          ))}
          {footer && <div className="border-t border-slateBorder pt-1 mt-1">{footer}</div>}
        </div>
      )}
    </div>
  );
};

export default WorkspaceSwitcher;
