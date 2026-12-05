import React, { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon, Mail, Download } from 'lucide-react';
import GithubIcon from './icons/GithubIcon';
import { portfolioData } from '../data/portfolioData';
import { previewAtsCv } from '../utils/generateAtsCv';

const NAV_LINKS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'keahlian', label: 'Keahlian', href: '#keahlian' },
  { id: 'tentang', label: 'Tentang', href: '#tentang' },
  { id: 'pengalaman', label: 'Pengalaman', href: '#pengalaman' },
  { id: 'proyek', label: 'Proyek', href: '#proyek' },
  { id: 'sertifikat', label: 'Sertifikat', href: '#sertifikat' },
  { id: 'kontak', label: 'Kontak', href: '#kontak' },
];

export default function Navbar({ isDark, toggleDark }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState('home');
  const [isGeneratingCv, setIsGeneratingCv] = useState(false);
  const [cvNotice, setCvNotice] = useState('');
  const { contacts } = portfolioData;

  const handleDownloadCv = async () => {
    if (isGeneratingCv) return;
    setIsGeneratingCv(true);
    setCvNotice('');
    try {
      await previewAtsCv();
      setCvNotice('Pratinjau CV PDF dibuka di tab baru.');
    } catch {
      setCvNotice('Gagal membuat file CV. Silakan coba lagi.');
    } finally {
      setIsGeneratingCv(false);
      setTimeout(() => setCvNotice(''), 4000);
    }
  };

  useEffect(() => {
    const updateActiveSection = () => {
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      // Activate bottom section when user scrolls near the bottom of the page
      if (scrollY + windowHeight >= docHeight - 60) {
        setActiveId('kontak');
        return;
      }

      const headerOffset = 140;
      let current = 'home';

      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (el) {
          const top = el.getBoundingClientRect().top + scrollY;
          if (scrollY + headerOffset >= top) {
            current = link.id;
          }
        }
      }

      setActiveId(current);
    };

    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    window.addEventListener('resize', updateActiveSection, { passive: true });

    return () => {
      window.removeEventListener('scroll', updateActiveSection);
      window.removeEventListener('resize', updateActiveSection);
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize, { passive: true });
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const handleNavClick = (id) => {
    setActiveId(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-[#eff6fb]/92 dark:bg-[#06111d]/92 backdrop-blur-md border-b border-[#cbe5f6] dark:border-brand-300/15 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 h-20 flex items-center justify-between gap-4">
        {/* Header Text-Only Logo: IKAZRA (No Figma medical icon) */}
        <a
          href="#home"
          onClick={() => handleNavClick('home')}
          className="font-display font-extrabold text-xl sm:text-2xl tracking-wider text-[#0069ab] dark:text-brand-300 hover:text-[#0084d4] dark:hover:text-brand-200 transition-colors shrink-0"
        >
          IKAZRA
        </a>

        {/* Desktop Nav Links with Active Scroll-Spy */}
        <nav aria-label="Navigasi utama" className="hidden lg:flex items-center gap-4 xl:gap-6">
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={() => handleNavClick(link.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`text-sm xl:text-[15px] relative py-1 transition-colors ${
                  isActive
                    ? 'font-extrabold text-[#0069ab] dark:text-brand-300'
                    : 'font-semibold text-[#454545] dark:text-slate-300 hover:text-[#0084d4] dark:hover:text-brand-300'
                }`}
              >
                <span>{link.label}</span>
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 -bottom-0.5 h-[2.5px] rounded-full bg-[#00a4f4] dark:bg-brand-300"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Actions: Dark mode (all viewports) -> GitHub, Download CV, Hubungi Saya (md+) -> Menu toggle (< lg) */}
        <div className="flex items-center gap-2 md:gap-2.5 shrink-0">
          <button
            type="button"
            onClick={toggleDark}
            className="w-11 h-11 md:w-10 md:h-10 rounded-xl border border-[#b8e3fc] dark:border-brand-300/30 bg-[#f7fbfe] dark:bg-[#0e243d] text-[#0069ab] dark:text-brand-300 hover:border-[#00a4f4] flex items-center justify-center transition-colors touch-manipulation"
            aria-label={isDark ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'}
            title={isDark ? 'Mode Terang' : 'Mode Gelap'}
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <div className="hidden md:flex items-center gap-2.5">
            <a
              href={contacts.github}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-xl border border-[#b8e3fc] dark:border-brand-300/30 bg-[#f7fbfe] dark:bg-[#0e243d] text-[#0069ab] dark:text-brand-200 hover:border-[#00a4f4] flex items-center justify-center transition-colors"
              aria-label="GitHub Profile"
              title="GitHub: Ikazraa-exe"
            >
              <GithubIcon className="w-4 h-4" />
            </a>

            <div className="relative group">
              <button
                type="button"
                onClick={handleDownloadCv}
                aria-disabled={isGeneratingCv}
                aria-label={isGeneratingCv ? 'Menyiapkan pratinjau CV' : 'Download CV'}
                className="w-10 h-10 rounded-xl border border-[#b8e3fc] dark:border-brand-300/30 bg-[#f7fbfe] dark:bg-[#0e243d] text-[#0069ab] dark:text-brand-200 hover:border-[#00a4f4] flex items-center justify-center transition-colors touch-manipulation"
              >
                <Download className={`w-4 h-4 ${isGeneratingCv ? 'animate-pulse text-[#00a4f4]' : ''}`} />
              </button>
              <span
                aria-hidden="true"
                className="pointer-events-none opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-150 absolute left-1/2 -translate-x-1/2 top-full mt-2 px-2.5 py-1 rounded-lg bg-[#042f4d] dark:bg-[#0e243d] border border-[#0084d4]/40 text-white text-[11px] font-bold whitespace-nowrap shadow-soft-card z-50"
              >
                {isGeneratingCv ? 'Menyiapkan...' : 'Download CV'}
              </span>
            </div>

            <a
              href="#kontak"
              onClick={() => handleNavClick('kontak')}
              className="btn-gradient-brand px-4 xl:px-5 py-2.5 rounded-[12px] text-sm xl:text-[15px] font-bold inline-flex items-center gap-2 whitespace-nowrap"
            >
              <span>Hubungi Saya</span>
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="flex lg:hidden w-11 h-11 md:w-10 md:h-10 rounded-xl border border-[#b8e3fc] dark:border-brand-300/30 bg-[#f7fbfe] dark:bg-[#0e243d] text-[#0069ab] dark:text-white hover:border-[#00a4f4] items-center justify-center transition-colors touch-manipulation"
            aria-label="Toggle Menu"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Drawer (< lg) */}
      {mobileMenuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Navigasi seluler dan tablet"
          className="lg:hidden border-t border-[#cbe5f6] dark:border-brand-300/15 bg-[#f7fbfe] dark:bg-[#091829] px-4 sm:px-8 py-4 space-y-2 shadow-soft-card"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={() => handleNavClick(link.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`block px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                  isActive
                    ? 'bg-[#e1f1fc] dark:bg-[#0e243d] text-[#0069ab] dark:text-brand-300 font-extrabold'
                    : 'text-[#3d3d3d] dark:text-slate-200 hover:bg-[#e1f1fc] dark:hover:bg-[#0e243d]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
          <div className="md:hidden pt-3 border-t border-[#d7e9f5] dark:border-brand-300/15 grid grid-cols-3 gap-2">
            <a
              href={contacts.github}
              target="_blank"
              rel="noopener noreferrer"
              className="py-2.5 px-2 rounded-xl border border-[#b8e3fc] dark:border-brand-300/30 bg-[#eff6fb] dark:bg-[#0e243d] text-[#0069ab] dark:text-brand-200 text-xs font-bold flex items-center justify-center gap-1.5"
            >
              <GithubIcon className="w-4 h-4 shrink-0" />
              <span>GitHub</span>
            </a>
            <button
              type="button"
              onClick={handleDownloadCv}
              aria-disabled={isGeneratingCv}
              aria-label={isGeneratingCv ? 'Menyiapkan pratinjau CV' : 'Download CV'}
              className="py-2.5 px-2 rounded-xl border border-[#b8e3fc] dark:border-brand-300/30 bg-[#eff6fb] dark:bg-[#0e243d] text-[#0069ab] dark:text-brand-200 text-xs font-bold flex items-center justify-center gap-1.5 whitespace-nowrap touch-manipulation"
            >
              <Download className="w-4 h-4 text-[#00a4f4] shrink-0" />
              <span>{isGeneratingCv ? 'Menyiapkan...' : 'Download CV'}</span>
            </button>
            <a
              href="#kontak"
              onClick={() => handleNavClick('kontak')}
              className="btn-gradient-brand py-2.5 px-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5"
            >
              <Mail className="w-4 h-4 shrink-0" />
              <span>Kontak</span>
            </a>
          </div>
        </nav>
      )}

      <div className="sr-only" aria-live="polite">
        {cvNotice}
      </div>
    </header>
  );
}
