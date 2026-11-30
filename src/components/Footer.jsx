import React from 'react';
import { Mail, ExternalLink } from 'lucide-react';
import GithubIcon from './icons/GithubIcon';
import { portfolioData } from '../data/portfolioData';

export default function Footer() {
  const { contacts, profile } = portfolioData;

  return (
    <footer className="bg-[#e3f1fa] dark:bg-[#091829] border-t border-[#cbe5f6] dark:border-brand-300/15 pt-14 pb-10 px-4 sm:px-8 transition-colors duration-200">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 pb-10">
          {/* Brand Column (Full name only — IKAZRA reserved exclusively for header logo) */}
          <div className="lg:col-span-5 space-y-3">
            <a href="#home" className="inline-block font-display font-bold text-xl sm:text-2xl text-[#0069ab] dark:text-brand-300">
              {profile.fullName}
            </a>
            <p className="text-sm font-medium text-[#4f4f4f] dark:text-slate-300 max-w-xs leading-relaxed">
              Full Stack Web Developer &amp; UI/UX Designer yang berfokus pada solusi web fungsional dan desain antarmuka modern.
            </p>
          </div>

          {/* Nav Column 1 */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-bold text-sm text-[#0084d4] dark:text-brand-300">Navigasi</h3>
            <ul className="space-y-2.5 text-sm font-medium text-[#4f4f4f] dark:text-slate-300">
              <li><a href="#home" className="hover:text-[#0069ab] dark:hover:text-brand-200 transition-colors">Home</a></li>
              <li><a href="#keahlian" className="hover:text-[#0069ab] dark:hover:text-brand-200 transition-colors">Keahlian</a></li>
              <li><a href="#tentang" className="hover:text-[#0069ab] dark:hover:text-brand-200 transition-colors">Tentang</a></li>
              <li><a href="#pengalaman" className="hover:text-[#0069ab] dark:hover:text-brand-200 transition-colors">Pengalaman</a></li>
            </ul>
          </div>

          {/* Nav Column 2 */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-bold text-sm text-[#0084d4] dark:text-brand-300">Portofolio</h3>
            <ul className="space-y-2.5 text-sm font-medium text-[#4f4f4f] dark:text-slate-300">
              <li><a href="#proyek" className="hover:text-[#0069ab] dark:hover:text-brand-200 transition-colors">Web Development</a></li>
              <li><a href="#proyek" className="hover:text-[#0069ab] dark:hover:text-brand-200 transition-colors">UI/UX Figma</a></li>
              <li><a href="#sertifikat" className="hover:text-[#0069ab] dark:hover:text-brand-200 transition-colors">Sertifikat &amp; Lisensi</a></li>
              <li><a href="#kontak" className="hover:text-[#0069ab] dark:hover:text-brand-200 transition-colors">Hubungi Saya</a></li>
            </ul>
          </div>

          {/* Nav Column 3: Connect */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-bold text-sm text-[#0084d4] dark:text-brand-300">Tautan</h3>
            <ul className="space-y-2.5 text-sm font-medium text-[#4f4f4f] dark:text-slate-300">
              <li>
                <a href={`mailto:${contacts.email}`} className="hover:text-[#0069ab] dark:hover:text-brand-200 transition-colors">
                  Email
                </a>
              </li>
              <li>
                <a href={contacts.github} target="_blank" rel="noopener noreferrer" className="hover:text-[#0069ab] dark:hover:text-brand-200 transition-colors">
                  GitHub
                </a>
              </li>
              <li>
                <a href={contacts.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-[#0069ab] dark:hover:text-brand-200 transition-colors">
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Divider & Copyright Row */}
        <div className="pt-6 border-t-2 border-[#b6e6ff] dark:border-brand-300/20 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <a
              href={contacts.github}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-lg bg-[#f7fbfe] dark:bg-[#0d2035] border border-[#b6e6ff] dark:border-brand-300/25 text-[#0084d4] dark:text-brand-300 hover:bg-[#00a4f4] hover:text-white flex items-center justify-center transition-colors"
              aria-label="GitHub"
            >
              <GithubIcon className="w-4 h-4" />
            </a>
            <a
              href={contacts.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-lg bg-[#f7fbfe] dark:bg-[#0d2035] border border-[#b6e6ff] dark:border-brand-300/25 text-[#0084d4] dark:text-brand-300 hover:bg-[#00a4f4] hover:text-white flex items-center justify-center transition-colors"
              aria-label="LinkedIn"
            >
              <ExternalLink className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${contacts.email}`}
              className="w-9 h-9 rounded-lg bg-[#f7fbfe] dark:bg-[#0d2035] border border-[#b6e6ff] dark:border-brand-300/25 text-[#0084d4] dark:text-brand-300 hover:bg-[#00a4f4] hover:text-white flex items-center justify-center transition-colors"
              aria-label="Email"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>

          <p className="text-xs sm:text-sm font-semibold text-[#4f4f4f] dark:text-slate-400 text-center sm:text-right">
            © 2026 Khelfa Arzakki Syukri Rohadi. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
