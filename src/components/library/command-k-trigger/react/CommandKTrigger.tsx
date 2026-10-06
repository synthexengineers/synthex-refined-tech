import React from 'react';

export interface CommandKTriggerProps {
  placeholder?: string;
  shortcut?: string;
  onOpen?: () => void;
  className?: string;
}

export const CommandKTrigger: React.FC<CommandKTriggerProps> = ({
  placeholder = 'Buscar o ejecutar...',
  shortcut = 'Ctrl K',
  onOpen,
  className = '',
}) => {
  return (
    <button
      type="button"
      onClick={onOpen}
      className={`flex items-center justify-between gap-3 bg-slateSurface text-muted border border-slateBorder px-3 py-1.5 rounded-md text-xs hover:border-pistachio/40 transition-colors w-48 cursor-pointer font-sans ${className}`}
    >
      <span className="flex items-center gap-1.5">
        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
        <span>{placeholder}</span>
      </span>
      <kbd className="bg-charcoal border border-slateBorder text-xs px-1.5 py-0.5 rounded text-white font-mono">{shortcut}</kbd>
    </button>
  );
};
