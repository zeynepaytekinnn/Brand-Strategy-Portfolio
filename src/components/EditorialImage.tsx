import { useState } from 'react';

interface EditorialImageProps {
  src: string;
  alt: string;
  fallbackLabel?: string;
  className?: string;
}

export function EditorialImage({
  src,
  alt,
  fallbackLabel,
  className = 'w-full h-full object-cover',
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full bg-light-surface-container-low flex flex-col items-center justify-center p-6 text-center border border-light-outline-variant/60"
      >
        <span className="w-8 h-px bg-light-primary mb-3" aria-hidden="true" />
        <p className="font-display text-lg text-light-on-surface tracking-tight">
          {fallbackLabel || 'Editorial Visual'}
        </p>
        <p className="text-xs uppercase tracking-widest text-light-on-surface-variant mt-1">
          Zeynep Aytekin Archive
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
