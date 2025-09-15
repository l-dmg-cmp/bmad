import React from 'react';
import { clsx } from 'clsx';

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  error?: string;
  helperText?: string;
  labelClassName?: string;
}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(({
  label,
  error,
  helperText,
  id,
  className,
  labelClassName,
  disabled,
  ...props
}, ref) => {
  const textareaId = id || `textarea-${Math.random().toString(36).substr(2, 9)}`;

  const textareaClasses = clsx(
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
        htmlFor={textareaId}
        className={clsx("block text-sm font-medium text-navy-mid", labelClassName)}
      >
        {label}
      </label>

      <textarea
        id={textareaId}
        ref={ref}
        className={textareaClasses}
        disabled={disabled}
        aria-invalid={error ? 'true' : 'false'}
        aria-describedby={
          error ? `${textareaId}-error` : helperText ? `${textareaId}-helper` : undefined
        }
        rows={4}
        {...props}
      />

      {error && (
        <p
          id={`${textareaId}-error`}
          className="text-sm text-red"
          role="alert"
        >
          {error}
        </p>
      )}

      {helperText && !error && (
        <p
          id={`${textareaId}-helper`}
          className="text-xs text-navy-mid"
        >
          {helperText}
        </p>
      )}
    </div>
  );
});

export default Textarea;