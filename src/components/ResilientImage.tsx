import { useState, useEffect } from 'react';
import { Building2 } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  fallbackSrc?: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  loading?: 'lazy' | 'eager';
  fallbackLabel?: string;
}

/**
 * Loads the primary real image URL from pacengineering.co.th first.
 * If blocked, offline, or broken, seamlessly falls back to a high-res local asset,
 * and finally to a clean architectural placeholder so zero broken image frames ever render.
 */
export default function ResilientImage({
  src,
  fallbackSrc,
  alt,
  className = '',
  imgClassName = 'h-full w-full object-cover',
  loading = 'lazy',
  fallbackLabel,
}: ResilientImageProps) {
  const [currentSrc, setCurrentSrc] = useState<string>(src);
  const [failedCompletely, setFailedCompletely] = useState<boolean>(false);

  useEffect(() => {
    setCurrentSrc(src);
    setFailedCompletely(false);
  }, [src, fallbackSrc]);

  const handleError = () => {
    if (fallbackSrc && currentSrc !== fallbackSrc) {
      setCurrentSrc(fallbackSrc);
    } else {
      setFailedCompletely(true);
    }
  };

  if (failedCompletely) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-sky-50 via-white to-slate-100 p-6 text-center ${className}`}
      >
        <Building2 className="h-8 w-8 text-sky-600" />
        <p className="mt-2 text-xs font-semibold text-slate-700">{fallbackLabel || alt}</p>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <img
        src={currentSrc}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={handleError}
        className={imgClassName}
      />
    </div>
  );
}
