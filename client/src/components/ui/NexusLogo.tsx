import React from 'react';

interface NexusLogoProps {
  /** Fixed pixel width & height (square aspect ratio preserved). Omit when supplying responsive width/height classes in className. */
  size?: number;
  className?: string;
  alt?: string;
  /** Subtle hairline border to distinguish the pure black mark on dark charcoal surfaces. */
  bordered?: boolean;
  /** Use eager loading for above-the-fold marks like navbar and splash screen. */
  priority?: boolean;
}

const LOGO_SRC = '/icons/nexus-logo.png?v=3';

export const NexusLogo: React.FC<NexusLogoProps> = ({
  size,
  className = '',
  alt = 'Nexus Smart Blind Stick logo',
  bordered = true,
  priority = false,
}) => {
  const inlineStyle =
    typeof size === 'number' ? { width: size, height: size } : undefined;
  const dimensionAttr = typeof size === 'number' ? size : 48;

  return (
    <span
      className={`inline-flex items-center justify-center shrink-0 flex-none aspect-square bg-black overflow-hidden rounded-md select-none ${
        bordered ? 'border border-white/15' : ''
      } ${className}`}
      style={inlineStyle}
    >
      <img
        src={LOGO_SRC}
        alt={alt}
        width={dimensionAttr}
        height={dimensionAttr}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        draggable={false}
        className="w-full h-full object-contain block"
      />
    </span>
  );
};
