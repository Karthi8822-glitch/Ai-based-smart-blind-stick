import React from 'react';

interface NexusLogoProps {
  /** Pixel width & height (square aspect ratio preserved). */
  size?: number;
  className?: string;
  alt?: string;
  /** Subtle hairline border to distinguish the pure black mark on dark charcoal surfaces. */
  bordered?: boolean;
  /** Use eager loading for above-the-fold marks like navbar and splash screen. */
  priority?: boolean;
}

export const NexusLogo: React.FC<NexusLogoProps> = ({
  size = 32,
  className = '',
  alt = 'Nexus Smart Blind Stick logo',
  bordered = true,
  priority = false,
}) => {
  return (
    <span
      className={`inline-flex items-center justify-center shrink-0 aspect-square bg-black overflow-hidden rounded-md select-none ${
        bordered ? 'border border-white/15' : ''
      } ${className}`}
      style={{ width: size, height: size }}
    >
      <img
        src="/icons/nexus-logo.png"
        alt={alt}
        width={size}
        height={size}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        draggable={false}
        className="w-full h-full object-contain block"
      />
    </span>
  );
};
