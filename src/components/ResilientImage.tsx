import { useState } from 'react';
import { Building2 } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  title?: string;
  className?: string;
}

export function ResilientImage({ src, alt, title, className = '' }: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#14201C] to-[#0B1210] text-[#F7F5F0] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Building2 className="w-8 h-8 text-[#C69C53] mb-3" strokeWidth={1.5} />
        <span className="font-display text-lg tracking-wide text-[#F7F5F0]">
          {title || 'Monaco Luxe Hotel'}
        </span>
        <span className="text-xs text-[#F7F5F0]/60 mt-1">Ekete Inland · Ovwian</span>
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
