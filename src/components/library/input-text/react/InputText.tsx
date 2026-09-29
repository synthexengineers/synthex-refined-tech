import React from 'react';

export interface InputTextProps extends React.InputHTMLAttributes<HTMLInputElement> {}

export const InputText: React.FC<InputTextProps> = ({
  className = '',
  placeholder = '',
  ...props
}) => {
  return (
    <input
      type="text"
      placeholder={placeholder}
      className={`bg-[#111111] border border-[#2A2A2A] focus:border-[#E0F9B5] focus:outline-none focus:ring-1 focus:ring-[#E0F9B5] text-white px-3 py-1.5 rounded-md text-xs font-mono transition-all w-48 placeholder-[#8E8E93] disabled:opacity-50 ${className}`}
      {...props}
    />
  );
};
