import React from 'react';

export interface ToggleSwitchProps {
  label?: string;
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  className?: string;
}

export const ToggleSwitch: React.FC<ToggleSwitchProps> = ({
  label = '',
  checked = false,
  onChange,
  className = '',
}) => {
  return (
    <label className={`inline-flex items-center gap-2 cursor-pointer font-sans ${className}`}>
      <input
        type="checkbox"
        checked={checked}
        onChange={e => onChange?.(e.target.checked)}
        className="sr-only peer"
      />
      <div className="w-8 h-4 bg-[#2A2A2A] rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-[#111111] after:rounded-full after:h-3 after:w-3 after:transition-all peer-checked:bg-[#E0F9B5] relative"></div>
      {label && <span className="text-xs text-white font-medium">{label}</span>}
    </label>
  );
};
