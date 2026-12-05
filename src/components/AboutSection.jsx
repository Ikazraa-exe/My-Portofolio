import React from 'react';
import { GraduationCap, ArrowRight, Code2, Palette, Database, Sparkles } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function AboutSection() {
  const { profile, education } = portfolioData;

  const focusPoints = [
    {
      icon: Code2,
      title: 'Arsitektur Web Terstruktur',
      text: 'Mengembangkan backend Laravel/MySQL serta frontend React/Blade yang bersih dan mudah dipelihara.',
    },
    {
      icon: Palette,
      title: 'Antarmuka Berbasis Figma',
      text: 'Menyusun wireframe, tata letak responsif, dan prototipe interaktif sebelum tahap implementasi kode.',
    },
    {
      icon: Sparkles,
      title: 'Alur Kerja dengan AI Assistance',
      text: 'Terbiasa memanfaatkan AI Assistance saat coding — mulai dari perancangan spesifikasi terstruktur, eksplorasi solusi, hingga peninjauan kualitas kode.',
    },
    {
      icon: Database,
      title: 'Ketelitian Pengolahan Data',
      text: 'Berpengalaman dalam validasi data spreadsheet, pelaporan PDF, serta dukungan operasional IT.',
    },
  ];

  return (
    <section id="tentang" className="py-10 sm:py-16 px-4 sm:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Story Card (No user photo here — only 1 personal photo appears on the page in HeroSection) */}
        <div className="card-medical rounded-[28px] p-6 sm:p-10 lg:p-14">
          <h2
            className="font-bold text-center text-[#3d3d3d] dark:text-white mb-8 sm:mb-10"
            style={{ fontSize: 'clamp(1.6rem, 1.1rem + 1.5vw, 2rem)' }}
          >
            Tentang{' '}
            <span className="text-gradient-brand font-extrabold">
              Saya
            </span>
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Story Summary + Education Credential */}
            <div className="lg:col-span-7 space-y-6">
              <p className="text-sm sm:text-base font-medium text-[#4f4f4f] dark:text-slate-300 leading-relaxed">
                {profile.summary}
              </p>

              {/* Education Highlight (GPA & Rank mentioned strictly ONCE across the entire site) */}
              {education.map((edu, idx) => (
                <div
                  key={idx}
                  className="p-4 sm:p-5 rounded-[18px] bg-[#e4f3fc] dark:bg-[#06111d]/80 border border-[#b6e6ff] dark:border-brand-300/25 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="flex items-start gap-3">
                    <span className="w-10 h-10 rounded-xl bg-[#f7fbfe] dark:bg-[#0e243d] border border-[#b6e6ff] dark:border-brand-300/25 flex items-center justify-center text-[#0084d4] dark:text-brand-300 shrink-0">
                      <GraduationCap className="w-5 h-5" />
                    </span>
                    <div>
                      <h3 className="font-bold text-sm sm:text-base text-[#0069ab] dark:text-brand-300">
                        {edu.degree} — {edu.institution}
                      </h3>
                      <p className="text-xs font-medium text-[#5d5d5d] dark:text-slate-400 mt-0.5">
                        {edu.period} • {edu.description}
                      </p>
                    </div>
                  </div>
                  <span className="self-start sm:self-center shrink-0 font-display font-extrabold text-base sm:text-lg tabular-nums text-[#0084d4] dark:text-brand-300 whitespace-nowrap">
                    {edu.honor}
                  </span>
                </div>
              ))}

              <div className="pt-1">
                <a
                  href="#pengalaman"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-[12px] bg-[#00a4f4] hover:bg-[#0084d4] text-white font-bold text-base shadow-soft-btn transition-colors"
                >
                  <span>Lihat Pengalaman</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Right Key Working Pillars (Clean balanced visual panel replacing duplicate portrait) */}
            <div className="lg:col-span-5 space-y-3">
              {focusPoints.map((pt) => {
                const Icon = pt.icon;
                return (
                  <div
                    key={pt.title}
                    className="p-4 rounded-[18px] bg-[#f7fbfe] dark:bg-[#06111d]/70 border border-[#c5e5f9] dark:border-brand-300/20 flex items-start gap-3.5"
                  >
                    <span className="w-10 h-10 rounded-xl bg-[#e2f2fc] dark:bg-[#0e243d] border border-[#b6e6ff] dark:border-brand-300/25 flex items-center justify-center text-[#0084d4] dark:text-brand-300 shrink-0">
                      <Icon className="w-5 h-5" />
                    </span>
                    <div>
                      <h3 className="font-bold text-sm sm:text-base text-[#0069ab] dark:text-brand-300">
                        {pt.title}
                      </h3>
                      <p className="text-xs sm:text-sm font-medium text-[#5d5d5d] dark:text-slate-300 leading-relaxed mt-0.5">
                        {pt.text}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
