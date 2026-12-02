import React from 'react';

export interface ButtonOutlineProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  theme?: 'dark' | 'light';
}

export const ButtonOutline: React.FC<ButtonOutlineProps> = ({
  children,
  className = '',
  type = 'button',
  disabled = false,
  theme = 'dark',
  ...props
}) => {
  const themeClasses =
    theme === 'light'
      ? 'text-pistachio-ink border border-borderLightStrong hover:bg-pistachio-tint hover:border-pistachio-ink focus-visible:ring-pistachio-ink/40'
      : 'text-pistachio border border-pistachio/70 hover:bg-pistachio/10 hover:border-pistachio focus-visible:ring-pistachio/60';

  return (
    <button
      type={type}
      disabled={disabled}
      className={`bg-transparent disabled:opacity-50 disabled:cursor-not-allowed min-h-btn-secondary px-4 py-2 rounded-lg font-medium text-sm transition-colors duration-base shadow-sm inline-flex items-center justify-center gap-2 cursor-pointer font-sans focus-visible:outline-none focus-visible:ring-2 ${themeClasses} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default ButtonOutline;
