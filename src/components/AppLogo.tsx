import React from 'react';

interface AppLogoProps {
  className?: string;
  size?: number;
  variant?: 'monochrome' | 'brand' | 'sienna' | 'light';
  animated?: boolean;
}

/**
 * 3D anime fountain-pen & folded sheet logo — made by plenty.
 */
export default function AppLogo({
  className = '',
  size = 34,
  animated = true,
}: AppLogoProps) {
  return (
    <img
      src="/brand-logo-anime.png"
      alt="Human Handwriting 3D logo made by plenty"
      width={size}
      height={size}
      draggable={false}
      referrerPolicy="no-referrer"
      style={{ width: `${size}px`, height: `${size}px` }}
      className={`select-none shrink-0 object-contain ${
        animated ? 'logo-3d-anime' : ''
      } ${className}`}
    />
  );
}
