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
      className={`bg-[#1E1E1E] text-white border border-[#2A2A2A] hover:bg-[#2A2A2A] hover:border-[#3A3A3A] disabled:opacity-50 disabled:cursor-not-allowed px-4 py-2 rounded-md font-medium text-xs transition-colors shadow-sm inline-flex items-center justify-center gap-1.5 cursor-pointer font-sans ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default ButtonSecondary;
