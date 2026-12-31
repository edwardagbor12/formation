import React from 'react';

interface SociLogoProps {
  /** Height class for the logo frame (width scales cleanly at 2:1 to trim empty white canvas). */
  className?: string;
  /** Wrap in a crisp white plaque when placed on dark navy backgrounds. */
  onDark?: boolean;
}

export const SOCI_LOGO_SRC = '/assets/aistudio/image_2fd3e76a.png';

/**
 * Official SOCI SARL logo image.
 * The source asset is a 627x627 white canvas with the wordmark centered vertically,
 * so object-cover inside a 2:1 box frames the full mark and slogan cleanly.
 */
export const SociLogo: React.FC<SociLogoProps> = ({
  className = 'h-12',
  onDark = false,
}) => {
  const imgFrame = (
    <span className={`inline-flex items-center overflow-hidden aspect-[2/1] shrink-0 ${className}`}>
      <img
        src={SOCI_LOGO_SRC}
        alt="SOCI SARL — La SOlution de vos Conceptions Industrielles"
        className="w-full h-full object-cover object-center select-none mix-blend-multiply"
      />
    </span>
  );

  if (onDark) {
    return (
      <span className="inline-flex items-center justify-center bg-white rounded-lg px-3 py-1 shadow-sm shrink-0">
        {imgFrame}
      </span>
    );
  }

  return imgFrame;
};
