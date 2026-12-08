import React from 'react';
import { motion } from 'motion/react';
import { GraduationCap, Compass, FileText, ArrowUpRight, Award, Mail } from 'lucide-react';
import { PROFILE_DATA } from '../data/profile';
import { primaryCtaClass, secondaryCtaClass } from './common/BrandButtons';

interface AboutProps {
  onOpenResume?: () => void;
}

export const About: React.FC<AboutProps> = ({ onOpenResume }) => {
  return (
    <section id="about" className="py-20 border-t border-[var(--border)] relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.35 }}
          className="flex flex-col gap-2 mb-10 text-left"
        >
          <span className="font-mono text-xs font-semibold text-[var(--emerald)] uppercase tracking-wider">
            01 // About
          </span>
          <h2 className="font-space font-bold text-2xl sm:text-3xl text-[var(--text-primary)] m-0">
            Background &amp; Engineering Focus
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 text-left">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35 }}
            className="lg:col-span-7 p-6 sm:p-8 rounded-2xl bg-[var(--surface)] border border-[var(--border)] flex flex-col justify-between gap-5"
          >
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-2.5">
                <GraduationCap className="w-5 h-5 text-[var(--emerald)]" />
                <h3 className="font-space font-bold text-lg text-[var(--text-primary)] m-0">
                  Praveenkumar Mokashi
                </h3>
              </div>

              <p className="font-sans text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed m-0">
                I am an <strong className="text-[var(--text-primary)] font-semibold">Electronics and Communication Engineering</strong> undergraduate (2024–2028) at{' '}
                <strong className="text-[var(--text-primary)] font-semibold">East West Institute of Technology (EWIT), Bengaluru</strong>, focused on cybersecurity and secure systems.
              </p>

              <p className="font-sans text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed m-0">
                I am actively developing practical knowledge in <strong className="text-[var(--text-primary)] font-semibold">Linux, Python, networking, and cloud security</strong>, with a growing focus on{' '}
                <strong className="text-[var(--text-primary)] font-semibold">DevSecOps</strong> and <strong className="text-[var(--text-primary)] font-semibold">vulnerability assessment</strong>.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              {onOpenResume && (
                <button
                  type="button"
                  onClick={onOpenResume}
                  className={primaryCtaClass}
                >
                  <FileText className="w-4 h-4" />
                  <span>Download Resume</span>
                </button>
              )}

              <a
                href="/about/"
                className={secondaryCtaClass}
              >
                <span>About Me</span>
                <ArrowUpRight className="w-4 h-4 text-[var(--emerald)]" />
              </a>

              <a
                href="#certificates"
                className={secondaryCtaClass}
              >
                <Award className="w-4 h-4 text-[var(--emerald)]" />
                <span>Explore Certificates</span>
              </a>

              <a
                href="#contact"
                className={secondaryCtaClass}
              >
                <Mail className="w-4 h-4 text-[var(--emerald)]" />
                <span>Contact Me</span>
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: 0.06 }}
            className="lg:col-span-5 p-6 sm:p-8 rounded-2xl bg-[var(--surface)] border border-[var(--border)] flex flex-col gap-4"
          >
            <div className="flex items-center gap-2.5">
              <Compass className="w-5 h-5 text-[var(--emerald)]" />
              <h3 className="font-space font-bold text-lg text-[var(--text-primary)] m-0">
                Areas of Interest
              </h3>
            </div>

            <div className="flex flex-wrap gap-2">
              {PROFILE_DATA.interests.map((interest) => (
                <span
                  key={interest}
                  className="px-3 py-1.5 rounded-lg font-mono text-xs text-[var(--text-primary)] bg-[var(--secondary)] border border-[var(--border)]"
                >
                  {interest}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
