import React from 'react';
import { motion } from 'motion/react';
import { Shield, Code2, Server, GitBranch } from 'lucide-react';
import { SKILLS_DATA, type SkillGroup } from '../data/skills';

const getCategoryIcon = (category: SkillGroup['category']) => {
  switch (category) {
    case 'CYBERSECURITY':
      return Shield;
    case 'DEVELOPMENT':
      return Code2;
    case 'INFRASTRUCTURE':
      return Server;
    case 'DEVSECOPS':
      return GitBranch;
  }
};

export const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-20 border-t border-[var(--border)] relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 text-left">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.35 }}
          className="flex flex-col gap-2 mb-10"
        >
          <span className="font-mono text-xs font-semibold text-[var(--emerald)] uppercase tracking-wider">
            02 // Technical Expertise
          </span>
          <h2 className="font-space font-bold text-2xl sm:text-3xl text-[var(--text-primary)] m-0">
            Skills &amp; Learning Domains
          </h2>
          <p className="font-sans text-sm text-[var(--text-secondary)] max-w-2xl m-0">
            Core foundations across cybersecurity, DevSecOps concepts, systems programming, and Linux infrastructure.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SKILLS_DATA.map((group, idx) => {
            const Icon = getCategoryIcon(group.category);
            return (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="p-6 rounded-2xl bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--emerald)]/50 transition-colors flex flex-col gap-4"
              >
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[var(--emerald-dim)] border border-[var(--emerald)]/30 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-[var(--emerald)]" />
                  </div>
                  <div>
                    <h3 className="font-space font-bold text-base sm:text-lg text-[var(--text-primary)] m-0 capitalize">
                      {group.category.toLowerCase()}
                    </h3>
                    <p className="font-sans text-xs text-[var(--text-secondary)] mt-0.5 m-0">
                      {group.description}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col gap-2.5 pt-1">
                  {group.items.map((item) => (
                    <div
                      key={item.name}
                      className="p-3 rounded-xl bg-[var(--secondary)] border border-[var(--border)] flex flex-col gap-1"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-sans text-sm font-semibold text-[var(--text-primary)]">
                          {item.name}
                        </span>
                        {item.learning && (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-[var(--emerald-dim)] text-[var(--emerald-light)] border border-[var(--emerald)]/30">
                            Learning
                          </span>
                        )}
                      </div>
                      <p className="font-sans text-xs text-[var(--text-muted)] m-0 leading-relaxed">
                        {item.note}
                      </p>
                    </div>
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
