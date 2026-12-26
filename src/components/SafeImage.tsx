import React, { useState } from 'react';
import { ShoppingBag } from 'lucide-react';

interface SafeImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackTitle?: string;
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  ...rest
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={alt || fallbackTitle || 'Product image'}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-surface-container-low via-brand-amber-soft/50 to-surface-container text-on-surface-variant p-3 text-center ${className}`}
      >
        <ShoppingBag className="w-6 h-6 text-brand-amber-dark mb-1.5 opacity-80" />
        {fallbackTitle && (
          <span className="text-xs font-semibold leading-tight text-on-surface/80 line-clamp-2">
            {fallbackTitle}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
      {...rest}
    />
  );
}
