import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'motion/react';

export const CustomCursor: React.FC = () => {
  const prefersReduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const ringX = useSpring(cursorX, { stiffness: 360, damping: 28, mass: 0.5 });
  const ringY = useSpring(cursorY, { stiffness: 360, damping: 28, mass: 0.5 });

  useEffect(() => {
    if (typeof window === 'undefined' || prefersReduced) return;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (!finePointer) return;

    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      setIsVisible(true);

      const target = e.target as HTMLElement | null;
      const interactive = Boolean(target?.closest('a, button, [role="button"], input, textarea'));
      setIsHovering(interactive);
    };

    const onLeave = () => setIsVisible(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [prefersReduced, cursorX, cursorY]);

  if (!enabled || !isVisible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[90] hidden md:block" aria-hidden="true">
      <motion.div
        style={{ x: ringX, y: ringY }}
        animate={{
          scale: isHovering ? 1.45 : 1,
          borderColor: isHovering ? 'rgba(0, 229, 255, 0.75)' : 'rgba(83, 109, 255, 0.45)',
        }}
        transition={{ duration: 0.15 }}
        className="fixed top-0 left-0 -ml-4 -mt-4 w-8 h-8 rounded-full border pointer-events-none"
      />
      <motion.div
        style={{ x: cursorX, y: cursorY }}
        className="fixed top-0 left-0 -ml-1 -mt-1 w-2 h-2 rounded-full bg-[var(--neon-cyan)] shadow-[0_0_10px_var(--neon-cyan)] pointer-events-none"
      />
    </div>
  );
};

