import { useState, useEffect } from 'react';
import { Compass } from 'lucide-react';

interface ProgressiveImageProps {
  src: string;
  fallbackSrc?: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  accentHex?: string;
  priority?: boolean;
  aspectLabel?: string;
}

export function ProgressiveImage({
  src,
  fallbackSrc,
  alt,
  className = '',
  containerClassName = '',
  accentHex = '#D4AF37',
  priority = false,
  aspectLabel,
}: ProgressiveImageProps) {
  const [currentSrc, setCurrentSrc] = useState<string>(src);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setCurrentSrc(src);
    setLoaded(false);
    setFailed(false);
  }, [src]);

  const handleError = () => {
    if (fallbackSrc && currentSrc !== fallbackSrc) {
      setCurrentSrc(fallbackSrc);
      setLoaded(false);
    } else {
      setFailed(true);
    }
  };

  return (
    <div
      className={`relative overflow-hidden bg-[#18181B] dark:bg-[#141418] ${containerClassName}`}
    >
      {/* Subtle architectural shimmer backdrop until image finishes decoding */}
      {!loaded && !failed && (
        <div
          aria-hidden="true"
          className="absolute inset-0 animate-pulse"
          style={{
            background: `linear-gradient(135deg, rgba(24,24,27,0.95) 0%, ${accentHex}24 55%, rgba(12,12,15,0.98) 100%)`,
          }}
        />
      )}

      {!failed ? (
        <img
          src={currentSrc}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          referrerPolicy="no-referrer"
          onLoad={() => setLoaded(true)}
          onError={handleError}
          className={`h-full w-full object-cover transition-[opacity,filter,transform] duration-700 ease-out ${
            loaded ? 'opacity-100 blur-0 scale-100' : 'opacity-0 blur-md scale-105'
          } ${className}`}
        />
      ) : (
        <div
          role="img"
          aria-label={alt}
          className="flex h-full w-full flex-col items-center justify-center p-6 text-center"
          style={{
            background: `radial-gradient(circle at 30% 25%, ${accentHex}2e, transparent 60%), linear-gradient(160deg, #16161a 0%, #0b0b0e 100%)`,
          }}
        >
          <Compass
            className="mb-3 h-7 w-7 opacity-75"
            style={{ color: accentHex }}
            aria-hidden="true"
          />
          <span className="font-serif text-base text-[#F4F1EA]/90">{aspectLabel || alt}</span>
        </div>
      )}
    </div>
  );
}
