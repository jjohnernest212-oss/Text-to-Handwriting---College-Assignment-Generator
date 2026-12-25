import React from 'react';

interface AppLogoProps {
  className?: string;
  size?: number;
  variant?: 'monochrome' | 'brand' | 'sienna' | 'light';
}

/**
 * Official Human Handwriting AI logo (transparent background fountain nib + paper mark).
 */
export default function AppLogo({
  className = '',
  size = 28,
  variant = 'brand',
}: AppLogoProps) {
  const isLight = variant === 'light' || className.includes('text-white');

  return (
    <img
      src="/brand-logo.png"
      alt="Human Handwriting AI Logo"
      width={size}
      height={size}
      draggable={false}
      style={{ width: `${size}px`, height: `${size}px` }}
      className={`select-none shrink-0 object-contain ${
        isLight ? 'invert' : ''
      } ${className}`}
    />
  );
}
