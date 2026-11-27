import { useState } from 'react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
}

export function SafeImage({ src, alt, className = 'w-full h-full object-cover' }: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`${className} bg-gradient-to-br from-primary via-primary-container to-primary/90 flex flex-col items-center justify-center p-4 text-center text-on-primary-container`}
      >
        <svg
          className="w-10 h-10 text-accent/80 mb-2"
          viewBox="0 0 36 36"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M4 28L14 11L21 22L26 15L32 28H4Z" />
          <path d="M10.5 16.5L14 19L17.5 16.5" />
          <circle cx="26" cy="8" r="2.5" />
        </svg>
        <span className="font-label text-label-sm text-on-primary-container/90 line-clamp-2">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
