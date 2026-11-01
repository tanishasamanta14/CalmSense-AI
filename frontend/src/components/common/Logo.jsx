import React from 'react';
import { Link } from 'react-router-dom';

// High-resolution transparent logo assets
import logoHorizontal from '../../assets/calmsense-logo-horizontal.png';
import logoHorizontalTagline from '../../assets/calmsense-logo-horizontal-tagline.png';
import logoFull from '../../assets/calmsense-logo-full.png';
import logoEmblem from '../../assets/calmsense-logo-emblem.png';

/**
 * Reusable CalmSense AI Brand Logo Component
 *
 * @param {'xs'|'sm'|'md'|'lg'|'xl'} size - Scale of the logo
 * @param {'horizontal'|'full'|'emblem'} variant - Layout variant:
 *   - 'horizontal': Emblem + "CalmSense AI" wordmark (default for Navbar & Sidebar)
 *   - 'full': Stacked emblem + "CalmSense AI" + "Understand · Manage · Feel Better" tagline (for Landing & Auth)
 *   - 'emblem': Lotus-profile emblem mark only (for compact icons, avatars, mobile)
 * @param {boolean} showText - Backward compatibility flag (if false, renders emblem only)
 * @param {boolean} showTagline - When true on horizontal variant, renders tagline underneath wordmark
 * @param {string|null} to - Target route for navigation (defaults to '/', pass null for non-link)
 * @param {string} className - Additional CSS classes
 * @param {string} alt - Accessibility alt text
 */
export default function Logo({
  size = 'md',
  variant = 'horizontal',
  showText = true,
  showTagline = false,
  className = '',
  to = '/',
  alt = 'CalmSense AI'
}) {
  // If showText is explicitly false, fallback to emblem only
  const activeVariant = !showText ? 'emblem' : variant;

  let logoSrc;
  let sizeClass;

  if (activeVariant === 'emblem') {
    logoSrc = logoEmblem;
    const emblemSizes = {
      xs: 'h-6 w-auto',
      sm: 'h-7 w-auto',
      md: 'h-9 w-auto',
      lg: 'h-11 sm:h-12 w-auto',
      xl: 'h-14 sm:h-16 w-auto',
    };
    sizeClass = emblemSizes[size] || emblemSizes.md;
  } else if (activeVariant === 'full') {
    logoSrc = logoFull;
    const fullSizes = {
      xs: 'h-12 w-auto',
      sm: 'h-16 w-auto',
      md: 'h-20 sm:h-24 w-auto',
      lg: 'h-24 sm:h-28 w-auto',
      xl: 'h-32 sm:h-36 w-auto',
    };
    sizeClass = fullSizes[size] || fullSizes.md;
  } else {
    // horizontal variant (emblem + wordmark, ideal for Navbar & Sidebar)
    logoSrc = showTagline ? logoHorizontalTagline : logoHorizontal;
    const horizontalSizes = {
      xs: 'h-6 w-auto',
      sm: 'h-7 sm:h-8 w-auto',
      md: 'h-8 sm:h-9 w-auto',
      lg: 'h-10 sm:h-11 w-auto',
      xl: 'h-12 sm:h-14 w-auto',
    };
    sizeClass = horizontalSizes[size] || horizontalSizes.md;
  }

  const imageElement = (
    <img
      src={logoSrc}
      alt={alt}
      className={`select-none object-contain transition-transform duration-200 ${sizeClass} ${className}`}
      loading="eager"
      decoding="async"
    />
  );

  if (to) {
    return (
      <Link
        to={to}
        className="inline-flex items-center hover:opacity-90 active:scale-[0.98] transition-all focus:outline-hidden"
        aria-label="CalmSense AI Home"
      >
        {imageElement}
      </Link>
    );
  }

  return <div className="inline-flex items-center">{imageElement}</div>;
}
