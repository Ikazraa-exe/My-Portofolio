import React from 'react';
import { Award, CheckCircle2, Briefcase } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function ExperienceSection() {
  const { experience } = portfolioData;

  return (
    <section id="pengalaman" className="py-16 sm:py-20 px-4 sm:px-8 relative overflow-hidden">
      <div className="max-w-6xl mx-auto">
        {/* Centered Header */}
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
          <h2
            className="font-bold text-[#3d3d3d] dark:text-white leading-tight"
            style={{ fontSize: 'clamp(1.75rem, 1.2rem + 1.8vw, 2.5rem)' }}
          >
            Pengalaman{' '}
            <span className="text-gradient-brand font-extrabold">kerja &amp;</span>{' '}
            magang
          </h2>
          <p className="text-sm sm:text-base font-medium text-[#5d5d5d] dark:text-slate-400">
            Rekam jejak profesional mulai dari magang instansi pemerintah, program studi independen, hingga proyek klien lepas.
          </p>
        </div>

        {/* Two-column Timeline + Right Arch Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Numbered Steps with Vertical Dashed Connectors */}
          <div className="lg:col-span-7 space-y-0">
            {experience.map((exp, idx) => {
              const isLast = idx === experience.length - 1;
              return (
                <div key={exp.id} className="relative flex gap-5 sm:gap-6 pb-8 last:pb-0">
                  {!isLast && (
                    <div
                      aria-hidden="true"
                      className="absolute left-[25px] top-[56px] bottom-0 w-0 border-l-2 border-dashed border-[#75d4ff] dark:border-brand-300/35"
                    />
                  )}

                  {/* Gradient Number Circle */}
                  <div
                    className="relative z-10 w-[52px] h-[52px] rounded-full shrink-0 flex items-center justify-center font-bold text-2xl text-white shadow-soft-card"
                    style={{
                      backgroundImage: 'linear-gradient(102deg, #7ad3ff 0%, #008fd8 88%)',
                    }}
                  >
                    {idx + 1}
                  </div>

                  {/* Step Content */}
                  <div className="flex-1 pt-0.5 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-bold text-lg sm:text-xl text-[#3d3d3d] dark:text-white leading-snug">
                        {exp.role}
                      </h3>
                      <span className="px-3 py-1 rounded-full bg-[#e2f2fc] dark:bg-[#0e243d] border border-[#b8e3fc] dark:border-brand-300/25 text-xs font-bold text-[#0069ab] dark:text-brand-300">
                        {exp.period}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-bold text-[#0084d4] dark:text-brand-300">
                        {exp.company}
                      </span>
                      {exp.badge && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#00a4f4] text-white text-[11px] font-bold">
                          <Award className="w-3 h-3" />
                          {exp.badge}
                        </span>
                      )}
                    </div>

                    <ul className="space-y-1.5 pt-1">
                      {exp.responsibilities.map((item, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2 text-sm font-medium text-[#5d5d5d] dark:text-slate-300 leading-relaxed"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#00a4f4] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {exp.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-2.5 py-0.5 rounded-md text-xs font-semibold bg-[#f7fbfe] dark:bg-[#0d2035] border border-[#cde5f5] dark:border-brand-300/20 text-[#4f4f4f] dark:text-slate-300"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column: Gradient Showcase Card */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="relative pt-4 pb-6">
              <div className="card-arch-sky rounded-[24px] p-7 sm:p-8 relative overflow-hidden">
                <div className="space-y-5 relative z-10">
                  <div className="w-12 h-12 rounded-2xl bg-[#00a4f4] text-white flex items-center justify-center shadow-soft-btn">
                    <Briefcase className="w-6 h-6" />
                  </div>
                  <h3 className="font-bold text-xl sm:text-2xl text-[#0069ab] dark:text-brand-300 leading-snug">
                    Teruji di Lingkungan Pemerintah, Kampus &amp; Klien
                  </h3>
                  <p className="text-sm font-medium text-[#4f4f4f] dark:text-slate-300 leading-relaxed">
                    Setiap proyek dijalankan dengan pendekatan terstruktur — mulai dari perancangan wireframe di Figma, penyusunan basis data relasional, hingga implementasi antarmuka responsif.
                  </p>

                  <div className="grid grid-cols-2 gap-3 pt-2">
                    <div className="p-3.5 rounded-2xl bg-[#f7fbfe] dark:bg-[#06111d]/80 border border-[#b6e6ff] dark:border-brand-300/25">
                      <div className="font-extrabold text-xl text-[#0069ab] dark:text-brand-300">MSIB #7</div>
                      <div className="text-xs font-semibold text-[#5d5d5d] dark:text-slate-400">Infinite Learning</div>
                    </div>
                    <div className="p-3.5 rounded-2xl bg-[#f7fbfe] dark:bg-[#06111d]/80 border border-[#b6e6ff] dark:border-brand-300/25">
                      <div className="font-extrabold text-xl text-[#0069ab] dark:text-brand-300">PTIP</div>
                      <div className="text-xs font-semibold text-[#5d5d5d] dark:text-slate-400">Dilmil 1-05 Pontianak</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Pill */}
              <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-1 sm:right-4 inline-flex items-center gap-2.5 bg-[#f7fbfe] dark:bg-[#0d2035] border border-[#b8e3fc] dark:border-brand-300/35 px-4 py-2.5 rounded-[10px] shadow-soft-btn">
                <Award className="w-5 h-5 text-[#00a4f4] shrink-0" />
                <span className="text-xs sm:text-sm font-bold text-[#0069ab] dark:text-brand-300">
                  Best Project Award — Infinite Learning #7
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
