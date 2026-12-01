import React, { useState } from 'react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
  fallbackTitle?: string;
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = '',
  loading = 'lazy',
  fallbackTitle,
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#0F2C59] via-[#173B73] to-[#0A1F40] text-white/90 p-6 ${className}`}
      >
        <svg
          width="48"
          height="48"
          viewBox="0 0 48 48"
          fill="none"
          aria-hidden="true"
          className="mb-3 opacity-80"
        >
          <rect
            x="4"
            y="4"
            width="40"
            height="40"
            rx="3"
            stroke="currentColor"
            strokeWidth="2"
          />
          <line x1="24" y1="4" x2="24" y2="44" stroke="currentColor" strokeWidth="1.5" />
          <line x1="24" y1="24" x2="44" y2="24" stroke="#38BDF8" strokeWidth="2" />
        </svg>
        <span className="text-xs font-medium tracking-wide text-center text-slate-200 max-w-[22ch]">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};
