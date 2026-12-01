import React, { useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from 'motion/react';

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
  maxTilt?: number;
}

export const TiltCard: React.FC<TiltCardProps> = ({
  children,
  className = '',
  spotlightColor = 'rgba(0, 229, 255, 0.14)',
  maxTilt = 5,
}) => {
  const prefersReduced = useReducedMotion();
  const [hovering, setHovering] = useState(false);
  const [spot, setSpot] = useState({ x: 50, y: 50 });

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [maxTilt, -maxTilt]), {
    stiffness: 260,
    damping: 26,
  });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-maxTilt, maxTilt]), {
    stiffness: 260,
    damping: 26,
  });

  const isFinePointer =
    typeof window !== 'undefined' && window.matchMedia('(pointer: fine)').matches;

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !isFinePointer) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    mx.set(px - 0.5);
    my.set(py - 0.5);
    setSpot({ x: Math.round(px * 100), y: Math.round(py * 100) });
  };

  const handleLeave = () => {
    setHovering(false);
    mx.set(0);
    my.set(0);
  };

  return (
    <div style={{ perspective: 900 }} className="h-full">
      <motion.div
        onMouseEnter={() => isFinePointer && !prefersReduced && setHovering(true)}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={prefersReduced || !isFinePointer ? undefined : { rotateX, rotateY }}
        className={`relative h-full ${className}`}
      >
        {hovering && !prefersReduced && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300 z-0"
            style={{
              background: `radial-gradient(280px circle at ${spot.x}% ${spot.y}%, ${spotlightColor}, transparent 70%)`,
            }}
          />
        )}
        <div className="relative z-10 h-full flex flex-col justify-between">{children}</div>
      </motion.div>
    </div>
  );
};

interface MagneticWrapProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}

export const MagneticWrap: React.FC<MagneticWrapProps> = ({
  children,
  className = '',
  strength = 6,
}) => {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 320, damping: 22 });
  const sy = useSpring(y, { stiffness: 320, damping: 22 });

  const isFinePointer =
    typeof window !== 'undefined' && window.matchMedia('(pointer: fine)').matches;

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !isFinePointer || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = ((e.clientX - rect.left) / rect.width - 0.5) * 2 * strength;
    const dy = ((e.clientY - rect.top) / rect.height - 0.5) * 2 * strength;
    x.set(dx);
    y.set(dy);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={prefersReduced || !isFinePointer ? undefined : { x: sx, y: sy }}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
};

export const SectionSeparator: React.FC = () => (
  <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full" aria-hidden="true">
    <motion.div
      initial={{ scaleX: 0, opacity: 0 }}
      whileInView={{ scaleX: 1, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      style={{ transformOrigin: 'left' }}
      className="h-px w-full bg-gradient-to-r from-transparent via-[var(--neon-cyan)]/45 to-transparent"
    />
  </div>
);

