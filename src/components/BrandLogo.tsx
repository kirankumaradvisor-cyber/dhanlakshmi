import { useState } from 'react';
import { LOGO_URL } from '../types';

interface BrandLogoProps {
  className?: string;
}

export function BrandLogo({ className = 'w-12 h-12 rounded-lg' }: BrandLogoProps) {
  const [imgError, setImgError] = useState(false);

  if (imgError) {
    return (
      <div
        className={`${className} bg-navy-950 border border-gold-500/50 flex items-center justify-center shrink-0 shadow-sm`}
        aria-label="Dhanlakshmi Financial Consulting Monogram"
      >
        <span className="font-serif font-bold text-gold-400 text-sm tracking-wider">DFC</span>
      </div>
    );
  }

  return (
    <img
      src={LOGO_URL}
      alt="Dhanlakshmi Financial Consulting Logo"
      referrerPolicy="no-referrer"
      onError={() => setImgError(true)}
      className={`${className} object-cover border border-gold-500/40 shadow-sm shrink-0 bg-navy-950`}
    />
  );
}
