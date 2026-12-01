import React, { useEffect, useState } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from 'motion/react';
import {
  ArrowDown,
  FileText,
  Terminal,
  ShieldCheck,
  MapPin,
  GraduationCap,
  ChevronRight,
} from 'lucide-react';
import { PROFILE_DATA } from '../data/profile';
import { GithubIcon, LinkedinIcon } from './common/SocialIcons';
import { MagneticWrap } from './common/MotionPrimitives';

interface HeroProps {
  onOpenResume?: () => void;
}

const ROTATING_TITLES = [
  'Cloud Security Engineer',
  'Cybersecurity Enthusiast',
  'Cloud & Linux Explorer',
  'Aspiring DevSecOps Engineer',
];

const TERMINAL_PRESETS: Record<string, { cmd: string; lines: string[] }> = {
  whoami: {
    cmd: 'whoami --verbose',
    lines: [
      'name: Praveenkumar Mokashi (praveen.exe)',
      'degree: B.E. Electronics & Communication Engineering (2024–2028)',
      'institution: East West Institute of Technology (EWIT), Bengaluru',
      'target_role: Cloud Security Engineer',
    ],
  },
  skills: {
    cmd: 'cat /etc/skills.conf',
    lines: [
      'systems: Linux (Ubuntu, Kali), Git & GitHub',
      'languages: Python, C Programming',
      'security: Cybersecurity Fundamentals, Networking, Cloud Security, AWS',
    ],
  },
  projects: {
    cmd: 'ls -la ~/projects/',
    lines: [
      '[01] SIH 2026 — AI-Based Network Attack Forecasting',
      '[02] Smart Bharat AI — Civic Companion',
      '[03] Hospital Management System (ANSI C / Linux)',
    ],
  },
  certs: {
    cmd: 'verify --credentials --all',
    lines: [
      '✓ Google / Coursera: Foundations of Cybersecurity & Play It Safe',
      '✓ Cisco Networking Academy: Introduction to Cybersecurity',
      '✓ Infosys Springboard: Fundamentals of Information Security',
      '✓ Ethnotech / EWIT: Python Programming I & II with Linux',
    ],
  },
};

export const Hero: React.FC<HeroProps> = ({ onOpenResume }) => {
  const prefersReduced = useReducedMotion();
  const [titleIdx, setTitleIdx] = useState(0);
  const [typedRole, setTypedRole] = useState(ROTATING_TITLES[0]);
  const [isDeletingRole, setIsDeletingRole] = useState(false);
  const [activeCmd, setActiveCmd] = useState<string>('whoami');
  const [typedCmd, setTypedCmd] = useState<string>(TERMINAL_PRESETS.whoami.cmd);
  const [showLines, setShowLines] = useState<boolean>(true);
  const [imgError, setImgError] = useState(false);

  // Realistic typing & deleting role rotator
  useEffect(() => {
    const current = ROTATING_TITLES[titleIdx];
    if (prefersReduced) {
      setTypedRole(current);
      return;
    }

    let timeout: ReturnType<typeof setTimeout>;
    if (!isDeletingRole && typedRole === current) {
      timeout = setTimeout(() => setIsDeletingRole(true), 1800);
    } else if (isDeletingRole && typedRole === '') {
      setIsDeletingRole(false);
      setTitleIdx((prev) => (prev + 1) % ROTATING_TITLES.length);
    } else {
      const speed = isDeletingRole ? 32 : 58;
      timeout = setTimeout(() => {
        setTypedRole(
          isDeletingRole
            ? current.slice(0, typedRole.length - 1)
            : current.slice(0, typedRole.length + 1)
        );
      }, speed);
    }

    return () => clearTimeout(timeout);
  }, [typedRole, isDeletingRole, titleIdx, prefersReduced]);

  const preset = TERMINAL_PRESETS[activeCmd];

  useEffect(() => {
    const full = preset.cmd;
    if (prefersReduced) {
      setTypedCmd(full);
      setShowLines(true);
      return;
    }

    setTypedCmd('');
    setShowLines(false);
    let idx = 0;
    const interval = setInterval(() => {
      idx += 1;
      setTypedCmd(full.slice(0, idx));
      if (idx >= full.length) {
        clearInterval(interval);
        setShowLines(true);
      }
    }, 22);

    return () => clearInterval(interval);
  }, [activeCmd, preset.cmd, prefersReduced]);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [7, -7]), { stiffness: 220, damping: 24 });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-7, 7]), { stiffness: 220, damping: 24 });

  const isFinePointer =
    typeof window !== 'undefined' && window.matchMedia('(pointer: fine)').matches;

  const handleCardMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !isFinePointer) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleCardLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const offset = el.getBoundingClientRect().top + window.scrollY - 80;
    window.scrollTo({ top: Math.max(0, offset), behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-[calc(100vh-2rem)] flex flex-col justify-center pt-28 pb-16 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column */}
          <div className="lg:col-span-7 flex flex-col gap-5 text-left">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="flex flex-wrap items-center gap-2.5"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[var(--surface)] border border-[var(--border)] shadow-sm">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--green)] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--green)]" />
                </span>
                <span className="font-mono text-[11px] font-semibold text-[var(--text-primary)]">
                  OPEN TO CYBERSECURITY &amp; CLOUD INTERNSHIPS
                </span>
              </div>

              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full font-mono text-[11px] font-semibold bg-[var(--surface)] border border-[var(--neon-cyan)]/40 text-[var(--neon-cyan)] shadow-[0_0_16px_-4px_rgba(0,229,255,0.45)]">
                <Terminal className="w-3.5 h-3.5" />
                <span>praveen.exe</span>
              </div>
            </motion.div>

            {/* Animated Name Reveal */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.06 }}
              className="flex flex-col gap-2"
            >
              <h1 className="font-space font-extrabold text-4xl sm:text-5xl lg:text-[3.5rem] text-[var(--text-primary)] tracking-tight leading-[1.08] m-0">
                <motion.span
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: 0.08 }}
                  className="inline-block"
                >
                  Praveenkumar
                </motion.span>{' '}
                <motion.span
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: 0.16 }}
                  className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-[var(--neon-cyan)] via-[var(--electric-blue)] to-[var(--violet)]"
                >
                  Mokashi
                </motion.span>
              </h1>
              <p className="font-mono text-xs sm:text-sm font-semibold text-[var(--neon-cyan)] m-0 flex items-center gap-1.5 min-h-[22px]">
                <span className="text-[var(--text-muted)]">ECE Undergraduate (2024–2028) &bull;</span>
                <span>{typedRole}</span>
                <span
                  aria-hidden="true"
                  className="inline-block w-2 h-3.5 bg-[var(--neon-cyan)] animate-pulse"
                />
              </p>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.18 }}
              className="font-sans text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed max-w-2xl m-0"
            >
              Building a strong foundation in <strong className="text-[var(--text-primary)] font-semibold">Cybersecurity</strong>,{' '}
              <strong className="text-[var(--text-primary)] font-semibold">Cloud Security</strong>,{' '}
              <strong className="text-[var(--text-primary)] font-semibold">Linux</strong>,{' '}
              <strong className="text-[var(--text-primary)] font-semibold">Python</strong>, and{' '}
              <strong className="text-[var(--text-primary)] font-semibold">C Programming</strong> at East West Institute of Technology, Bengaluru.
            </motion.p>

            {/* Interactive OS Terminal Widget */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.22 }}
              className="rounded-2xl border border-[var(--border)] bg-[var(--secondary)]/90 backdrop-blur-md overflow-hidden shadow-[var(--shadow-md)]"
            >
              <div className="px-4 py-2.5 border-b border-[var(--border)] bg-[var(--surface)] flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F]" />
                  <span className="ml-2 font-mono text-[11px] text-[var(--text-muted)]">
                    praveen@ewit-os:~
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  {Object.keys(TERMINAL_PRESETS).map((key) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setActiveCmd(key)}
                      className={`px-2 py-0.5 rounded-md font-mono text-[10px] font-semibold transition-colors cursor-pointer ${
                        activeCmd === key
                          ? 'bg-[var(--electric-blue)] text-white shadow-sm'
                          : 'bg-[var(--secondary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] border border-[var(--border)]'
                      }`}
                    >
                      {key}
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-4 font-mono text-xs flex flex-col gap-1.5 text-left min-h-[126px]">
                <div className="flex items-center gap-1.5 text-[var(--neon-cyan)] font-semibold">
                  <ChevronRight className="w-3.5 h-3.5 shrink-0" />
                  <span>{typedCmd}</span>
                  <span
                    aria-hidden="true"
                    className="inline-block w-2 h-3.5 bg-[var(--neon-cyan)] animate-pulse"
                  />
                </div>
                {showLines &&
                  preset.lines.map((line, idx) => (
                    <motion.div
                      key={`${activeCmd}-${line}`}
                      initial={{ opacity: 0, x: -6 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.2, delay: idx * 0.05 }}
                      className="text-[var(--text-secondary)] pl-5 leading-relaxed"
                    >
                      {line}
                    </motion.div>
                  ))}
              </div>
            </motion.div>

            {/* Magnetic CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.28 }}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <MagneticWrap strength={5}>
                <button
                  type="button"
                  onClick={() => scrollTo('projects')}
                  className="px-5 py-2.5 rounded-xl font-sans text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-[var(--electric-blue)] to-[var(--neon-cyan)] shadow-lg hover:brightness-110 active:scale-[0.98] transition-all cursor-pointer inline-flex items-center gap-2"
                >
                  <span>Explore Portfolio</span>
                  <ArrowDown className="w-4 h-4" />
                </button>
              </MagneticWrap>

              {onOpenResume && (
                <MagneticWrap strength={4}>
                  <button
                    type="button"
                    onClick={onOpenResume}
                    className="px-4 py-2.5 rounded-xl font-sans text-xs sm:text-sm font-semibold text-[var(--text-primary)] bg-[var(--surface)] hover:bg-[var(--secondary)] border border-[var(--border)] hover:border-[var(--electric-blue)] transition-all cursor-pointer inline-flex items-center gap-2"
                  >
                    <FileText className="w-4 h-4 text-[var(--electric-blue)]" />
                    <span>View Resume</span>
                  </button>
                </MagneticWrap>
              )}

              <MagneticWrap strength={4}>
                <a
                  href={PROFILE_DATA.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2.5 rounded-xl font-sans text-xs sm:text-sm font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--neon-cyan)] transition-all inline-flex items-center gap-2"
                  aria-label="GitHub Profile"
                >
                  <GithubIcon className="w-4 h-4" />
                  <span>GitHub</span>
                </a>
              </MagneticWrap>

              <MagneticWrap strength={4}>
                <a
                  href={PROFILE_DATA.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2.5 rounded-xl font-sans text-xs sm:text-sm font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--neon-cyan)] transition-all inline-flex items-center gap-2"
                  aria-label="LinkedIn Profile"
                >
                  <LinkedinIcon className="w-4 h-4 text-[#0A66C2]" />
                  <span>LinkedIn</span>
                </a>
              </MagneticWrap>
            </motion.div>
          </div>

          {/* Right Column: 3D Perspective Identity Card with Scan Trail */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, delay: 0.14 }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
            style={{ perspective: 900 }}
          >
            <motion.div
              onMouseMove={handleCardMove}
              onMouseLeave={handleCardLeave}
              style={prefersReduced || !isFinePointer ? undefined : { rotateX, rotateY }}
              className="relative w-full max-w-[380px] rounded-3xl p-5 bg-[var(--surface)]/95 border border-[var(--border)] hover:border-[var(--neon-cyan)]/45 transition-colors shadow-[var(--shadow-lg)] backdrop-blur-xl flex flex-col gap-4"
            >
              <div className="relative w-full aspect-square rounded-2xl overflow-hidden bg-[var(--secondary)] border border-[var(--border)]">
                {!imgError ? (
                  <img
                    src={`${import.meta.env.BASE_URL}images/praveenkumar-mokashi-profile-2026.png`}
                    alt="Praveenkumar Mokashi — ECE Undergraduate and Cloud Security Enthusiast"
                    width={400}
                    height={400}
                    fetchPriority="high"
                    decoding="async"
                    className="w-full h-full object-cover object-center transition-transform duration-500 hover:scale-[1.03]"
                    onError={() => setImgError(true)}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center font-space font-extrabold text-3xl text-[var(--electric-blue)]">
                    PKM
                  </div>
                )}

                {!prefersReduced && (
                  <motion.div
                    aria-hidden="true"
                    animate={{ y: ['-10%', '110%'] }}
                    transition={{ duration: 4.5, repeat: Infinity, ease: 'linear' }}
                    className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--neon-cyan)]/60 to-transparent"
                  />
                )}

                <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full flex items-center gap-1.5 bg-[#080B14]/88 border border-[#232E48] text-[11px] font-mono font-bold text-[#00E5FF] backdrop-blur-md">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>VERIFIED</span>
                </div>
              </div>

              <div className="flex flex-col gap-1.5 text-left px-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-space font-bold text-lg text-[var(--text-primary)]">
                    Praveenkumar Mokashi
                  </span>
                  <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-[var(--accent-dim)] text-[var(--electric-blue)] border border-[var(--electric-blue)]/30 font-bold">
                    2024–2028
                  </span>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-[var(--text-secondary)]">
                  <GraduationCap className="w-3.5 h-3.5 text-[var(--electric-blue)] shrink-0" />
                  <span>East West Institute of Technology (EWIT)</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
                  <MapPin className="w-3.5 h-3.5 text-[var(--neon-cyan)] shrink-0" />
                  <span>Bengaluru, India &bull; B.E. ECE</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
