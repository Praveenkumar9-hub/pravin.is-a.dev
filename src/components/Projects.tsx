import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Layers, CheckCircle2, Shield, Terminal, Cpu, FolderGit2 } from 'lucide-react';
import { PROJECTS_DATA, type ProjectItem } from '../data/projects';
import { GitHubButton, primaryCtaClass } from './common/BrandButtons';

const FILTERS: Array<{ label: string; value: 'all' | ProjectItem['filterTag'] }> = [
  { label: 'All Projects', value: 'all' },
  { label: 'Security & AI', value: 'security' },
  { label: 'Systems & Web', value: 'systems' },
  { label: 'Academic ML', value: 'ml' },
];

const getProjectVisualIcon = (filterTag: ProjectItem['filterTag']) => {
  switch (filterTag) {
    case 'security':
      return Shield;
    case 'systems':
      return Terminal;
    default:
      return Cpu;
  }
};

export const Projects: React.FC = () => {
  const [filter, setFilter] = useState<'all' | ProjectItem['filterTag']>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  const filtered =
    filter === 'all' ? PROJECTS_DATA : PROJECTS_DATA.filter((p) => p.filterTag === filter);

  return (
    <section id="projects" className="py-20 border-t border-[var(--border)] relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.35 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 text-left"
        >
          <div className="flex flex-col gap-2">
            <span className="font-mono text-xs font-semibold text-[var(--emerald)] uppercase tracking-wider">
              03 // Featured Projects
            </span>
            <h2 className="font-space font-bold text-2xl sm:text-3xl text-[var(--text-primary)] m-0">
              Engineering &amp; Academic Projects
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5 p-1 rounded-xl bg-[var(--surface)] border border-[var(--border)] w-fit">
            {FILTERS.map((f) => {
              const active = filter === f.value;
              return (
                <button
                  key={f.value}
                  type="button"
                  onClick={() => setFilter(f.value)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-sans font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'bg-[var(--emerald)] text-white'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project, idx) => {
            const VisualIcon = getProjectVisualIcon(project.filterTag);
            return (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: idx * 0.04 }}
                className="rounded-2xl bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--emerald)]/60 transition-colors flex flex-col justify-between overflow-hidden text-left"
              >
                {/* Clean Architectural Thumbnail Header */}
                <div>
                  <div className="h-24 px-5 flex items-center justify-between border-b border-[var(--border)] bg-gradient-to-br from-[var(--secondary)] to-[var(--surface)] relative overflow-hidden">
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 opacity-[0.06]"
                      style={{
                        backgroundImage:
                          'radial-gradient(var(--emerald) 1px, transparent 1px)',
                        backgroundSize: '14px 14px',
                      }}
                    />
                    <div className="relative z-10 flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-lg bg-[var(--emerald-dim)] border border-[var(--emerald)]/30 flex items-center justify-center">
                        <VisualIcon className="w-4 h-4 text-[var(--emerald)]" />
                      </div>
                      <span className="font-mono text-xs font-semibold text-[var(--text-secondary)]">
                        #{project.number} &bull; {project.category}
                      </span>
                    </div>
                    <span className="relative z-10 px-2 py-0.5 rounded-full font-mono text-[10px] font-semibold bg-[var(--surface)] text-[var(--text-muted)] border border-[var(--border)]">
                      {project.isAcademicOnly ? 'Academic' : 'GitHub'}
                    </span>
                  </div>

                  <div className="p-5 flex flex-col gap-3">
                    <h3 className="font-space font-bold text-base sm:text-lg text-[var(--text-primary)] leading-snug m-0">
                      {project.title}
                    </h3>

                    <p className="font-sans text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed m-0">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {project.technologies.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 rounded-md font-mono text-[10px] bg-[var(--secondary)] text-[var(--text-secondary)] border border-[var(--border)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="px-5 py-3.5 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-2 bg-[var(--secondary)]/50">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-white bg-gradient-to-r from-[#10B981] to-[#059669] shadow-sm shadow-[#10B981]/20 hover:brightness-110 transition-all cursor-pointer"
                  >
                    <FolderGit2 className="w-3.5 h-3.5" />
                    <span>View Project</span>
                  </button>

                  {project.repoUrl && (
                    <GitHubButton href={project.repoUrl} label="GitHub" compact />
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Project Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={selectedProject.title}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-2xl bg-[var(--surface)] border border-[var(--border)] p-6 sm:p-7 shadow-2xl text-left flex flex-col gap-5"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="font-mono text-xs font-semibold text-[var(--emerald)]">
                    #{selectedProject.number} &bull; {selectedProject.category}
                  </span>
                  <h3 className="font-space font-bold text-xl sm:text-2xl text-[var(--text-primary)] mt-1 mb-0">
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="p-2 rounded-lg bg-[var(--secondary)] border border-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                  aria-label="Close project details"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <p className="font-sans text-sm text-[var(--text-secondary)] leading-relaxed m-0">
                {selectedProject.overview}
              </p>

              <div>
                <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase text-[var(--text-primary)] mb-2">
                  <Layers className="w-4 h-4 text-[var(--emerald)]" />
                  <span>Architecture &amp; Pipeline</span>
                </div>
                <ul className="space-y-1.5 m-0 pl-0 list-none">
                  {selectedProject.architecture.map((step) => (
                    <li
                      key={step}
                      className="px-3 py-2 rounded-lg bg-[var(--secondary)] border border-[var(--border)] font-sans text-xs text-[var(--text-secondary)]"
                    >
                      {step}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <div className="font-mono text-xs font-semibold uppercase text-[var(--text-primary)] mb-2">
                  Key Highlights
                </div>
                <ul className="space-y-1.5 m-0 pl-0 list-none">
                  {selectedProject.keyHighlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-2 font-sans text-xs text-[var(--text-secondary)]"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-[var(--emerald)] shrink-0 mt-0.5" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {selectedProject.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-md font-mono text-[11px] bg-[var(--secondary)] text-[var(--text-primary)] border border-[var(--border)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="pt-3 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-3">
                {selectedProject.repoUrl ? (
                  <GitHubButton href={selectedProject.repoUrl} label="Open GitHub Repository" />
                ) : (
                  <span className="font-mono text-xs text-[var(--text-muted)]">
                    Academic project without public repository.
                  </span>
                )}

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className={primaryCtaClass}
                >
                  <span>Done</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
