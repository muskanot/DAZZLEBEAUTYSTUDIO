import { useState } from 'react';
import { Sparkles } from 'lucide-react';

interface StudioImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function StudioImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'Dazzle Beauty Studio',
}: StudioImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F2EEE9] via-[#EAE3DB] to-[#E2D8CE] text-[#5C534E] p-6 text-center ${className}`}
      >
        <Sparkles className="w-6 h-6 text-[#6D283B] mb-2" aria-hidden="true" />
        <span className="font-display text-lg font-medium text-[#1A1614]">{fallbackTitle}</span>
        <span className="text-xs text-[#5C534E] mt-1">Jaipuria Sunrise Greens · Ghaziabad</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
