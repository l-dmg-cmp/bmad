import React from 'react';
import { clsx } from 'clsx';

export interface RadioProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  labelClassName?: string;
}

const Radio: React.FC<RadioProps> = ({
  label,
  id,
  className,
  labelClassName,
  ...props
}) => {
  const inputId = id || `radio-${Math.random().toString(36).substr(2, 9)}`;

  return (
    <div className="flex items-center">
      <input
        id={inputId}
        type="radio"
        className={clsx(
          'h-4 w-4 border-gray-300 text-salmon focus:ring-salmon',
          className
        )}
        {...props}
      />
      <label
        htmlFor={inputId}
        className={clsx("ml-3 block text-sm font-medium text-gray-700", labelClassName)}
      >
        {label}
      </label>
    </div>
  );
};

export default Radio;