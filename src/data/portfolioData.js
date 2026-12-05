export const portfolioData = {
  profile: {
    fullName: "Khelfa Arzakki Syukri Rohadi",
    shortName: "Zacky Khelfa",
    alias: "Ikazraaa",
    avatar: "./img/ikazraaa.jpg",
    favicon: "./img/zfav.png",
    primaryRole: "Full Stack Developer & UI/UX Designer",
    roles: ["Web Development", "UI/UX Design", "Data & IT Support"],
    summary: `Lulusan D-III Teknologi Informasi dari Politeknik 'Aisyiyah Pontianak dengan pengalaman dalam pengembangan web, perancangan antarmuka UI/UX, dukungan teknis IT support, serta administrasi data. Terbiasa bekerja dengan Laravel, PHP, MySQL, Figma, HTML, CSS, JavaScript, React, Python, hingga Microsoft Excel dan Google Sheets melalui proyek magang, freelance, program Studi Independen Bersertifikat di Infinite Learning, serta pembuatan website agenda dan surat-menyurat untuk laporan tugas akhir.`,
  },

  contacts: {
    email: "ikazraaa@gmail.com",
    github: "https://github.com/Ikazraa-exe",
    linkedin: "https://www.linkedin.com/in/zacky-khelfa/",
    instagram: "https://www.instagram.com/zacky_khelfa/",
    portfolio: "https://ikazraa-exe.github.io/My-Portofolio",
    formspree: "https://formspree.io/f/xkgnnqod",
  },

  education: [
    {
      institution: "Politeknik 'Aisyiyah Pontianak",
      degree: "D-III Teknologi Informasi",
      period: "2022 — 2025",
      honor: "IPK 3.93",
      description: "Mata kuliah relevan (Nilai A): Pemrograman Website, Pemrograman Berorientasi Objek, Pemrograman Mobile, Basis Data & Manajemen Basis Data, Interaksi Manusia dan Komputer, serta Manajemen Proyek TI. Tugas Akhir: Rancang Bangun Sistem Manajemen Agenda Berbasis Laravel.",
    }
  ],

  experience: [
    {
      id: "exp-1",
      role: "Freelance Data Entry Admin",
      company: "Proyek Klien",
      period: "Agu 2026 — Okt 2026",
      responsibilities: [
        "Mengelola dan memvalidasi data operasional pada Microsoft Excel dan Google Sheets.",
        "Menyusun laporan data serta ekspor dokumen siap cetak (PDF).",
        "Melakukan komparasi estimasi biaya pengadaan vendor."
      ],
      skills: ["Excel", "Google Sheets", "Data Entry", "Reporting"]
    },
    {
      id: "exp-2",
      role: "Freelance UI/UX Designer",
      company: "Proyek Klien",
      period: "Jan 2026 — Apr 2026",
      responsibilities: [
        "Menyusun wireframe, kerangka tata letak, dan flow interaksi aplikasi.",
        "Merancang antarmuka modern di Figma dengan color palette harmonis.",
        "Membuat prototipe interaktif dan mempresentasikannya kepada klien."
      ],
      skills: ["Figma", "Wireframing", "UI Design", "Interactive Prototyping"]
    },
    {
      id: "exp-3",
      role: "Frontend Developer (Hacker)",
      company: "Infinite Learning (MSIB Kampus Merdeka Batch 7)",
      period: "Sep 2024 — Des 2024",
      badge: "Best Project Award Winner",
      responsibilities: [
        "Mengembangkan platform gamifikasi '1UpFarm' bersama tim lintas disiplin.",
        "Menerapkan slicing frontend responsif dan kolaborasi Git/GitHub.",
        "Karya tim dinobatkan sebagai Best Project Web Development."
      ],
      skills: ["React", "JavaScript", "Frontend Slicing", "Git"]
    },
    {
      id: "exp-4",
      role: "Full Stack Web Developer & IT Support (Magang)",
      company: "Pengadilan Militer I-05 Pontianak",
      period: "Mei 2024 — Jul 2024",
      responsibilities: [
        "Membangun ulang website profil resmi dan sistem admin CMS menggunakan Laravel dan Blade.",
        "Merancang antarmuka awal di Figma sebelum implementasi ke kode.",
        "Membantu operasional pengolahan data teknis dan pemeliharaan sistem di Divisi PTIP."
      ],
      skills: ["Laravel", "PHP", "Blade", "MySQL", "IT Support"]
    }
  ],

  webProjects: [
    {
      id: "web-belajar-dulu",
      featured: true,
      title: "Belajar Dulu — Simulasi Try Out CAT SKD CPNS 2026",
      subtitle: "Web Simulasi CAT SKD (TWK, TIU, TKP) & Evaluasi Skor",
      period: "2026",
      role: "Solo Full Stack & UI Developer",
      image: "./img/project6.webp",
      imageWidth: 1024,
      imageHeight: 490,
      description: "Platform simulasi Try Out CAT SKD CPNS 2026 (TWK, TIU, TKP) mengacu KepmenPANRB No. 674/2026 dengan soal acak tiap sesi, kisi-kisi & bedah soal interaktif, kontrol layar penuh, analisis kelemahan, serta laporan hasil PNG dan PDF.",
      highlights: [
        "Simulasi CAT SKD CPNS 2026 (TWK, TIU, TKP) mengacu KepmenPANRB No. 674/2026 dengan pengacakan soal setiap sesi.",
        "Mode latihan, kisi-kisi materi, bedah soal interaktif, kontrol layar penuh, serta analisis kelemahan per subtes.",
        "Ekspor laporan evaluasi skor otomatis ke format gambar PNG dan dokumen PDF."
      ],
      tags: ["HTML5", "CSS3", "JavaScript", "CAT Simulation", "PDF/PNG Report"],
      github: "https://github.com/Ikazraa-exe/Belajar-dulu",
      liveUrl: "https://belajar-dulu.vercel.app"
    },
    {
      id: "web-bulevar",
      featured: true,
      title: "Bulevar — Daily Update Pontianak & Kubu Raya",
      subtitle: "Daily Briefing Web, PWA & Floating Desktop Widget",
      period: "2026",
      role: "Web, PWA & Electron Developer",
      image: "./img/project5.webp",
      imageWidth: 1024,
      imageHeight: 575,
      description: "Aplikasi daily update & floating widget untuk memantau cuaca, kualitas udara, lalu lintas, live CCTV dari YouTube Dishub-ptk, dan berita lokal Pontianak – Kubu Raya.",
      highlights: [
        "Dashboard informasi harian Pontianak & Kubu Raya mencakup cuaca, kualitas udara, lalu lintas, dan berita lokal.",
        "Integrasi pantauan live CCTV dari YouTube Dishub-ptk dalam satu tampilan ringkas.",
        "Mendukung instalasi PWA di browser serta mode Floating Desktop Widget berbasis Electron."
      ],
      tags: ["JavaScript", "Tailwind CSS", "Node.js", "Electron", "PWA", "AI Assistance"],
      github: "https://github.com/Ikazraa-exe/bulevar",
      liveUrl: "https://bulevar.vercel.app"
    },
    {
      id: "web-1",
      title: "Website Prodi Teknologi Informasi",
      subtitle: "Official Academic Study Program Portal",
      period: "2024 — 2025",
      role: "Full Stack Web Developer",
      image: "./img/project1.webp",
      imageWidth: 1348,
      imageHeight: 767,
      description: "Website komprehensif untuk Program Studi D-III Teknologi Informasi di Politeknik 'Aisyiyah Pontianak untuk penyampaian informasi kurikulum, berita akademik, dan profil institusi.",
      highlights: [
        "Portal resmi Program Studi D-III Teknologi Informasi Politeknik 'Aisyiyah Pontianak.",
        "Pengelolaan informasi kurikulum, profil program studi, dan publikasi berita akademik berbasis Laravel & MySQL.",
        "Tata letak responsif berbasis Bootstrap untuk kenyamanan akses di perangkat desktop maupun seluler."
      ],
      tags: ["PHP", "Laravel", "MySQL", "Bootstrap"],
      github: "https://github.com/Ikazraa-exe/web-proditi"
    },
    {
      id: "web-2",
      title: "Website Pengadilan Militer I-05 Pontianak",
      subtitle: "Public Profile & Content Management System",
      period: "2024",
      role: "Full Stack Web Developer & UI Designer (Magang)",
      image: "./img/project2.webp",
      imageWidth: 1348,
      imageHeight: 767,
      description: "Pembangunan ulang website resmi pengadilan militer dan sistem dashboard CMS admin untuk pengelolaan berita, data perkara, dan transparansi informasi publik.",
      highlights: [
        "Perancangan ulang antarmuka di Figma sebelum implementasi penuh menggunakan Laravel, Blade, dan MySQL.",
        "Dashboard CMS admin terstruktur untuk pengelolaan berita instansi, data perkara, dan transparansi informasi publik.",
        "Dikerjakan selama kegiatan magang di Divisi PTIP Pengadilan Militer I-05 Pontianak."
      ],
      tags: ["Laravel", "Blade", "MySQL", "PHP"],
      github: "https://github.com/Ikazraa-exe/web-dilmil"
    },
    {
      id: "web-3",
      featured: true,
      title: "1UpFarm Gamification Web",
      subtitle: "Gamified Learning & Farming Platform",
      period: "2024",
      role: "Frontend Developer (Hacker) — Tim Cangkul Titik Koma",
      award: "Best Project Web Development — Infinite Learning #7",
      image: "./img/project3.webp",
      imageWidth: 732,
      imageHeight: 363,
      description: "Platform gamifikasi edukasi hasil kolaborasi tim web dan mobile development di program MSIB Infinite Learning Batch 7. Meraih predikat Best Project.",
      highlights: [
        "Mengembangkan antarmuka web gamifikasi edukasi secara responsif menggunakan React dan JavaScript.",
        "Berkolaborasi lintas divisi bersama tim Web & Mobile Development menggunakan alur kerja Git dan GitHub.",
        "Dinobatkan sebagai Best Project Web Development pada program MSIB Infinite Learning Batch 7."
      ],
      tags: ["React", "JavaScript", "Frontend Slicing", "Gamification"],
      github: "https://github.com/mesakhlolo/1UpFarm"
    },
    {
      id: "web-4",
      featured: true,
      title: "Website Agenda & Surat-Menyurat",
      subtitle: "Internal Correspondence & Agenda Management",
      period: "2025",
      role: "Full Stack Web Developer (Laporan Tugas Akhir)",
      image: "./img/project4.webp",
      imageWidth: 1099,
      imageHeight: 632,
      description: "Aplikasi web full stack untuk pengelolaan administrasi arsip, agenda kegiatan, dan surat-menyurat di Politeknik 'Aisyiyah Pontianak yang dibuat untuk laporan tugas akhir menggunakan Laravel dan Filament.",
      highlights: [
        "Sistem administrasi internal untuk pencatatan agenda kegiatan serta pengelolaan arsip surat masuk dan keluar.",
        "Dibangun dengan Laravel, Filament Admin Panel, dan MySQL dengan struktur basis data relasional.",
        "Dikembangkan sebagai proyek laporan tugas akhir D-III Teknologi Informasi Politeknik 'Aisyiyah Pontianak."
      ],
      tags: ["Laravel", "Filament", "PHP", "MySQL"],
      github: "https://github.com/Ikazraa-exe/agenda-surat"
    }
  ],

  figmaProjects: [
    {
      id: "figma-1",
      featured: true,
      title: "HESSA",
      subtitle: "Hospital Management Information System (SIMRS)",
      role: "UI/UX Designer",
      image: "./img/figma/figma-project-1.webp",
      imageWidth: 1024,
      imageHeight: 640,
      description: "Desain UI/UX modern dan intuitif untuk Sistem Informasi Manajemen Rumah Sakit (SIMRS), berfokus pada alur kerja staf medis, antrean pasien, dan rekam medis elektronik.",
      highlights: [
        "Dashboard SIMRS menampilkan ringkasan pasien terdaftar, antrean aktif, dan status dokter secara real-time.",
        "Alur manajemen antrean, pemanggilan pasien, dan akses data dokter yang ringkas bagi admin & staf medis.",
        "Disusun sebagai prototipe interaktif di Figma."
      ],
      tags: ["Figma", "UI/UX Design", "Healthcare", "Prototype"],
      figmaUrl: "https://www.figma.com/design/kPD2ukexj6GyeKd39S0zgH/Khelfa-Arzakki-Syukri-Rohadi-s-team-library?node-id=0-1&t=qGVd96HZRFBnTvVp-1"
    },
    {
      id: "figma-2",
      title: "Betafy",
      subtitle: "Product Testing & Bug Finding Platform",
      role: "UI/UX Designer",
      image: "./img/figma/figma-project-2.webp",
      imageWidth: 1920,
      imageHeight: 1080,
      description: "Desain antarmuka platform yang menghubungkan pemilik produk digital dengan tester profesional untuk evaluasi fungsional dan pelaporan bug.",
      highlights: [
        "Alur antarmuka penghubung antara pemilik produk digital dan tester profesional.",
        "Struktur halaman evaluasi fungsional serta pelaporan bug yang mudah dipindai.",
        "Prototipe web interaktif siap uji di Figma."
      ],
      tags: ["Figma", "UI/UX Design", "Web Platform", "Prototype"],
      figmaUrl: "https://www.figma.com/design/kPD2ukexj6GyeKd39S0zgH/Khelfa-Arzakki-Syukri-Rohadi-s-team-library?node-id=3318-3425&t=qGVd96HZRFBnTvVp-1"
    },
    {
      id: "figma-3",
      title: "Pengadilan Militer Pontianak",
      subtitle: "Legal & Court Portal Redesign",
      role: "UI/UX Designer",
      image: "./img/figma/figma-project-3.webp",
      imageWidth: 953,
      imageHeight: 461,
      description: "Konsep perancangan antarmuka modern untuk portal informasi dan administrasi perkara Pengadilan Militer Pontianak.",
      highlights: [
        "Penyusunan ulang arsitektur informasi portal layanan publik dan administrasi perkara pengadilan.",
        "Komponen UI dan panduan visual konsisten sebagai acuan langsung implementasi Laravel."
      ],
      tags: ["Figma", "Design System", "Government UI"],
      figmaUrl: "https://www.figma.com/design/b7S6V2TnuriRMKvwmBO5Cn/Re-New-Web-PM?node-id=2003-2&t=PdBPU9ONxfv2tjn8-1"
    }
  ],

  skillsData: [
    {
      id: "web-dev",
      category: "Web Development",
      description: "Membangun website profil instansi, sistem administrasi berbasis CMS, hingga aplikasi web full stack yang aman, responsif, dan terstruktur dengan baik.",
      tags: ["PHP", "Laravel", "MySQL", "JavaScript", "React", "Python", "Blade", "HTML5", "CSS3", "Bootstrap", "Tailwind CSS", "Responsive UI"]
    },
    {
      id: "ui-ux",
      category: "UI/UX Design",
      description: "Merancang wireframe, alur pengguna, color palette, hingga prototipe interaktif di Figma sesuai kebutuhan klien.",
      tags: ["Figma", "Wireframing", "Interactive Prototyping", "UI Design", "Design System", "User Flow"]
    },
    {
      id: "data-entry",
      category: "Data Entry & Reporting",
      description: "Pengelolaan, validasi data terstruktur pada Excel & Google Sheets, serta penyusunan laporan siap cetak (PDF).",
      tags: ["Microsoft Excel", "Google Sheets", "Data Entry", "Reporting PDF"]
    },
    {
      id: "it-support",
      category: "IT Support & Systems",
      description: "Dukungan teknis operasional harian, pengelolaan konten web instansi, serta troubleshooting perangkat lunak.",
      tags: ["IT Support", "Troubleshooting", "CMS Admin"]
    },
    {
      id: "ai-workflow",
      category: "AI Assistance & Workflow",
      description: "Terbiasa menggunakan AI Assistance untuk membantu proses coding—mulai dari penyusunan spesifikasi (Spec-Driven Development), eksplorasi solusi, hingga review kode—bersama alur kolaborasi Git & GitHub.",
      tags: ["AI Assistance", "Spec-Driven Dev", "Prompt Engineering", "AWS Cloud", "Gen AI", "Git", "GitHub"]
    }
  ],

  certificates: [
    {
      id: "cert-dicoding-python",
      category: "dicoding",
      title: "Memulai Pemrograman dengan Python",
      issuer: "Dicoding Indonesia",
      issuedDate: "04 Desember 2026",
      validUntil: "Berlaku hingga 04 Desember 2029",
      periodShort: "04 Des 2026",
      credentialId: "L4PQW25W4PO1",
      badge: "Terbaru • 2026",
      image: "./img/certificates/cert-dicoding-python.webp",
      imageWidth: 1400,
      imageHeight: 990,
      verifyUrl: "https://www.dicoding.com/certificates/L4PQW25W4PO1",
      summary: "Mempelajari dasar pemrograman Python sesuai standar industri menggunakan Visual Studio Code, Jupyter Notebook, dan Google Colaboratory hingga pengujian kode otomatis.",
      syllabus: [
        "Fondasi Python & Interaksi Data: Pengenalan Python, tipe data, koleksi, ekspresi, aksi sekuensial, hingga control flow & penanganan error.",
        "Struktur Data & Modularisasi: Pemrosesan array, matriks, subprogram (fungsi dan prosedur), serta paradigma Object-Oriented Programming (OOP).",
        "Standar Industri & Pengujian: Penerapan Style Guide PEP8, formatting kode, prinsip penamaan, dan pengujian otomatis dengan Unit Testing.",
        "Library Populer Python: Pemrosesan teks, matematika, parser, pengolahan data, file management, web scraping, hingga dasar machine learning & web development."
      ],
      tags: ["Python", "OOP", "PEP8", "Unit Testing"]
    },
    {
      id: "cert-dicoding-aws-cloud",
      category: "dicoding",
      title: "Belajar Dasar Cloud dan Gen AI di AWS",
      issuer: "Dicoding Indonesia × AWS",
      issuedDate: "30 November 2026",
      validUntil: "Berlaku hingga 30 November 2029",
      periodShort: "30 Nov 2026",
      credentialId: "07Z6QJVMRZQR",
      badge: "AWS Cloud • 2026",
      image: "./img/certificates/cert-dicoding-aws-cloud.webp",
      imageWidth: 1400,
      imageHeight: 990,
      verifyUrl: "https://www.dicoding.com/certificates/07Z6QJVMRZQR",
      summary: "Memahami layanan dasar komputasi cloud AWS, infrastruktur global, keamanan, tata kelola biaya, serta konsep AI dan Generative AI di AWS.",
      syllabus: [
        "Pengantar & Komputasi Cloud AWS: Konsep layanan on-demand, skema pay-as-you-go, Amazon EC2, Elastic Load Balancing, Amazon SNS, dan Amazon SQS.",
        "Infrastruktur Global, Jaringan & Keamanan: Availability Zone, Amazon CloudFront, arsitektur jaringan publik/privat, Shared Responsibility Model, MFA, dan AWS IAM.",
        "Penyimpanan, Database & Tata Kelola Cloud: Amazon EBS, S3, EFS, DynamoDB, pemantauan dengan CloudWatch, serta AWS Well-Architected Framework.",
        "Dukungan AI & Generative AI dari AWS: Eksplorasi konsep dasar AI, machine learning, dan layanan Generative AI pada ekosistem AWS."
      ],
      tags: ["AWS Cloud", "Gen AI", "Cloud Practitioner"]
    },
    {
      id: "cert-dicoding-solid",
      category: "dicoding",
      title: "Belajar Prinsip Pemrograman SOLID",
      issuer: "Dicoding Indonesia",
      issuedDate: "30 November 2026",
      validUntil: "Berlaku hingga 30 November 2029",
      periodShort: "30 Nov 2026",
      credentialId: "JLX1K5L7JP72",
      badge: "Clean Code • 2026",
      image: "./img/certificates/cert-dicoding-solid.webp",
      imageWidth: 1400,
      imageHeight: 990,
      verifyUrl: "https://www.dicoding.com/certificates/JLX1K5L7JP72",
      summary: "Menulis kode terstruktur dengan paradigma Object-Oriented Programming (OOP) dan kelima prinsip SOLID sesuai standar industri.",
      syllabus: [
        "Object-Oriented Programming (OOP): Inheritance, Encapsulation, Abstraction, dan Polymorphism.",
        "Relasi pada OOP: Association, Aggregation, Composition, Dependency, Generalization, Specialization, dan Implementation.",
        "Software Design Principle: Menghindari desain kode buruk seperti rigidity, fragility, dan immobility.",
        "Prinsip S.O.L.I.D: Single Responsibility, Open-Closed, Liskov Substitution, Interface Segregation, dan Dependency Inversion."
      ],
      tags: ["OOP", "SOLID", "Clean Design"]
    },
    {
      id: "cert-dicoding-kiro",
      category: "dicoding",
      title: "Spec-Driven Development dengan Kiro",
      issuer: "Dicoding Indonesia × AWS",
      issuedDate: "23 November 2026",
      validUntil: "Berlaku hingga 23 November 2029",
      periodShort: "23 Nov 2026",
      credentialId: "1RXYDER7MXVM",
      badge: "AI Workflow • 2026",
      image: "./img/certificates/cert-dicoding-kiro.webp",
      imageWidth: 1400,
      imageHeight: 990,
      verifyUrl: "https://www.dicoding.com/certificates/1RXYDER7MXVM",
      summary: "Menerapkan siklus Spec-Driven Development (Requirements, Design, hingga Implementasi Task) dengan bantuan Kiro untuk pengembangan fitur yang terdokumentasi.",
      syllabus: [
        "Pengenalan Spec-Driven Development dan Kiro: Paradigma SDD sebagai alur kerja terstruktur serta persiapan lingkungan Kiro.",
        "Perancangan Spesifikasi Aplikasi: Menyusun dokumen spesifikasi yang jelas dan Prompt Engineering untuk SDD.",
        "Pengembangan Aplikasi Menggunakan Kiro: Membangun aplikasi web secara bertahap dan melakukan iterasi perbaikan berbasis feedback.",
        "Praktik Terbaik & Menjaga Kualitas Kode: Konsistensi arsitektur, teknik review kode otomatis, serta menjaga kebersihan source code."
      ],
      tags: ["SDD", "Kiro", "AWS", "AI-Assisted"]
    },
    {
      id: "cert-infinite-best-project",
      category: "internship",
      title: "Best Project — Web Development (1UpFarm)",
      issuer: "Infinite Learning × Kampus Merdeka MSIB",
      issuedDate: "31 Desember 2024",
      validUntil: "MSIB Batch 7 • Tim Cangkul Titik Koma",
      periodShort: "Des 2024",
      credentialId: "160/IL-SIB/BEST-MASPP/VI/2024",
      badge: "Best Project",
      image: "./img/certificates/cert-infinite-best-project.webp",
      imageWidth: 1400,
      imageHeight: 989,
      summary: "Penghargaan proyek terbaik atas kontribusi sebagai Hacker pada pengembangan platform 1UpFarm bersama tim Mobile Development.",
      syllabus: [
        "Berperan sebagai Hacker (Developer) dalam kelompok Cangkul Titik Koma.",
        "Berkolaborasi lintas divisi dengan tim Mobile Development dalam menyelesaikan aplikasi 1UpFarm.",
        "Meraih predikat Best Project pada program Studi Independen Web Development Batch 7."
      ],
      tags: ["Best Project", "1UpFarm", "Hacker", "MSIB 7"]
    },
    {
      id: "cert-infinite-internship",
      category: "internship",
      title: "Certificate of Internship — Web Development Batch 7",
      issuer: "Infinite Learning",
      issuedDate: "31 Desember 2024",
      validUntil: "6 September — 31 Desember 2024",
      periodShort: "Sep — Des 2024",
      credentialId: "4583/IL-SIB/XII/2024",
      image: "./img/certificates/cert-infinite-internship.webp",
      imageWidth: 1400,
      imageHeight: 989,
      summary: "Menuntaskan program magang / studi independen Batch 7 bidang Web Development di Infinite Learning Batam.",
      syllabus: [
        "Mengikuti program penuh Internship / Studi Independen Batch 7 Web Development (6 September – 31 Desember 2024).",
        "Implementasi antarmuka web modern dengan React serta kolaborasi tim berbasis Git dan GitHub."
      ],
      tags: ["Web Development", "React", "Batch 7"]
    },
    {
      id: "cert-msib-batch7",
      category: "internship",
      title: "Studi Independen Bersertifikat Angkatan 7",
      issuer: "Kampus Merdeka × PT Kinema Systrans Multimedia",
      issuedDate: "2024",
      validUntil: "Program MSIB Vokasi Kemendikbudristek",
      periodShort: "Angkatan 7 • 2024",
      credentialId: "ID Kegiatan: 9412356",
      image: "./img/certificates/cert-msib-batch7.webp",
      imageWidth: 1400,
      imageHeight: 780,
      summary: "Sertifikat kepesertaan resmi Pelaksana Pusat Kampus Merdeka setelah menyelesaikan kewajiban Studi Independen Bersertifikat Angkatan 7.",
      syllabus: [
        "Peserta resmi program Studi Independen Bersertifikat Angkatan 7 (Kampus Merdeka / Vokasi).",
        "Dilaksanakan di mitra industri PT Kinema Systrans Multimedia."
      ],
      tags: ["MSIB 7", "Kampus Merdeka", "Studi Independen"]
    },
    {
      id: "cert-dilmil-magang",
      category: "internship",
      title: "Praktek Kerja Lapangan / Magang",
      issuer: "Pengadilan Militer I-05 Pontianak",
      issuedDate: "26 Juli 2024",
      validUntil: "20 Mei — 26 Juli 2024",
      periodShort: "Mei — Jul 2024",
      credentialId: "03/KPM.W1 Mil05/HM2.1.4/VII/2024",
      image: "./img/certificates/cert-dilmil-magang.webp",
      imageWidth: 1210,
      imageHeight: 885,
      summary: "Menyelesaikan kegiatan Praktek Kerja Lapangan / Magang di Pengadilan Militer I-05 Pontianak selama periode Mei hingga Juli 2024.",
      syllabus: [
        "Melaksanakan PKL / Magang di lingkungan Pengadilan Militer I-05 Pontianak (20 Mei – 26 Juli 2024).",
        "Pembangunan ulang website profil instansi serta sistem CMS admin menggunakan Laravel dan Blade.",
        "Dukungan teknis pengolahan data dan pemeliharaan sistem di Divisi PTIP."
      ],
      tags: ["Magang / PKL", "Laravel", "Instansi"]
    },
    {
      id: "cert-dicoding-web",
      category: "dicoding",
      title: "Belajar Dasar Pemrograman Web",
      issuer: "Dicoding Indonesia",
      issuedDate: "12 April 2021",
      validUntil: "Berlaku hingga 12 April 2024",
      periodShort: "12 Apr 2021",
      credentialId: "QLZ98N5YEX5D",
      image: "./img/certificates/cert-dicoding-web.webp",
      imageWidth: 1400,
      imageHeight: 990,
      verifyUrl: "https://www.dicoding.com/certificates/QLZ98N5YEX5D",
      summary: "Dasar-dasar pengembangan halaman web menggunakan HTML, CSS, struktur semantik, dan tata letak responsif.",
      syllabus: [
        "Kelulusan resmi kelas Belajar Dasar Pemrograman Web di Dicoding Academy.",
        "Membangun fondasi HTML semantik, styling CSS, dan penyusunan layout halaman web."
      ],
      tags: ["HTML", "CSS", "Web Fundamental"]
    }
  ]
};
