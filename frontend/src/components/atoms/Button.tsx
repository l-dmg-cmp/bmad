import React from 'react';
import { clsx } from 'clsx';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'tertiary';
  size?: 'sm' | 'base' | 'lg';
  isLoading?: boolean;
  children: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'base',
  isLoading = false,
  disabled,
  className,
  children,
  ...props
}) => {
  const baseClasses = 'inline-flex items-center justify-center font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';
  
  const variantClasses = {
    primary: 'bg-salmon text-white border border-salmon hover:bg-salmon-dark hover:border-salmon-dark focus:ring-salmon shadow active:bg-salmon-dark active:shadow-none disabled:bg-navy-mid disabled:border-navy-mid disabled:text-navy-lightest disabled:shadow-none',
    secondary: 'bg-transparent text-salmon border border-salmon hover:bg-salmon-light hover:text-salmon focus:ring-salmon active:bg-salmon-mid active:text-salmon-dark disabled:border-navy-mid disabled:text-navy-mid disabled:bg-transparent',
    tertiary: 'bg-transparent text-navy-mid border-none hover:bg-navy-lightest hover:text-navy focus:ring-navy-mid active:bg-navy-lightest active:text-navy disabled:text-navy-lightest disabled:bg-transparent'
  };

  const sizeClasses = {
    sm: 'px-3 py-2 text-sm rounded',
    base: 'px-4 py-2 text-base rounded',
    lg: 'px-6 py-3 text-lg rounded'
  };

  const shadowClasses = variant === 'primary' ? 'shadow hover:shadow-lg' : '';

  return (
    <button
      className={clsx(
        baseClasses,
        variantClasses[variant],
        sizeClasses[size],
        shadowClasses,
        className
      )}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading && (
        <svg
          className="animate-spin -ml-1 mr-2 h-4 w-4"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          />
        </svg>
      )}
      {children}
    </button>
  );
};

export default Button;