import React from 'react';
import { Code2, Palette, FileSpreadsheet, ShieldCheck, Sparkles } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

// UI presentation mapping keyed by portfolioData.skillsData[].id
const SERVICE_UI_META = {
  'web-dev': { icon: Code2, row: 'top', spanClass: 'lg:col-span-7' },
  'ui-ux': { icon: Palette, row: 'top', spanClass: 'lg:col-span-5' },
  'data-entry': { icon: FileSpreadsheet, row: 'bottom', spanClass: '' },
  'it-support': { icon: ShieldCheck, row: 'bottom', spanClass: '' },
  'ai-workflow': { icon: Sparkles, row: 'bottom', spanClass: '' },
};

// Brand left-accent bar + hover text colors for each skill (editorial style, no pill wrappers)
const SKILL_ACCENT_STYLES = {
  "PHP": "border-[#777BB4] hover:text-[#777BB4] dark:hover:text-[#a5a9e3]",
  "Laravel": "border-[#FF2D20] hover:text-[#FF2D20] dark:hover:text-[#ff6b61]",
  "MySQL": "border-[#00758F] hover:text-[#00758F] dark:hover:text-[#4cc9e0]",
  "JavaScript": "border-[#eab308] hover:text-[#a16207] dark:hover:text-[#F7DF1E]",
  "React": "border-[#0096C7] hover:text-[#0096C7] dark:hover:text-[#61DAFB]",
  "Python": "border-[#3776AB] hover:text-[#3776AB] dark:hover:text-[#ffd43b]",
  "Blade": "border-[#F05340] hover:text-[#F05340] dark:hover:text-[#ff8373]",
  "HTML5": "border-[#E34F26] hover:text-[#E34F26] dark:hover:text-[#ff7c57]",
  "CSS3": "border-[#1572B6] hover:text-[#1572B6] dark:hover:text-[#5cb6ff]",
  "Bootstrap": "border-[#7952B3] hover:text-[#7952B3] dark:hover:text-[#b794f4]",
  "Tailwind CSS": "border-[#0284C7] hover:text-[#0284C7] dark:hover:text-[#38BDF8]",
  "Figma": "border-[#A259FF] hover:text-[#A259FF] dark:hover:text-[#c79bff]",
  "Wireframing": "border-slate-500 hover:text-slate-900 dark:hover:text-white",
  "Interactive Prototyping": "border-violet-500 hover:text-violet-600 dark:hover:text-violet-300",
  "UI Design": "border-pink-500 hover:text-pink-600 dark:hover:text-pink-300",
  "Design System": "border-indigo-500 hover:text-indigo-600 dark:hover:text-indigo-300",
  "User Flow": "border-amber-500 hover:text-amber-600 dark:hover:text-amber-300",
  "Microsoft Excel": "border-[#107C41] hover:text-[#107C41] dark:hover:text-[#4ade80]",
  "Google Sheets": "border-[#0F9D58] hover:text-[#0F9D58] dark:hover:text-[#4ade80]",
  "Data Entry": "border-cyan-600 hover:text-cyan-700 dark:hover:text-cyan-300",
  "Reporting PDF": "border-rose-500 hover:text-rose-600 dark:hover:text-rose-300",
  "IT Support": "border-blue-500 hover:text-blue-600 dark:hover:text-blue-300",
  "Troubleshooting": "border-orange-500 hover:text-orange-600 dark:hover:text-orange-300",
  "Git": "border-[#F05032] hover:text-[#F05032] dark:hover:text-[#ff7e66]",
  "GitHub": "border-slate-700 dark:border-slate-400 hover:text-slate-950 dark:hover:text-white",
  "Responsive UI": "border-[#0084d4] hover:text-[#0084d4] dark:hover:text-brand-300",
  "CMS Admin": "border-[#0069ab] hover:text-[#0069ab] dark:hover:text-brand-300",
  "AI Assistance": "border-[#0084d4] hover:text-[#0084d4] dark:hover:text-brand-300",
  "Spec-Driven Dev": "border-indigo-500 hover:text-indigo-600 dark:hover:text-indigo-300",
  "Prompt Engineering": "border-teal-500 hover:text-teal-600 dark:hover:text-teal-300",
  "AWS Cloud": "border-[#FF9900] hover:text-[#C77700] dark:hover:text-[#FF9900]",
  "Gen AI": "border-purple-500 hover:text-purple-600 dark:hover:text-purple-300",
};

export default function ServicesSkillsSection() {
  const services = portfolioData.skillsData.map((item) => {
    const meta = SERVICE_UI_META[item.id] || { icon: Code2, row: 'bottom', spanClass: '' };
    return {
      ...item,
      title: item.category,
      desc: item.description,
      icon: meta.icon,
      row: meta.row,
      spanClass: meta.spanClass,
    };
  });

  const topServices = services.filter((svc) => svc.row === 'top');
  const bottomServices = services.filter((svc) => svc.row !== 'top');

  const renderSkillList = (tags) => (
    <ul className="flex flex-wrap items-center gap-x-4 gap-y-2.5 pt-4 mt-auto border-t border-[#cbe5f6]/80 dark:border-brand-300/15">
      {tags.map((tag) => {
        const brandAccent =
          SKILL_ACCENT_STYLES[tag] || 'border-[#0084d4] hover:text-[#0084d4] dark:hover:text-brand-300';
        return (
          <li
            key={tag}
            className={`border-l-2 pl-2 text-xs sm:text-[13px] font-bold leading-none py-0.5 text-[#1e3a52] dark:text-slate-200 transition-colors duration-150 cursor-default select-none ${brandAccent}`}
          >
            {tag}
          </li>
        );
      })}
    </ul>
  );

  return (
    <section id="keahlian" className="py-16 sm:py-20 px-4 sm:px-8 relative overflow-hidden">
      <div className="max-w-5xl mx-auto relative">
        {/* Decorative Wavy Accents */}
        <img
          src="./img/figma-ui/wave-lines.svg"
          alt=""
          aria-hidden="true"
          className="hidden md:block absolute -left-10 top-32 w-32 opacity-75 pointer-events-none -scale-x-100"
        />
        <img
          src="./img/figma-ui/wave-lines.svg"
          alt=""
          aria-hidden="true"
          className="hidden md:block absolute -right-10 -bottom-6 w-32 opacity-75 pointer-events-none"
        />

        {/* Centered Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <h2
            className="font-bold text-[#3d3d3d] dark:text-white leading-tight"
            style={{ fontSize: 'clamp(1.75rem, 1.2rem + 1.8vw, 2.5rem)' }}
          >
            Keahlian &amp;{' '}
            <span className="text-gradient-brand font-extrabold">layanan</span>{' '}
            utama
          </h2>
          <p className="text-sm sm:text-base font-medium text-[#5d5d5d] dark:text-slate-400">
            Kombinasi keahlian teknis pengembangan web, desain antarmuka Figma, pemanfaatan AI Assistance dalam coding, serta pengolahan data administratif.
          </p>
        </div>

        {/* Asymmetric Bento Grid (2 wide top + 3 equal bottom) */}
        <div className="space-y-6 relative z-10">
          {/* Top Row: 7 cols + 5 cols */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {topServices.map((svc) => {
              const Icon = svc.icon;
              return (
                <div
                  key={svc.title}
                  className={`${svc.spanClass} card-medical rounded-[24px] p-7 sm:p-8 flex flex-col`}
                >
                  <div className="w-11 h-11 rounded-xl bg-[#e2f2fc] dark:bg-[#06111d] border border-[#c5e5f9] dark:border-brand-300/20 flex items-center justify-center text-[#00a4f4] mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-xl text-[#0069ab] dark:text-brand-300 mb-2">
                    {svc.title}
                  </h3>
                  <p className="text-sm font-medium text-[#5d5d5d] dark:text-slate-300 leading-relaxed mb-4">
                    {svc.desc}
                  </p>
                  {renderSkillList(svc.tags)}
                </div>
              );
            })}
          </div>

          {/* Bottom Row: 3 equal cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {bottomServices.map((svc) => {
              const Icon = svc.icon;
              return (
                <div
                  key={svc.title}
                  className="card-medical rounded-[24px] p-7 flex flex-col"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#e2f2fc] dark:bg-[#06111d] border border-[#c5e5f9] dark:border-brand-300/20 flex items-center justify-center text-[#00a4f4] mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-lg text-[#0069ab] dark:text-brand-300 mb-2">
                    {svc.title}
                  </h3>
                  <p className="text-sm font-medium text-[#5d5d5d] dark:text-slate-300 leading-relaxed mb-4">
                    {svc.desc}
                  </p>
                  {renderSkillList(svc.tags)}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
