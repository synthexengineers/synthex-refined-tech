import React from 'react';

export interface TimerWidgetProps {
  time?: string;
  active?: boolean;
  onToggle?: () => void;
  className?: string;
}

export const TimerWidget: React.FC<TimerWidgetProps> = ({
  time = '00:00:00',
  active = false,
  onToggle,
  className = '',
}) => {
  return (
    <div className={`inline-flex items-center gap-3 bg-charcoal border border-slateBorder px-3 py-1.5 rounded-lg font-mono text-xs ${className}`}>
      <span className={`w-2 h-2 rounded-full ${active ? 'bg-pistachio' : 'bg-muted'}`}></span>
      <span className="text-white font-bold tracking-wider">{time}</span>
      {onToggle && (
        <button
          onClick={onToggle}
          className="text-xs text-pistachio hover:underline cursor-pointer font-mono"
        >
          {active ? 'Pausar' : 'Reanudar'}
        </button>
      )}
    </div>
  );
};
