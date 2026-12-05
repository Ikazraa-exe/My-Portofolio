import React, { useState, useRef, useEffect, useId } from 'react';
import { ExternalLink, Trophy, Eye, X, CheckCircle2, UserCheck, Calendar } from 'lucide-react';
import GithubIcon from './icons/GithubIcon';
import FigmaIcon from './icons/FigmaIcon';
import { portfolioData } from '../data/portfolioData';

export default function ProjectsSection() {
  const { webProjects, figmaProjects, experience, certificates, contacts } = portfolioData;
  const featuredWebProjects = webProjects.filter((p) => p.featured);
  const featuredFigmaProjects = figmaProjects.filter((p) => p.featured);
  const figmaShowcaseUrl = figmaProjects[0]?.figmaUrl;
  const [activeTab, setActiveTab] = useState('all'); // 'all' | 'web' | 'figma'
  const [selectedProject, setSelectedProject] = useState(null);
  const dialogRef = useRef(null);
  const modalTitleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || !selectedProject) return;
    if (!dialog.open) {
      dialog.showModal();
    }
  }, [selectedProject]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = '';
      setSelectedProject(null);
    };

    dialog.addEventListener('close', handleClose);

    let cleanUpFallback = () => {};
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      const isOutside = (e) => {
        const r = dialog.getBoundingClientRect();
        return (
          e.clientX < r.left ||
          e.clientX > r.right ||
          e.clientY < r.top ||
          e.clientY > r.bottom
        );
      };
      let pressedOutside = false;
      const onPointerDown = (e) => {
        pressedOutside = isOutside(e);
      };
      const onPointerUp = (e) => {
        if (pressedOutside && isOutside(e)) {
          dialog.close();
        }
        pressedOutside = false;
      };
      dialog.addEventListener('pointerdown', onPointerDown);
      dialog.addEventListener('pointerup', onPointerUp);
      cleanUpFallback = () => {
        dialog.removeEventListener('pointerdown', onPointerDown);
        dialog.removeEventListener('pointerup', onPointerUp);
      };
    }

    return () => {
      dialog.removeEventListener('close', handleClose);
      cleanUpFallback();
    };
  }, []);

  const openProjectModal = (project, kind) => {
    setSelectedProject({ ...project, kind });
  };

  const remainingWebProjects = featuredWebProjects.slice(2);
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
            Proyek web dan rancangan antarmuka pilihan — karya lainnya dapat dilihat langsung di GitHub &amp; Figma.
          </p>

          {/* Clean Sky-Blue Filter Pills */}
          <div className="inline-flex flex-wrap justify-center gap-1.5 p-1.5 rounded-2xl bg-[#e2f2fc] dark:bg-[#0d2035] border border-[#b8e3fc] dark:border-brand-300/25">
            {[
              { id: 'all', label: `Semua (${featuredWebProjects.length + featuredFigmaProjects.length})` },
              { id: 'web', label: `Web Dev (${featuredWebProjects.length})` },
              { id: 'figma', label: `UI/UX Figma (${featuredFigmaProjects.length})` },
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
              {featuredWebProjects.slice(0, 2).map((p) => (
                <WebProjectCard key={p.id} project={p} onOpenDetail={() => openProjectModal(p, 'web')} />
              ))}
            </div>

            {activeTab === 'all' && (
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 p-6 sm:p-9 rounded-[16px] bg-[#f7fbfe]/90 dark:bg-[#0d2035]/90 border border-[#c5e5f9] dark:border-brand-300/20 shadow-soft-glow text-center">
                {stats.map((st) => (
                  <div key={st.label} className="space-y-1">
                    <div className="text-gradient-brand font-extrabold text-3xl sm:text-4xl lg:text-5xl leading-tight tabular-nums">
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
                <WebProjectCard key={p.id} project={p} onOpenDetail={() => openProjectModal(p, 'web')} />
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
                Sorotan rancangan antarmuka di Figma — eksplorasi desain lainnya tersedia di halaman Figma.
              </p>
            </div>

            <div className="space-y-7 max-w-4xl mx-auto">
              {featuredFigmaProjects.map((p) => (
                <div
                  key={p.id}
                  className="card-vibrant-blue rounded-[24px] sm:rounded-[28px] p-5 sm:p-7 flex flex-col md:flex-row items-center gap-6 sm:gap-8 transition-transform duration-200 hover:-translate-y-0.5"
                >
                  {/* Left Preview Image (Clickable to open Case Study Modal) */}
                  <button
                    type="button"
                    onClick={() => openProjectModal(p, 'figma')}
                    aria-label={`Lihat detail proyek ${p.title}`}
                    className="group/fig block text-left w-full md:w-[300px] shrink-0 relative rounded-[18px] overflow-hidden border-2 border-[#f7fbfe]/65 bg-[#e2f2fc] aspect-[16/10] shadow-soft-card focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <img
                      src={p.image}
                      alt={p.title}
                      width={p.imageWidth}
                      height={p.imageHeight}
                      className="w-full h-full object-cover group-hover/fig:scale-[1.03] transition-transform duration-300"
                      loading="lazy"
                      decoding="async"
                    />
                    <span className="absolute inset-0 bg-[#042f4d]/0 group-hover/fig:bg-[#042f4d]/25 transition-colors flex items-center justify-center">
                      <span className="opacity-0 group-hover/fig:opacity-100 transition-opacity inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#f7fbfe]/95 text-[#0069ab] text-xs font-bold shadow-soft-card">
                        <Eye className="w-3.5 h-3.5" />
                        <span>Lihat Detail</span>
                      </span>
                    </span>
                  </button>

                  {/* Right Details */}
                  <div className="flex-1 space-y-3 text-white min-w-0">
                    <div>
                      <p className="text-[11px] font-extrabold tracking-widest uppercase text-white/80 mb-1">
                        UI/UX Design — Figma
                      </p>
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

                    <ul className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-0.5">
                      {p.tags.map((t) => (
                        <li
                          key={t}
                          className="border-l-2 border-white/70 pl-2 text-xs font-bold leading-none py-0.5 text-white"
                        >
                          {t}
                        </li>
                      ))}
                    </ul>

                    <div className="pt-2 flex flex-wrap items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => openProjectModal(p, 'figma')}
                        className="inline-flex items-center gap-2 px-4 py-3 rounded-[12px] border border-white/45 bg-white/10 hover:bg-white/20 text-white font-bold text-sm transition-colors touch-manipulation"
                      >
                        <Eye className="w-4 h-4" />
                        <span>Detail</span>
                      </button>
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

        {/* Archive Links to GitHub & Figma for Remaining Projects */}
        <div className="pt-2 text-center relative z-10">
          <p className="text-xs sm:text-sm font-medium text-[#5d5d5d] dark:text-slate-400 inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
            <span>Ingin melihat proyek lainnya?</span>
            <a
              href={contacts.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-bold text-[#0069ab] dark:text-brand-300 hover:underline underline-offset-4"
            >
              <GithubIcon className="w-3.5 h-3.5" />
              <span>GitHub</span>
              <ExternalLink className="w-3 h-3" />
            </a>
            {figmaShowcaseUrl && (
              <>
                <span aria-hidden="true" className="text-[#95ddff] dark:text-slate-600">·</span>
                <a
                  href={figmaShowcaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-bold text-[#0069ab] dark:text-brand-300 hover:underline underline-offset-4"
                >
                  <FigmaIcon className="w-3.5 h-3.5" />
                  <span>Figma</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </>
            )}
          </p>
        </div>
      </div>

      {/* Native Accessible Modal Dialog for Project Mini Case Study */}
      <dialog
        ref={dialogRef}
        closedby="any"
        aria-labelledby={modalTitleId}
        className="no-scrollbar overflow-y-auto p-0 m-auto bg-transparent border-0 max-w-3xl w-[calc(100%-1.5rem)] sm:w-[calc(100%-3rem)] max-h-[90dvh] rounded-[24px] shadow-2xl"
      >
        {selectedProject && (
          <div className="card-medical rounded-[24px] p-5 sm:p-7 space-y-5 text-[#3d3d3d] dark:text-[#eff9ff] bg-[#eff6fb] dark:bg-[#091829]">
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1 min-w-0">
                <p className="text-xs font-extrabold uppercase tracking-wider text-[#0084d4] dark:text-brand-300">
                  {selectedProject.kind === 'figma' ? 'UI/UX Design · Figma' : 'Web Development'}
                  {selectedProject.period ? ` · ${selectedProject.period}` : ''}
                </p>
                <h2
                  id={modalTitleId}
                  className="font-bold text-lg sm:text-2xl text-[#0069ab] dark:text-white leading-snug"
                >
                  {selectedProject.title}
                </h2>
                <p className="text-xs sm:text-sm font-semibold text-[#5d5d5d] dark:text-slate-300">
                  {selectedProject.subtitle}
                </p>
              </div>

              <button
                type="button"
                autoFocus
                onClick={() => dialogRef.current?.close()}
                aria-label="Tutup detail proyek"
                className="w-10 h-10 rounded-xl border border-[#b8e3fc] dark:border-brand-300/30 bg-[#f7fbfe] dark:bg-[#0e243d] text-[#0069ab] dark:text-brand-200 hover:border-[#00a4f4] flex items-center justify-center shrink-0 transition-colors touch-manipulation"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Full Preview Image */}
            <div className="rounded-[16px] overflow-hidden border border-[#b6e6ff] dark:border-brand-300/25 bg-[#e2f2fc] dark:bg-[#06111d]">
              <img
                src={selectedProject.image}
                alt={`Pratinjau ${selectedProject.title}`}
                width={selectedProject.imageWidth}
                height={selectedProject.imageHeight}
                className="w-full h-auto block"
              />
            </div>

            {/* Role & Award Metadata */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              {selectedProject.role && (
                <div className="p-3.5 rounded-xl bg-[#e4f3fc] dark:bg-[#06111d]/80 border border-[#b6e6ff] dark:border-brand-300/20 space-y-0.5">
                  <div className="flex items-center gap-1.5 font-bold text-[#0084d4] dark:text-brand-300">
                    <UserCheck className="w-3.5 h-3.5" />
                    <span>Peran</span>
                  </div>
                  <p className="font-semibold text-[#3d3d3d] dark:text-slate-200">
                    {selectedProject.role}
                  </p>
                </div>
              )}

              {selectedProject.award ? (
                <div className="p-3.5 rounded-xl bg-[#e4f3fc] dark:bg-[#06111d]/80 border border-[#b6e6ff] dark:border-brand-300/20 space-y-0.5">
                  <div className="flex items-center gap-1.5 font-bold text-[#0084d4] dark:text-brand-300">
                    <Trophy className="w-3.5 h-3.5" />
                    <span>Penghargaan</span>
                  </div>
                  <p className="font-semibold text-[#3d3d3d] dark:text-slate-200">
                    {selectedProject.award}
                  </p>
                </div>
              ) : (
                <div className="p-3.5 rounded-xl bg-[#e4f3fc] dark:bg-[#06111d]/80 border border-[#b6e6ff] dark:border-brand-300/20 space-y-0.5">
                  <div className="flex items-center gap-1.5 font-bold text-[#0084d4] dark:text-brand-300">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Tahun / Status</span>
                  </div>
                  <p className="font-semibold text-[#3d3d3d] dark:text-slate-200 tabular-nums">
                    {selectedProject.period || 'Eksplorasi Figma'}
                    {selectedProject.liveUrl ? ' · Live di Vercel' : ''}
                  </p>
                </div>
              )}
            </div>

            {/* Description & Editorial Tech Stack */}
            <div className="space-y-3">
              <p className="text-sm font-medium text-[#4f4f4f] dark:text-slate-200 leading-relaxed">
                {selectedProject.description}
              </p>
              {selectedProject.tags?.length > 0 && (
                <ul className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-0.5">
                  {selectedProject.tags.map((tag) => (
                    <li
                      key={tag}
                      className="border-l-2 border-[#00a4f4] dark:border-brand-400 pl-2 font-mono text-xs font-bold leading-none py-0.5 text-[#1e3a52] dark:text-slate-200"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Key Highlights */}
            {selectedProject.highlights?.length > 0 && (
              <div className="space-y-2">
                <h3 className="text-sm font-bold text-[#0069ab] dark:text-brand-300">
                  Sorotan &amp; Kontribusi Utama
                </h3>
                <ul className="space-y-1.5">
                  {selectedProject.highlights.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-xs sm:text-sm font-medium text-[#4f4f4f] dark:text-slate-300 leading-relaxed"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#00a4f4] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Modal Footer Actions */}
            <div className="pt-3 border-t border-[#cbe5f6] dark:border-brand-300/20 flex flex-wrap items-center justify-end gap-3">
              {selectedProject.liveUrl && (
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 rounded-[12px] border border-[#b8e3fc] dark:border-brand-300/30 bg-[#f7fbfe] dark:bg-[#0e243d] text-[#0069ab] dark:text-brand-200 hover:border-[#00a4f4] text-sm font-bold inline-flex items-center gap-2 transition-colors"
                >
                  <span>Live Demo</span>
                  <ExternalLink className="w-4 h-4 text-[#00a4f4]" />
                </a>
              )}
              {selectedProject.github && (
                <a
                  href={selectedProject.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gradient-brand inline-flex items-center gap-2 px-5 py-2.5 rounded-[12px] text-sm font-bold"
                >
                  <GithubIcon className="w-4 h-4" />
                  <span>View Code</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}
              {selectedProject.figmaUrl && (
                <a
                  href={selectedProject.figmaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gradient-brand inline-flex items-center gap-2 px-5 py-2.5 rounded-[12px] text-sm font-bold"
                >
                  <FigmaIcon className="w-4 h-4" />
                  <span>View Figma</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                className="px-5 py-2.5 rounded-[12px] border border-[#b8e3fc] dark:border-brand-300/30 bg-[#f7fbfe] dark:bg-[#0e243d] text-[#0069ab] dark:text-brand-200 hover:border-[#00a4f4] text-sm font-bold transition-colors touch-manipulation"
              >
                Tutup
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}

function WebProjectCard({ project, onOpenDetail }) {
  return (
    <div className="card-medical rounded-[20px] p-5 sm:p-6 flex flex-col justify-between gap-4 group">
      <div className="space-y-4">
        <button
          type="button"
          onClick={onOpenDetail}
          aria-label={`Lihat detail proyek ${project.title}`}
          className="block w-full text-left relative rounded-[12px] overflow-hidden border border-[#b6e6ff] dark:border-brand-300/25 aspect-[16/9] bg-[#e2f2fc] dark:bg-[#06111d] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00a4f4]"
        >
          <img
            src={project.image}
            alt={project.title}
            width={project.imageWidth}
            height={project.imageHeight}
            className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
            loading="lazy"
            decoding="async"
          />
          <span className="absolute inset-0 bg-[#042f4d]/0 group-hover:bg-[#042f4d]/20 transition-colors flex items-center justify-center">
            <span className="opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#f7fbfe]/95 dark:bg-[#06111d]/95 text-[#0069ab] dark:text-brand-200 text-xs font-bold shadow-soft-card">
              <Eye className="w-3.5 h-3.5" />
              <span>Lihat Detail</span>
            </span>
          </span>
        </button>

        <div>
          <div className="flex flex-wrap items-baseline justify-between gap-2 mb-0.5">
            <h3 className="font-bold text-lg text-[#0069ab] dark:text-brand-300 leading-snug">
              {project.title}
            </h3>
            <span className="font-mono text-xs font-bold tabular-nums text-[#0084d4] dark:text-brand-300 shrink-0">
              {project.period}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 mb-2">
            <p className="text-xs font-semibold text-[#0084d4] dark:text-brand-400">
              {project.subtitle}
            </p>
            {project.award && (
              <span className="inline-flex items-center gap-1 text-xs font-extrabold text-[#0069ab] dark:text-brand-200 shrink-0">
                <span aria-hidden="true" className="text-[#00a4f4]/60">·</span>
                <Trophy className="w-3.5 h-3.5 text-[#00a4f4]" />
                <span>Best Project</span>
              </span>
            )}
          </div>
        </div>

        <ul className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-1">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="border-l-2 border-[#00a4f4] dark:border-brand-400 pl-2 font-mono text-xs font-bold leading-none py-0.5 text-[#1e3a52] dark:text-slate-200"
            >
              {tag}
            </li>
          ))}
        </ul>
      </div>

      <div className="pt-3 border-t border-[#cbe5f6] dark:border-brand-300/15 flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={onOpenDetail}
          className="shrink-0 whitespace-nowrap inline-flex items-center gap-1.5 px-3 py-2 rounded-[10px] border border-[#b8e3fc] dark:border-brand-300/30 bg-[#f7fbfe] dark:bg-[#06111d] hover:border-[#00a4f4] text-[#0069ab] dark:text-brand-200 text-xs font-bold transition-colors touch-manipulation"
        >
          <Eye className="w-3.5 h-3.5 text-[#00a4f4] shrink-0" />
          <span>Detail</span>
        </button>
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
