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
  className?: string;
}

export const WorkspaceSwitcher: React.FC<WorkspaceSwitcherProps> = ({
  workspaces = [
    { id: 'synthex', name: 'Synthex Matriz', isMain: true },
    { id: 'filial-de', name: 'Synthex GmbH (Alemania)' },
  ],
  currentWorkspace,
  onSelect,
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
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (item: WorkspaceItem) => {
    setSelected(item);
    setIsOpen(false);
    onSelect?.(item);
  };

  return (
    <div ref={containerRef} className={`relative inline-block font-sans text-xs ${className}`}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 bg-charcoal border border-slateBorder hover:border-pistachio/40 px-3 py-1.5 rounded-lg text-white transition-colors cursor-pointer"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="18" height="18">
          <rect x="10" y="10" width="180" height="180" rx="52" fill="#E0F9B5" />
          <g stroke="#111111" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" fill="none" transform="translate(41, 56)">
            <polyline points="40,24 14,46 40,68" />
            <line x1="53" y1="72" x2="69" y2="20" />
            <polyline points="82,24 108,46 82,68" />
          </g>
        </svg>
        <span className="font-medium text-white">{selected?.name || 'Seleccionar Empresa'}</span>
        <span className={`text-muted text-xs font-mono transition-transform ${isOpen ? 'rotate-180' : ''}`}>▾</span>
      </button>

      {isOpen && (
        <div className="absolute left-0 mt-1 w-52 bg-slateSurface-card border border-slateBorder rounded-lg shadow-xl z-50 py-1 overflow-hidden">
          {workspaces.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelect(item)}
              className="w-full text-left px-3 py-2 hover:bg-slateBorder text-white flex items-center justify-between text-xs transition-colors cursor-pointer"
            >
              <span>{item.name}</span>
              {item.id === selected?.id && <span className="text-pistachio">✓</span>}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default WorkspaceSwitcher;
