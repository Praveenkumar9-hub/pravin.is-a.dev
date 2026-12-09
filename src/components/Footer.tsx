import React from 'react';
import { ArrowUp } from 'lucide-react';
import { BrandLogo } from './common/BrandLogo';
import { GitHubButton, LinkedInButton } from './common/BrandButtons';
import { PROFILE_DATA } from '../data/profile';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const offset = el.getBoundingClientRect().top + window.scrollY - 76;
    window.scrollTo({ top: Math.max(0, offset), behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[var(--border)] py-10 relative z-10 text-left bg-[var(--secondary)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col gap-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-6 border-b border-[var(--border)]">
          <div className="flex flex-col gap-2">
            <button
              type="button"
              onClick={scrollToTop}
              className="text-left cursor-pointer focus:outline-none"
              aria-label="Praveenkumar Mokashi homepage - Back to top"
            >
              <BrandLogo variant="horizontal" size="sm" />
            </button>
            <p className="font-sans text-xs text-[var(--text-secondary)] m-0 max-w-md">
              Aspiring DevSecOps &amp; Cybersecurity Engineer &bull; B.E. Electronics and Communication Engineering (2024–2028) at EWIT, Bengaluru.
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[var(--text-secondary)]">
            <a href="#home" onClick={(e) => { e.preventDefault(); scrollTo('home'); }} className="hover:text-[var(--text-primary)] transition-colors">
              Home
            </a>
            <a href="#about" onClick={(e) => { e.preventDefault(); scrollTo('about'); }} className="hover:text-[var(--text-primary)] transition-colors">
              About
            </a>
            <a href="#education" onClick={(e) => { e.preventDefault(); scrollTo('education'); }} className="hover:text-[var(--text-primary)] transition-colors">
              Education
            </a>
            <a href="#projects" onClick={(e) => { e.preventDefault(); scrollTo('projects'); }} className="hover:text-[var(--text-primary)] transition-colors">
              Projects
            </a>
            <a href="#certificates" onClick={(e) => { e.preventDefault(); scrollTo('certificates'); }} className="hover:text-[var(--text-primary)] transition-colors">
              Certifications
            </a>
            <a href="#skills" onClick={(e) => { e.preventDefault(); scrollTo('skills'); }} className="hover:text-[var(--text-primary)] transition-colors">
              Expertise
            </a>
            <a href="/about/" className="hover:text-[var(--text-primary)] transition-colors">
              Profile Page
            </a>
            <a href="#contact" onClick={(e) => { e.preventDefault(); scrollTo('contact'); }} className="hover:text-[var(--text-primary)] transition-colors">
              Contact
            </a>
          </nav>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--text-muted)]">
          <div>&copy; {new Date().getFullYear()} Praveenkumar Mokashi. All rights reserved.</div>

          <div className="flex flex-wrap items-center gap-2.5">
            <GitHubButton href={PROFILE_DATA.socials.github} label="GitHub" compact />
            <LinkedInButton href={PROFILE_DATA.socials.linkedin} label="LinkedIn" compact />
            <button
              type="button"
              onClick={scrollToTop}
              className="min-h-[34px] inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[var(--surface)] border border-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--emerald)] transition-colors cursor-pointer"
              aria-label="Back to top"
            >
              <span>Top</span>
              <ArrowUp className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
