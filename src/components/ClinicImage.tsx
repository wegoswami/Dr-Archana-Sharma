import { useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';

interface ClinicImageProps {
  src: string;
  webpSrc?: string;
  alt: string;
  width?: number;
  height?: number;
  sizes?: string;
  fit?: 'cover' | 'contain';
  loading?: 'lazy' | 'eager';
  className?: string;
  fallbackTitle?: string;
}

export function ClinicImage({
  src,
  webpSrc,
  alt,
  width,
  height,
  sizes = '(max-width: 768px) 100vw, 50vw',
  fit = 'cover',
  loading = 'lazy',
  className = '',
  fallbackTitle = 'Naraina Dental Centre',
}: ClinicImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full bg-gradient-to-br from-[#F4F8FC] to-[#E6F0F9] flex flex-col items-center justify-center p-6 text-center border border-[#123B63]/10"
      >
        <div className="h-11 w-11 rounded-xl bg-white border border-[#123B63]/10 flex items-center justify-center text-[#2477B8] mb-3">
          <ImageIcon className="h-5 w-5" aria-hidden="true" />
        </div>
        <p className="text-sm font-medium text-[#123B63]">{fallbackTitle}</p>
      </div>
    );
  }

  const fitClass = fit === 'contain' ? 'object-contain' : 'object-cover';

  return (
    <picture className="block w-full h-full">
      {webpSrc && <source srcSet={webpSrc} type="image/webp" sizes={sizes} />}
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes={sizes}
        loading={loading}
        decoding={loading === 'eager' ? 'sync' : 'async'}
        fetchPriority={loading === 'eager' ? 'high' : 'auto'}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={`w-full h-full ${fitClass} ${className}`}
      />
    </picture>
  );
}
