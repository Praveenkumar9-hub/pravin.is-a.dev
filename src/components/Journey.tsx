import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { Briefcase, MapPin, Terminal } from 'lucide-react';
import { TIMELINE_DATA } from '../data/timeline';
import { getProviderLogo } from './common/ProviderLogos';

export const Journey: React.FC = () => {
  const prefersReduced = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 80%', 'end 60%'],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="experience" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="flex flex-col gap-2 mb-12 text-left"
        >
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[var(--violet)]" />
            <span className="font-mono text-xs font-bold text-[var(--violet)] uppercase tracking-wider">
              Verified Activity Log
            </span>
          </div>
          <h2 className="font-space font-extrabold text-3xl sm:text-4xl text-[var(--text-primary)] m-0">
            Experience &amp; Achievements
          </h2>
          <p className="font-sans text-sm sm:text-base text-[var(--text-secondary)] max-w-2xl mt-1 m-0">
            Internships, developer community participation, cloud programs, and hackathon project coordination.
          </p>
        </motion.div>

        <div ref={containerRef} className="relative pl-6 sm:pl-8 flex flex-col gap-6 max-w-4xl text-left">
          {/* Static base rail */}
          <div
            aria-hidden="true"
            className="absolute left-0 top-2 bottom-2 w-px bg-[var(--border)]"
          />

          {/* Scroll-driven glowing timeline trace */}
          <motion.div
            aria-hidden="true"
            style={{
              scaleY: prefersReduced ? 1 : lineScale,
              transformOrigin: 'top',
            }}
            className="absolute left-0 top-2 bottom-2 w-[2px] -ml-[0.5px] bg-gradient-to-b from-[var(--neon-cyan)] via-[var(--electric-blue)] to-[var(--violet)] shadow-[0_0_12px_rgba(0,229,255,0.5)]"
          />

          {TIMELINE_DATA.map((item, idx) => {
            const orgLogo = getProviderLogo(item.organization, 26);

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -14 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.07 }}
                whileHover={{ x: 4 }}
                className="relative p-6 rounded-2xl bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--electric-blue)] transition-colors shadow-[var(--shadow-sm)] flex flex-col gap-3"
              >
                {/* Glowing timeline node */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[30px] sm:-left-[38px] top-7 w-3 h-3 rounded-full bg-[var(--neon-cyan)] ring-4 ring-[var(--bg)] shadow-[0_0_10px_var(--neon-cyan)]"
                />

                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div className="p-2.5 rounded-xl bg-[var(--secondary)] border border-[var(--border)] flex items-center justify-center shrink-0">
                      {orgLogo ? (
                        orgLogo
                      ) : item.type === 'project' ? (
                        <Terminal className="w-5 h-5 text-[var(--neon-cyan)]" />
                      ) : (
                        <Briefcase className="w-5 h-5 text-[var(--electric-blue)]" />
                      )}
                    </div>

                    <div>
                      <h3 className="font-space font-bold text-base sm:text-lg text-[var(--text-primary)] m-0">
                        {item.title}
                      </h3>
                      <div className="font-sans text-xs sm:text-sm font-medium text-[var(--electric-blue)] mt-0.5">
                        {item.organization}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col sm:items-end gap-1">
                    <span className="px-2.5 py-0.5 rounded-full font-mono text-[11px] font-semibold bg-[var(--secondary)] text-[var(--text-secondary)] border border-[var(--border)]">
                      {item.date}
                    </span>
                    {item.location && (
                      <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[var(--text-muted)]">
                        <MapPin className="w-3 h-3" />
                        <span>{item.location}</span>
                      </span>
                    )}
                  </div>
                </div>

                <p className="font-sans text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed m-0">
                  {item.description}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {item.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-0.5 rounded-md font-mono text-[10px] bg-[var(--secondary)] text-[var(--text-secondary)] border border-[var(--border)]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
