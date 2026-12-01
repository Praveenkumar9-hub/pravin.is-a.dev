import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, X, Layers, CheckCircle2, FolderGit2 } from 'lucide-react';
import { PROJECTS_DATA, type ProjectItem } from '../data/projects';
import { GithubIcon } from './common/SocialIcons';
import { TiltCard } from './common/MotionPrimitives';

const FILTERS: Array<{ label: string; value: 'all' | ProjectItem['filterTag'] }> = [
  { label: 'All Projects', value: 'all' },
  { label: 'Security & AI', value: 'security' },
  { label: 'Systems & Web', value: 'systems' },
  { label: 'Academic ML', value: 'ml' },
];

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
    <section id="projects" className="py-20 relative">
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
              <span className="w-2 h-2 rounded-full bg-[var(--electric-blue)]" />
              <span className="font-mono text-xs font-bold text-[var(--electric-blue)] uppercase tracking-wider">
                Engineering Builds
              </span>
            </div>
            <h2 className="font-space font-extrabold text-3xl sm:text-4xl text-[var(--text-primary)] m-0">
              Featured Projects
            </h2>
            <p className="font-sans text-sm sm:text-base text-[var(--text-secondary)] max-w-xl m-0">
              Cybersecurity prototypes, C/Linux systems software, and academic machine learning implementations.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5 p-1 rounded-xl bg-[var(--surface)] border border-[var(--border)] w-fit">
            {FILTERS.map((f) => {
              const active = filter === f.value;
              return (
                <button
                  key={f.value}
                  type="button"
                  onClick={() => setFilter(f.value)}
                  className={`relative px-3 py-1.5 rounded-lg text-xs font-sans font-semibold transition-colors cursor-pointer ${
                    active ? 'text-white' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {active && (
                    <motion.div
                      layoutId="projectsFilterPill"
                      className="absolute inset-0 rounded-lg bg-[var(--electric-blue)] shadow-sm"
                      transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{f.label}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project, idx) => (
            <motion.article
              key={project.id}
              layout
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className="h-full"
            >
              <TiltCard
                maxTilt={5}
                spotlightColor="rgba(83, 109, 255, 0.18)"
                className="group p-6 rounded-2xl bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--neon-cyan)]/70 hover:shadow-[0_0_24px_-6px_rgba(0,229,255,0.28)] transition-all text-left shadow-[var(--shadow-sm)]"
              >
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold text-[var(--neon-cyan)]">
                      #{project.number} &bull; {project.category}
                    </span>
                    {project.isAcademicOnly ? (
                      <span className="px-2 py-0.5 rounded-full font-mono text-[10px] font-semibold bg-[var(--secondary)] text-[var(--text-muted)] border border-[var(--border)]">
                        Academic
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 rounded-full font-mono text-[10px] font-semibold bg-[var(--mint-dim)] text-[var(--green)] border border-[var(--green)]/30">
                        Open Source
                      </span>
                    )}
                  </div>

                  <h3 className="font-space font-bold text-lg text-[var(--text-primary)] group-hover:text-[var(--neon-cyan)] transition-colors leading-snug m-0">
                    {project.title}
                  </h3>

                  <p className="font-sans text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed m-0">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded-md font-mono text-[10px] bg-[var(--secondary)] text-[var(--text-secondary)] border border-[var(--border)] group-hover:border-[var(--electric-blue)]/40 transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-3 mt-4 border-t border-[var(--border)] flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--electric-blue)] hover:text-[var(--neon-cyan)] transition-colors cursor-pointer"
                  >
                    <FolderGit2 className="w-3.5 h-3.5" />
                    <span>Inspect Details</span>
                  </button>

                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
                    >
                      <GithubIcon className="w-3.5 h-3.5" />
                      <span>GitHub</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </TiltCard>
            </motion.article>
          ))}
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
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ type: 'spring', stiffness: 360, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-2xl bg-[var(--surface)] border border-[var(--border)] p-6 sm:p-7 shadow-2xl text-left flex flex-col gap-5"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="font-mono text-xs font-bold text-[var(--neon-cyan)]">
                    #{selectedProject.number} &bull; {selectedProject.category}
                  </span>
                  <h3 className="font-space font-extrabold text-xl sm:text-2xl text-[var(--text-primary)] mt-1 mb-0">
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="p-2 rounded-xl bg-[var(--secondary)] border border-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                  aria-label="Close project details"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <p className="font-sans text-sm text-[var(--text-secondary)] leading-relaxed m-0">
                {selectedProject.overview}
              </p>

              <div>
                <h4 className="font-space font-bold text-sm text-[var(--text-primary)] mb-2 flex items-center gap-2">
                  <Layers className="w-4 h-4 text-[var(--electric-blue)]" />
                  <span>Architecture &amp; Flow</span>
                </h4>
                <ul className="flex flex-col gap-1.5 m-0 pl-4 text-xs text-[var(--text-secondary)]">
                  {selectedProject.architecture.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-space font-bold text-sm text-[var(--text-primary)] mb-2 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[var(--green)]" />
                  <span>Key Highlights</span>
                </h4>
                <ul className="flex flex-col gap-1.5 m-0 pl-4 text-xs text-[var(--text-secondary)]">
                  {selectedProject.keyHighlights.map((item) => (
                    <li key={item}>{item}</li>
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

              {selectedProject.repoUrl && (
                <div className="pt-3 border-t border-[var(--border)] flex justify-end">
                  <a
                    href={selectedProject.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl font-sans text-xs font-semibold text-white bg-[var(--electric-blue)] hover:brightness-110 transition-all"
                  >
                    <GithubIcon className="w-4 h-4" />
                    <span>View Repository on GitHub</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
