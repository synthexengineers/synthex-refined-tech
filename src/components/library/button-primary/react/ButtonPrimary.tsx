import React from 'react';

export interface ButtonPrimaryProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
}

export const ButtonPrimary: React.FC<ButtonPrimaryProps> = ({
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
      className={`bg-[#E0F9B5] text-[#111111] hover:bg-[#CCF586] disabled:opacity-50 disabled:cursor-not-allowed px-4 py-2 rounded-md font-medium text-xs transition-colors shadow-sm active:scale-95 inline-flex items-center justify-center gap-1.5 cursor-pointer font-sans ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
