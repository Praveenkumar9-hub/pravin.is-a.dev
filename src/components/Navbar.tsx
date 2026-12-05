import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Menu, X, Sun, Moon, ArrowUpRight, FileText } from 'lucide-react';
import { motion, AnimatePresence, useScroll } from 'motion/react';
import { useTheme } from '../contexts/ThemeContext';
import { BrandLogo } from './common/BrandLogo';
import { MagneticWrap } from './common/MotionPrimitives';

interface NavItem {
  id: string;
  label: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'skills', label: 'Skills' },
  { id: 'journey', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
];

interface NavbarProps {
  onOpenResume?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenResume }) => {
  const { theme, toggleTheme } = useTheme();
  const [activeTab, setActiveTab] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleOutside = (e: MouseEvent | TouchEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setMobileMenuOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };

    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('touchstart', handleOutside, { passive: true });
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('touchstart', handleOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
      const scrollPosition = window.scrollY + 140;
      for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_ITEMS[i].id);
        if (el && scrollPosition >= el.offsetTop) {
          setActiveTab(NAV_ITEMS[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = useCallback(
    (id: string) => {
      const wasOpen = mobileMenuOpen;
      setMobileMenuOpen(false);
      setActiveTab(id);

      const performScroll = () => {
        const el = document.getElementById(id);
        if (!el) {
          if (id === 'home') window.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }
        const offset = el.getBoundingClientRect().top + window.scrollY - 80;
        window.scrollTo({ top: Math.max(0, offset), behavior: 'smooth' });
      };

      if (wasOpen) {
        setTimeout(performScroll, 180);
      } else {
        requestAnimationFrame(performScroll);
      }
    },
    [mobileMenuOpen]
  );

  return (
    <header
      ref={headerRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'py-2.5 backdrop-blur-xl border-b shadow-sm' : 'py-4 bg-transparent'
      }`}
      style={{
        backgroundColor: isScrolled
          ? theme === 'light'
            ? 'rgba(255, 255, 255, 0.90)'
            : 'rgba(8, 11, 20, 0.88)'
          : 'transparent',
        borderColor: isScrolled ? 'var(--border)' : 'transparent',
      }}
    >
      {/* Scroll progress indicator */}
      <motion.div
        style={{ scaleX: scrollYProgress, transformOrigin: '0%' }}
        className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[var(--neon-cyan)] via-[var(--electric-blue)] to-[var(--violet)] z-50 pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-4">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            scrollTo('home');
          }}
          className="flex items-center gap-2 group cursor-pointer focus:outline-none"
          aria-label="Praveenkumar Mokashi home"
        >
          <BrandLogo variant="horizontal" size="md" />
        </a>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-1 p-1 rounded-full border border-[var(--border)] shadow-sm backdrop-blur-md"
          style={{
            background: theme === 'light' ? 'rgba(235, 241, 251, 0.8)' : 'rgba(21, 27, 43, 0.78)',
          }}
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(item.id);
                }}
                className={`relative px-3 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                  isActive
                    ? 'text-[var(--text-primary)] font-semibold'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {isActive && (
                  <>
                    <motion.div
                      layoutId="activeNavPill"
                      className="absolute inset-0 rounded-full border border-[var(--border)]"
                      style={{
                        background: theme === 'light' ? '#FFFFFF' : 'var(--cards)',
                        boxShadow: '0 2px 8px -2px rgba(0, 229, 255, 0.25)',
                      }}
                      transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                    />
                    <motion.div
                      layoutId="activeNavUnderline"
                      className="absolute bottom-0.5 left-3 right-3 h-[2px] rounded-full bg-gradient-to-r from-[var(--neon-cyan)] to-[var(--electric-blue)]"
                      transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                    />
                  </>
                )}
                <span className="relative z-10">{item.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          {onOpenResume && (
            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-sans text-xs font-semibold text-[var(--text-primary)] hover:text-[var(--electric-blue)] bg-[var(--surface)] hover:bg-[var(--secondary)] border border-[var(--border)] hover:border-[var(--electric-blue)] transition-all cursor-pointer shadow-sm"
              title="View / Download Resume"
            >
              <FileText className="w-3.5 h-3.5 text-[var(--electric-blue)]" />
              <span>Resume</span>
            </button>
          )}

          <button
            type="button"
            onClick={toggleTheme}
            className="p-2 rounded-xl bg-[var(--surface)] border border-[var(--border)] text-[var(--text-primary)] hover:border-[var(--neon-cyan)] transition-colors cursor-pointer"
            title={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
            aria-label="Toggle theme"
          >
            {theme === 'light' ? (
              <Moon className="w-4 h-4 text-[var(--electric-blue)]" />
            ) : (
              <Sun className="w-4 h-4 text-[#FFB800]" />
            )}
          </button>

          <MagneticWrap strength={4}>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('contact');
              }}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl font-sans text-xs font-semibold text-white cursor-pointer transition-all hover:brightness-110"
              style={{
                background: 'linear-gradient(135deg, var(--electric-blue), var(--violet))',
                boxShadow: '0 4px 14px -3px rgba(88, 101, 242, 0.45)',
              }}
            >
              <span>Get in Touch</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </MagneticWrap>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden relative z-10 p-2 rounded-xl text-[var(--text-primary)] bg-[var(--surface)] border border-[var(--border)] cursor-pointer touch-manipulation"
            aria-label="Toggle mobile menu"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="md:hidden border-b border-[var(--border)] bg-[var(--surface)] overflow-y-auto max-h-[calc(100dvh-4.5rem)]"
          >
            <nav aria-label="Mobile navigation" className="px-5 py-4 flex flex-col gap-1.5">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo(item.id);
                  }}
                  className={`text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors touch-manipulation ${
                    activeTab === item.id
                      ? 'bg-[var(--accent-dim)] text-[var(--neon-cyan)] font-semibold'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {item.label}
                </a>
              ))}

              {onOpenResume && (
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenResume();
                  }}
                  className="mt-1 w-full text-left px-3 py-2.5 rounded-lg text-sm font-semibold text-[var(--electric-blue)] hover:bg-[var(--secondary)] flex items-center gap-2 border border-[var(--border)] cursor-pointer touch-manipulation"
                >
                  <FileText className="w-4 h-4" />
                  <span>View / Download Resume</span>
                </button>
              )}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
