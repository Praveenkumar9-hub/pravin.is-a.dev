import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { Terminal, ShieldCheck, ArrowRight } from 'lucide-react';

interface BootSplashProps {
  onComplete: () => void;
}

const BOOT_LINES = [
  { tag: 'BOOT', text: 'praveen.exe // PERSONAL_OS v4.0', color: 'text-[var(--neon-cyan)]' },
  { tag: 'INIT', text: 'LOADING_MODULES: LINUX · PYTHON · C · CLOUD_SEC', color: 'text-[var(--electric-blue)]' },
  { tag: 'AUTH', text: 'IDENTITY_VERIFIED: PRAVEENKUMAR MOKASHI (EWIT)', color: 'text-[var(--green)]' },
];

export const BootSplash: React.FC<BootSplashProps> = ({ onComplete }) => {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    try {
      return !sessionStorage.getItem('praveen_boot_done');
    } catch {
      return false;
    }
  });
  const [progress, setProgress] = useState(0);

  const dismiss = () => {
    try {
      sessionStorage.setItem('praveen_boot_done', '1');
    } catch {
      // Ignore storage errors
    }
    setVisible(false);
    onComplete();
  };

  useEffect(() => {
    if (!visible || prefersReduced) {
      if (prefersReduced && visible) dismiss();
      return;
    }

    const start = performance.now();
    const duration = 1150;
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (elapsed < duration) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(dismiss, 140);
      }
    };

    rafId = requestAnimationFrame(tick);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') dismiss();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [visible, prefersReduced]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#06080F]/98 backdrop-blur-xl"
          role="dialog"
          aria-label="praveen.exe startup sequence"
        >
          <div className="w-full max-w-md rounded-2xl border border-[#232E48] bg-[#0B0F1A] p-6 shadow-[0_25px_70px_-10px_rgba(0,229,255,0.22)]">
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#1E2740]">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[#131A2C] border border-[#232E48] flex items-center justify-center">
                  <Terminal className="w-4 h-4 text-[#00E5FF]" />
                </div>
                <div>
                  <div className="font-space font-bold text-sm text-[#F5F7FF] tracking-tight">
                    praveen<span className="text-[#00E5FF] font-mono">.exe</span>
                  </div>
                  <div className="font-mono text-[10px] text-[#6A7694]">SYSTEM_BOOT_SEQUENCE</div>
                </div>
              </div>

              <button
                type="button"
                onClick={dismiss}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg font-mono text-[11px] font-semibold text-[#9AA5C2] hover:text-[#F5F7FF] bg-[#151B2B] border border-[#232E48] hover:border-[#00E5FF]/50 transition-colors cursor-pointer"
              >
                <span>Skip</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>

            <div className="flex flex-col gap-2 font-mono text-[11px] sm:text-xs mb-5">
              {BOOT_LINES.map((line, i) => (
                <motion.div
                  key={line.tag}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.25, delay: i * 0.18 }}
                  className="flex items-start gap-2"
                >
                  <span className={`font-bold shrink-0 ${line.color}`}>[{line.tag}]</span>
                  <span className="text-[#C3CCE3] break-all">{line.text}</span>
                </motion.div>
              ))}
            </div>

            <div className="flex flex-col gap-2">
              <div className="h-1.5 w-full rounded-full bg-[#151B2B] overflow-hidden border border-[#232E48]">
                <div
                  className="h-full bg-gradient-to-r from-[#536DFF] via-[#00E5FF] to-[#00F5A0] transition-all duration-75"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="flex items-center justify-between font-mono text-[10px] text-[#6A7694]">
                <span className="inline-flex items-center gap-1 text-[#00F5A0]">
                  <ShieldCheck className="w-3 h-3" />
                  <span>TLS_READY // HTTPS</span>
                </span>
                <span>{progress}%</span>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
