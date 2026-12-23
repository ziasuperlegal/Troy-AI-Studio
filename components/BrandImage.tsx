'use client';

import { useState } from 'react';
import { PawPrint } from 'lucide-react';
import { cn } from '@/lib/utils';

interface BrandImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackClassName?: string;
  loading?: 'eager' | 'lazy';
}

export default function BrandImage({
  src,
  alt,
  className,
  fallbackClassName,
  loading = 'eager',
}: BrandImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={cn(
          'flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-deep-ocean-teal via-light-primary-container to-playful-aqua/80 text-clean-white p-4 text-center',
          className,
          fallbackClassName
        )}
      >
        <PawPrint className="w-8 h-8 text-warm-cream shrink-0" aria-hidden="true" />
        <span className="font-label text-label-sm text-warm-cream line-clamp-2 max-w-[180px]">
          {alt}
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
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
