import React, { useState } from 'react';
import { ExternalLink, Trophy } from 'lucide-react';
import GithubIcon from './icons/GithubIcon';
import FigmaIcon from './icons/FigmaIcon';
import { portfolioData } from '../data/portfolioData';

export default function ProjectsSection() {
  const { webProjects, figmaProjects, experience, certificates } = portfolioData;
  const [activeTab, setActiveTab] = useState('all'); // 'all' | 'web' | 'figma'

  const remainingWebProjects = webProjects.slice(2);
  const remainingGridClass =
    remainingWebProjects.length === 3
      ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7'
      : 'grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8';

  const stats = [
    { value: `${webProjects.length}+`, label: 'Proyek Web Development' },
    { value: `${figmaProjects.length}`, label: 'Eksplorasi UI/UX Figma' },
    { value: `${experience.length}`, label: 'Pengalaman Kerja & Magang' },
    { value: `${certificates.length}`, label: 'Sertifikat & Lisensi' },
  ];

  return (
    <section id="proyek" className="py-16 sm:py-20 px-4 sm:px-8 relative overflow-hidden">
      <div className="max-w-6xl mx-auto space-y-12 relative">
        {/* Decorative Dot Bursts */}
        <img
          src="./img/figma-ui/dot-burst.svg"
          alt=""
          aria-hidden="true"
          className="hidden lg:block absolute -left-8 top-44 w-28 opacity-65 pointer-events-none"
        />
        <img
          src="./img/figma-ui/dot-burst.svg"
          alt=""
          aria-hidden="true"
          className="hidden lg:block absolute -right-8 top-[540px] w-28 opacity-65 pointer-events-none -scale-x-100"
        />

        {/* Section Header + Category Filter Pills */}
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <h2
            className="font-bold text-[#3d3d3d] dark:text-white leading-tight"
            style={{ fontSize: 'clamp(1.75rem, 1.2rem + 1.8vw, 2.5rem)' }}
          >
            <span className="text-gradient-brand font-extrabold">
              Portofolio Proyek:
            </span>
            <br />
            Karya Web &amp; Desain UI/UX
          </h2>
          <p className="text-sm sm:text-base font-medium text-[#5d5d5d] dark:text-slate-400">
            Kumpulan implementasi sistem web dan rancangan antarmuka di Figma.
          </p>

          {/* Clean Sky-Blue Filter Pills */}
          <div className="inline-flex flex-wrap justify-center gap-1.5 p-1.5 rounded-2xl bg-[#e2f2fc] dark:bg-[#0d2035] border border-[#b8e3fc] dark:border-brand-300/25">
            {[
              { id: 'all', label: `Semua (${webProjects.length + figmaProjects.length})` },
              { id: 'web', label: `Web Dev (${webProjects.length})` },
              { id: 'figma', label: `UI/UX Figma (${figmaProjects.length})` },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                  activeTab === tab.id
                    ? 'bg-[#00a4f4] text-white shadow-soft-btn'
                    : 'text-[#0069ab] dark:text-brand-200 hover:bg-[#f7fbfe] dark:hover:bg-[#06111d]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* 1. Web Projects 2x2 Grid + Stats Ribbon */}
        {(activeTab === 'all' || activeTab === 'web') && (
          <div className="space-y-8 relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
              {webProjects.slice(0, 2).map((p) => (
                <WebProjectCard key={p.id} project={p} />
              ))}
            </div>

            {activeTab === 'all' && (
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 p-6 sm:p-9 rounded-[16px] bg-[#f7fbfe]/90 dark:bg-[#0d2035]/90 border border-[#c5e5f9] dark:border-brand-300/20 shadow-soft-glow text-center">
                {stats.map((st) => (
                  <div key={st.label} className="space-y-1">
                    <div className="text-gradient-brand font-extrabold text-3xl sm:text-4xl lg:text-5xl leading-tight">
                      {st.value}
                    </div>
                    <p className="text-xs sm:text-sm font-semibold text-[#5d5d5d] dark:text-slate-300">
                      {st.label}
                    </p>
                  </div>
                ))}
              </div>
            )}

            <div className={remainingGridClass}>
              {remainingWebProjects.map((p) => (
                <WebProjectCard key={p.id} project={p} />
              ))}
            </div>
          </div>
        )}

        {/* 2. Figma UI/UX Projects */}
        {(activeTab === 'all' || activeTab === 'figma') && (
          <div className="space-y-8 pt-6 relative z-10">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <h3
                className="font-bold text-[#3d3d3d] dark:text-white leading-tight"
                style={{ fontSize: 'clamp(1.5rem, 1.1rem + 1.4vw, 2.25rem)' }}
              >
                <span className="text-gradient-brand font-extrabold">
                  Eksplorasi UI/UX:
                </span>
                <br />
                Desain Antarmuka di Figma
              </h3>
              <p className="text-sm font-medium text-[#5d5d5d] dark:text-slate-400">
                Konsep rancangan antarmuka sistem rumah sakit, platform product testing, dan portal instansi.
              </p>
            </div>

            <div className="space-y-7 max-w-4xl mx-auto">
              {figmaProjects.map((p) => (
                <div
                  key={p.id}
                  className="card-vibrant-blue rounded-[24px] sm:rounded-[28px] p-5 sm:p-7 flex flex-col md:flex-row items-center gap-6 sm:gap-8 transition-transform duration-200 hover:-translate-y-0.5"
                >
                  {/* Left Preview Image */}
                  <div className="w-full md:w-[300px] shrink-0 rounded-[18px] overflow-hidden border-2 border-[#f7fbfe]/65 bg-[#e2f2fc] aspect-[16/10] shadow-soft-card">
                    <img
                      src={p.image}
                      alt={p.title}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>

                  {/* Right Details */}
                  <div className="flex-1 space-y-3 text-white min-w-0">
                    <div>
                      <span className="inline-block px-2.5 py-0.5 rounded-full bg-white/20 text-[11px] font-bold tracking-wide uppercase mb-1.5">
                        UI/UX Design — Figma
                      </span>
                      <h4 className="font-extrabold text-xl sm:text-2xl text-[#eff9ff] leading-snug">
                        {p.title}
                      </h4>
                      <p className="text-xs sm:text-sm font-semibold text-white/85">
                        {p.subtitle}
                      </p>
                    </div>

                    <p className="text-sm font-medium text-white/95 leading-relaxed">
                      {p.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5">
                      {p.tags.map((t) => (
                        <span
                          key={t}
                          className="px-2.5 py-0.5 rounded-full bg-white/15 border border-white/25 text-[11px] font-semibold text-white"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="pt-2">
                      <a
                        href={p.figmaUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-3 rounded-[12px] bg-[#eff9ff] hover:bg-[#fafdff] text-[#007daa] font-bold text-sm sm:text-base shadow-soft-btn transition-all"
                      >
                        <FigmaIcon className="w-4 h-4 text-[#0084d4]" />
                        <span>View Figma</span>
                        <ExternalLink className="w-4 h-4 text-[#0084d4]" />
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function WebProjectCard({ project }) {
  return (
    <div className="card-medical rounded-[20px] p-5 sm:p-6 flex flex-col justify-between gap-4 group">
      <div className="space-y-4">
        <div className="relative rounded-[12px] overflow-hidden border border-[#b6e6ff] dark:border-brand-300/25 aspect-[16/9] bg-[#e2f2fc] dark:bg-[#06111d]">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
            loading="lazy"
          />
          <span className="absolute bottom-2.5 right-2.5 px-2.5 py-0.5 rounded-md bg-[#f7fbfe]/95 dark:bg-[#06111d]/90 text-[#0069ab] dark:text-brand-200 text-[11px] font-mono font-bold border border-[#b6e6ff] dark:border-brand-300/30">
            {project.period}
          </span>
        </div>

        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 mb-0.5">
            <h3 className="font-bold text-lg text-[#0069ab] dark:text-brand-300 leading-snug">
              {project.title}
            </h3>
            {project.award && (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#00a4f4] text-white text-[11px] font-bold shrink-0">
                <Trophy className="w-3 h-3" />
                <span>Best Project</span>
              </span>
            )}
          </div>
          <p className="text-xs font-semibold text-[#0084d4] dark:text-brand-400 mb-2">
            {project.subtitle}
          </p>
          <p className="text-sm font-medium text-[#5d5d5d] dark:text-slate-300 leading-relaxed">
            {project.description}
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#e2f2fc] dark:bg-[#06111d] border border-[#b6e6ff] dark:border-brand-300/20 text-[#0069ab] dark:text-brand-200"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="pt-3 border-t border-[#cbe5f6] dark:border-brand-300/15 flex items-center justify-between gap-2">
        <span className="text-xs font-semibold text-[#5d5d5d] dark:text-slate-400">
          {project.liveUrl ? 'Deploy & Kode' : 'Source Code'}
        </span>
        <div className="flex items-center gap-2 shrink-0">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 whitespace-nowrap inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[10px] border border-[#b8e3fc] dark:border-brand-300/30 bg-[#f7fbfe] dark:bg-[#06111d] hover:border-[#00a4f4] text-[#0069ab] dark:text-brand-200 text-xs sm:text-sm font-bold transition-colors"
            >
              <span>Live Demo</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#00a4f4] shrink-0" />
            </a>
          )}
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 whitespace-nowrap inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[10px] bg-[#00a4f4] hover:bg-[#0084d4] text-white text-xs sm:text-sm font-bold transition-colors"
          >
            <GithubIcon className="w-4 h-4 shrink-0" />
            <span>View Code</span>
            <ExternalLink className="w-3.5 h-3.5 shrink-0" />
          </a>
        </div>
      </div>
    </div>
  );
}
