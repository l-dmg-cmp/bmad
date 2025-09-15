import React from 'react';
import { clsx } from 'clsx';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  helperText?: string;
  labelClassName?: string;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(({
  label,
  error,
  helperText,
  id,
  className,
  labelClassName,
  disabled,
  ...props
}, ref) => {
  const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`;
  
  const inputClasses = clsx(
    'w-full px-3 py-2 text-base border rounded transition-colors duration-200',
    'focus:outline-none focus:ring-2 focus:ring-offset-1',
    'disabled:bg-navy-lightest disabled:text-navy-mid disabled:cursor-not-allowed',
    {
      'border-navy-mid bg-white text-navy focus:border-salmon focus:ring-salmon': !error && !disabled,
      'border-red bg-white text-navy focus:border-red focus:ring-red': error && !disabled,
      'border-navy-lightest bg-navy-lightest': disabled,
    },
    className
  );

  return (
    <div className="space-y-1">
      <label
        htmlFor={inputId}
        className={clsx("block text-sm font-medium text-navy-mid", labelClassName)}
      >
        {label}
      </label>
      
      <input
        id={inputId}
        ref={ref}
        className={inputClasses}
        disabled={disabled}
        aria-invalid={error ? 'true' : 'false'}
        aria-describedby={
          error ? `${inputId}-error` : helperText ? `${inputId}-helper` : undefined
        }
        {...props}
      />
      
      {error && (
        <p
          id={`${inputId}-error`}
          className="text-sm text-red"
          role="alert"
        >
          {error}
        </p>
      )}
      
      {helperText && !error && (
        <p
          id={`${inputId}-helper`}
          className="text-xs text-navy-mid"
        >
          {helperText}
        </p>
      )}
    </div>
  );
});

export default Input;