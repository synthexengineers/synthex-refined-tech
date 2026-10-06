import React from 'react';

export interface DropdownOption<T = any> {
  value: T;
  label: string;
  disabled?: boolean;
}

export interface DropdownSelectProps {
  id?: string;
  label?: string;
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
  errorText?: string;
  options: DropdownOption[];
  value: any;
  onChange: (val: any) => void;
}

export const DropdownSelect: React.FC<DropdownSelectProps> = ({
  id,
  label,
  placeholder,
  required,
  disabled,
  errorText,
  options,
  value,
  onChange,
}) => {
  return (
    <div className="w-full space-y-1.5">
      {label && (
        <label htmlFor={id} className="block text-xs font-medium text-white/80">
          {label}
          {required && <span className="text-pistachio ml-0.5">*</span>}
        </label>
      )}
      <div className="relative">
        <select
          id={id}
          disabled={disabled}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full appearance-none bg-charcoal border border-slateBorder hover:border-slateBorder-focus rounded-xl px-4 py-2.5 pr-10 text-sm text-white focus:outline-none focus:border-pistachio disabled:opacity-60 disabled:cursor-not-allowed transition-colors cursor-pointer"
        >
          {placeholder && (
            <option value="" disabled className="bg-charcoal-card text-muted">
              {placeholder}
            </option>
          )}
          {options.map((opt) => (
            <option
              key={String(opt.value)}
              value={opt.value}
              disabled={opt.disabled}
              className="bg-charcoal-card text-white"
            >
              {opt.label}
            </option>
          ))}
        </select>
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3.5 text-muted">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path d="M19 9l-7 7-7-7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
      {errorText && <p className="text-xs text-red-400 mt-1">{errorText}</p>}
    </div>
  );
};
