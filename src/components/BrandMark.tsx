import React from 'react';

interface BrandMarkProps {
  variant?: 'light' | 'dark' | 'mono-dark' | 'mono-light';
  size?: 'sm' | 'md' | 'lg';
  showWordmark?: boolean;
  showTagline?: boolean;
  className?: string;
}

export function BrandMark({
  variant = 'light',
  size = 'md',
  showWordmark = true,
  showTagline = false,
  className = '',
}: BrandMarkProps) {
  const isDarkBg = variant === 'dark' || variant === 'mono-light';
  const primaryColor =
    variant === 'mono-dark'
      ? '#000000'
      : variant === 'mono-light'
        ? '#FFFFFF'
        : isDarkBg
          ? '#F2F0EA'
          : '#0B132B';
  const accentColor =
    variant === 'mono-dark'
      ? '#000000'
      : variant === 'mono-light'
        ? '#FFFFFF'
        : isDarkBg
          ? '#C59B52'
          : '#B8860B';

  const dimensions = {
    sm: { icon: 32, text: 'text-lg', tagline: 'text-[8px]' },
    md: { icon: 40, text: 'text-xl', tagline: 'text-[9px]' },
    lg: { icon: 56, text: 'text-3xl', tagline: 'text-[10px]' },
  }[size];

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      {/* Monograma LP — Escuadra arquitectónica (L) + Vértice ascendente (P) */}
      <svg
        width={dimensions.icon}
        height={dimensions.icon}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Monograma LP LicitadorPro"
        className="shrink-0"
      >
        {/* Escuadra exterior L */}
        <path
          d="M16 32L25 23V66H48L39 75H16V32Z"
          fill={primaryColor}
        />
        {/* Escuadra interior L */}
        <path
          d="M31 20L40 11V52H51V61H31V20Z"
          fill={primaryColor}
        />
        {/* Arco estructural de la P */}
        <path
          d="M44 26H64C76.5 26 84 33.5 84 44.5C84 55.5 76.5 61 64 61H56L63 52H64C71.5 52 75 49 75 44.5C75 39.5 71.5 35 64 35H52L44 26Z"
          fill={primaryColor}
        />
        {/* Vértice ascendente superior P en Latón */}
        <path
          d="M50 11H66L75 20V47L66 56V20H50V11Z"
          fill={accentColor}
        />
        {/* Vector vertical ascendente inferior P en Latón */}
        <path
          d="M49 52L58 43V80L49 89V52Z"
          fill={accentColor}
        />
      </svg>

      {showWordmark && (
        <div className="flex flex-col leading-none">
          <span
            className={`font-serif font-semibold tracking-editorial ${dimensions.text}`}
            style={{ color: primaryColor }}
          >
            LicitadorPro
          </span>
          {showTagline && (
            <span
              className={`mt-1 font-sans font-medium uppercase tracking-[0.16em] ${dimensions.tagline}`}
              style={{ color: isDarkBg ? 'rgba(242, 240, 234, 0.72)' : '#4A5058' }}
            >
              ARQUITECTURA DE LICITACIONES · CONSULTORÍA ESTRATÉGICA
            </span>
          )}
        </div>
      )}
    </div>
  );
}
