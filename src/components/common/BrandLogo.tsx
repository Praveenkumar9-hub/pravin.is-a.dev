import React from 'react';
import { motion } from 'framer-motion';

export type BrandLogoVariant = 'symbol' | 'horizontal' | 'compact' | 'monochrome';

interface BrandLogoProps {
  variant?: BrandLogoVariant;
  size?: number | 'sm' | 'md' | 'lg';
  className?: string;
  color?: string;
  showTag?: boolean;
  tagText?: string;
}

export const BrandSymbol: React.FC<{
  size?: number;
  className?: string;
  color?: string;
  monochrome?: boolean;
}> = ({ size = 28, className = '' }) => {
  return (
    <img
      src="/favicon.png"
      alt=""
      width={size}
      height={size}
      style={{ width: size, height: size }}
      className={`shrink-0 object-cover rounded-md transition-transform ${className}`}
      aria-hidden="true"
    />
  );
};

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'horizontal',
  size = 'md',
  className = '',
  color,
  showTag = false,
  tagText = 'NODE',
}) => {
  const pixelSize =
    typeof size === 'number'
      ? size
      : size === 'sm'
      ? 22
      : size === 'lg'
      ? 34
      : 28;

  if (variant === 'symbol') {
    return <BrandSymbol size={pixelSize} className={className} />;
  }

  if (variant === 'compact') {
    return (
      <div
        className={`inline-flex items-center select-none ${className}`}
        role="img"
        aria-label="praveen.exe logo"
      >
        <BrandSymbol size={pixelSize} />
      </div>
    );
  }

  if (variant === 'monochrome') {
    return (
      <div
        className={`inline-flex items-center gap-2 select-none ${className}`}
        role="img"
        aria-label="praveen.exe logo"
      >
        <BrandSymbol size={pixelSize} monochrome color={color || 'currentColor'} />
        <span
          className="font-space font-extrabold tracking-tight leading-none text-left"
          style={{ fontSize: pixelSize * 0.72 }}
        >
          praveen<span className="font-mono font-bold text-xs opacity-80">.exe</span>
        </span>
      </div>
    );
  }

  // Default: 'horizontal' (Sleek, seamless, zero awkward gaps)
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      className={`inline-flex items-center gap-2.5 select-none group cursor-pointer ${className}`}
      role="img"
      aria-label="praveen.exe brand logo"
    >
      {/* Logo Badge */}
      <div
        style={{
          width: pixelSize + 4,
          height: pixelSize + 4,
        }}
        className="rounded-lg flex items-center justify-center relative overflow-hidden bg-[var(--surface)] border border-[var(--border)] group-hover:border-[var(--neon-cyan)]/50 group-hover:shadow-[0_0_15px_-3px_rgba(0,240,255,0.4)] transition-all duration-300 shrink-0"
      >
        <BrandSymbol size={pixelSize + 4} className="rounded-none" />
      </div>

      {/* Typography: praveen.exe in one seamless locked typographic unit */}
      <div className="flex items-center gap-1.5 leading-none">
        <span className="font-space font-bold tracking-tight text-base sm:text-lg text-[var(--text-primary)] group-hover:text-[var(--electric-blue)] transition-colors">
          praveen<span className="font-mono font-bold text-[var(--neon-cyan)]">.exe</span>
        </span>

        {showTag && (
          <span className="font-mono text-[9px] px-1.5 py-0.5 rounded bg-[var(--surface)] text-[var(--neon-cyan)] border border-[var(--border)] font-semibold uppercase tracking-wider hidden lg:inline">
            {tagText}
          </span>
        )}
      </div>
    </motion.div>
  );
};

export default BrandLogo;
