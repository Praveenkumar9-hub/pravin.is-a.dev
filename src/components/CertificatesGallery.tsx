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
    <section id="certificates" className="py-20 border-t border-[var(--border)] relative">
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
              04 // Certifications
            </span>
            <h2 className="font-space font-bold text-2xl sm:text-3xl text-[var(--text-primary)] m-0">
              Verified Coursework &amp; Credentials
            </h2>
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
                  className={`px-3 py-1.5 rounded-lg text-xs font-sans font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'bg-[var(--emerald)] text-white'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((cert, idx) => {
            const logo = getProviderLogo(cert.provider, 20);
            return (
              <motion.article
                key={cert.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: idx * 0.04 }}
                className="rounded-2xl bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--emerald)]/60 overflow-hidden flex flex-col justify-between transition-colors text-left"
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
                      className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/35 transition-colors flex items-center justify-center">
                      <span className="opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--surface)]/95 text-[var(--text-primary)] border border-[var(--border)] text-xs font-semibold">
                        <Maximize2 className="w-3.5 h-3.5 text-[var(--emerald)]" />
                        <span>Inspect Credential</span>
                      </span>
                    </div>
                  </button>

                  <div className="p-5 flex flex-col gap-3">
                    <div className="flex items-center gap-2">
                      {logo || <Award className="w-4 h-4 text-[var(--emerald)]" />}
                      <span className="font-mono text-[11px] font-semibold text-[var(--emerald)] uppercase tracking-wider">
                        {cert.provider}
                      </span>
                    </div>

                    <h3 className="font-space font-bold text-base text-[var(--text-primary)] leading-snug m-0">
                      {cert.title}
                    </h3>

                    <p className="font-sans text-xs text-[var(--text-secondary)] leading-relaxed m-0">
                      {cert.summary}
                    </p>
                  </div>
                </div>

                <div className="px-5 py-3.5 border-t border-[var(--border)] flex items-center justify-between gap-2 bg-[var(--secondary)]/40">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-[var(--text-muted)]">
                    <Calendar className="w-3 h-3" />
                    <span>{cert.dateLabel}</span>
                  </span>

                  {cert.verifyUrl ? (
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold text-white bg-gradient-to-r from-[#10B981] to-[#059669] shadow-sm shadow-[#10B981]/20 hover:brightness-110 transition-all"
                    >
                      <span>{cert.verifyLabel || 'Verify'}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold text-[var(--text-primary)] bg-[var(--surface)] border border-[var(--border)] hover:border-[#10B981] transition-colors cursor-pointer"
                    >
                      <span>View Scan</span>
                    </button>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={activeCert.title}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl rounded-2xl bg-[var(--surface)] border border-[var(--border)] overflow-hidden shadow-2xl text-left flex flex-col max-h-[92vh]"
            >
              <div className="px-5 py-4 border-b border-[var(--border)] flex items-center justify-between gap-4">
                <div>
                  <span className="font-mono text-[11px] font-semibold text-[var(--emerald)]">
                    {activeCert.issuer}
                  </span>
                  <h3 className="font-space font-bold text-base sm:text-lg text-[var(--text-primary)] m-0">
                    {activeCert.title}
                  </h3>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setZoomed((z) => !z)}
                    className="p-2 rounded-lg bg-[var(--secondary)] border border-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                    aria-label={zoomed ? 'Zoom out' : 'Zoom in'}
                  >
                    {zoomed ? <ZoomOut className="w-4 h-4" /> : <ZoomIn className="w-4 h-4" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveIndex(null)}
                    className="p-2 rounded-lg bg-[var(--secondary)] border border-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                    aria-label="Close certificate preview"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="flex-1 overflow-auto bg-[var(--secondary)] flex items-center justify-center p-4 min-h-[280px]">
                <img
                  src={activeCert.imageSrc}
                  alt={activeCert.imageAlt}
                  className={`max-h-[60vh] object-contain rounded-lg transition-transform duration-200 ${
                    zoomed ? 'scale-125 cursor-zoom-out' : 'cursor-zoom-in'
                  }`}
                  onClick={() => setZoomed((z) => !z)}
                />
              </div>

              <div className="px-5 py-4 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setZoomed(false);
                      setActiveIndex((prev) =>
                        prev === null ? null : (prev - 1 + filtered.length) % filtered.length
                      );
                    }}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[var(--secondary)] border border-[var(--border)] text-xs font-semibold text-[var(--text-primary)] cursor-pointer"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                    <span>Prev</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setZoomed(false);
                      setActiveIndex((prev) => (prev === null ? null : (prev + 1) % filtered.length));
                    }}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[var(--secondary)] border border-[var(--border)] text-xs font-semibold text-[var(--text-primary)] cursor-pointer"
                  >
                    <span>Next</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                {activeCert.verifyUrl && (
                  <a
                    href={activeCert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-[var(--emerald)] to-[var(--emerald-secondary)] hover:brightness-110 transition-all"
                  >
                    <span>{activeCert.verifyLabel || 'Verify Credential'}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
