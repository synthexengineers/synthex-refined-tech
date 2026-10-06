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
      className={`bg-charcoal border border-slateBorder focus:border-pistachio focus:outline-none focus:ring-1 focus:ring-pistachio text-white px-3 py-1.5 rounded-md text-xs font-mono transition-all w-48 placeholder-muted disabled:opacity-50 ${className}`}
      {...props}
    />
  );
};
