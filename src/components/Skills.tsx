import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Terminal,
  Code2,
  Cpu,
  Shield,
  Network,
  Cloud,
  Server,
  GitBranch,
  Database,
  Layers,
} from 'lucide-react';
import { SKILLS_DATA, type TechSkillItem } from '../data/skills';
import { TiltCard } from './common/MotionPrimitives';

const CATEGORIES: Array<'All' | TechSkillItem['category']> = [
  'All',
  'Core Stack',
  'Security & Cloud',
  'Engineering & Tools',
];

const getSkillIcon = (id: string) => {
  switch (id) {
    case 'linux':
      return Terminal;
    case 'python':
      return Code2;
    case 'c-lang':
      return Cpu;
    case 'cybersecurity':
      return Shield;
    case 'networking':
      return Network;
    case 'cloud-computing':
      return Cloud;
    case 'aws':
      return Server;
    case 'git-github':
      return GitBranch;
    case 'mysql':
      return Database;
    default:
      return Layers;
  }
};

export const Skills: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | TechSkillItem['category']>('All');

  const filtered =
    selectedCategory === 'All'
      ? SKILLS_DATA
      : SKILLS_DATA.filter((s) => s.category === selectedCategory);

  return (
    <section id="skills" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 text-left"
        >
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[var(--neon-cyan)]" />
              <span className="font-mono text-xs font-bold text-[var(--neon-cyan)] uppercase tracking-wider">
                Technical Capabilities
              </span>
            </div>
            <h2 className="font-space font-extrabold text-3xl sm:text-4xl text-[var(--text-primary)] m-0">
              Skills &amp; Stack
            </h2>
            <p className="font-sans text-sm sm:text-base text-[var(--text-secondary)] max-w-xl m-0">
              Technologies and security fundamentals backed by coursework, academic builds, and hands-on practice.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5 p-1 rounded-xl bg-[var(--surface)] border border-[var(--border)] w-fit">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`relative px-3 py-1.5 rounded-lg font-sans text-xs font-semibold transition-colors cursor-pointer ${
                    active ? 'text-white' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {active && (
                    <motion.div
                      layoutId="skillsCategoryPill"
                      className="absolute inset-0 rounded-lg bg-[var(--electric-blue)] shadow-sm"
                      transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((skill, idx) => {
            const Icon = getSkillIcon(skill.id);
            const isDemonstrated = skill.status === 'Demonstrated';
            return (
              <motion.div
                key={skill.id}
                layout
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: idx * 0.03 }}
                className="h-full"
              >
                <TiltCard
                  maxTilt={4}
                  spotlightColor="rgba(0, 229, 255, 0.12)"
                  className="group p-5 rounded-2xl bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--neon-cyan)]/60 transition-colors text-left shadow-[var(--shadow-sm)]"
                >
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-[var(--secondary)] border border-[var(--border)] group-hover:border-[var(--neon-cyan)]/50 flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:rotate-6 group-hover:scale-105">
                          <Icon className="w-5 h-5 text-[var(--neon-cyan)]" />
                        </div>
                        <div>
                          <h3 className="font-space font-bold text-base text-[var(--text-primary)] m-0">
                            {skill.name}
                          </h3>
                          <span className="font-mono text-[10px] text-[var(--text-muted)]">
                            {skill.category}
                          </span>
                        </div>
                      </div>

                      <span
                        className={`px-2 py-0.5 rounded-full font-mono text-[10px] font-bold border ${
                          isDemonstrated
                            ? 'bg-[var(--mint-dim)] text-[var(--green)] border-[var(--green)]/30'
                            : 'bg-[var(--cyan-dim)] text-[var(--neon-cyan)] border-[var(--neon-cyan)]/30'
                        }`}
                      >
                        {skill.status}
                      </span>
                    </div>

                    <p className="font-sans text-xs text-[var(--text-secondary)] leading-relaxed m-0">
                      {skill.summary}
                    </p>
                  </div>

                  <div className="pt-2 mt-3 border-t border-[var(--border)] font-mono text-[10px] text-[var(--text-muted)]">
                    {skill.context}
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
