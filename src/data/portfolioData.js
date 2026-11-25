export const portfolioData = {
  profile: {
    fullName: "Khelfa Arzakki Syukri Rohadi",
    shortName: "Zacky Khelfa",
    alias: "Ikazraaa",
    avatar: "./img/ikazraaa.jpg",
    favicon: "./img/zfav.png",
    primaryRole: "Full Stack Developer & UI/UX Designer",
    roles: ["Web Development", "UI/UX Design", "Data & IT Support"],
    summary: `Lulusan D-III Teknologi Informasi dari Politeknik 'Aisyiyah Pontianak dengan pengalaman dalam pengembangan web, perancangan antarmuka UI/UX, dukungan teknis IT support, serta administrasi data. Terbiasa bekerja dengan Laravel, PHP, MySQL, Figma, HTML, CSS, JavaScript, React, hingga Microsoft Excel dan Google Sheets melalui proyek magang, freelance, program Studi Independen Bersertifikat di Infinite Learning, serta pembuatan website agenda dan surat-menyurat untuk laporan tugas akhir.`,
  },

  contacts: {
    email: "ikazraaa@gmail.com",
    github: "https://github.com/Ikazraa-exe",
    linkedin: "https://www.linkedin.com/in/zacky-khelfa/",
    instagram: "https://www.instagram.com/zacky_khelfa/",
    formspree: "https://formspree.io/f/xkgnnqod",
  },

  education: [
    {
      institution: "Politeknik 'Aisyiyah Pontianak",
      degree: "D-III Teknologi Informasi",
      period: "2022 — 2025",
      honor: "IPK 3.93",
      description: "Mempelajari rekayasa perangkat lunak, pemrograman web, basis data, perancangan UI/UX, dan infrastruktur IT.",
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
      company: "Pengadilan Militer 1-05 Pontianak",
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
      id: "web-1",
      title: "Website Prodi Teknologi Informasi",
      subtitle: "Official Academic Study Program Portal",
      period: "2024 — 2025",
      image: "./img/project1.png",
      description: "Website komprehensif untuk Program Studi D-III Teknologi Informasi di Politeknik 'Aisyiyah Pontianak untuk penyampaian informasi kurikulum, berita akademik, dan profil institusi.",
      tags: ["PHP", "Laravel", "MySQL", "Bootstrap"],
      github: "https://github.com/Ikazraa-exe/web-proditi.git"
    },
    {
      id: "web-2",
      title: "Website Pengadilan Militer 1-05 Pontianak",
      subtitle: "Public Profile & Content Management System",
      period: "2024",
      image: "./img/project2.png",
      description: "Pembangunan ulang website resmi pengadilan militer dan sistem dashboard CMS admin untuk pengelolaan berita, data perkara, dan transparansi informasi publik.",
      tags: ["Laravel", "Blade", "MySQL", "PHP"],
      github: "https://github.com/Ikazraa-exe/web-dilmil.git"
    },
    {
      id: "web-3",
      title: "1UpFarm Gamification Web",
      subtitle: "Gamified Learning & Farming Platform",
      period: "2024",
      award: "Best Project Web Development — Infinite Learning #7",
      image: "./img/project3.png",
      description: "Platform gamifikasi edukasi hasil kolaborasi tim web dan mobile development di program MSIB Infinite Learning Batch 7. Meraih predikat Best Project.",
      tags: ["React", "JavaScript", "Frontend Slicing", "Gamification"],
      github: "https://github.com/mesakhlolo/1UpFarm.git"
    },
    {
      id: "web-4",
      title: "Website Agenda & Surat-Menyurat",
      subtitle: "Internal Correspondence & Agenda Management",
      period: "2025",
      image: "./img/project4.png",
      description: "Aplikasi web full stack untuk pengelolaan administrasi arsip, agenda kegiatan, dan surat-menyurat di Politeknik 'Aisyiyah Pontianak yang dibuat untuk laporan tugas akhir menggunakan Laravel dan Filament.",
      tags: ["Laravel", "Filament", "PHP", "MySQL"],
      github: "https://github.com/Ikazraa-exe/agenda-surat.git"
    }
  ],

  figmaProjects: [
    {
      id: "figma-1",
      title: "HESSA",
      subtitle: "Hospital Management Information System (SIMRS)",
      image: "./img/figma/figma-project-1.png",
      description: "Desain UI/UX modern dan intuitif untuk Sistem Informasi Manajemen Rumah Sakit (SIMRS), berfokus pada alur kerja staf medis, antrean pasien, dan rekam medis elektronik.",
      tags: ["Figma", "UI/UX Design", "Healthcare", "Prototype"],
      figmaUrl: "https://www.figma.com/design/kPD2ukexj6GyeKd39S0zgH/Khelfa-Arzakki-Syukri-Rohadi-s-team-library?node-id=0-1&t=qGVd96HZRFBnTvVp-1"
    },
    {
      id: "figma-2",
      title: "Betafy",
      subtitle: "Product Testing & Bug Finding Platform",
      image: "./img/figma/figma-project-2.png",
      description: "Desain antarmuka platform yang menghubungkan pemilik produk digital dengan tester profesional untuk evaluasi fungsional dan pelaporan bug.",
      tags: ["Figma", "UI/UX Design", "Web Platform", "Prototype"],
      figmaUrl: "https://www.figma.com/design/kPD2ukexj6GyeKd39S0zgH/Khelfa-Arzakki-Syukri-Rohadi-s-team-library?node-id=3318-3425&t=qGVd96HZRFBnTvVp-1"
    },
    {
      id: "figma-3",
      title: "Pengadilan Militer Pontianak",
      subtitle: "Legal & Court Portal Redesign",
      image: "./img/figma/figma-project-3.png",
      description: "Konsep perancangan antarmuka modern untuk portal informasi dan administrasi perkara Pengadilan Militer Pontianak.",
      tags: ["Figma", "Design System", "Government UI"],
      figmaUrl: "https://www.figma.com/design/b7S6V2TnuriRMKvwmBO5Cn/Re-New-Web-PM?node-id=2003-2&t=PdBPU9ONxfv2tjn8-1"
    }
  ],

  skillsData: [
    {
      category: "Web Development",
      description: "Membangun website dan aplikasi web yang fungsional, terstruktur, dan responsif.",
      tags: ["PHP", "Laravel", "MySQL", "JavaScript", "React", "Blade", "HTML5", "CSS3", "Bootstrap", "Tailwind CSS"]
    },
    {
      category: "UI/UX Design",
      description: "Merancang wireframe, antarmuka visual pengguna, dan prototipe interaktif.",
      tags: ["Figma", "Wireframing", "Interactive Prototyping", "UI Design", "Design System", "User Flow"]
    },
    {
      category: "Data & IT Support",
      description: "Pengolahan data administratif, pelaporan berkala, dan penanganan kebutuhan teknis IT.",
      tags: ["Microsoft Excel", "Google Sheets", "Data Entry", "Reporting PDF", "IT Support", "Troubleshooting"]
    }
  ]
};
