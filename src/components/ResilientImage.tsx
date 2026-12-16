import React, { useState } from 'react';
import { VelorMonogram } from './VelorLogo';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
  sizes?: string;
  width?: number;
  height?: number;
}

const IMAGE_DIMENSIONS: Record<string, { width: number; height: number }> = {
  '/src/assets/images/velor_collection_box_filled_1797390821178.jpg': {
    width: 1200,
    height: 896,
  },
  '/src/assets/images/velor_craftsmanship_filled_1797390822702.jpg': {
    width: 1200,
    height: 896,
  },
};

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle = 'VÉLOR Concept Visual',
  loading = 'lazy',
  sizes = '(max-width: 768px) 100vw, 55vw',
  width,
  height,
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full min-h-[260px] flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#141414] via-[#090909] to-[#1a1610] border border-[#383838] p-6 text-center"
      >
        <VelorMonogram size={48} className="text-[#C5A46D]" />
        <p className="font-serif text-lg tracking-wider text-[#E8E4DC]">
          {fallbackTitle}
        </p>
        <p className="text-xs uppercase tracking-[0.2em] text-[#A8A296]">
          Conceptual Packaging Study
        </p>
      </div>
    );
  }

  const dims = IMAGE_DIMENSIONS[src] ?? { width: 1376, height: 768 };
  const resolvedWidth = width ?? dims.width;
  const resolvedHeight = height ?? dims.height;
  const isLocalAssetJpg =
    src.startsWith('/src/assets/images/') && src.endsWith('.jpg');
  const basePath = isLocalAssetJpg ? src.slice(0, -4) : null;

  if (basePath) {
    return (
      <picture className="block h-full w-full">
        <source
          type="image/avif"
          srcSet={`${basePath}-800.avif 800w, ${basePath}.avif ${resolvedWidth}w`}
          sizes={sizes}
        />
        <source
          type="image/webp"
          srcSet={`${basePath}-800.webp 800w, ${basePath}.webp ${resolvedWidth}w`}
          sizes={sizes}
        />
        <img
          src={src}
          alt={alt}
          width={resolvedWidth}
          height={resolvedHeight}
          loading={loading}
          decoding={loading === 'eager' ? 'sync' : 'async'}
          fetchPriority={loading === 'eager' ? 'high' : 'low'}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className={className}
        />
      </picture>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      width={resolvedWidth}
      height={resolvedHeight}
      loading={loading}
      decoding={loading === 'eager' ? 'sync' : 'async'}
      fetchPriority={loading === 'eager' ? 'high' : 'low'}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};
