import React from 'react';

export interface ButtonSecondaryProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  theme?: 'dark' | 'light';
}

export const ButtonSecondary: React.FC<ButtonSecondaryProps> = ({
  children,
  className = '',
  type = 'button',
  disabled = false,
  theme = 'dark',
  ...props
}) => {
  const themeClasses =
    theme === 'light'
      ? 'bg-surfaceLight text-inkLight border border-borderLight hover:bg-surfaceLightMuted hover:border-borderLightStrong shadow-card-light focus-visible:ring-pistachio-ink/40'
      : 'bg-slateSurface text-white border border-slateBorder hover:bg-slateBorder hover:border-slateBorder-focus shadow-sm focus-visible:ring-pistachio/60';

  return (
    <button
      type={type}
      disabled={disabled}
      className={`disabled:opacity-50 disabled:cursor-not-allowed min-h-btn-secondary px-4 py-2 rounded-lg font-medium text-sm transition-colors duration-base inline-flex items-center justify-center gap-2 cursor-pointer font-sans focus-visible:outline-none focus-visible:ring-2 ${themeClasses} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default ButtonSecondary;
