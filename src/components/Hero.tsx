import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDown, Download, ShieldCheck, GraduationCap, MapPin } from 'lucide-react';
import { PROFILE_DATA } from '../data/profile';
import { GitHubButton, LinkedInButton, primaryCtaClass, secondaryCtaClass } from './common/BrandButtons';

interface HeroProps {
  onOpenResume?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume }) => {
  const [imgError, setImgError] = useState(false);

  const scrollToProjects = () => {
    const el = document.getElementById('projects');
    if (!el) return;
    const offset = el.getBoundingClientRect().top + window.scrollY - 76;
    window.scrollTo({ top: Math.max(0, offset), behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-[88vh] flex flex-col justify-center pt-28 pb-16"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column */}
          <div className="lg:col-span-7 flex flex-col gap-5 text-left">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[var(--surface)] border border-[var(--border)] w-fit"
            >
              <span className="w-2 h-2 rounded-full bg-[var(--emerald)]" />
              <span className="font-mono text-[11px] font-medium text-[var(--text-secondary)]">
                B.E. ECE Undergraduate &bull; EWIT, Bengaluru &bull; 2024–2028
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.05 }}
              className="flex flex-col gap-2.5"
            >
              <h1 className="font-space font-extrabold text-3xl sm:text-5xl lg:text-[3.25rem] text-[var(--text-primary)] tracking-tight leading-[1.08] m-0">
                Praveenkumar{' '}
                <span className="text-[var(--emerald-light)]">Mokashi</span>
              </h1>
              <p className="font-space font-semibold text-base sm:text-xl text-[var(--text-secondary)] m-0">
                Aspiring DevSecOps &amp; Cybersecurity Engineer
              </p>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="font-sans text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed max-w-xl m-0"
            >
              <span className="text-[var(--text-primary)] font-medium">
                Engineering Secure Digital Experiences.
              </span>{' '}
              Building secure systems, exploring cloud security, and developing practical cybersecurity skills.
            </motion.p>

            {/* Primary Actions */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.15 }}
              className="flex flex-wrap items-center gap-3 pt-2"
            >
              <button
                type="button"
                onClick={scrollToProjects}
                className={primaryCtaClass}
              >
                <span>View My Projects</span>
                <ArrowDown className="w-4 h-4" />
              </button>

              <a
                href={`${import.meta.env.BASE_URL}Praveen_resume.pdf`}
                download="Praveen_resume.pdf"
                onClick={(e) => {
                  if (onOpenResume) {
                    e.preventDefault();
                    onOpenResume();
                  }
                }}
                className={secondaryCtaClass}
              >
                <Download className="w-4 h-4 text-[var(--emerald)]" />
                <span>Download Resume</span>
              </a>

              <GitHubButton href={PROFILE_DATA.socials.github} label="GitHub Profile" />
              <LinkedInButton href={PROFILE_DATA.socials.linkedin} label="Connect on LinkedIn" />
            </motion.div>
          </div>

          {/* Right Column: Existing Profile Photograph */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="w-full max-w-[340px] sm:max-w-[380px] rounded-2xl bg-gradient-to-b from-[var(--surface)] to-[var(--secondary)] border border-[var(--border)] p-4 shadow-[var(--shadow-lg)] flex flex-col gap-4">
              <div className="relative aspect-square rounded-xl overflow-hidden bg-[var(--secondary)] border border-[var(--border)]">
                {!imgError ? (
                  <img
                    src="/images/praveenkumar-mokashi-profile-2026.png"
                    alt="Praveenkumar Mokashi — Aspiring DevSecOps & Cybersecurity Engineer and ECE Undergraduate"
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center font-space font-bold text-3xl text-[var(--emerald)]">
                    PM
                  </div>
                )}
              </div>

              <div className="flex flex-col gap-2 text-left px-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-space font-bold text-sm text-[var(--text-primary)]">
                    Praveenkumar Mokashi
                  </span>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[var(--emerald-dim)] text-[var(--emerald-light)] font-mono text-[10px] font-semibold">
                    <ShieldCheck className="w-3 h-3" />
                    <span>DevSecOps</span>
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[var(--text-secondary)]">
                  <span className="inline-flex items-center gap-1">
                    <GraduationCap className="w-3.5 h-3.5 text-[var(--emerald)]" />
                    <span>EWIT (2024–2028)</span>
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[var(--emerald)]" />
                    <span>Bengaluru, India</span>
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
