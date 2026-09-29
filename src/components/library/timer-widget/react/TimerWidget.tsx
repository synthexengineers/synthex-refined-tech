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
    <div className={`inline-flex items-center gap-3 bg-[#111111] border border-[#2A2A2A] px-3 py-1.5 rounded-lg font-mono text-xs ${className}`}>
      <span className={`w-2 h-2 rounded-full ${active ? 'bg-[#E0F9B5]' : 'bg-[#8E8E93]'}`}></span>
      <span className="text-white font-bold tracking-wider">{time}</span>
      {onToggle && (
        <button
          onClick={onToggle}
          className="text-[11px] text-[#E0F9B5] hover:underline cursor-pointer"
        >
          {active ? 'Pausar' : 'Reanudar'}
        </button>
      )}
    </div>
  );
};
