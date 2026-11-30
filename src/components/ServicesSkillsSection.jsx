import React from 'react';
import { Code2, Palette, FileSpreadsheet, ShieldCheck, Sparkles } from 'lucide-react';

// Brand colors for each skill tag on hover
const SKILL_HOVER_STYLES = {
  "PHP": "hover:bg-[#777BB4] hover:text-white hover:border-[#4F5B93]",
  "Laravel": "hover:bg-[#FF2D20] hover:text-white hover:border-[#E02417]",
  "MySQL": "hover:bg-[#00758F] hover:text-white hover:border-[#005B6F]",
  "JavaScript": "hover:bg-[#F7DF1E] hover:text-slate-950 hover:border-[#CA8A04]",
  "React": "hover:bg-[#61DAFB] hover:text-slate-950 hover:border-[#0096C7]",
  "Blade": "hover:bg-[#F05340] hover:text-white hover:border-[#D03825]",
  "HTML5": "hover:bg-[#E34F26] hover:text-white hover:border-[#C0392B]",
  "CSS3": "hover:bg-[#1572B6] hover:text-white hover:border-[#0F568A]",
  "Bootstrap": "hover:bg-[#7952B3] hover:text-white hover:border-[#563D7C]",
  "Tailwind CSS": "hover:bg-[#38BDF8] hover:text-slate-950 hover:border-[#0284C7]",
  "Figma": "hover:bg-[#A259FF] hover:text-white hover:border-[#7B2CBF]",
  "Wireframing": "hover:bg-slate-700 hover:text-white hover:border-slate-900",
  "Interactive Prototyping": "hover:bg-violet-600 hover:text-white hover:border-violet-800",
  "UI Design": "hover:bg-pink-500 hover:text-white hover:border-pink-700",
  "Design System": "hover:bg-indigo-600 hover:text-white hover:border-indigo-800",
  "User Flow": "hover:bg-amber-500 hover:text-slate-950 hover:border-amber-700",
  "Microsoft Excel": "hover:bg-[#107C41] hover:text-white hover:border-[#0C5E31]",
  "Google Sheets": "hover:bg-[#0F9D58] hover:text-white hover:border-[#0B8043]",
  "Data Entry": "hover:bg-cyan-600 hover:text-white hover:border-cyan-800",
  "Reporting PDF": "hover:bg-rose-600 hover:text-white hover:border-rose-800",
  "IT Support": "hover:bg-blue-600 hover:text-white hover:border-blue-800",
  "Troubleshooting": "hover:bg-orange-600 hover:text-white hover:border-orange-800",
  "Git": "hover:bg-[#F05032] hover:text-white hover:border-[#C83E25]",
  "GitHub": "hover:bg-[#24292F] hover:text-white hover:border-black",
  "Responsive UI": "hover:bg-[#0084d4] hover:text-white hover:border-[#0069ab]",
  "CMS Admin": "hover:bg-[#0069ab] hover:text-white hover:border-[#042f4d]",
  "AI Assistance": "hover:bg-[#0084d4] hover:text-white hover:border-[#0069ab]",
  "Spec-Driven Dev": "hover:bg-indigo-600 hover:text-white hover:border-indigo-800",
  "Prompt Engineering": "hover:bg-teal-600 hover:text-white hover:border-teal-800",
  "AWS Cloud": "hover:bg-[#FF9900] hover:text-slate-950 hover:border-[#C77700]",
  "Gen AI": "hover:bg-purple-600 hover:text-white hover:border-purple-800",
};

export default function ServicesSkillsSection() {
  const topServices = [
    {
      title: 'Web Development',
      icon: Code2,
      spanClass: 'lg:col-span-7',
      desc: 'Membangun website profil instansi, sistem administrasi berbasis CMS, hingga aplikasi web full stack yang aman, responsif, dan terstruktur dengan baik.',
      tags: ['PHP', 'Laravel', 'MySQL', 'JavaScript', 'React', 'Blade', 'HTML5', 'CSS3', 'Bootstrap', 'Tailwind CSS', 'Responsive UI'],
    },
    {
      title: 'UI/UX Design',
      icon: Palette,
      spanClass: 'lg:col-span-5',
      desc: 'Merancang wireframe, alur pengguna, color palette, hingga prototipe interaktif di Figma sesuai kebutuhan klien.',
      tags: ['Figma', 'Wireframing', 'Interactive Prototyping', 'UI Design', 'Design System', 'User Flow'],
    },
  ];

  const bottomServices = [
    {
      title: 'Data Entry & Reporting',
      icon: FileSpreadsheet,
      desc: 'Pengelolaan, validasi data terstruktur pada Excel & Google Sheets, serta penyusunan laporan siap cetak (PDF).',
      tags: ['Microsoft Excel', 'Google Sheets', 'Data Entry', 'Reporting PDF'],
    },
    {
      title: 'IT Support & Systems',
      icon: ShieldCheck,
      desc: 'Dukungan teknis operasional harian, pengelolaan konten web instansi, serta troubleshooting perangkat lunak.',
      tags: ['IT Support', 'Troubleshooting', 'CMS Admin'],
    },
    {
      title: 'AI Assistance & Workflow',
      icon: Sparkles,
      desc: 'Terbiasa menggunakan AI Assistance untuk membantu proses coding—mulai dari penyusunan spesifikasi (Spec-Driven Development), eksplorasi solusi, hingga review kode—bersama alur kolaborasi Git & GitHub.',
      tags: ['AI Assistance', 'Spec-Driven Dev', 'Prompt Engineering', 'AWS Cloud', 'Gen AI', 'Git', 'GitHub'],
    },
  ];

  const renderChips = (tags) => (
    <div className="flex flex-wrap gap-2 pt-3 mt-auto">
      {tags.map((tag) => {
        const brandHover =
          SKILL_HOVER_STYLES[tag] || 'hover:bg-[#00a4f4] hover:text-white hover:border-[#0084d4]';
        return (
          <span
            key={tag}
            className={`px-3 py-1 rounded-full text-xs font-semibold bg-[#e2f2fc] dark:bg-[#06111d] border border-[#b6e6ff] dark:border-brand-300/25 text-[#0069ab] dark:text-brand-200 transition-all duration-150 cursor-default select-none ${brandHover}`}
          >
            {tag}
          </span>
        );
      })}
    </div>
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
                  {renderChips(svc.tags)}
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
                  {renderChips(svc.tags)}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
