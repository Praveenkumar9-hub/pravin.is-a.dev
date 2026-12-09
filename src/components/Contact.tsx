import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Copy, Check, ArrowUpRight } from 'lucide-react';
import { PROFILE_DATA } from '../data/profile';
import { GitHubButton, LinkedInButton, primaryCtaClass } from './common/BrandButtons';
import { GithubIcon, LinkedinIcon } from './common/SocialIcons';

export const Contact: React.FC = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PROFILE_DATA.socials.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2400);
  };

  return (
    <section id="contact" className="py-20 border-t border-[var(--border)] relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 text-left">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.35 }}
          className="flex flex-col gap-2 mb-10"
        >
          <span className="section-eyebrow">
            06 // Contact
          </span>
          <h2 className="font-space font-bold text-2xl sm:text-3xl text-[var(--text-primary)] m-0">
            Connect with Praveenkumar Mokashi
          </h2>
          <p className="font-sans text-sm text-[var(--text-secondary)] max-w-xl m-0">
            Open to discussions around cybersecurity, DevSecOps, cloud security, and engineering projects.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Email Card */}
          <div className="p-6 rounded-2xl premium-card flex flex-col justify-between gap-5">
            <div className="flex flex-col gap-2.5">
              <div className="inline-flex items-center gap-2.5 font-mono text-xs font-semibold text-[var(--emerald)]">
                <span className="w-8 h-8 rounded-xl bg-[var(--emerald-dim)] border border-[var(--emerald)]/30 flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4" />
                </span>
                <span>EMAIL</span>
              </div>
              <div className="font-space font-bold text-base text-[var(--text-primary)] break-all">
                {PROFILE_DATA.socials.email}
              </div>
              <p className="font-sans text-xs text-[var(--text-secondary)] m-0">
                Direct inbox for internships, collaborations, and technical inquiries.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <a
                href={`mailto:${PROFILE_DATA.socials.email}`}
                className={`${primaryCtaClass} flex-1`}
              >
                <Mail className="w-4 h-4" />
                <span>Contact Me</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="min-h-[42px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-[var(--secondary)] border border-[var(--border)] text-[var(--text-primary)] hover:border-[var(--emerald)] transition-colors cursor-pointer"
                aria-label="Copy email address"
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[var(--emerald)]" />
                    <span className="text-[var(--emerald)]">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* GitHub Card */}
          <div className="p-6 rounded-2xl premium-card flex flex-col justify-between gap-5">
            <div className="flex flex-col gap-2.5">
              <div className="inline-flex items-center gap-2.5 font-mono text-xs font-semibold text-[var(--text-primary)]">
                <span className="w-8 h-8 rounded-xl bg-[var(--secondary)] border border-[var(--border)] flex items-center justify-center shrink-0">
                  <GithubIcon className="w-4 h-4" />
                </span>
                <span>GITHUB</span>
              </div>
              <div className="font-space font-bold text-base text-[var(--text-primary)]">
                Praveenkumar9-hub
              </div>
              <p className="font-sans text-xs text-[var(--text-secondary)] m-0">
                Source code, academic repositories, and security prototypes.
              </p>
            </div>

            <GitHubButton href={PROFILE_DATA.socials.github} label="GitHub Profile" className="w-full" />
          </div>

          {/* LinkedIn Card */}
          <div className="p-6 rounded-2xl premium-card flex flex-col justify-between gap-5">
            <div className="flex flex-col gap-2.5">
              <div className="inline-flex items-center gap-2.5 font-mono text-xs font-semibold text-[#3898FF]">
                <span className="w-8 h-8 rounded-xl bg-[#0A66C2]/15 border border-[#0A66C2]/35 flex items-center justify-center shrink-0">
                  <LinkedinIcon className="w-4 h-4" />
                </span>
                <span>LINKEDIN</span>
              </div>
              <div className="font-space font-bold text-base text-[var(--text-primary)]">
                Praveenkumar Mokashi
              </div>
              <p className="font-sans text-xs text-[var(--text-secondary)] m-0">
                Academic profile, certifications, and technical network.
              </p>
            </div>

            <LinkedInButton href={PROFILE_DATA.socials.linkedin} label="Connect on LinkedIn" className="w-full" />
          </div>
        </div>
      </div>
    </section>
  );
};
