import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';

const FLOATING_NODES = [
  { label: '0x4F', top: '16%', left: '8%', delay: 0 },
  { label: 'TLS_1.3', top: '28%', left: '88%', delay: 1.2 },
  { label: 'IAM', top: '62%', left: '6%', delay: 0.6 },
  { label: 'SEC_OPS', top: '76%', left: '90%', delay: 1.8 },
];

export const ModernBackground: React.FC = () => {
  const prefersReduced = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [mousePos, setMousePos] = useState({ x: 50, y: 20 });
  const { scrollYProgress } = useScroll();
  const auraY = useTransform(scrollYProgress, [0, 1], [0, 140]);

  useEffect(() => {
    if (prefersReduced || typeof window === 'undefined') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const isMobile = window.innerWidth < 768;
    const count = isMobile ? 16 : 36;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const nodes = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 1.4 + 0.9,
      color: i % 2 === 0 ? '#00E5FF' : '#536DFF',
    }));

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const onMove = (e: MouseEvent) => {
      setMousePos({
        x: Math.round((e.clientX / window.innerWidth) * 100),
        y: Math.round((e.clientY / window.innerHeight) * 100),
      });
    };

    window.addEventListener('resize', onResize);
    if (!isMobile) window.addEventListener('mousemove', onMove, { passive: true });

    let rafId = 0;
    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = n.color;
        ctx.globalAlpha = 0.35;
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const d = Math.hypot(n.x - m.x, n.y - m.y);
          if (d < 120) {
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.strokeStyle = n.color;
            ctx.globalAlpha = (1 - d / 120) * 0.11;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }
      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('mousemove', onMove);
    };
  }, [prefersReduced]);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
      {/* Slowly drifting precision cyber grid */}
      <motion.div
        animate={prefersReduced ? undefined : { y: [0, 48] }}
        transition={
          prefersReduced
            ? undefined
            : { duration: 14, repeat: Infinity, ease: 'linear' }
        }
        className="absolute -inset-y-12 inset-x-0 opacity-[0.045]"
        style={{
          backgroundImage:
            'linear-gradient(to right, var(--border-bright) 1px, transparent 1px), linear-gradient(to bottom, var(--border-bright) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      {/* Digital network particles & connection lines */}
      {!prefersReduced && <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />}

      {/* Subtle scanning horizontal laser */}
      {!prefersReduced && (
        <motion.div
          animate={{ y: ['-10vh', '110vh'] }}
          transition={{ duration: 11, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--neon-cyan)]/25 to-transparent"
        />
      )}

      {/* Scroll-linked parallax ambient aura */}
      <motion.div
        style={{
          y: prefersReduced ? 0 : auraY,
          background:
            'radial-gradient(circle, rgba(0, 229, 255, 0.30) 0%, rgba(83, 109, 255, 0.22) 45%, transparent 75%)',
        }}
        className="absolute -top-40 left-1/2 -translate-x-1/2 w-[920px] h-[520px] rounded-full blur-[140px] opacity-25"
      />

      {/* Subtle floating HUD markers */}
      {!prefersReduced &&
        FLOATING_NODES.map((node) => (
          <motion.span
            key={node.label}
            initial={{ opacity: 0.12 }}
            animate={{ y: [-6, 6, -6], opacity: [0.12, 0.26, 0.12] }}
            transition={{
              duration: 6,
              delay: node.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            style={{ top: node.top, left: node.left }}
            className="hidden lg:inline-block absolute font-mono text-[10px] tracking-widest text-[var(--neon-cyan)] select-none"
          >
            {node.label}
          </motion.span>
        ))}

      {/* Subtle desktop pointer spotlight */}
      {!prefersReduced && (
        <div
          className="hidden md:block absolute inset-0 transition-opacity duration-500"
          style={{
            background: `radial-gradient(540px circle at ${mousePos.x}% ${mousePos.y}%, rgba(0, 229, 255, 0.065), transparent 65%)`,
          }}
        />
      )}
    </div>
  );
};

export default ModernBackground;
