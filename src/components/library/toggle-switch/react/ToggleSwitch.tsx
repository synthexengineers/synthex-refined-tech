import React from 'react';

export interface ToggleSwitchProps {
  label?: string;
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  theme?: 'dark' | 'light';
  className?: string;
}

export const ToggleSwitch: React.FC<ToggleSwitchProps> = ({
  label = '',
  checked = false,
  onChange,
  theme = 'dark',
  className = '',
}) => {
  const trackClass =
    theme === 'light'
      ? 'bg-borderLightStrong after:bg-surfaceLight peer-checked:bg-pistachio-ink peer-focus-visible:ring-pistachio-ink/40'
      : 'bg-slateBorder after:bg-charcoal peer-checked:bg-pistachio peer-focus-visible:ring-pistachio/60';
  const labelClass = theme === 'light' ? 'text-inkLight' : 'text-white';

  return (
    <label className={`inline-flex items-center gap-2.5 cursor-pointer font-sans select-none ${className}`}>
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange?.(e.target.checked)}
        className="sr-only peer"
      />
      <div
        className={`w-10 h-5 rounded-full peer peer-checked:after:translate-x-5 after:content-empty after:absolute after:top-0.5 after:left-0.5 after:rounded-full after:h-4 after:w-4 after:transition-transform transition-colors motion-reduce:transition-none peer-focus-visible:ring-2 relative ${trackClass}`}
      ></div>
      {label && <span className={`text-sm font-medium ${labelClass}`}>{label}</span>}
    </label>
  );
};
