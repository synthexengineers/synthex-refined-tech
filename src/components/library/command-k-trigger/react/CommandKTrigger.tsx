import React from 'react';

export interface CommandKTriggerProps {
  placeholder?: string;
  shortcut?: string;
  onOpen?: () => void;
  className?: string;
}

export const CommandKTrigger: React.FC<CommandKTriggerProps> = ({
  placeholder = 'Buscar…',
  shortcut = '⌘K',
  onOpen,
  className = '',
}) => {
  return (
    <button
      type="button"
      data-open-cmd
      onClick={onOpen}
      aria-label={`${placeholder} ${shortcut}`}
      className={`inline-flex items-center gap-2 h-8 px-2.5 sm:px-3 rounded-lg text-xs font-mono leading-none text-muted hover:text-white bg-slateSurface hover:bg-slateBorder/80 border border-slateBorder hover:border-pistachio/50 transition-colors cursor-pointer shadow-sm shrink-0 group active:scale-95 box-border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pistachio/60 ${className}`}
    >
      <svg
        className="w-3.5 h-3.5 text-pistachio group-hover:scale-110 transition-transform"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
      <span className="hidden sm:inline text-white/80 group-hover:text-white transition-colors">
        {placeholder}
      </span>
      <kbd className="hidden lg:inline-flex items-center justify-center h-5 px-1.5 rounded leading-none bg-charcoal border border-slateBorder text-xs text-white/70 font-mono shadow-inner">
        {shortcut}
      </kbd>
    </button>
  );
};
