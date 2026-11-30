import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ServicesSkillsSection from './components/ServicesSkillsSection';
import AboutSection from './components/AboutSection';
import ExperienceSection from './components/ExperienceSection';
import ProjectsSection from './components/ProjectsSection';
import CertificatesSection from './components/CertificatesSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

export default function App() {
  const [storedScheme, setStoredScheme] = useState(() => {
    try {
      const saved = localStorage.getItem('color-scheme');
      return saved === 'dark' || saved === 'light' ? saved : null;
    } catch {
      return null;
    }
  });

  const [systemPrefersDark, setSystemPrefersDark] = useState(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });

  const isDark = storedScheme ? storedScheme === 'dark' : systemPrefersDark;

  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const handleMediaChange = (e) => setSystemPrefersDark(e.matches);
    mq.addEventListener('change', handleMediaChange);

    const handleStorage = (e) => {
      if (e.key === 'color-scheme') {
        setStoredScheme(e.newValue === 'dark' || e.newValue === 'light' ? e.newValue : null);
      }
    };
    window.addEventListener('storage', handleStorage);

    return () => {
      mq.removeEventListener('change', handleMediaChange);
      window.removeEventListener('storage', handleStorage);
    };
  }, []);

  useEffect(() => {
    const meta = document.querySelector('meta[name="color-scheme"]');
    if (meta) {
      meta.setAttribute('content', storedScheme ?? 'light dark');
    }
    document.documentElement.classList.toggle('dark', isDark);
  }, [storedScheme, isDark]);

  const toggleDark = () => {
    const target = isDark ? 'light' : 'dark';
    try {
      if (target === (systemPrefersDark ? 'dark' : 'light')) {
        localStorage.removeItem('color-scheme');
        setStoredScheme(null);
      } else {
        localStorage.setItem('color-scheme', target);
        setStoredScheme(target);
      }
    } catch {
      setStoredScheme(target);
    }
  };

  return (
    <div className="min-h-dvh bg-[#eff6fb] dark:bg-[#06111d] text-[#3d3d3d] dark:text-[#eff9ff] transition-colors duration-200">
      <Navbar isDark={isDark} toggleDark={toggleDark} />
      <main>
        <HeroSection />
        <ServicesSkillsSection />
        <AboutSection />
        <ExperienceSection />
        <ProjectsSection />
        <CertificatesSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
