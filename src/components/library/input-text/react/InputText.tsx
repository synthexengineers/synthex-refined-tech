import React from 'react';

export interface InputTextProps extends React.InputHTMLAttributes<HTMLInputElement> {
  theme?: 'dark' | 'light';
}

export const InputText: React.FC<InputTextProps> = ({
  className = '',
  placeholder = '',
  theme = 'dark',
  ...props
}) => {
  const themeClasses =
    theme === 'light'
      ? 'bg-surfaceLight border border-borderLight text-inkLight placeholder-mutedLight shadow-card-light focus-visible:border-pistachio-ink focus-visible:ring-pistachio-ink/30'
      : 'bg-charcoal border border-slateBorder text-white placeholder-muted shadow-inner focus-visible:border-pistachio focus-visible:ring-pistachio/60';

  return (
    <input
      type="text"
      placeholder={placeholder}
      className={`h-input px-3.5 py-2 rounded-lg text-sm font-mono transition-colors duration-base w-56 disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 ${themeClasses} ${className}`}
      {...props}
    />
  );
};
