import React from 'react';

interface VelorMonogramProps {
  className?: string;
  size?: number;
}

export const VelorMonogram: React.FC<VelorMonogramProps> = ({
  className = '',
  size = 40,
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="4"
        y="4"
        width="56"
        height="56"
        stroke="currentColor"
        strokeWidth="1"
        strokeOpacity="0.45"
      />
      <path
        d="M17 17H24.5L32.8 40.5L40.5 17H47L34.5 49H30L17 17Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="miter"
      />
      <path
        d="M21 17L32.2 46.5"
        stroke="currentColor"
        strokeWidth="1"
        strokeOpacity="0.75"
      />
    </svg>
  );
};
