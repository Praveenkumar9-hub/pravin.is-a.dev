import React, { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { ModernBackground } from './components/ModernBackground';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { CertificatesGallery } from './components/CertificatesGallery';
import { Journey } from './components/Journey';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';

export const App: React.FC = () => {
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <div
        style={{
          backgroundColor: 'var(--bg)',
          color: 'var(--text-primary)',
          minHeight: '100vh',
        }}
        className="flex flex-col font-sans relative overflow-x-clip"
      >
        <ModernBackground />
        <Navbar onOpenResume={() => setIsResumeOpen(true)} />

        <main className="flex-1 relative z-10 w-full flex flex-col">
          <Hero onOpenResume={() => setIsResumeOpen(true)} />
          <About onOpenResume={() => setIsResumeOpen(true)} />
          <Skills />
          <Projects />
          <CertificatesGallery />
          <Journey />
          <Contact />
        </main>

        <Footer />

        <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
      </div>
    </MotionConfig>
  );
};

export default App;
