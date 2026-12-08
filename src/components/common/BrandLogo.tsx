import React from 'react';

export type BrandLogoVariant = 'symbol' | 'horizontal' | 'compact' | 'monochrome';

interface BrandLogoProps {
  variant?: BrandLogoVariant;
  size?: number | 'sm' | 'md' | 'lg';
  className?: string;
  showTag?: boolean;
  tagText?: string;
}

export const BrandSymbol: React.FC<{ size?: number; className?: string }> = ({
  size = 28,
  className = '',
}) => (
  <img
    src="/favicon.png"
    alt=""
    width={size}
    height={size}
    style={{ width: size, height: size }}
    className={`shrink-0 object-cover rounded-md ${className}`}
    aria-hidden="true"
  />
);

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'horizontal',
  size = 'md',
  className = '',
}) => {
  const pixelSize =
    typeof size === 'number'
      ? size
      : size === 'sm'
      ? 22
      : size === 'lg'
      ? 34
      : 26;

  if (variant === 'symbol' || variant === 'compact') {
    return (
      <div
        className={`inline-flex items-center select-none ${className}`}
        role="img"
        aria-label="Praveenkumar Mokashi logo"
      >
        <BrandSymbol size={pixelSize} />
      </div>
    );
  }

  return (
    <div
      className={`inline-flex items-center gap-2.5 select-none group ${className}`}
      role="img"
      aria-label="Praveenkumar Mokashi"
    >
      <div
        style={{ width: pixelSize + 4, height: pixelSize + 4 }}
        className="rounded-lg overflow-hidden border border-[var(--border)] bg-[var(--surface)] group-hover:border-[var(--emerald)] transition-colors shrink-0"
      >
        <BrandSymbol size={pixelSize + 4} className="rounded-none" />
      </div>

      <span className="font-space font-bold tracking-tight text-sm sm:text-base text-[var(--text-primary)] group-hover:text-[var(--emerald-light)] transition-colors">
        Praveenkumar Mokashi
      </span>
    </div>
  );
};

export default BrandLogo;
