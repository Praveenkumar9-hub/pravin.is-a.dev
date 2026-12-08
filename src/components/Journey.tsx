import React from 'react';
import { motion } from 'motion/react';
import { GraduationCap, Briefcase, MapPin, Terminal } from 'lucide-react';
import { EDUCATION_DATA, TIMELINE_DATA } from '../data/timeline';
import { getProviderLogo } from './common/ProviderLogos';

export const Journey: React.FC = () => {
  return (
    <section id="education" className="py-20 border-t border-[var(--border)] relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.35 }}
          className="flex flex-col gap-2 mb-10 text-left"
        >
          <span className="font-mono text-xs font-semibold text-[var(--emerald)] uppercase tracking-wider">
            05 // Education
          </span>
          <h2 className="font-space font-bold text-2xl sm:text-3xl text-[var(--text-primary)] m-0">
            Academic Timeline &amp; Activities
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-left">
          {/* Education Column */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35 }}
            className="lg:col-span-5"
          >
            <div className="p-6 rounded-2xl bg-[var(--surface)] border border-[var(--border)] flex flex-col gap-4">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-[var(--emerald-dim)] border border-[var(--emerald)]/30 flex items-center justify-center shrink-0">
                  <GraduationCap className="w-5 h-5 text-[var(--emerald)]" />
                </div>
                <div>
                  <span className="font-mono text-[11px] font-semibold text-[var(--emerald)] uppercase">
                    Education
                  </span>
                  <div className="font-mono text-xs text-[var(--text-muted)]">
                    {EDUCATION_DATA.duration}
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-space font-bold text-lg text-[var(--text-primary)] m-0">
                  {EDUCATION_DATA.degree}
                </h3>
                <p className="font-sans text-sm font-medium text-[var(--emerald-light)] mt-1 m-0">
                  {EDUCATION_DATA.fullInstitution}
                </p>
              </div>

              <p className="font-sans text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed m-0">
                {EDUCATION_DATA.description}
              </p>
            </div>
          </motion.div>

          {/* Verified Activities Timeline */}
          <div className="lg:col-span-7 relative pl-6 border-l border-[var(--border)] flex flex-col gap-5">
            {TIMELINE_DATA.map((item, idx) => {
              const orgLogo = getProviderLogo(item.organization, 22);
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: idx * 0.05 }}
                  className="relative p-5 rounded-2xl bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--emerald)]/50 transition-colors flex flex-col gap-2.5"
                >
                  <span
                    aria-hidden="true"
                    className="absolute -left-[29px] top-6 w-2.5 h-2.5 rounded-full bg-[var(--emerald)] ring-4 ring-[var(--bg)]"
                  />

                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="flex items-start gap-3">
                      <div className="p-2 rounded-lg bg-[var(--secondary)] border border-[var(--border)] flex items-center justify-center shrink-0">
                        {orgLogo ? (
                          orgLogo
                        ) : item.type === 'project' ? (
                          <Terminal className="w-4 h-4 text-[var(--emerald)]" />
                        ) : (
                          <Briefcase className="w-4 h-4 text-[var(--emerald)]" />
                        )}
                      </div>
                      <div>
                        <h3 className="font-space font-bold text-sm sm:text-base text-[var(--text-primary)] m-0">
                          {item.title}
                        </h3>
                        <div className="font-sans text-xs font-medium text-[var(--emerald-light)] mt-0.5">
                          {item.organization}
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col sm:items-end gap-0.5">
                      <span className="font-mono text-[11px] text-[var(--text-secondary)]">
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

                  <p className="font-sans text-xs text-[var(--text-secondary)] leading-relaxed m-0">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
