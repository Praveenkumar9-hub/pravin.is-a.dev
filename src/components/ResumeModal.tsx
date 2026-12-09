import React, { useState, useEffect } from 'react';
import { X, Download, Printer, Copy, Check, ExternalLink, Link2, FileText } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const [copiedText, setCopiedText] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const resumePdfUrl = `${import.meta.env.BASE_URL}Praveen_resume.pdf`;

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const handlePrint = () => {
    // Open the official Praveen_resume.pdf in a new tab with browser vector print controls
    window.open(resumePdfUrl, '_blank');
  };

  const handleCopyLink = () => {
    const fullUrl = typeof window !== 'undefined'
      ? new URL(resumePdfUrl, window.location.href).href
      : resumePdfUrl;
    navigator.clipboard.writeText(fullUrl);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2200);
  };

  const handleCopyText = () => {
    const resumeText = `PRAVEENKUMAR MOKASHI | RESUME
PRAVEENKUMAR MOKASHI
ECE UNDERGRADUATE | CYBERSECURITY & CLOUD SECURITY
Bengaluru, India • thepraveenm09@gmail.com
LinkedIn: https://www.linkedin.com/in/try-to-hack-praveen/
GitHub: https://github.com/Praveenkumar9-hub
Portfolio: https://pravin.is-a.dev

PROFESSIONAL SUMMARY
Electronics and Communication Engineering undergraduate with a focused interest in cybersecurity, cloud infrastructure and secure systems. Building foundational skills in Linux, Python, networking and cloud technologies through coursework, independent learning and hands-on practice. Interested in internship opportunities that offer practical exposure to security operations, infrastructure security and cloud environments.

TECHNICAL SKILLS
- Cybersecurity: Cybersecurity fundamentals, information security, cryptography fundamentals, security risk awareness
- Systems & Networking: Linux, Windows, computer networking fundamentals, command-line environments
- Programming: Python, C programming fundamentals
- Cloud & Tools: AWS fundamentals, GCP exposure, Oracle VirtualBox, Ubuntu, Kali Linux

EXPERIENCE & ACTIVITIES
- Community Member — Learn with Community | GDG on Campus, UVCE (Oct 2026 – Nov 2026): Participated in the community learning initiative and collaborative peer knowledge-sharing.
- Participant — Google Cloud Facilitator Program 2026 (Jul 2026 – Sep 2026): Selected participant in the Google Cloud Arcade Facilitator Program 2026, gaining hands-on exposure to Google Cloud learning activities.
- Virtual Data Science with Python Trainee | Yuva Intern by Henry Harvin (Jul 2026 – Sep 2026): Worked on practical data science tasks and Python projects; received an internship completion certificate.

SELECTED ACADEMIC PROJECTS
- AI-Based Network Attack Forecasting: Exploring AI/ML concepts to identify patterns associated with potential network attacks.
- Fake Social Media Account Detection: Identifying suspicious or inauthentic profiles using data-driven techniques.
- Online Payment Fraud Detection Using AI: Investigating AI-based approaches for recognizing potentially fraudulent payment activity.
- Smart Bharat AI: Exploring an AI-based solution concept for a real-world problem.
- Hospital Management System: Software project focused on organizing hospital-related information and workflows.

CERTIFICATIONS & LEARNING
• Google — Foundations of Cybersecurity; Play It Safe: Manage Security Risks
• Cisco Networking Academy — Introduction to Cybersecurity
• Infosys Springboard — Fundamentals of Cryptography; Foundations of Cybersecurity; Fundamentals of Information Security
• Ethnotech Academy — Python Programming I & II with Linux

EDUCATION
B.E. — Electronics & Communication Engineering (Oct 2024 – Oct 2028)
East West Institute of Technology (EWIT), Bengaluru
Pre-University (PCMB) (Jun 2022 – Mar 2024) — Karnataka School Examination and Assessment Board (KSEAB) | 87%
High School: Central Board of Secondary Education (CBSE)

LANGUAGES
English • Marathi • Kannada • Hindi`;

    navigator.clipboard.writeText(resumeText);
    setCopiedText(true);
    setTimeout(() => setCopiedText(false), 2200);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 bg-black/80 backdrop-blur-md overflow-hidden"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ type: 'spring', stiffness: 350, damping: 25 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl rounded-3xl flex flex-col h-[90vh] max-h-[90vh] overflow-hidden relative shadow-2xl"
            style={{
              background: 'var(--surface)',
              border: '1px solid var(--border)',
              boxShadow: '0 25px 60px -15px rgba(0, 0, 0, 0.85), 0 0 35px -5px rgba(16, 185, 129, 0.2)',
            }}
          >
            {/* Modal Top Controls Bar */}
            <div
              className="px-4 sm:px-6 py-3.5 border-b border-[var(--border)] flex flex-wrap items-center justify-between gap-3 select-none shrink-0"
              style={{ background: 'var(--secondary)' }}
            >
              <div className="flex items-center gap-2.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[var(--emerald)] animate-ping" />
                <span className="font-space font-bold text-sm sm:text-lg text-[var(--text-primary)] truncate max-w-[200px] sm:max-w-none">
                  Praveenkumar Mokashi — Official Resume
                </span>
                <span className="font-mono text-xs px-2.5 py-0.5 rounded-full bg-[var(--surface)] text-[var(--emerald-light)] border border-[var(--border)] font-semibold hidden md:inline">
                  Praveen_resume.pdf
                </span>
              </div>

              {/* Action Buttons: Download PDF, Open PDF, Print, Copy Link, Copy Text, Close */}
              <div className="flex items-center gap-1.5 sm:gap-2">
                {/* 1. Direct Download Button */}
                <a
                  href={resumePdfUrl}
                  download="Praveen_resume.pdf"
                  className="inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-1.5 rounded-xl font-sans text-xs font-bold text-white bg-gradient-to-r from-[var(--emerald)] to-[var(--emerald-secondary)] hover:brightness-110 shadow-sm transition-all"
                  title="Download Praveen_resume.pdf"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span className="hidden xs:inline">Download</span>
                  <span className="hidden sm:inline">PDF</span>
                </a>

                {/* 2. Open in New Tab Button */}
                <a
                  href={resumePdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl font-sans text-xs font-semibold text-[var(--text-primary)] bg-[var(--surface)] hover:bg-[var(--secondary)] border border-[var(--border)] hover:border-[var(--emerald)] transition-colors"
                  title="Open Praveen_resume.pdf in new tab"
                >
                  <ExternalLink className="w-3.5 h-3.5 text-[var(--emerald-light)]" />
                  <span className="hidden sm:inline">Open PDF</span>
                </a>

                {/* 3. Print PDF Button */}
                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl font-sans text-xs font-semibold text-[var(--text-primary)] bg-[var(--surface)] hover:bg-[var(--secondary)] border border-[var(--border)] hover:border-[var(--emerald)] transition-colors cursor-pointer"
                  title="Print Praveen_resume.pdf"
                >
                  <Printer className="w-3.5 h-3.5 text-[var(--emerald)]" />
                  <span className="hidden sm:inline">Print</span>
                </button>

                {/* 4. Copy Link Button */}
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl font-sans text-xs font-semibold text-[var(--text-primary)] bg-[var(--surface)] hover:bg-[var(--secondary)] border border-[var(--border)] hover:border-[var(--emerald)] transition-colors cursor-pointer"
                  title="Copy Direct Link to Resume PDF"
                >
                  {copiedLink ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[var(--emerald-light)]" />
                      <span className="text-[var(--emerald-light)] hidden sm:inline">Copied Link</span>
                    </>
                  ) : (
                    <>
                      <Link2 className="w-3.5 h-3.5 text-[var(--emerald-light)]" />
                      <span className="hidden sm:inline">Copy Link</span>
                    </>
                  )}
                </button>

                {/* 5. Copy Text Button */}
                <button
                  type="button"
                  onClick={handleCopyText}
                  className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl font-sans text-xs font-semibold text-[var(--text-primary)] bg-[var(--surface)] hover:bg-[var(--secondary)] border border-[var(--border)] hover:border-[var(--emerald)] transition-colors cursor-pointer"
                  title="Copy Plain Text Resume"
                >
                  {copiedText ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[var(--emerald-light)]" />
                      <span className="text-[var(--emerald-light)] hidden sm:inline">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">Copy Text</span>
                    </>
                  )}
                </button>

                {/* 6. Close Button */}
                <button
                  type="button"
                  onClick={onClose}
                  className="p-1.5 sm:p-2 rounded-xl text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--surface)] transition-colors focus:outline-none cursor-pointer ml-1"
                  aria-label="Close dialog"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Modal Body: Clean Praveen_resume.pdf Open / Download Card */}
            <div className="w-full flex-1 p-2 sm:p-3 bg-[var(--bg)]/70 flex flex-col overflow-hidden relative">
              <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[var(--surface)] rounded-2xl border border-[var(--border)]">
                <div className="w-14 h-14 rounded-2xl bg-[var(--secondary)] border border-[var(--border)] flex items-center justify-center mb-3">
                  <FileText className="w-7 h-7 text-[var(--emerald-light)]" />
                </div>
                <h3 className="font-space font-bold text-lg text-[var(--text-primary)] mb-1">
                  Praveen_resume.pdf
                </h3>
                <p className="font-sans text-xs text-[var(--text-secondary)] max-w-md mb-5 leading-relaxed">
                  Use the buttons below to open or download the official vector PDF directly.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <a
                    href={resumePdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-[var(--emerald)] to-[var(--emerald-secondary)] hover:brightness-110 shadow-sm transition-all"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Open Fullscreen PDF</span>
                  </a>
                  <a
                    href={resumePdfUrl}
                    download="Praveen_resume.pdf"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-[var(--text-primary)] bg-[var(--secondary)] hover:border-[var(--emerald)] border border-[var(--border)] transition-all"
                  >
                    <Download className="w-4 h-4 text-[var(--emerald)]" />
                    <span>Download PDF</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Modal Bottom Footer Bar */}
            <div
              className="px-4 sm:px-6 py-3 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-3 text-xs text-[var(--text-muted)] select-none shrink-0"
              style={{ background: 'var(--secondary)' }}
            >
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs text-[var(--emerald-light)] font-semibold">Praveen_resume.pdf</span>
                <span className="text-[var(--text-muted)]">&bull;</span>
                <span className="text-[var(--emerald)] font-medium">Official Vector PDF</span>
              </div>
              <div className="flex items-center gap-3">
                <a
                  href={resumePdfUrl}
                  download="Praveen_resume.pdf"
                  className="px-4 py-2 rounded-xl font-sans text-xs font-bold text-white bg-gradient-to-r from-[var(--emerald)] to-[var(--emerald-secondary)] hover:brightness-110 shadow-sm transition-all flex items-center gap-1.5 cursor-pointer"
                  title="Download Praveen_resume.pdf"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download Official PDF</span>
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default ResumeModal;
