import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';
import { GraduationCap, Shield, Compass, FileText, Download } from 'lucide-react';
import { PROFILE_DATA } from '../data/profile';

const AnimatedStatValue: React.FC<{ value: string }> = ({ value }) => {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const isSimpleNumber = /^\d{1,3}$/.test(value);
  const target = isSimpleNumber ? parseInt(value, 10) : 0;
  const [display, setDisplay] = useState(isSimpleNumber ? '00' : value);

  useEffect(() => {
    if (!isSimpleNumber || !inView) return;
    if (prefersReduced) {
      setDisplay(value);
      return;
    }

    let frame = 0;
    const total = 24;
    const timer = setInterval(() => {
      frame += 1;
      const next = Math.round((frame / total) * target);
      setDisplay(String(next).padStart(value.length, '0'));
      if (frame >= total) clearInterval(timer);
    }, 22);

    return () => clearInterval(timer);
  }, [inView, isSimpleNumber, target, value, prefersReduced]);

  return (
    <div ref={ref} className="font-space font-extrabold text-2xl sm:text-3xl text-[var(--neon-cyan)] tabular-nums">
      {isSimpleNumber ? display : value}
    </div>
  );
};

interface AboutProps {
  onOpenResume?: () => void;
}

export const About: React.FC<AboutProps> = ({ onOpenResume }) => {
  return (
    <section id="about" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="flex flex-col gap-2 mb-12 text-left"
        >
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[var(--neon-cyan)]" />
            <span className="font-mono text-xs font-bold text-[var(--neon-cyan)] uppercase tracking-wider">
              Identity &amp; Academic Profile
            </span>
          </div>
          <h2 className="font-space font-extrabold text-3xl sm:text-4xl text-[var(--text-primary)] m-0">
            About Praveenkumar Mokashi
          </h2>
          <p className="font-sans text-sm sm:text-base text-[var(--text-secondary)] max-w-2xl mt-1 m-0">
            Engineering foundations, systems curiosity, and a focused path toward Cloud Security Engineering.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-7 p-6 sm:p-8 rounded-2xl bg-[var(--surface)] border border-[var(--border)] shadow-[var(--shadow-sm)] flex flex-col gap-4 text-left"
          >
            <div className="flex items-center gap-2.5">
              <GraduationCap className="w-5 h-5 text-[var(--electric-blue)]" />
              <h3 className="font-space font-bold text-lg text-[var(--text-primary)] m-0">
                Academic Background &amp; Direction
              </h3>
            </div>

            <p className="font-sans text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed m-0">
              I am an <strong className="text-[var(--text-primary)] font-semibold">Electronics &amp; Communication Engineering (B.E. ECE, 2024–2028)</strong>{' '}
              undergraduate at <strong className="text-[var(--text-primary)] font-semibold">East West Institute of Technology (EWIT), Bengaluru</strong>.
            </p>

            <p className="font-sans text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed m-0">
              My technical focus bridges low-level systems and modern security: understanding how Linux manages processes, writing procedural C and Python automation, studying computer networking, and building toward a career as a{' '}
              <strong className="text-[var(--text-primary)] font-semibold">Cloud Security Engineer</strong>.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-2.5">
              {onOpenResume && (
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold text-white bg-[var(--electric-blue)] hover:brightness-110 transition-all cursor-pointer"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>Open Resume Viewer</span>
                </button>
              )}

              <a
                href={`${import.meta.env.BASE_URL}Praveen_resume.pdf`}
                download="Praveen_resume.pdf"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] bg-[var(--secondary)] border border-[var(--border)] hover:border-[var(--neon-cyan)] transition-all"
              >
                <Download className="w-3.5 h-3.5 text-[var(--neon-cyan)]" />
                <span>Download PDF</span>
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="lg:col-span-5 p-6 sm:p-8 rounded-2xl bg-[var(--surface)] border border-[var(--border)] shadow-[var(--shadow-sm)] flex flex-col justify-between gap-5 text-left"
          >
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2">
                <Compass className="w-5 h-5 text-[var(--neon-cyan)]" />
                <h3 className="font-space font-bold text-lg text-[var(--text-primary)] m-0">
                  Core Technical Interests
                </h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {PROFILE_DATA.interests.map((item) => (
                  <span
                    key={item}
                    className="px-3 py-1.5 rounded-lg font-mono text-xs font-medium bg-[var(--secondary)] text-[var(--text-primary)] border border-[var(--border)]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[var(--secondary)] border border-[var(--border)] flex items-start gap-3">
              <Shield className="w-5 h-5 text-[var(--green)] shrink-0 mt-0.5" />
              <div>
                <div className="font-mono text-[11px] font-bold text-[var(--green)] uppercase">
                  Career Direction
                </div>
                <div className="font-space font-bold text-sm text-[var(--text-primary)] mt-0.5">
                  {PROFILE_DATA.careerDirection}
                </div>
                <p className="font-sans text-xs text-[var(--text-secondary)] mt-1 m-0">
                  Focused on cloud infrastructure security, DevSecOps fundamentals, and defensive systems engineering.
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {PROFILE_DATA.stats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
              className="p-5 rounded-2xl bg-[var(--surface)] border border-[var(--border)] flex flex-col gap-1 text-left"
            >
              <AnimatedStatValue value={stat.value} />
              <div className="font-space font-bold text-sm text-[var(--text-primary)]">
                {stat.label}
              </div>
              <div className="font-sans text-xs text-[var(--text-muted)]">{stat.subtext}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
