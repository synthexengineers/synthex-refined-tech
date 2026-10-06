import React from 'react';

export interface ButtonOutlineProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
}

export const ButtonOutline: React.FC<ButtonOutlineProps> = ({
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
      className={`bg-transparent text-pistachio border border-pistachio/70 hover:bg-pistachio/10 hover:border-pistachio disabled:opacity-50 disabled:cursor-not-allowed px-4 py-2 rounded-md font-medium text-xs transition-colors shadow-sm inline-flex items-center justify-center gap-1.5 cursor-pointer font-sans ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default ButtonOutline;
