import React from 'react';
import { clsx } from 'clsx';

export interface AvatarProps {
  src?: string;
  alt: string;
  size?: 'sm' | 'base' | 'lg' | 'xl';
  fallback?: string;
  className?: string;
}

const Avatar: React.FC<AvatarProps> = ({
  src,
  alt,
  size = 'base',
  fallback,
  className,
}) => {
  const [imageError, setImageError] = React.useState(false);
  const [imageLoaded, setImageLoaded] = React.useState(false);

  const sizeClasses = {
    sm: 'w-8 h-8 text-xs',
    base: 'w-12 h-12 text-sm',
    lg: 'w-16 h-16 text-base',
    xl: 'w-24 h-24 text-lg'
  };

  const baseClasses = 'rounded-full bg-navy-lightest border-2 border-white shadow-sm flex items-center justify-center overflow-hidden';

  // Generate initials from alt text if no fallback provided
  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(word => word.charAt(0).toUpperCase())
      .slice(0, 2)
      .join('');
  };

  const initials = fallback || getInitials(alt);

  const handleImageError = () => {
    setImageError(true);
  };

  const handleImageLoad = () => {
    setImageLoaded(true);
  };

  const shouldShowImage = src && !imageError && imageLoaded;
  const shouldShowFallback = !src || imageError || !imageLoaded;

  return (
    <div
      className={clsx(
        baseClasses,
        sizeClasses[size],
        className
      )}
      role="img"
      aria-label={alt}
    >
      {src && (
        <img
          src={src}
          alt={alt}
          className={clsx(
            'w-full h-full object-cover',
            shouldShowImage ? 'opacity-100' : 'opacity-0'
          )}
          onError={handleImageError}
          onLoad={handleImageLoad}
          loading="lazy"
        />
      )}
      
      {shouldShowFallback && (
        <span
          className="font-medium text-navy-mid select-none"
          aria-hidden="true"
        >
          {initials}
        </span>
      )}
    </div>
  );
};

export default Avatar;