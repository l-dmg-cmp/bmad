import React from 'react';
import { clsx } from 'clsx';

export interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'success' | 'warning' | 'error' | 'info';
  size?: 'sm' | 'base';
  className?: string;
}

const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'default',
  size = 'base',
  className,
}) => {
  const baseClasses = 'inline-flex items-center font-medium rounded-full border';
  
  const variantClasses = {
    default: 'bg-navy-lightest text-navy border-navy-mid',
    success: 'bg-green-lightest text-green-dark border-green',
    warning: 'bg-salmon-light text-salmon-dark border-salmon',
    error: 'bg-red/10 text-red border-red',
    info: 'bg-teal-lightest text-teal-dark border-teal'
  };

  const sizeClasses = {
    sm: 'px-2 py-1 text-xs',
    base: 'px-3 py-1 text-sm'
  };

  return (
    <span
      className={clsx(
        baseClasses,
        variantClasses[variant],
        sizeClasses[size],
        className
      )}
    >
      {children}
    </span>
  );
};

export default Badge;