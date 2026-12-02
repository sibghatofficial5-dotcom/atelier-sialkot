import { useState } from 'react';
import { Scissors } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  loading?: 'eager' | 'lazy';
  fallbackLabel?: string;
}

export function EditorialImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  loading = 'lazy',
  fallbackLabel,
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#171717] text-[#F7F6F2] p-6 text-center border border-[#A68A64]/30 ${className}`}
        role="img"
        aria-label={alt}
      >
        <Scissors className="w-6 h-6 text-[#A68A64] mb-3" strokeWidth={1.25} aria-hidden="true" />
        <p className="font-editorial text-lg tracking-wide text-[#F7F6F2]">
          {fallbackLabel || 'Atelier Sialkot'}
        </p>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-[#171717]/5 ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={`w-full h-full object-cover ${imgClassName}`}
      />
    </div>
  );
}
