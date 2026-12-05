import React, { useState } from 'react';
import { Mail, User, MessageSquare, Send, Copy, Check, ExternalLink, CheckCircle2 } from 'lucide-react';
import GithubIcon from './icons/GithubIcon';
import { portfolioData } from '../data/portfolioData';

export default function ContactSection() {
  const { contacts, profile } = portfolioData;
  const [copyStatus, setCopyStatus] = useState('idle'); // 'idle' | 'copied' | 'error'
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState(null);

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(contacts.email);
      } else {
        const tempInput = document.createElement('textarea');
        tempInput.value = contacts.email;
        tempInput.setAttribute('readonly', '');
        tempInput.style.position = 'fixed';
        tempInput.style.opacity = '0';
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand('copy');
        document.body.removeChild(tempInput);
      }
      setCopyStatus('copied');
    } catch {
      setCopyStatus('error');
    } finally {
      setTimeout(() => setCopyStatus('idle'), 2500);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) return;

    setStatus('sending');
    try {
      const res = await fetch(contacts.formspree, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(formState),
      });
      if (res.ok) {
        setStatus('sent');
        setFormState({ name: '', email: '', message: '' });
      } else {
        window.location.href = `mailto:${contacts.email}?subject=${encodeURIComponent(
          `Pesan Portofolio dari ${formState.name}`
        )}&body=${encodeURIComponent(`${formState.message}\n\nEmail pengirim: ${formState.email}`)}`;
        setStatus('fallback');
      }
    } catch {
      window.location.href = `mailto:${contacts.email}?subject=${encodeURIComponent(
        `Pesan Portofolio dari ${formState.name}`
      )}&body=${encodeURIComponent(`${formState.message}\n\nEmail pengirim: ${formState.email}`)}`;
      setStatus('fallback');
    } finally {
      setTimeout(() => setStatus(null), 5000);
    }
  };

  return (
    <section id="kontak" className="py-16 sm:py-20 px-4 sm:px-8">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Centered Header */}
        <div className="text-center max-w-xl mx-auto space-y-3">
          <h2
            className="font-bold text-[#3d3d3d] dark:text-white leading-tight"
            style={{ fontSize: 'clamp(1.75rem, 1.2rem + 1.8vw, 2.5rem)' }}
          >
            Hubungi{' '}
            <span className="text-gradient-brand font-extrabold">Saya</span>{' '}
            untuk Kolaborasi
          </h2>
          <p className="text-sm sm:text-base font-medium text-[#5d5d5d] dark:text-slate-400">
            Ada rencana proyek atau peluang kerja sama? Silakan hubungi melalui email atau formulir di bawah ini.
          </p>
        </div>

        {/* Email Copy + Profile Links Bar */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#e2f2fc] dark:bg-[#0d2035] border-2 border-[#a0e0ff] dark:border-brand-300/30">
            <Mail className="w-4 h-4 text-[#00a4f4]" />
            <a
              href={`mailto:${contacts.email}`}
              className="text-sm font-bold text-[#0069ab] dark:text-brand-200 hover:underline"
            >
              {contacts.email}
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="ml-1 px-2 py-1 rounded-lg bg-[#f7fbfe] dark:bg-[#06111d] border border-[#b6e6ff] dark:border-brand-300/25 text-[#0069ab] dark:text-brand-200 hover:border-[#00a4f4] inline-flex items-center gap-1.5 text-xs font-bold transition-colors touch-manipulation"
              aria-label="Salin alamat email"
              title="Salin Email"
            >
              {copyStatus === 'copied' ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                  <span className="text-emerald-700 dark:text-emerald-400">Tersalin!</span>
                </>
              ) : copyStatus === 'error' ? (
                <span className="text-rose-600 dark:text-rose-400">Gagal salin</span>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Salin</span>
                </>
              )}
            </button>
            <span className="sr-only" aria-live="polite">
              {copyStatus === 'copied'
                ? 'Alamat email berhasil disalin.'
                : copyStatus === 'error'
                  ? 'Gagal menyalin alamat email.'
                  : ''}
            </span>
          </div>

          <a
            href={contacts.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#f7fbfe] dark:bg-[#0d2035] border-2 border-[#b8e3fc] dark:border-brand-300/30 text-sm font-bold text-[#0069ab] dark:text-brand-200 hover:border-[#00a4f4] transition-colors"
          >
            <GithubIcon className="w-4 h-4" />
            <span>GitHub</span>
          </a>

          <a
            href={contacts.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#f7fbfe] dark:bg-[#0d2035] border-2 border-[#b8e3fc] dark:border-brand-300/30 text-sm font-bold text-[#0069ab] dark:text-brand-200 hover:border-[#00a4f4] transition-colors"
          >
            <ExternalLink className="w-4 h-4 text-[#00a4f4]" />
            <span>LinkedIn</span>
          </a>
        </div>

        {/* Clean #a0e0ff Input Form */}
        <form
          onSubmit={handleSubmit}
          className="card-medical rounded-[24px] p-6 sm:p-8 space-y-4"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="relative">
              <label htmlFor="contact-name" className="sr-only">Nama Lengkap</label>
              <User className="w-5 h-5 text-[#00a4f4] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="contact-name"
                type="text"
                required
                placeholder="Nama Lengkap / Instansi"
                value={formState.name}
                onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                className="w-full h-[56px] pl-12 pr-4 rounded-[12px] bg-[#fafdff] dark:bg-[#06111d] border-2 border-[#a0e0ff] dark:border-brand-300/30 text-sm sm:text-base font-semibold text-[#3d3d3d] dark:text-white placeholder:text-[#757575] focus:outline-none focus:border-[#00a4f4]"
              />
            </div>

            <div className="relative">
              <label htmlFor="contact-email" className="sr-only">Alamat Email</label>
              <Mail className="w-5 h-5 text-[#00a4f4] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="contact-email"
                type="email"
                required
                placeholder="Alamat Email Anda"
                value={formState.email}
                onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                className="w-full h-[56px] pl-12 pr-4 rounded-[12px] bg-[#fafdff] dark:bg-[#06111d] border-2 border-[#a0e0ff] dark:border-brand-300/30 text-sm sm:text-base font-semibold text-[#3d3d3d] dark:text-white placeholder:text-[#757575] focus:outline-none focus:border-[#00a4f4]"
              />
            </div>
          </div>

          <div className="relative">
            <label htmlFor="contact-message" className="sr-only">Pesan</label>
            <MessageSquare className="w-5 h-5 text-[#00a4f4] absolute left-4 top-4 pointer-events-none" />
            <textarea
              id="contact-message"
              rows={4}
              required
              placeholder="Tuliskan pesan atau detail kebutuhan proyek Anda..."
              value={formState.message}
              onChange={(e) => setFormState({ ...formState, message: e.target.value })}
              className="w-full pl-12 pr-4 py-3.5 rounded-[12px] bg-[#fafdff] dark:bg-[#06111d] border-2 border-[#a0e0ff] dark:border-brand-300/30 text-sm sm:text-base font-semibold text-[#3d3d3d] dark:text-white placeholder:text-[#757575] focus:outline-none focus:border-[#00a4f4] resize-none"
            />
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
            <span className="text-xs sm:text-sm font-medium text-[#5d5d5d] dark:text-slate-400">
              Pesan akan dikirimkan langsung ke email{' '}
              <strong className="font-bold text-[#0084d4] dark:text-brand-300">
                {profile.fullName}
              </strong>
              .
            </span>

            <button
              type="submit"
              disabled={status === 'sending'}
              className="px-7 py-3.5 rounded-[12px] bg-[#00a4f4] hover:bg-[#0084d4] text-white font-bold text-base shadow-soft-btn inline-flex items-center justify-center gap-2 transition-colors disabled:opacity-60 shrink-0"
            >
              <span>{status === 'sending' ? 'Mengirim...' : 'Kirim Pesan'}</span>
              <Send className="w-4 h-4" />
            </button>
          </div>

          {(status === 'sent' || status === 'fallback') && (
            <div className="p-3.5 rounded-xl bg-[#e4f3fc] dark:bg-[#06111d] border border-[#75d4ff]/50 flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#0069ab] dark:text-brand-200">
              <CheckCircle2 className="w-4 h-4 text-[#00a4f4] shrink-0" />
              <span>
                {status === 'sent' ? (
                  <>
                    Pesan berhasil terkirim ke email{' '}
                    <strong className="font-bold text-[#0084d4] dark:text-brand-300">
                      {profile.fullName}
                    </strong>
                    . Terima kasih!
                  </>
                ) : (
                  'Membuka aplikasi email Anda untuk mengirimkan pesan...'
                )}
              </span>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
