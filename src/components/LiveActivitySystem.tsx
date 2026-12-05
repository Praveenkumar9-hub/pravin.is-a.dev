import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { Activity, Clock, Terminal, ShieldCheck, Cpu, Award, FolderGit2 } from 'lucide-react';
import { PROFILE_DATA } from '../data/profile';
import { PROJECTS_DATA } from '../data/projects';
import { CERTIFICATES_DATA } from '../data/certificates';
import { SKILLS_DATA } from '../data/skills';
import { TiltCard } from './common/MotionPrimitives';

const WAVE_BARS = [28, 48, 36, 72, 54, 86, 42, 68, 92, 58, 40, 76, 62, 46, 82, 50, 64, 38, 70, 44];

const ACTIVITY_FEED = [
  {
    id: 'act-proj',
    tag: 'PROJECT',
    title: PROJECTS_DATA[0].title,
    detail: `${PROJECTS_DATA[0].category} · ${PROJECTS_DATA[0].technologies.slice(0, 3).join(', ')}`,
    tone: 'text-[var(--neon-cyan)]',
  },
  {
    id: 'act-cert-google',
    tag: 'CREDENTIAL',
    title: CERTIFICATES_DATA[1].title,
    detail: `${CERTIFICATES_DATA[1].issuer} · ${CERTIFICATES_DATA[1].dateLabel}`,
    tone: 'text-[var(--green)]',
  },
  {
    id: 'act-cert-infosys',
    tag: 'CREDENTIAL',
    title: CERTIFICATES_DATA[4].title,
    detail: `${CERTIFICATES_DATA[4].issuer} · ${CERTIFICATES_DATA[4].dateLabel}`,
    tone: 'text-[var(--electric-blue)]',
  },
  {
    id: 'act-focus',
    tag: 'FOCUS',
    title: `${PROFILE_DATA.careerDirection} Track`,
    detail: PROFILE_DATA.interests.slice(0, 4).join(' · '),
    tone: 'text-[var(--violet)]',
  },
];

const TERMINAL_STATUS_LINES = [
  'daemon[praveen.exe]: portfolio_modules_loaded (6 projects, 6 certificates)',
  'env[ewit-ece]: B.E. Electronics & Communication Engineering (2024–2028)',
  'track[security]: Linux · Python · C · Networking · Cloud Security',
  'status[ready]: open to cybersecurity & cloud security internships',
];

export const LiveActivitySystem: React.FC = () => {
  const prefersReduced = useReducedMotion();
  const [now, setNow] = useState<Date>(() => new Date());
  const [activeLogIndex, setActiveLogIndex] = useState(0);

  // Accurate local visitor clock
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Rotate real portfolio activity indicator
  useEffect(() => {
    if (prefersReduced) return;
    const rot = setInterval(() => {
      setActiveLogIndex((prev) => (prev + 1) % TERMINAL_STATUS_LINES.length);
    }, 3200);
    return () => clearInterval(rot);
  }, [prefersReduced]);

  const timeString = now.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
  const dateString = now.toLocaleDateString([], {
    weekday: 'short',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
  const tzName = Intl.DateTimeFormat().resolvedOptions().timeZone || 'Local Time';

  return (
    <section id="journey" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 text-left"
        >
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <span className="relative flex h-2.5 w-2.5">
                {!prefersReduced && (
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--green)] opacity-75" />
                )}
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[var(--green)] shadow-[0_0_10px_var(--green)]" />
              </span>
              <span className="font-mono text-xs font-bold text-[var(--green)] uppercase tracking-wider">
                ONLINE // LIVE ACTIVITY SYSTEM
              </span>
            </div>
            <h2 className="font-space font-extrabold text-3xl sm:text-4xl text-[var(--text-primary)] m-0">
              Praveenkumar Mokashi — Workstation Telemetry
            </h2>
            <p className="font-sans text-sm sm:text-base text-[var(--text-secondary)] max-w-2xl m-0">
              Real-time local clock paired with verified portfolio inventory and a decorative OS waveform simulation.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[var(--surface)] border border-[var(--border)] font-mono text-[11px] text-[var(--text-muted)] w-fit">
            <ShieldCheck className="w-3.5 h-3.5 text-[var(--neon-cyan)]" />
            <span>VISUAL SIMULATION // NO FAKE METRICS</span>
          </div>
        </motion.div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 text-left">
          {/* Left Panel: Clock, Verified Counts & Waveform Simulation */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {/* Live Digital Clock Card */}
            <TiltCard
              maxTilt={4}
              spotlightColor="rgba(0, 229, 255, 0.14)"
              className="p-6 rounded-2xl bg-[var(--surface)]/90 backdrop-blur-xl border border-[var(--border)] hover:border-[var(--neon-cyan)]/60 transition-colors shadow-[var(--shadow-md)]"
            >
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="inline-flex items-center gap-2 font-mono text-xs font-bold text-[var(--neon-cyan)]">
                  <Clock className="w-4 h-4" />
                  <span>VISITOR LOCAL CLOCK</span>
                </div>
                <span className="px-2 py-0.5 rounded-full font-mono text-[10px] font-bold bg-[var(--mint-dim)] text-[var(--green)] border border-[var(--green)]/30">
                  ONLINE
                </span>
              </div>

              <div className="font-mono font-extrabold text-3xl sm:text-4xl text-[var(--text-primary)] tracking-tight tabular-nums">
                {timeString}
              </div>
              <div className="font-mono text-xs text-[var(--text-secondary)] mt-1">
                {dateString} &bull; {tzName}
              </div>

              {/* Verified Portfolio Inventory Counters */}
              <div className="grid grid-cols-3 gap-2.5 pt-5 mt-5 border-t border-[var(--border)]">
                <div className="p-2.5 rounded-xl bg-[var(--secondary)] border border-[var(--border)]">
                  <div className="flex items-center gap-1 text-[10px] font-mono text-[var(--text-muted)]">
                    <FolderGit2 className="w-3 h-3 text-[var(--electric-blue)]" />
                    <span>PROJECTS</span>
                  </div>
                  <div className="font-space font-extrabold text-lg text-[var(--text-primary)] mt-0.5 tabular-nums">
                    0{PROJECTS_DATA.length}
                  </div>
                </div>

                <div className="p-2.5 rounded-xl bg-[var(--secondary)] border border-[var(--border)]">
                  <div className="flex items-center gap-1 text-[10px] font-mono text-[var(--text-muted)]">
                    <Award className="w-3 h-3 text-[var(--green)]" />
                    <span>CERTS</span>
                  </div>
                  <div className="font-space font-extrabold text-lg text-[var(--text-primary)] mt-0.5 tabular-nums">
                    0{CERTIFICATES_DATA.length}
                  </div>
                </div>

                <div className="p-2.5 rounded-xl bg-[var(--secondary)] border border-[var(--border)]">
                  <div className="flex items-center gap-1 text-[10px] font-mono text-[var(--text-muted)]">
                    <Cpu className="w-3 h-3 text-[var(--neon-cyan)]" />
                    <span>SKILLS</span>
                  </div>
                  <div className="font-space font-extrabold text-lg text-[var(--text-primary)] mt-0.5 tabular-nums">
                    {SKILLS_DATA.length}
                  </div>
                </div>
              </div>
            </TiltCard>

            {/* Decorative Waveform & Telemetry Simulation */}
            <TiltCard
              maxTilt={4}
              spotlightColor="rgba(83, 109, 255, 0.14)"
              className="p-6 rounded-2xl bg-[var(--surface)]/90 backdrop-blur-xl border border-[var(--border)] hover:border-[var(--electric-blue)]/60 transition-colors shadow-[var(--shadow-md)]"
            >
              <div className="flex items-center justify-between gap-2 mb-4">
                <div className="inline-flex items-center gap-2 font-mono text-xs font-bold text-[var(--electric-blue)]">
                  <Activity className="w-4 h-4" />
                  <span>SIGNAL WAVEFORM</span>
                </div>
                <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-[var(--secondary)] text-[var(--text-muted)] border border-[var(--border)]">
                  SIMULATED VISUAL
                </span>
              </div>

              <div
                className="h-24 flex items-end justify-between gap-1 px-2 py-2 rounded-xl bg-[var(--secondary)] border border-[var(--border)] overflow-hidden"
                aria-label="Decorative animated waveform simulation"
              >
                {WAVE_BARS.map((heightPct, i) => (
                  <motion.div
                    key={i}
                    animate={
                      prefersReduced
                        ? { height: `${heightPct}%` }
                        : {
                            height: [
                              `${Math.max(18, heightPct - 24)}%`,
                              `${heightPct}%`,
                              `${Math.max(20, heightPct - 16)}%`,
                            ],
                          }
                    }
                    transition={
                      prefersReduced
                        ? undefined
                        : {
                            duration: 1.6 + (i % 5) * 0.25,
                            repeat: Infinity,
                            repeatType: 'reverse',
                            ease: 'easeInOut',
                            delay: i * 0.05,
                          }
                    }
                    className="flex-1 rounded-t-sm bg-gradient-to-t from-[var(--electric-blue)] to-[var(--neon-cyan)] opacity-85"
                  />
                ))}
              </div>

              <p className="font-mono text-[10px] text-[var(--text-muted)] mt-3 m-0">
                Decorative UI telemetry only — not real-time server or traffic monitoring.
              </p>
            </TiltCard>
          </div>

          {/* Right Panel: Terminal Activity & Dynamic Portfolio Feed */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="p-6 rounded-2xl bg-[var(--surface)]/90 backdrop-blur-xl border border-[var(--border)] shadow-[var(--shadow-md)] flex flex-col gap-5 h-full justify-between">
              {/* Animated Terminal Activity Strip */}
              <div className="rounded-xl bg-[var(--secondary)] border border-[var(--border)] p-4">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <div className="inline-flex items-center gap-2 font-mono text-xs font-bold text-[var(--neon-cyan)]">
                    <Terminal className="w-4 h-4" />
                    <span>SYSTEM ACTIVITY STREAM</span>
                  </div>
                  <span className="font-mono text-[10px] text-[var(--green)]">ACTIVE</span>
                </div>

                <div className="min-h-[24px] flex items-center gap-2 font-mono text-xs text-[var(--text-primary)] overflow-hidden">
                  <span className="text-[var(--neon-cyan)] shrink-0">$</span>
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={activeLogIndex}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.25 }}
                      className="truncate"
                    >
                      {TERMINAL_STATUS_LINES[activeLogIndex]}
                    </motion.span>
                  </AnimatePresence>
                </div>
              </div>

              {/* Dynamic Activity Timeline from Real Data */}
              <div className="flex flex-col gap-3">
                <div className="font-mono text-[11px] font-bold text-[var(--text-muted)] uppercase tracking-wider">
                  Verified Portfolio Highlights
                </div>

                <div className="flex flex-col gap-3">
                  {ACTIVITY_FEED.map((item, idx) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, x: 10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: idx * 0.06 }}
                      whileHover={{ x: 4 }}
                      className="p-3.5 rounded-xl bg-[var(--secondary)] border border-[var(--border)] hover:border-[var(--neon-cyan)]/50 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                    >
                      <div className="flex items-start sm:items-center gap-3 min-w-0">
                        <span className={`font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-[var(--surface)] border border-[var(--border)] shrink-0 ${item.tone}`}>
                          {item.tag}
                        </span>
                        <div className="min-w-0">
                          <div className="font-space font-bold text-sm text-[var(--text-primary)] truncate">
                            {item.title}
                          </div>
                          <div className="font-sans text-xs text-[var(--text-secondary)] truncate">
                            {item.detail}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

