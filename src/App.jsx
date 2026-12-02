import React, { useCallback, useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutSkills from './components/AboutSkills';
import ExperienceTimeline from './components/ExperienceTimeline';
import ProjectsSection from './components/ProjectsSection';
import CertificationsVault from './components/CertificationsVault';
import ResumeSection from './components/ResumeSection';
import ContactFooter from './components/ContactFooter';
import Toast from './components/Toast';

const SECTION_IDS = [
  'home',
  'about',
  'experience',
  'projects',
  'certifications',
  'resume',
  'contact',
];

export default function App() {
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('lokesh-portfolio-theme-v2') || 'light';
    }
    return 'light';
  });

  const [activeSection, setActiveSection] = useState('home');
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('lokesh-portfolio-theme-v2', theme);
  }, [theme]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: 0.05 }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type, id: Date.now() });
    setTimeout(() => {
      setToast((prev) => (prev && prev.message === message ? null : prev));
    }, 3200);
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-[#050811] dark:text-slate-100 bg-arch-grid transition-colors duration-200">
      <Navbar
        activeSection={activeSection}
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenResume={() => setIsResumeModalOpen(true)}
      />

      <main>
        <Hero onOpenResume={() => setIsResumeModalOpen(true)} />
        <AboutSkills />
        <ExperienceTimeline />
        <ProjectsSection />
        <CertificationsVault />
        <ResumeSection
          isModalOpen={isResumeModalOpen}
          onOpenModal={() => setIsResumeModalOpen(true)}
          onCloseModal={() => setIsResumeModalOpen(false)}
        />
        <ContactFooter onNotify={showToast} />
      </main>

      <Toast toast={toast} />
    </div>
  );
}
