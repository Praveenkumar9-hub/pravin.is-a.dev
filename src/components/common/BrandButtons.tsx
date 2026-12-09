import React from 'react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';

interface SocialButtonProps {
  href: string;
  label?: string;
  compact?: boolean;
  className?: string;
}

export const primaryCtaClass =
  'min-h-[42px] px-5 py-2.5 rounded-xl font-sans text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-[var(--emerald)] to-[var(--emerald-secondary)] shadow-lg shadow-[#06B6D4]/20 hover:shadow-[#06B6D4]/35 hover:brightness-110 hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer inline-flex items-center justify-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--emerald-light)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)]';

export const secondaryCtaClass =
  'min-h-[42px] px-4 py-2.5 rounded-xl font-sans text-xs sm:text-sm font-semibold text-[var(--text-primary)] bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--emerald)] hover:-translate-y-0.5 active:translate-y-0 shadow-sm transition-all cursor-pointer inline-flex items-center justify-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--emerald)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)]';

export const GitHubButton: React.FC<SocialButtonProps> = ({
  href,
  label = 'GitHub',
  compact = false,
  className = '',
}) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={label}
    className={`rounded-xl font-sans font-semibold text-white bg-[#24292F] hover:bg-[#2F363D] border border-[#3B434B] shadow-md shadow-black/25 hover:shadow-black/40 hover:-translate-y-0.5 active:translate-y-0 transition-all inline-flex items-center justify-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--emerald)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)] ${
      compact ? 'px-3 py-1.5 text-xs min-h-[34px]' : 'px-4 py-2.5 text-xs sm:text-sm min-h-[42px]'
    } ${className}`}
  >
    <GithubIcon className={compact ? 'w-3.5 h-3.5 text-white shrink-0' : 'w-4 h-4 text-white shrink-0'} />
    <span>{label}</span>
  </a>
);

export const LinkedInButton: React.FC<SocialButtonProps> = ({
  href,
  label = 'LinkedIn',
  compact = false,
  className = '',
}) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={label}
    className={`rounded-xl font-sans font-semibold text-white bg-[#0A66C2] hover:bg-[#004182] border border-[#378FE9]/40 shadow-md shadow-[#0A66C2]/25 hover:shadow-[#0A66C2]/45 hover:-translate-y-0.5 active:translate-y-0 transition-all inline-flex items-center justify-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3898FF] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)] ${
      compact ? 'px-3 py-1.5 text-xs min-h-[34px]' : 'px-4 py-2.5 text-xs sm:text-sm min-h-[42px]'
    } ${className}`}
  >
    <LinkedinIcon className={compact ? 'w-3.5 h-3.5 text-white shrink-0' : 'w-4 h-4 text-white shrink-0'} />
    <span>{label}</span>
  </a>
);

