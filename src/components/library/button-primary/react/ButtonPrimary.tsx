import React from 'react';

export interface ButtonPrimaryProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  theme?: 'dark' | 'light';
}

export const ButtonPrimary: React.FC<ButtonPrimaryProps> = ({
  children,
  className = '',
  type = 'button',
  disabled = false,
  theme = 'dark',
  ...props
}) => {
  const themeClasses =
    theme === 'light'
      ? 'border border-borderLightStrong focus-visible:ring-pistachio-ink/40'
      : 'focus-visible:ring-pistachio/60';

  return (
    <button
      type={type}
      disabled={disabled}
      className={`bg-pistachio text-charcoal hover:bg-pistachio-hover disabled:opacity-50 disabled:cursor-not-allowed min-h-btn-secondary px-4 py-2 rounded-lg font-medium text-sm transition-colors duration-base shadow-sm active:scale-95 inline-flex items-center justify-center gap-2 cursor-pointer font-sans focus-visible:outline-none focus-visible:ring-2 ${themeClasses} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
