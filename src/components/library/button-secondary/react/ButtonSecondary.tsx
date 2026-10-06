import React from 'react';

export interface ButtonSecondaryProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
}

export const ButtonSecondary: React.FC<ButtonSecondaryProps> = ({
  children,
  className = '',
  type = 'button',
  disabled = false,
  ...props
}) => {
  return (
    <button
      type={type}
      disabled={disabled}
      className={`bg-slateSurface text-white border border-slateBorder hover:bg-slateBorder hover:border-slateBorder-focus disabled:opacity-50 disabled:cursor-not-allowed px-4 py-2 rounded-md font-medium text-xs transition-colors shadow-sm inline-flex items-center justify-center gap-1.5 cursor-pointer font-sans ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default ButtonSecondary;
