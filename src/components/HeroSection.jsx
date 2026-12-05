import React, { useState } from 'react';
import { ChevronRight, Code2, Download, Award } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { previewAtsCv } from '../utils/generateAtsCv';

export default function HeroSection() {
  const { profile, webProjects, figmaProjects } = portfolioData;
  const [isGeneratingCv, setIsGeneratingCv] = useState(false);
  const [cvNotice, setCvNotice] = useState('');
  const totalProjects = webProjects.length + figmaProjects.length;
  const liveProjectsCount = webProjects.filter((p) => p.liveUrl).length;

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

  const techLogos = [
    { name: 'Laravel', accent: 'border-[#FF2D20]' },
    { name: 'React', accent: 'border-[#0096C7]' },
    { name: 'PHP', accent: 'border-[#777BB4]' },
    { name: 'MySQL', accent: 'border-[#00758F]' },
    { name: 'Python', accent: 'border-[#3776AB]' },
    { name: 'Tailwind', accent: 'border-[#0284C7]' },
    { name: 'Figma', accent: 'border-[#A259FF]' },
    { name: 'AI Assistance', accent: 'border-[#0084d4]' },
  ];

  return (
    <section id="home" className="hero-wash relative overflow-hidden pt-10 pb-12 sm:pt-14 sm:pb-16">
      {/* Sweeping Figma Dashed Curve Backdrop */}
      <img
        src="./img/figma-ui/wave-bg.svg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none absolute top-[240px] left-0 w-full max-w-[1460px] opacity-85 dark:opacity-35"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        {/* Main Hero Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Text Column */}
          <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
            <h1
              className="font-extrabold text-[#3d3d3d] dark:text-white tracking-tight leading-[1.15]"
              style={{ fontSize: 'clamp(2.1rem, 1.3rem + 2.4vw, 3rem)' }}
            >
              {profile.fullName},{' '}
              <span className="text-gradient-brand font-extrabold">
                Full Stack
              </span>{' '}
              Developer &amp; UI/UX.
            </h1>

            <p className="text-[15px] sm:text-base text-[#4f4f4f] dark:text-slate-300 leading-relaxed max-w-xl mx-auto lg:mx-0">
              <strong className="text-[#0084d4] dark:text-brand-300 font-bold">
                Membangun Solusi Web yang Rapi &amp; Fungsional.
              </strong>{' '}
              Berpengalaman merancang antarmuka modern di{' '}
              <strong className="text-[#0084d4] dark:text-brand-300 font-bold">
                Figma
              </strong>{' '}
              dan mengembangkan aplikasi web responsif berbasis{' '}
              <strong className="text-[#0084d4] dark:text-brand-300 font-bold">
                Laravel, PHP, MySQL, React, dan Python
              </strong>{' '}
              dengan arsitektur basis data yang terstruktur serta kode yang mudah dipelihara.
            </p>

            {/* Primary CTA Row */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 pt-1">
              <a
                href="#proyek"
                className="btn-gradient-brand px-7 py-4 rounded-[12px] text-base sm:text-lg font-bold inline-flex items-center gap-2.5"
              >
                <span>Lihat Proyek</span>
                <ChevronRight className="w-5 h-5 stroke-[2.5]" />
              </a>

              <button
                type="button"
                onClick={handleDownloadCv}
                aria-disabled={isGeneratingCv}
                className="px-5 py-4 rounded-[12px] border border-[#b8e3fc] dark:border-brand-300/30 bg-[#f7fbfe] dark:bg-[#0e243d] text-[#0069ab] dark:text-brand-200 hover:border-[#00a4f4] text-sm sm:text-base font-bold shadow-soft-card inline-flex items-center gap-2 transition-colors touch-manipulation"
              >
                <Download className={`w-4 h-4 text-[#0084d4] dark:text-brand-300 ${isGeneratingCv ? 'animate-pulse' : ''}`} />
                <span>{isGeneratingCv ? 'Menyiapkan CV...' : 'Download CV'}</span>
              </button>
              <span className="sr-only" aria-live="polite">
                {cvNotice}
              </span>
            </div>

            {/* Tech Stack Strip (Editorial Left-Accent Bar Items, No Pills) */}
            <div className="pt-4 space-y-2.5">
              <p className="text-xs font-bold uppercase tracking-wider text-[#5d5d5d] dark:text-slate-400">
                Teknologi utama yang digunakan
              </p>
              <ul className="flex flex-wrap items-center justify-center lg:justify-start gap-x-5 gap-y-2">
                {techLogos.map((tech) => (
                  <li
                    key={tech.name}
                    className={`border-l-2 ${tech.accent} pl-2 text-[13px] sm:text-sm font-bold text-[#1e3a52] dark:text-slate-100 leading-none py-0.5`}
                  >
                    {tech.name}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Portrait Arch Stage (Single photo of user in the entire site) */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[440px] pt-6 pb-4 sm:pb-24 px-4 sm:px-0">
              {/* Arched Solid Sky-Blue Backdrop Container */}
              <div className="relative mx-auto w-[280px] sm:w-[340px] rounded-tl-[260px] rounded-tr-[260px] rounded-b-[20px] bg-[#b6e6ff] dark:bg-[#0e2944] border-2 border-[#75d4ff] dark:border-brand-400/35 p-3 pt-5 shadow-soft-glow">
                <div className="rounded-tl-[240px] rounded-tr-[240px] rounded-b-[14px] overflow-hidden border-2 border-[#f7fbfe]/90 dark:border-brand-300/30 aspect-square bg-[#dceefa] dark:bg-[#081829]">
                  <img
                    src={profile.avatar}
                    alt={profile.fullName}
                    className="w-full h-full object-cover object-top"
                    loading="eager"
                  />
                </div>
                <div className="text-center pt-2.5 pb-1">
                  <span className="font-sans text-xs sm:text-[13px] font-bold text-[#042f4d] dark:text-brand-100 tracking-tight">
                    {profile.fullName}
                  </span>
                </div>
              </div>

              {/* Floating Pill Left: Full Stack & UI/UX */}
              <div className="hidden sm:flex items-center gap-2.5 bg-[#f7fbfe] dark:bg-[#0e243d] border border-[#b8e3fc] dark:border-brand-300/30 px-4 py-2.5 rounded-[10px] shadow-soft-btn absolute left-0 bottom-[196px]">
                <span className="w-7 h-7 rounded-lg bg-[#e2f2fc] dark:bg-[#0069ab]/40 flex items-center justify-center text-[#00a4f4]">
                  <Code2 className="w-4 h-4" />
                </span>
                <span className="font-bold text-sm text-[#0069ab] dark:text-brand-200 whitespace-nowrap">
                  Full Stack &amp; UI/UX
                </span>
              </div>

              {/* Floating Card Top-Right: Total Projects & Real Highlights */}
              <div className="hidden sm:block border-[1.5px] border-[#95ddff] dark:border-brand-300/40 rounded-[10px] p-3.5 bg-[#f7fbfe] dark:bg-[#0e243d] shadow-soft-card absolute right-0 top-[90px] w-[205px]">
                <div className="flex items-baseline gap-1">
                  <span className="font-bold text-xl tabular-nums text-[#3d3d3d] dark:text-white">{totalProjects}</span>
                  <span className="font-extrabold text-xl text-[#0084d4] dark:text-brand-300">+</span>
                  <span className="text-xs font-semibold text-[#5d5d5d] dark:text-slate-300 ml-1">
                    Proyek
                  </span>
                </div>
                <p className="text-xs font-bold text-[#0084d4] dark:text-brand-300 mt-0.5">
                  {liveProjectsCount} Live Apps · Web &amp; Figma
                </p>
                <p className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#0069ab] dark:text-brand-200 mt-2 pt-2 border-t border-[#d7e9f5] dark:border-brand-300/20">
                  <Award className="w-3.5 h-3.5 text-[#0084d4] dark:text-brand-300 shrink-0" />
                  <span>Best Project MSIB #7</span>
                </p>
              </div>

              {/* Floating Quote Card Bottom-Right */}
              <div className="hidden sm:block relative sm:absolute right-0 bottom-0 w-[265px] border-2 border-[#95ddff] dark:border-brand-300/35 rounded-[12px] p-3.5 bg-[#f7fbfe] dark:bg-[#0e243d] shadow-soft-card">
                <img
                  src="./img/figma-ui/quote-mark.svg"
                  alt=""
                  aria-hidden="true"
                  className="w-8 h-6 absolute -top-3.5 left-4"
                />
                <p className="text-xs font-medium text-[#3d3d3d] dark:text-slate-200 leading-relaxed pt-1">
                  Fokus pada arsitektur kode yang rapi dan antarmuka yang nyaman digunakan.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
