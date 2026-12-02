# Khelfa Arzakki Syukri Rohadi — Portfolio

Website portofolio pribadi yang menampilkan profil, keahlian, pengalaman kerja/magang, serta daftar proyek pengembangan web dan desain UI/UX.

## Halaman & Bagian

- **Home**: Pengenalan singkat, ringkasan teknologi utama, dan tautan profil.
- **Keahlian & Layanan**: Pengelompokan keahlian di bidang Web Development, UI/UX Design, Data Entry & Reporting, IT Support, serta AI Assistance & Workflow.
- **Tentang Saya**: Ringkasan latar belakang, riwayat pendidikan (D-III Teknologi Informasi — Politeknik 'Aisyiyah Pontianak), kebiasaan menggunakan AI Assistance dalam alur kerja pemrograman, dan fokus pengerjaan proyek.
- **Pengalaman Kerja & Magang**: Riwayat magang, studi independen, dan proyek lepas.
- **Portofolio Proyek**:
  - **Web Development**: Belajar Dulu (Simulasi CAT SKD CPNS 2026 di Vercel), Bulevar (Daily Update Pontianak & Kubu Raya di Vercel), Website Prodi Teknologi Informasi, Website Pengadilan Militer 1-05 Pontianak, 1UpFarm Gamification Web, dan Website Agenda & Surat-Menyurat (Laporan Tugas Akhir).
  - **UI/UX Design (Figma)**: HESSA, Betafy, dan redesain antarmuka Pengadilan Militer Pontianak.
- **Sertifikat & Lisensi**: Daftar sertifikat kompetensi (Dicoding Indonesia, Dicoding × AWS termasuk Dasar Cloud & Gen AI di AWS serta Spec-Driven Development dengan Kiro, Kampus Merdeka MSIB, Infinite Learning, dan Pengadilan Militer I-05 Pontianak) lengkap dengan pratinjau detail dan tautan verifikasi.
- **Kontak**: Pengiriman pesan langsung ke email serta tautan ke GitHub dan LinkedIn.
- **Download CV**: Fitur ekspor CV otomatis dalam format PDF ramah ATS (teks terstruktur satu kolom) langsung dari navbar sesuai data terbaru pada portofolio.

## Teknologi yang Digunakan

- **React** (`^19`)
- **Vite** (`^8`)
- **Tailwind CSS** (`^3`)
- **Lucide React** (ikon antarmuka)
- **jsPDF** (pembuatan dokumen CV ATS PDF di sisi klien)

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Buka `http://localhost:5173/` di browser.

## Build Produksi & Deploy (GitHub Pages)

```bash
npm run build
```

Repositori ini juga dilengkapi workflow GitHub Actions pada `.github/workflows/deploy.yml` untuk build otomatis ke GitHub Pages. Pastikan pada pengaturan repositori GitHub (**Settings → Pages → Source**) dipilih **GitHub Actions** agar versi terbaru langsung terpublikasi saat branch `main` diperbarui.
