import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Award,
  ExternalLink,
  X,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Calendar,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { CERTIFICATES_DATA, type CertificateCategory } from '../data/certificates';
import { getProviderLogo } from './common/ProviderLogos';
import { TiltCard } from './common/MotionPrimitives';

const CERT_FILTERS: Array<'All' | CertificateCategory> = [
  'All',
  'Cybersecurity',
  'Programming & Linux',
];

export const CertificatesGallery: React.FC = () => {
  const [filter, setFilter] = useState<'All' | CertificateCategory>('All');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [zoomed, setZoomed] = useState(false);

  const filtered =
    filter === 'All'
      ? CERTIFICATES_DATA
      : CERTIFICATES_DATA.filter((c) => c.category === filter);

  const activeCert = activeIndex !== null ? filtered[activeIndex] ?? null : null;

  useEffect(() => {
    if (activeIndex === null) {
      setZoomed(false);
      return;
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveIndex(null);
      } else if (e.key === 'ArrowRight') {
        setZoomed(false);
        setActiveIndex((prev) => (prev === null ? null : (prev + 1) % filtered.length));
      } else if (e.key === 'ArrowLeft') {
        setZoomed(false);
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + filtered.length) % filtered.length
        );
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, filtered.length]);

  return (
    <section id="certificates" className="py-20 relative">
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
              <span className="w-2 h-2 rounded-full bg-[var(--green)]" />
              <span className="font-mono text-xs font-bold text-[var(--green)] uppercase tracking-wider">
                Verified Credentials
              </span>
            </div>
            <h2 className="font-space font-extrabold text-3xl sm:text-4xl text-[var(--text-primary)] m-0">
              Certificate Gallery
            </h2>
            <p className="font-sans text-sm sm:text-base text-[var(--text-secondary)] max-w-xl m-0">
              Six verified course completions across cybersecurity, information security, Python, and Linux. Click any certificate to inspect full-size.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5 p-1 rounded-xl bg-[var(--surface)] border border-[var(--border)] w-fit">
            {CERT_FILTERS.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setActiveIndex(null);
                    setFilter(cat);
                  }}
                  className={`relative px-3 py-1.5 rounded-lg text-xs font-sans font-semibold transition-colors cursor-pointer ${
                    active ? 'text-white' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {active && (
                    <motion.div
                      layoutId="certsCategoryPill"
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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((cert, idx) => {
            const logo = getProviderLogo(cert.provider, 22);
            return (
              <motion.article
                key={cert.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="h-full"
              >
                <TiltCard
                  maxTilt={4}
                  spotlightColor="rgba(0, 245, 160, 0.12)"
                  className="rounded-2xl bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--neon-cyan)]/60 overflow-hidden shadow-[var(--shadow-sm)] transition-colors text-left"
                >
                  <div>
                    <button
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className="group relative w-full aspect-[16/11] bg-[var(--secondary)] overflow-hidden block cursor-pointer focus:outline-none"
                      aria-label={`Preview ${cert.title} certificate`}
                    >
                      <img
                        src={cert.imageSrc}
                        alt={cert.imageAlt}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/35 transition-colors flex items-center justify-center">
                        <span className="opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#080B14]/90 text-[#00E5FF] font-mono text-xs font-semibold border border-[#232E48]">
                          <Maximize2 className="w-3.5 h-3.5" />
                          <span>Inspect Full Size</span>
                        </span>
                      </div>
                    </button>

                    <div className="p-5 flex flex-col gap-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <div className="inline-flex items-center gap-2">
                          {logo || <Award className="w-4 h-4 text-[var(--neon-cyan)]" />}
                          <span className="font-mono text-[11px] font-semibold text-[var(--text-secondary)]">
                            {cert.provider}
                          </span>
                        </div>
                        <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[var(--text-muted)]">
                          <Calendar className="w-3 h-3" />
                          <span>{cert.dateLabel}</span>
                        </span>
                      </div>

                      <h3 className="font-space font-bold text-base sm:text-lg text-[var(--text-primary)] leading-snug m-0">
                        {cert.title}
                      </h3>

                      <p className="font-sans text-xs text-[var(--text-secondary)] leading-relaxed m-0">
                        {cert.summary}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 py-3.5 border-t border-[var(--border)] flex items-center justify-between gap-2 bg-[var(--secondary)]/40">
                    <button
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className="text-xs font-semibold text-[var(--neon-cyan)] hover:underline cursor-pointer"
                    >
                      Preview Certificate
                    </button>

                    {cert.verifyUrl && (
                      <motion.a
                        whileHover={{ x: 2, scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        href={cert.verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[var(--accent-dim)] border border-[var(--electric-blue)]/30 text-[11px] font-semibold text-[var(--electric-blue)] hover:border-[var(--neon-cyan)] hover:text-[var(--neon-cyan)] transition-colors"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[var(--green)]" />
                        <span>{cert.verifyLabel || 'Verify'}</span>
                        <ExternalLink className="w-3 h-3" />
                      </motion.a>
                    )}
                  </div>
                </TiltCard>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Full-Size Lightbox Modal with Zoom & Animated Transitions */}
      <AnimatePresence>
        {activeCert && activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label={`${activeCert.title} certificate preview`}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ type: 'spring', stiffness: 360, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl max-h-[92vh] rounded-2xl bg-[var(--surface)] border border-[var(--border)] overflow-hidden flex flex-col shadow-2xl"
            >
              {/* Modal Header */}
              <div className="px-4 sm:px-6 py-3.5 border-b border-[var(--border)] flex items-center justify-between gap-3 bg-[var(--secondary)]">
                <div className="text-left min-w-0">
                  <h3 className="font-space font-bold text-sm sm:text-base text-[var(--text-primary)] truncate m-0">
                    {activeCert.title}
                  </h3>
                  <p className="font-mono text-[11px] text-[var(--text-muted)] truncate m-0">
                    {activeCert.issuer} &bull; {activeCert.dateLabel}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setZoomed((z) => !z)}
                    className="p-2 rounded-lg bg-[var(--surface)] border border-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--neon-cyan)] cursor-pointer"
                    aria-label={zoomed ? 'Zoom out certificate' : 'Zoom in certificate'}
                    title={zoomed ? 'Reset zoom' : 'Zoom in'}
                  >
                    {zoomed ? <ZoomOut className="w-4 h-4" /> : <ZoomIn className="w-4 h-4" />}
                  </button>

                  {activeCert.verifyUrl && (
                    <a
                      href={activeCert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-white bg-[var(--electric-blue)] hover:brightness-110 transition-all"
                    >
                      <span>{activeCert.verifyLabel || 'Verify'}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setActiveIndex(null)}
                    className="p-2 rounded-lg bg-[var(--surface)] border border-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                    aria-label="Close certificate preview"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Modal Image */}
              <div className="relative flex-1 bg-[#080B14] flex items-center justify-center p-3 sm:p-5 overflow-auto">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeCert.id}
                    src={activeCert.imageSrc}
                    alt={activeCert.imageAlt}
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: zoomed ? 1.35 : 1 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.22 }}
                    onClick={() => setZoomed((z) => !z)}
                    className="max-h-[68vh] w-auto object-contain rounded-lg shadow-lg cursor-zoom-in"
                  />
                </AnimatePresence>
              </div>

              {/* Modal Footer Navigation */}
              <div className="px-4 sm:px-6 py-3 border-t border-[var(--border)] bg-[var(--secondary)] flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => {
                    setZoomed(false);
                    setActiveIndex((activeIndex - 1 + filtered.length) % filtered.length);
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[var(--surface)] border border-[var(--border)] text-[var(--text-primary)] hover:border-[var(--neon-cyan)] cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Previous</span>
                </button>

                <span className="font-mono text-xs text-[var(--text-muted)]">
                  {activeIndex + 1} / {filtered.length}
                </span>

                <button
                  type="button"
                  onClick={() => {
                    setZoomed(false);
                    setActiveIndex((activeIndex + 1) % filtered.length);
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[var(--surface)] border border-[var(--border)] text-[var(--text-primary)] hover:border-[var(--neon-cyan)] cursor-pointer"
                >
                  <span>Next</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
