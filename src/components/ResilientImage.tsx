import React, { useState } from 'react';
import { VelorMonogram } from './VelorLogo';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle = 'VÉLOR Concept Visual',
  loading = 'lazy',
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

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding={loading === 'eager' ? 'sync' : 'async'}
      fetchPriority={loading === 'eager' ? 'high' : 'auto'}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};
