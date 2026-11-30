import React, { useState, useRef, useEffect, useId } from 'react';
import {
  Award,
  ExternalLink,
  Eye,
  X,
  Calendar,
  Hash,
  Clock,
  CheckCircle2,
  Building2,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function CertificatesSection() {
  const { certificates } = portfolioData;
  const [activeCategory, setActiveCategory] = useState('all'); // 'all' | 'dicoding' | 'internship'
  const [selectedCert, setSelectedCert] = useState(null);
  const dialogRef = useRef(null);
  const modalTitleId = useId();

  const dicodingCount = certificates.filter((c) => c.category === 'dicoding').length;
  const internshipCount = certificates.filter((c) => c.category === 'internship').length;

  const filteredCertificates =
    activeCategory === 'all'
      ? certificates
      : certificates.filter((c) => c.category === activeCategory);

  const openModal = (cert) => {
    setSelectedCert(cert);
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || !selectedCert) return;

    if (!dialog.open) {
      dialog.showModal();
    }
  }, [selectedCert]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      // Clear stale returnValue per HTML dialog spec before resetting selected state
      dialog.returnValue = '';
      setSelectedCert(null);
    };

    dialog.addEventListener('close', handleClose);

    // Light-dismiss fallback for browsers without native closedby support (e.g., Safari)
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

  const categories = [
    { id: 'all', label: `Semua (${certificates.length})` },
    { id: 'dicoding', label: `Dicoding (${dicodingCount})` },
    { id: 'internship', label: `Magang/MSIB (${internshipCount})` },
  ];

  const gridClass =
    filteredCertificates.length === 4
      ? 'grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-7 max-w-4xl mx-auto'
      : 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7';

  return (
    <section id="sertifikat" className="py-16 sm:py-20 px-4 sm:px-8 relative overflow-hidden">
      <div className="max-w-6xl mx-auto space-y-10 relative">
        {/* Centered Header + Category Filter Pills */}
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <h2
            className="font-bold text-[#3d3d3d] dark:text-white leading-tight"
            style={{ fontSize: 'clamp(1.75rem, 1.2rem + 1.8vw, 2.5rem)' }}
          >
            Sertifikat &amp;{' '}
            <span className="text-gradient-brand font-extrabold">Lisensi</span>
          </h2>
          <p className="text-sm sm:text-base font-medium text-[#5d5d5d] dark:text-slate-400">
            Dokumentasi sertifikat kompetensi kelas, studi independen MSIB, dan pengalaman magang yang dapat diverifikasi.
          </p>

          {/* Filter Pills (WCAG non-color active indicator via bottom border bar) */}
          <div
            role="group"
            aria-label="Filter kategori sertifikat"
            className="inline-flex flex-wrap justify-center gap-1 sm:gap-1.5 p-1.5 rounded-2xl bg-[#e2f2fc] dark:bg-[#0d2035] border border-[#b8e3fc] dark:border-brand-300/25"
          >
            {categories.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`relative px-3 sm:px-4 py-2 rounded-xl text-[11px] sm:text-sm font-bold whitespace-nowrap transition-all ${
                    isActive
                      ? 'bg-[#00a4f4] text-white shadow-soft-btn ring-2 ring-[#0069ab]/30 dark:ring-brand-200/40'
                      : 'text-[#0069ab] dark:text-brand-200 hover:bg-[#f7fbfe] dark:hover:bg-[#06111d]'
                  }`}
                >
                  <span>{cat.label}</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="block mx-auto mt-0.5 h-[2px] w-6 rounded-full bg-white/90"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Certificate Cards Grid */}
        <div className={gridClass}>
          {filteredCertificates.map((cert) => (
            <article
              key={cert.id}
              className="card-medical rounded-[20px] p-5 flex flex-col justify-between gap-4 group"
            >
              <div className="space-y-4">
                {/* Clickable Unobstructed Certificate Preview Thumbnail */}
                <button
                  type="button"
                  onClick={() => openModal(cert)}
                  aria-label={`Lihat pratinjau sertifikat ${cert.title}`}
                  className="block w-full text-left relative rounded-[12px] overflow-hidden border border-[#b6e6ff] dark:border-brand-300/25 aspect-[16/11] bg-white p-1.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00a4f4]"
                >
                  <img
                    src={cert.image}
                    alt={`Sertifikat ${cert.title} — ${cert.issuer}`}
                    width={cert.imageWidth}
                    height={cert.imageHeight}
                    loading="lazy"
                    className="w-full h-full object-contain object-center group-hover:scale-[1.02] transition-transform duration-300"
                  />
                  <span className="absolute inset-0 bg-[#042f4d]/0 group-hover:bg-[#042f4d]/20 transition-colors flex items-center justify-center">
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#f7fbfe]/95 dark:bg-[#06111d]/95 text-[#0069ab] dark:text-brand-200 text-xs font-bold shadow-soft-card">
                      <Eye className="w-3.5 h-3.5" />
                      <span>Perbesar</span>
                    </span>
                  </span>
                </button>

                {/* Certificate Metadata */}
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <p className="text-xs font-bold text-[#0084d4] dark:text-brand-400">
                      {cert.issuer}
                    </p>
                    {cert.badge ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#00a4f4] text-white text-[11px] font-bold">
                        <Award className="w-3 h-3" />
                        <span>{cert.badge}</span>
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 rounded-md bg-[#e2f2fc] dark:bg-[#06111d] text-[#0069ab] dark:text-brand-200 text-[11px] font-mono font-bold border border-[#b6e6ff] dark:border-brand-300/25">
                        {cert.periodShort}
                      </span>
                    )}
                  </div>
                  <h3 className="font-bold text-base sm:text-lg text-[#0069ab] dark:text-brand-300 leading-snug">
                    {cert.title}
                  </h3>
                  <p className="text-xs font-semibold text-[#5d5d5d] dark:text-slate-400">
                    {cert.issuedDate}
                  </p>
                </div>

                {/* Compact Skill / Topic Tags */}
                <div className="flex flex-wrap gap-1.5">
                  {cert.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#e2f2fc] dark:bg-[#06111d] border border-[#b6e6ff] dark:border-brand-300/20 text-[#0069ab] dark:text-brand-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Row (Single-line button + Right-aligned caption) */}
              <div className="pt-3 border-t border-[#cbe5f6] dark:border-brand-300/15 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => openModal(cert)}
                  className="shrink-0 whitespace-nowrap inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[10px] border border-[#b8e3fc] dark:border-brand-300/30 bg-[#f7fbfe] dark:bg-[#06111d] hover:border-[#00a4f4] text-[#0069ab] dark:text-brand-200 text-xs font-bold transition-colors"
                >
                  <Eye className="w-3.5 h-3.5 text-[#00a4f4] shrink-0" />
                  <span>Lihat Detail</span>
                </button>

                {cert.verifyUrl ? (
                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 whitespace-nowrap inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[10px] bg-[#00a4f4] hover:bg-[#0084d4] text-white text-xs font-bold transition-colors"
                  >
                    <span>Verifikasi</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                  </a>
                ) : (
                  <span className="text-[11px] font-semibold text-[#5d5d5d] dark:text-slate-400 text-right leading-tight">
                    {cert.validUntil}
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Native Accessible Modal Dialog for Certificate Detail & Zoom Preview */}
      <dialog
        ref={dialogRef}
        closedby="any"
        aria-labelledby={modalTitleId}
        className="p-0 m-auto bg-transparent border-0 max-w-3xl w-[calc(100%-1.5rem)] sm:w-[calc(100%-3rem)] max-h-[90dvh] rounded-[24px] shadow-2xl"
      >
        {selectedCert && (
          <div className="card-medical rounded-[24px] p-5 sm:p-7 space-y-5 text-[#3d3d3d] dark:text-[#eff9ff] bg-[#eff6fb] dark:bg-[#091829]">
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1 min-w-0">
                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0084d4] dark:text-brand-300">
                  <Building2 className="w-3.5 h-3.5 shrink-0" />
                  <span>{selectedCert.issuer}</span>
                </div>
                <h1
                  id={modalTitleId}
                  className="font-bold text-lg sm:text-2xl text-[#0069ab] dark:text-white leading-snug"
                >
                  {selectedCert.title}
                </h1>
              </div>

              <button
                type="button"
                autoFocus
                onClick={() => dialogRef.current?.close()}
                aria-label="Tutup detail sertifikat"
                className="w-10 h-10 rounded-xl border border-[#b8e3fc] dark:border-brand-300/30 bg-[#f7fbfe] dark:bg-[#0e243d] text-[#0069ab] dark:text-brand-200 hover:border-[#00a4f4] flex items-center justify-center shrink-0 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Full-Size Certificate Image */}
            <div className="rounded-[16px] overflow-hidden border border-[#b6e6ff] dark:border-brand-300/25 bg-white">
              <img
                src={selectedCert.image}
                alt={`Tampilan penuh sertifikat ${selectedCert.title}`}
                width={selectedCert.imageWidth}
                height={selectedCert.imageHeight}
                className="w-full h-auto block"
              />
            </div>

            {/* Full Certificate Description & Tags */}
            <div className="space-y-3">
              <p className="text-sm font-medium text-[#4f4f4f] dark:text-slate-200 leading-relaxed">
                {selectedCert.summary}
              </p>
              {selectedCert.tags?.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {selectedCert.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#e2f2fc] dark:bg-[#06111d] border border-[#b6e6ff] dark:border-brand-300/20 text-[#0069ab] dark:text-brand-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Structured Credential Info Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-[#e4f3fc] dark:bg-[#06111d]/80 border border-[#b6e6ff] dark:border-brand-300/20 space-y-0.5">
                <div className="flex items-center gap-1.5 font-bold text-[#0084d4] dark:text-brand-300">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Tanggal / Periode</span>
                </div>
                <p className="font-semibold text-[#3d3d3d] dark:text-slate-200">
                  {selectedCert.issuedDate}
                </p>
                <p className="text-[11px] text-[#5d5d5d] dark:text-slate-400">
                  {selectedCert.validUntil}
                </p>
              </div>

              <div className="p-3 rounded-xl bg-[#e4f3fc] dark:bg-[#06111d]/80 border border-[#b6e6ff] dark:border-brand-300/20 space-y-0.5">
                <div className="flex items-center gap-1.5 font-bold text-[#0084d4] dark:text-brand-300">
                  <Hash className="w-3.5 h-3.5" />
                  <span>Nomor / ID Sertifikat</span>
                </div>
                <p className="font-mono font-bold text-[#3d3d3d] dark:text-slate-200 break-all">
                  {selectedCert.credentialId}
                </p>
              </div>

              <div className="p-3 rounded-xl bg-[#e4f3fc] dark:bg-[#06111d]/80 border border-[#b6e6ff] dark:border-brand-300/20 space-y-0.5">
                <div className="flex items-center gap-1.5 font-bold text-[#0084d4] dark:text-brand-300">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{selectedCert.duration ? 'Total Jam Belajar' : 'Kategori'}</span>
                </div>
                <p className="font-semibold text-[#3d3d3d] dark:text-slate-200">
                  {selectedCert.duration ||
                    (selectedCert.category === 'dicoding'
                      ? 'Sertifikasi Kelas'
                      : 'Magang & MSIB')}
                </p>
              </div>
            </div>

            {/* Syllabus / Highlights */}
            {selectedCert.syllabus?.length > 0 && (
              <div className="space-y-2">
                <h2 className="text-sm font-bold text-[#0069ab] dark:text-brand-300">
                  Materi &amp; Pencapaian Utama
                </h2>
                <ul className="space-y-1.5">
                  {selectedCert.syllabus.map((item, idx) => (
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
              {selectedCert.verifyUrl && (
                <a
                  href={selectedCert.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gradient-brand inline-flex items-center gap-2 px-5 py-2.5 rounded-[12px] text-sm font-bold"
                >
                  <span>Verifikasi Sertifikat</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                className="px-5 py-2.5 rounded-[12px] border border-[#b8e3fc] dark:border-brand-300/30 bg-[#f7fbfe] dark:bg-[#0e243d] text-[#0069ab] dark:text-brand-200 hover:border-[#00a4f4] text-sm font-bold transition-colors"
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
