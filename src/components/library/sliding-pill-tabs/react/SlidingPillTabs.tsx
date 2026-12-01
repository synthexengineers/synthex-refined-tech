import React, { useEffect, useRef, useState } from 'react';

export interface SlidingTabItem {
  id: string;
  label: string;
  controls?: string;
}

export interface SlidingPillTabsProps {
  tabs: SlidingTabItem[];
  activeId?: string;
  onTabChange?: (tabId: string) => void;
  ariaLabel?: string;
  className?: string;
}

export const SlidingPillTabs: React.FC<SlidingPillTabsProps> = ({
  tabs,
  activeId,
  onTabChange,
  ariaLabel = 'Navegación de pestañas',
  className = '',
}) => {
  const [internalActive, setInternalActive] = useState(activeId ?? tabs[0]?.id ?? '');
  const currentId = activeId ?? internalActive;

  const navRef = useRef<HTMLElement>(null);
  const pillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const nav = navRef.current;
    const pill = pillRef.current;
    if (!nav || !pill) return;

    const activeBtn = nav.querySelector<HTMLButtonElement>(`[data-tab-id="${currentId}"]`);
    if (activeBtn) {
      pill.style.width = `${activeBtn.offsetWidth}px`;
      pill.style.transform = `translateX(${activeBtn.offsetLeft}px)`;
      pill.style.opacity = '1';
    }
  }, [currentId, tabs]);

  const handleSelect = (id: string) => {
    setInternalActive(id);
    onTabChange?.(id);
  };

  return (
    <div className={`relative w-full max-w-full overflow-x-auto py-1 text-center ${className}`}>
      <nav
        ref={navRef}
        className="relative inline-flex items-center p-1.5 rounded-full bg-slateSurface border border-slateBorder shadow-sm shrink-0 font-sans"
        role="tablist"
        aria-label={ariaLabel}
      >
        <div
          ref={pillRef}
          className="absolute top-1.5 bottom-1.5 left-0 rounded-full bg-pistachio shadow-sm pointer-events-none transition-all duration-300 ease-out"
          style={{ opacity: 0, width: 0 }}
        />

        {tabs.map((tab) => {
          const isSelected = tab.id === currentId;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              data-tab-id={tab.id}
              aria-controls={tab.controls}
              aria-selected={isSelected}
              onClick={() => handleSelect(tab.id)}
              className={`relative z-10 px-4 sm:px-6 py-2 sm:py-2.5 rounded-full text-sm font-display font-bold transition-colors duration-200 select-none whitespace-nowrap shrink-0 cursor-pointer ${
                isSelected ? 'text-charcoal' : 'text-white/70 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </nav>
    </div>
  );
};
