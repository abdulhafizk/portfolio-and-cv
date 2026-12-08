import certIqtFair from "../assets/certificate/Abdul Hafizh Kustiawan_IQT Fair 2026_5 November 2026.jpg";
import certKalibrasiKisr from "../assets/certificate/Abdul Hafizh Kustiawan_Kalibrasi X KISR Al Badr 2026_November 2026.png";
import certKalibrasiPdf from "../assets/certificate/Abdul Hafizh Kustiawan_Kalibrasi_October 2025.pdf";
import certSagawa from "../assets/certificate/Abdul Hafizh Kustiawan_SAGAWA 2026_13 November 2026 .png";
import certPialastim from "../assets/certificate/Abdul Hafizh Kustiawan_Piala STIM 2026_28 November 2026.jpg";
import clswinner from "../assets/certificate/Clasmeting Winner.jpeg";
import heroImage from "../assets/potoku/fotoku.png";

import { buildProject1Gallery } from "../utils/projectGalleryLoader";
import { buildProject2Gallery } from "../utils/projectGalleryLoader";


const project1Gallery = buildProject1Gallery({
  // Opsional: isi hanya jika ada nama file yang caption-nya ingin kamu kustomisasi
  // "Dashboard1.jpg": "Tampilan utama dashboard & ringkasan harian",
});
  
const project2Gallery = buildProject2Gallery({
  // Opsional: isi hanya jika ada nama file yang caption-nya ingin kamu kustomisasi
  // "Dashboard2.jpg": "Tampilan utama dashboard & ringkasan harian",
});

export const PROJECT_CATEGORIES = [
  "Semua",
  "Aplikasi Web",
  "Desain UI/UX",
  "Mobile App",
  "Ai",
];

export const PROFILE_DATA = {
  name: "Abdul Hafizh Kustiawan",
  role: "Frontend Developer & UI/UX Enthusiast",
  email: "hazzwayan.std@gmail.com",
  phone: "+62 822-4713-4797", // ganti dengan nomor aslimu
  heroImage: heroImage,
  whatsappUrl: "wa.me/+6282247134797", // ganti dengan nomor WhatsApp-mu (format: wa.me/<nomor>)
  availability: "Available for Collaboration",
  heroHeadline:
    "Crafting Seamless Experiences: Frontend Developer & UI/UX Enthusiast",
  heroSubheadline:
    "I am a passionate frontend developer and UI/UX enthusiast dedicated to creating seamless digital experiences. With a keen eye for design and a strong foundation in frontend technologies, I strive to bring innovative ideas to life through intuitive interfaces and engaging user interactions.",
  aboutSummary:
    "I am a passionate frontend developer and UI/UX enthusiast dedicated to creating seamless digital experiences. With a keen eye for design and a strong foundation in frontend technologies, I strive to bring innovative ideas to life through intuitive interfaces and engaging user interactions.",
  stats: [
    { label: "Tahun Fokus", value: "2+" },
    { label: "Proyek & Studi", value: "3+" },
    { label: "Stack Utama", value: "React" },
  ],
  socials: [
    { name: "GitHub", url: "https://github.com/abdulhafizk" },
    { name: "Behance", url: "https://www.behance.net/abdulhafizhkustiawan/" },
    { name: "Instagram", url: "https://www.instagram.com/abdulhafizh_k/" },
  ],
};

export const EXPERIENCE_DATA = [
      {
    id: "exp-1",
    period: "2023 - Sekarang",
    role: "Other Skills",
    organization: "-",
    location: "Sukoharjo, Indonesia",
    description:
      "",
    highlights: [
      "Mengelola kebutuhan audio dan operasional teknis untuk kegiatan kajian serta siaran langsung masjid.",
      "Live kajian menggunakan beberapa platform streaming. YouTube, Facebook, Instagram.",
      "Khatib shalat jum'at, Imam shalat wajib, Kultum ramadhan di masjid sekitar pondok pesantren.",
    ],
  },
    {
    id: "exp-2",
    period: "SMA Kelas 10 - Kelas 11 (Sekarang)",
    role: "Team HK Tangguh Ust Abu Zakariya",
    organization: "Team Asist. Mudir",
    location: "Sukoharjo, Indonesia",
    description:
      "",
    highlights: [
      "Mengurus Website Artikel Pribadi Ust Abu Zakariya",
      "dan lain sebagainya",
    ],
  },
      {
    id: "exp-3",
    period: "SMP Kelas 9 - Kelas 11 (Sekarang)",
    role: "Team Tahfidz",
    organization: "Team Asist. Masul Tahfidz",
    location: "Sukoharjo, Indonesia",
    description:
      "",
    highlights: [
      "Ast. Pengampu Halaqoh Tahfidz",
      "Pendataan Hafalan Santri",
      "dan lain sebagainya",
    ],
  },
  {
    id: "exp-4",
    period: "SMP Kelas 9 - SMA Kelas 11 (Sekarang)",
    role: "Ketua Qism RPM",
    organization: "Remaja Pengurus Masjid Jami Hubbul Khoir Sukoharjo",
    location: "Sukoharjo, Indonesia",
    description:
      "Memimpin tim pengurus dalam mengelola kegiatan keagamaan, pengembangan diri, dan program sosial di lingkungan masjid.",
    highlights: [
      "Mengkoordinasikan kegiatan remaja masjid dan program sosial",
    ],
  },
  {
    id: "exp-5",
    period: "SMP Kelas 8 - Kelas 9",
    role: "Anggota Qism Ibadah",
    organization: "Majmuah Santri Hubbul Khoir Sukoharjo",
    location: "Sukoharjo, Indonesia",
    description:
      "Memimpin tim dalam mengatur jadwal ibadah, kegiatan keagamaan, dan pengawasan disiplin santri di lingkungan pesantren.",
    highlights: [
      "Mengkoordinasikan kegiatan ibadah harian dipesantren",
    ],
  },
];

export const EDUCATION_DATA = [
  {
    id: "edu-1",
    period: "2024 - Sekarang",
    degree: "Sekolah Menengah Atas (SMA)",
    institution: "Pondok Pesantren Tahfidz dan IT Hubbul Khoir",
    location: "Sukoharjo, Jawa Tengah, Indonesia",
    gpa: "",
    description: "",
    highlights: [
      "Mengikuti berbagai kegiatan lomba akademik",
    ],
  },
  {
    id: "edu-2",
    period: "2022 - 2024",
    degree: "Sekolah Menengah Pertama (SMP)",
    institution: "Pondok Pesantren Tahfidz dan IT Hubbul Khoir",
    location: "Sukoharjo, Indonesia",
    gpa: "",
    description: "",
    highlights: [
      "Mengikuti berbagai kegiatan ekstrakurikuler dan lomba akademik",
      "Mengikuti program pengembangan karakter dan kepemimpinan di lingkungan pesantren",
      "Menyelesaikan hafalan Al-Qur'an 30 Juz",
      "Mengkuiti beberapa perlombaan tingkat daerah",
    ],
  },
  {
    id: "edu-3",
    period: "2017 - 2022",
    degree: "Sekolah Dasar (SD) / Pendidikan Dasar",
    institution: "Madrasah Ibtidaiyah Tahfidzul Qur'an Jamilurrahman",
    location: "Bantul Regency, Special Region of Yogyakarta, Indonesia",
    gpa: "",
    description:
      "Sekolah Dasar yang menekankan pada pendidikan agama dan hafalan Al-Qur'an, serta pengembangan karakter dan keterampilan dasar.",
    highlights: [
      "Mengikuti berbagai kegiatan ekstrakurikuler dan lomba akademik",
      "Membangun fondasi pendidikan yang kuat untuk jenjang pendidikan selanjutnya",
      "Menyelesaikan hafalan Al-Qur'an 10 Juz",
    ],
  },
];

export const SKILL_LEVELS = ["Beginner", "Intermediate", "Advanced"];

export const SKILLS_DATA = [
  {
    category: "Frontend",
    items: [
      { name: "HTML5 & CSS3", level: "Advanced" },
      { name: "Tailwind CSS", level: "Intermediate" },
      { name: "JavaScript (ES6+)", level: "Intermediate" },
      { name: "React", level: "Intermediate" },
      { name: "Vite", level: "Intermediate" },
      { name: "TypeScript", level: "Beginner" },
    ],
  },
  {
    category: "Backend & Tools",
    items: [
      { name: "Git & GitHub", level: "Intermediate" },
      { name: "REST API", level: "Beginner" },
      { name: "Node.js", level: "Beginner" },
    ],
  },
  {
    category: "Desain UI/UX",
    items: [
      { name: "Responsive Design", level: "Advanced" },
      { name: "Wireframing", level: "Intermediate" },
      { name: "Design System", level: "Beginner" },
    ],
  },
  {
    category: "Tools",
    items: [
      { name: "OBS", level: "Advanced" },
      { name: "Figma", level: "Intermediate" },
      { name: "Canva", level: "Intermediate" },
    ],
  },
];

export const PROJECTS_DATA = [
    { // Command Center Pribadi
    id: "command-center-pribadi",
    categories: ["Aplikasi Web","Mobile App",],
    title: "Command Center Pribadi",
    summary:
      "Aplikasi web dashboard manajemen tugas harian dengan fitur filter status, prioritas, dan penyimpanan data di Database.",
    image: project1Gallery[0]?.src || "",
    gallery: project1Gallery,
    techStack: [
      "React 19",
      "TypeScript",
      "Vite 8 PWA",
      "Tailwind CSS v4",
      "Node.js + Express",
      "Supabase",
      "Google Gemini SDK",
      "Telegram & WhatsApp Bot",
    ],
    techStackGroups: [ // tech stack groups for better organization and display
      {
        group: "Frontend & Tampilan (UI)",
        items: [
          {
            name: "React 19 + TypeScript",
            detail: "Fondasi komponen modular dan keamanan tipe data.",
          },
          {
            name: "Vite 8 (vite-plugin-pwa & Workbox)",
            detail: "Bundling cepat, dukungan PWA (bisa diinstal di mobile/desktop), serta cache lokal.",
          },
          {
            name: "Tailwind CSS v4",
            detail: "Styling modern dengan @tailwindcss/vite, clsx, dan tailwind-merge.",
          },
          {
            name: "UI & Utilitas Interaktif",
            detail: "Lucide React (ikon), Motion (animasi), Sonner (toast notifikasi), React Masonry CSS (grid catatan), dan Canvas Confetti.",
          },
        ],
      },
      {
        group: "Backend & Daemon Otomatisasi",
        items: [
          {
            name: "Node.js + Express",
            detail: "server.ts dijalankan dengan tsx saat pengembangan dan di-bundle dengan esbuild menjadi server.js untuk produksi.",
          },
          {
            name: "Background Autonomous Scheduler",
            detail: "Penjadwal otomatis bawaan server untuk pengingat (03:30 WIB, 04:00 WIB, H-1 jam kajian, dan 21:00 WIB).",
          },
          {
            name: "File Cache Persisten Lokal",
            detail: "Penyimpanan data/server_wa_state.json agar bot tetap berjalan stabil saat koneksi database cloud offline.",
          },
        ],
      },
      {
        group: "Database & Sinkronisasi",
        items: [
          {
            name: "Supabase (@supabase/supabase-js)",
            detail: "Database PostgreSQL cloud serta Supabase Realtime (postgres_changes) untuk sinkronisasi antar perangkat.",
          },
          {
            name: "Offline-First & BroadcastChannel API",
            detail: "Penyimpanan lokal di browser, riwayat backup JSON lokal, dan sinkronisasi otomatis antar-tab.",
          },
        ],
      },
      {
        group: "Kecerdasan Buatan (AI) & Integrasi Bot",
        items: [
          {
            name: "Google Gemini SDK",
            detail: "Menggunakan gemini-2.5-flash & gemini-3.1-flash-lite untuk asisten berbasis data, AI insight harian, draf khutbah, dan AI Vision pembaca struk/nota dari foto.",
          },
          {
            name: "Telegram Bot API",
            detail: "Long Polling (getUpdates) dengan watchdog auto-restart serta opsi Webhook.",
          },
          {
            name: "WhatsApp Gateway API",
            detail: "Utama menggunakan Fonnte, dengan dukungan opsi Wablas, Starsender, WAHA, dan Custom Webhook.",
          },
        ],
      },
],
    liveUrl: "https://command-center-pribadi.ai.studio/",
    repoUrl: "https://alhukaikah.my.id",
    description:"Aplikasi web dashboard manajemen tugas harian yang dirancang untuk membantu pengguna mengatur dan memprioritaskan pekerjaan mereka dengan lebih efisien. Dengan fitur filter status dan prioritas, pengguna dapat dengan mudah melihat tugas yang perlu diselesaikan terlebih dahulu. Data tugas disimpan secara aman di Database, memungkinkan akses dari berbagai perangkat.",
    caseStudy: {
      challenge:
        "Pengguna sering kesulitan memprioritaskan tugas harian saat daftar pekerjaan menumpuk di berbagai catatan terpisah.",
      solution:
        "Menyediakan papan status yang ringkas, filter cepat berdasarkan prioritas, serta antarmuka yang tetap nyaman di layar kecil.",
      highlights: [
        "Filter tugas real-time dan status penyelesaian",
        "Tata letak responsif untuk desktop dan ponsel",
        "Data tersimpan otomatis di browser",
      ],
    },
  },
    { // Library Tap System
    id: "library-tap-system",
    categories: ["Aplikasi Web", "Mobile App",],
    title: "Library Tap System - Presensi & Perpustakaan Digital Santri",
    summary:
      "Sistem digital untuk manajemen presensi dan perpustakaan yang dirancang khusus untuk santri.",
    image: project2Gallery[0]?.src ||  "",
    gallery: project2Gallery,
    techStack: [
      "React 19",
      "TypeScript",
      "Tailwind CSS v4",
      "Vite 6 PWA",
      "Supabase",
      "RFID & QR Code",
      "Recharts",
      "jsPDF & XLSX",
    ],
    techStackGroups: [ // tech stack groups for better organization and display
      {
        group: "Frontend & UI",
        items: [
          {
            name: "React 19 (react, react-dom)",
            detail: "Library utama antarmuka dengan arsitektur komponen fungsional & React Context (LibraryContext) untuk manajemen state terpusat.",
          },
          {
            name: "TypeScript (~5.8.2)",
            detail: "Pengetikan statis untuk keamanan tipe data.",
          },
          {
            name: "Tailwind CSS v4 (tailwindcss, @tailwindcss/vite)",
            detail: "Styling utility-first modern.",
          },
          {
            name: "Motion (motion/react)",
            detail: "Animasi dan transisi UI interaktif.",
          },
          {
            name: "Lucide React (lucide-react)",
            detail: "Set ikon antarmuka.",
          },
          {
            name: "Recharts (recharts)",
            detail: "Visualisasi grafik dan statistik perpustakaan.",
          },
          {
            name: "Canvas Confetti (canvas-confetti)",
            detail: "Efek visual selebrasi saat pencapaian tap/streak.",
          },
        ],
      },
      {
        group: "Build Tool & PWA",
        items: [
          {
            name: "Vite 6 (vite, @vitejs/plugin-react)",
            detail: "Build tool dan dev server.",
          },
          {
            name: "Vite Plugin PWA (vite-plugin-pwa / Workbox)",
            detail: "Dukungan instalasi aplikasi (Android/Desktop), Service Worker, dan caching offline/network-first.",
          },
        ],
      },
      {
        group: "Database, Sinkronisasi & Penyimpanan",
        items: [
          {
            name: "Supabase (@supabase/supabase-js)",
            detail: "Backend-as-a-Service berbasis PostgreSQL untuk penyimpanan cloud, sinkronisasi data multi-perangkat, serta Supabase Realtime (Postgres Changes & Broadcast).",
          },
          {
            name: "LocalStorage",
            detail: "Cache lokal untuk akses cepat dan ketahanan mode offline (offline-first fallback).",
          },
        ],
      },
      {
        group: "Fitur Khusus (RFID, QR Code, & Ekspor Dokumen)",
        items: [
          {
            name: "QR Code",
            detail: "qrcode (pembuatan QR kartu santri & link instalasi PWA) dan jsqr (pemindaian QR melalui kamera).",
          },
          {
            name: "RFID Hardware Input",
            detail: "Pembacaan input keyboard wedge dari reader RFID USB pada halaman Tap & Kiosk.",
          },
          {
            name: "Ekspor PDF & Gambar",
            detail: "jspdf, jspdf-autotable (laporan PDF), dan html-to-image (cetak/unduh kartu anggota santri ke PNG/PDF).",
          },
          {
            name: "Ekspor Excel",
            detail: "xlsx (ekspor data santri, kunjungan, kartu RFID, statistik, dan akun ke format .xlsx).",
          },
        ],
      },
    ],
    liveUrl: "https://alwazn-tapsystem.ai.studio",
    repoUrl: "",
    description : "Aplikasi Web Manajemen Perpustakaan Digital yang dirancang untuk meningkatkan efisiensi dan pengalaman pengguna.",
    caseStudy: {
      challenge:
        "Halaman sebelumnya memiliki terlalu banyak informasi bertumpuk sehingga pengunjung baru cepat kehilangan fokus.",
      solution:
        "Menyederhanakan struktur bagian, menetapkan skala tipografi yang jelas, dan menonjolkan ajakan bertindak utama.",
      highlights: [
        "Komponen UI modular dan konsisten",
        "Kontras warna yang mudah dibaca",
        "Prototipe interaktif alur pengguna",
      ],
    },
  },
    { // Website Artikel Ust Abu Zakariya Sutrisno
    id: "website-artikel-ust-abu-zakariya-sutrisno",
    categories: ["Aplikasi Web", "Mobile App", "Wordpress"],
    title: "Website Artikel Ust Abu Zakariya Sutrisno",
    summary:
      "Website resmi untuk menampilkan artikel, kajian, dan informasi terkait Ust Abu Zakariya Sutrisno.",
    image: "",
    gallery: [],
    techStack: [
      "WordPress",
      "News Magazine X",
      "Elementor & Pro",
      "LiteSpeed Cache",
      "All in One SEO",
      "Contact Form 7",
      "Site Kit & MonsterInsights",
      "Hostinger",
    ],
    techStackGroups: [
      {
        group: "CMS, Tema & Hosting",
        items: [
          {
            name: "WordPress",
            detail: "CMS utama pengelolaan artikel, kategori, komentar, dan halaman unduhan e-book.",
          },
          {
            name: "News Magazine X & News Magazine X Core",
            detail: "Tema utama portal artikel/majalah digital beserta plugin inti tema dan impor konten demo (One Click Demo Content Import by WP Royal).",
          },
          {
            name: "Hostinger & Plugin Hostinger",
            detail: "Lingkungan hosting dengan integrasi Hostinger AI, Hostinger Hub, Hostinger Reach, dan Hostinger Tools.",
          },
        ],
      },
      {
        group: "Page Builder & Desain Visual",
        items: [
          {
            name: "Elementor (v4.4.1) & Elementor Pro (v4.4.0)",
            detail: "Visual page builder drag-and-drop dan Theme Builder untuk menyusun tata letak halaman kustom yang responsif.",
          },
          {
            name: "Web Accessibility (WCAG Scanning & Widget)",
            detail: "Dukungan aksesibilitas web seperti pengaturan ukuran teks, mode kontras, penyorotan tautan, dan pernyataan aksesibilitas.",
          },
          {
            name: "YouTube Live",
            detail: "Menampilkan siaran langsung kanal YouTube terkait langsung di halaman situs.",
          },
        ],
      },
      {
        group: "Performa, SEO & Analitik",
        items: [
          {
            name: "LiteSpeed Cache (v7.9.3)",
            detail: "Page caching dan optimasi performa situs berbasis LiteSpeed.",
          },
          {
            name: "All in One SEO (v5.0.5.1) & Broken Link Checker by AIOSEO (v1.3.1)",
            detail: "Optimasi SEO on-page, XML sitemap, serta pemantauan tautan internal/eksternal yang rusak.",
          },
          {
            name: "Site Kit by Google (v1.191.0) & MonsterInsights (v11.3.0)",
            detail: "Integrasi metrik trafik, pencarian, dan perilaku pengunjung melalui layanan Google.",
          },
        ],
      },
      {
        group: "Formulir, Engagement & Log Aktivitas",
        items: [
          {
            name: "Contact Form 7 (v6.2.5)",
            detail: "Pengelolaan formulir kontak pengunjung.",
          },
          {
            name: "MC4WP: Mailchimp for WordPress (v4.15.0) & OptinMonster (v2.17.1)",
            detail: "Pengelolaan pendaftaran buletin/email serta pop-up dan form engagement pembaca.",
          },
          {
            name: "Simple History (v5.36.0)",
            detail: "Pencatatan riwayat aktivitas dan perubahan yang terjadi di panel admin WordPress.",
          },
        ],
      },
    ],
    liveUrl: "https://example.com",
    repoUrl: "https://github.com/username-kamu/finance-ui",
    caseStudy: {
      challenge:
        "Pengelola konten dan pembaca membutuhkan portal artikel, faedah Qur'aniyah, naskah khutbah, serta unduhan e-book yang tertata rapi per kategori, mudah ditemukan di mesin pencari, tetap cepat diakses, serta ramah bagi berbagai pengguna.",
      solution:
        "Membangun dan mengonfigurasi situs berbasis WordPress di Hostinger dengan tema News Magazine X dan Elementor Pro, dipadukan dengan LiteSpeed Cache, All in One SEO, Google Site Kit/MonsterInsights, formulir & newsletter, serta widget aksesibilitas WCAG.",
      highlights: [
        "Pengelolaan artikel, kategori kajian/khutbah, komentar, dan halaman unduhan e-book secara terstruktur di WordPress",
        "Penyusunan halaman kustom responsif menggunakan Elementor & Elementor Pro serta tema News Magazine X",
        "Optimasi kecepatan muat halaman dengan LiteSpeed Cache dan pemantauan SEO serta trafik lewat All in One SEO, Site Kit, dan MonsterInsights",
        "Integrasi formulir kontak (Contact Form 7), pendaftaran buletin/pop-up (MC4WP & OptinMonster), aksesibilitas WCAG, serta pencatatan log admin (Simple History)",
      ],
    },
  },
    { // Website Berita Kampus HK Academy
    id: "hk-academy-news-portal",
    categories: ["Aplikasi Web", "Mobile App", ],
    title: "Website Berita Kampus HK Academy",
    summary:
      "Website resmi untuk menampilkan artikel, kajian, dan informasi terkait HK Akademy",
    image: "",
    gallery: [],
    techStack: [
      "...",
    ],
    techStackGroups: [
      {
        group: "CMS, Tema & Hosting",
        items: [
          {
            name: "WordPress",
            detail: "CMS utama pengelolaan artikel, kategori, komentar, dan halaman unduhan e-book.",
          },
          {
            name: "News Magazine X & News Magazine X Core",
            detail: "Tema utama portal artikel/majalah digital beserta plugin inti tema dan impor konten demo (One Click Demo Content Import by WP Royal).",
          },
          {
            name: "Hostinger & Plugin Hostinger",
            detail: "Lingkungan hosting dengan integrasi Hostinger AI, Hostinger Hub, Hostinger Reach, dan Hostinger Tools.",
          },
        ],
      },
      {
        group: "Page Builder & Desain Visual",
        items: [
          {
            name: "Elementor (v4.4.1) & Elementor Pro (v4.4.0)",
            detail: "Visual page builder drag-and-drop dan Theme Builder untuk menyusun tata letak halaman kustom yang responsif.",
          },
          {
            name: "Web Accessibility (WCAG Scanning & Widget)",
            detail: "Dukungan aksesibilitas web seperti pengaturan ukuran teks, mode kontras, penyorotan tautan, dan pernyataan aksesibilitas.",
          },
          {
            name: "YouTube Live",
            detail: "Menampilkan siaran langsung kanal YouTube terkait langsung di halaman situs.",
          },
        ],
      },
      {
        group: "Performa, SEO & Analitik",
        items: [
          {
            name: "LiteSpeed Cache (v7.9.3)",
            detail: "Page caching dan optimasi performa situs berbasis LiteSpeed.",
          },
          {
            name: "All in One SEO (v5.0.5.1) & Broken Link Checker by AIOSEO (v1.3.1)",
            detail: "Optimasi SEO on-page, XML sitemap, serta pemantauan tautan internal/eksternal yang rusak.",
          },
          {
            name: "Site Kit by Google (v1.191.0) & MonsterInsights (v11.3.0)",
            detail: "Integrasi metrik trafik, pencarian, dan perilaku pengunjung melalui layanan Google.",
          },
        ],
      },
      {
        group: "Formulir, Engagement & Log Aktivitas",
        items: [
          {
            name: "Contact Form 7 (v6.2.5)",
            detail: "Pengelolaan formulir kontak pengunjung.",
          },
          {
            name: "MC4WP: Mailchimp for WordPress (v4.15.0) & OptinMonster (v2.17.1)",
            detail: "Pengelolaan pendaftaran buletin/email serta pop-up dan form engagement pembaca.",
          },
          {
            name: "Simple History (v5.36.0)",
            detail: "Pencatatan riwayat aktivitas dan perubahan yang terjadi di panel admin WordPress.",
          },
        ],
      },
    ],
    liveUrl: "",
    repoUrl: "",
    caseStudy: {
      challenge:
        "",
      solution:
        "",
      highlights: [
        "",
      ],
    },
  },
      { // Personal Asistent
    id: "personal-assistant",
    categories: ["Aplikasi Web", "Mobile App", ],
    title: "Website Personal Asistent",
    summary:
      "Website untuk menugaskan asisten pribadi berbasis AI yang dapat membantu dalam berbagai tugas sehari-hari.",
    image: "",
    gallery: [],
    techStack: [
      "...",
    ],
    techStackGroups: [
      // {
      //   group: "CMS, Tema & Hosting",
      //   items: [
      //     {
      //       name: "WordPress",
      //       detail: "CMS utama pengelolaan artikel, kategori, komentar, dan halaman unduhan e-book.",
      //     },
      //     {
      //       name: "News Magazine X & News Magazine X Core",
      //       detail: "Tema utama portal artikel/majalah digital beserta plugin inti tema dan impor konten demo (One Click Demo Content Import by WP Royal).",
      //     },
      //     {
      //       name: "Hostinger & Plugin Hostinger",
      //       detail: "Lingkungan hosting dengan integrasi Hostinger AI, Hostinger Hub, Hostinger Reach, dan Hostinger Tools.",
      //     },
      //   ],
      // },
      // {
      //   group: "Page Builder & Desain Visual",
      //   items: [
      //     {
      //       name: "Elementor (v4.4.1) & Elementor Pro (v4.4.0)",
      //       detail: "Visual page builder drag-and-drop dan Theme Builder untuk menyusun tata letak halaman kustom yang responsif.",
      //     },
      //     {
      //       name: "Web Accessibility (WCAG Scanning & Widget)",
      //       detail: "Dukungan aksesibilitas web seperti pengaturan ukuran teks, mode kontras, penyorotan tautan, dan pernyataan aksesibilitas.",
      //     },
      //     {
      //       name: "YouTube Live",
      //       detail: "Menampilkan siaran langsung kanal YouTube terkait langsung di halaman situs.",
      //     },
      //   ],
      // },
      // {
      //   group: "Performa, SEO & Analitik",
      //   items: [
      //     {
      //       name: "LiteSpeed Cache (v7.9.3)",
      //       detail: "Page caching dan optimasi performa situs berbasis LiteSpeed.",
      //     },
      //     {
      //       name: "All in One SEO (v5.0.5.1) & Broken Link Checker by AIOSEO (v1.3.1)",
      //       detail: "Optimasi SEO on-page, XML sitemap, serta pemantauan tautan internal/eksternal yang rusak.",
      //     },
      //     {
      //       name: "Site Kit by Google (v1.191.0) & MonsterInsights (v11.3.0)",
      //       detail: "Integrasi metrik trafik, pencarian, dan perilaku pengunjung melalui layanan Google.",
      //     },
      //   ],
      // },
      // {
      //   group: "Formulir, Engagement & Log Aktivitas",
      //   items: [
      //     {
      //       name: "Contact Form 7 (v6.2.5)",
      //       detail: "Pengelolaan formulir kontak pengunjung.",
      //     },
      //     {
      //       name: "MC4WP: Mailchimp for WordPress (v4.15.0) & OptinMonster (v2.17.1)",
      //       detail: "Pengelolaan pendaftaran buletin/email serta pop-up dan form engagement pembaca.",
      //     },
      //     {
      //       name: "Simple History (v5.36.0)",
      //       detail: "Pencatatan riwayat aktivitas dan perubahan yang terjadi di panel admin WordPress.",
      //     },
      //   ],
      // },
    ],
    liveUrl: "",
    repoUrl: "",
    caseStudy: {
      challenge:
        "",
      solution:
        "",
      highlights: [
        "",
      ],
    },
  },
];

export const ACHIEVEMENTS_DATA = [
    {
    id: "ach-1",
    kind: "Winner",
    year: "2026",
    title: "Hubbul Khoir Classmeting Gasal 26/27 - 2nd Place",
    issuer: "Penyelenggara Hubbul Khoir Classmeting ",
    summary:
      "Foto Dokumentasi Clasmeting.",
    image: clswinner,
    credentialUrl: "",
  },
  {
    id: "ach-2",
    kind: "Sertifikat",
    year: "2026",
    title: "IQT Fair 2026",
    issuer: "Penyelenggara IQT Fair",
    summary:
      "Sertifikat partisipasi/pencapaian pada kegiatan IQT Fair 2026.",
    image: certIqtFair,
    credentialUrl: "",
  },
  {
    id: "ach-3",
    kind: "Sertifikat",
    year: "2026",
    title: "Kalibrasi X KISR Al Badr 2026",
    issuer: "KISR Al Badr",
    summary:
      "Sertifikat kegiatan Kalibrasi X KISR Al Badr tahun 2026.",
    image: certKalibrasiKisr,
    credentialUrl: "",
  },
  {
    id: "ach-4",
    kind: "Sertifikat",
    year: "2026",
    title: "SAGAWA 2026 - 3rd Place",
    issuer: "Penyelenggara SAGAWA",
    summary:
      "Sertifikat kegiatan SAGAWA 2026.",
    image: certSagawa,
    credentialUrl: "",
  },
    {
    id: "ach-5",
    kind: "Sertifikat",
    year: "2026",
    title: "PIALA STIM 2026",
    issuer: "Penyelenggara Sekolah Tinggi Islam Al-Mukmin Ngruki",
    summary:
      "Sertifikat kegiatan PIALA STIM 2026.",
    image: certPialastim,
    credentialUrl: "",
  },
  {
    id: "ach-6",
    kind: "Sertifikat",
    year: "2025",
    title: "Kalibrasi October 2025",
    issuer: "Penyelenggara Kalibrasi",
    summary:
      "Dokumen sertifikat dalam format PDF (klik 'Lihat Kredensial' untuk membuka berkas).",
    image: "",
    credentialUrl: certKalibrasiPdf,
  },
  {
    id: "dicoding-frontend-pemula",
    kind: "Sertifikat Belajar",
    year: "2024",
    title: "Belajar Membuat Front-End Web untuk Pemula",
    issuer: "Dicoding Indonesia · 45 Jam",
    summary:
      "Kelulusan pada kelas pengembangan antarmuka web interaktif dengan manipulasi DOM, event JavaScript, dan Web Storage (berlaku hingga 23 Des 2027).",
    image: "",
    credentialUrl: "https://www.dicoding.com/certificates/L4PQWEVE7PO1",
  },
  {
    id: "dicoding-dasar-ai",
    kind: "Sertifikat Belajar",
    year: "2024",
    title: "Belajar Dasar AI",
    issuer: "Dicoding Indonesia · 10 Jam",
    summary:
      "Kelulusan pada kelas pengenalan konsep AI, pemanfaatan data, pengantar Machine Learning, dan Deep Learning (berlaku hingga 20 Des 2027).",
    image: "",
    credentialUrl: "https://www.dicoding.com/certificates/6RPNOR2R5X2M",
  },
  {
    id: "dicoding-dasar-web",
    kind: "Sertifikat Belajar",
    year: "2024",
    title: "Belajar Dasar Pemrograman Web",
    issuer: "Dicoding Indonesia · 41 Jam",
    summary:
      "Kelulusan pada kelas fondasi HTML semantik, CSS, dan layout responsif Flexbox dengan proyek akhir halaman web (berlaku hingga 16 Des 2027).",
    image: "",
    credentialUrl: "https://www.dicoding.com/certificates/KEXLM767RZG2",
  },
];

export const BOOKS_DATA = [
  {
    id: "mengenal-pemrograman-komputer",
    featured: true,
    title: "Mengenal Pemrograman Komputer - Panduan Dasar untuk Pemula",
    subtitle:
      "Buku ini membahas dasar-dasar pemrograman komputer, mulai dari pengenalan bahasa pemrograman hingga proyek mini untuk pemula.",
    category: "Teknologi",
    year: "2026",
    pages: "200 Halaman +_",
    status: "Belum Terbit",
    coverBg: "from-[#A64B14] via-[#8E3D0E] to-[#562205]",
    coverTag: "EDISI CETAK & DIGITAL",
    quote:
      "“Teknologi seharusnya memperluas manfaat dakwah dan mempermudah amal, bukan mencuri kekhusyukan hati dari mengingat-Nya.”",
    synopsis:
      "Buku ini membahas dasar-dasar pemrograman komputer, mulai dari pengenalan bahasa pemrograman hingga proyek mini untuk pemula. Dengan pendekatan yang mudah dipahami, buku ini cocok bagi siapa saja yang ingin memulai perjalanan mereka dalam dunia pemrograman.",
    chapters: [
      {
        title: "Bab 1 — Apa Itu Pemrograman Komputer?",
        preview:
          "Pengertian pemrograman, sejarah singkat pemrograman, hardware vs software, serta contoh program di kehidupan sehari-hari.",
      },
      {
        title: "Bab 2 — Memahami Bahasa Pemrograman",
        preview:
          "Apa itu bahasa pemrograman, bahasa tingkat rendah dan tinggi, bahasa populer (Python, C, JavaScript, dll.), serta bahasa yang cocok untuk pemula.",
      },
      {
        title: "Bab 3 — Persiapan Sebelum Mulai Ngoding",
        preview:
          "Menginstal teks editor & IDE, mengenal command line dasar, struktur program sederhana, dan membuat program pertamamu.",
      },
      {
        title: "Bab 4 — Dasar-Dasar Pemrograman",
        preview:
          "Variabel dan tipe data, operator aritmatika dan logika, input & output, percabangan (if, else), perulangan (for, while), serta fungsi dan pemanggilan.",
      },
      {
        title: "Bab 5 — Mini Proyek Pertamamu",
        preview:
          "Praktik membuat kalkulator sederhana, program tebak angka, dan penghitung luas bangun datar.",
      },
      {
        title: "Bab 6 — Memahami Error dan Debugging",
        preview:
          "Jenis error (syntax, runtime, logic), cara menangani error, dan teknik debugging sederhana.",
      },
      {
        title: "Bab 7 — Mengenal Pemrograman Web",
        preview:
          "Apa itu HTML dan CSS, JavaScript dasar untuk interaksi, serta membuat halaman web pertamamu.",
      },
      {
        title: "Bab 8 — Kemana Setelah Ini",
        preview:
          "Sumber belajar lanjutan, proyek lanjutan yang bisa dicoba, dan mengenal dunia kerja programmer.",
      },
      {
        title: "Bab 9 — Ngoding di Zaman AI: Apakah Manusia Masih Dibutuhkan?",
        preview:
          "Apa itu kecerdasan buatan (AI), apakah AI bisa ngoding, profesi programmer bakal lenyap?, cara berkembang dan bertahan di era AI, serta kesimpulan: menang bersama, bukan kalah oleh AI.",
      },
      {
        title: "Lampiran",
        preview:
          "Kumpulan soal latihan, glosarium istilah pemrograman, serta daftar referensi dan sumber belajar.",
      },
    ],
  },
   {
    id: "belajar-html-dari-nol-sampai-expert",
    featured: false,
    title: "Belajar HTML dari Nol sampai Expert",
    subtitle:
      "Panduan terstruktur menyusun fondasi markup HTML yang bersih, semantik, aksesibel, dan siap dipadukan dengan antarmuka modern.",
    category: "Desain & Teknologi",
    year: "2026",
    pages: "353 Halaman",
    status: "Belum Terbit",
    coverBg: "from-zinc-800 via-zinc-900 to-black",
    coverTag: "NASKAH BUKU • DRAFT 75%",
    quote:
      "“Struktur dokumen yang rapi dan tenang adalah pondasi terbaik sebelum antarmuka tampil hidup di hadapan pengguna.”",
    synopsis:
      "Disusun bertahap dari pengenalan HTML, struktur dokumen, elemen teks, media, formulir, semantik HTML5, aksesibilitas, SEO, hingga integrasi CSS/JS, API browser, keamanan dasar, dan proyek akhir.",
    chapters: [
      {
        title: "Bab 1 — Pengenalan HTML",
        preview:
          "Apa itu HTML, sejarah singkat HTML, cara kerja HTML di browser, serta persiapan tools sebelum mulai menulis kode.",
      },
      {
        title: "Bab 2 — Struktur Dasar HTML",
        preview:
          "Memahami doctype dan elemen <html>, bagian <head>, bagian <body>, serta penggunaan meta tag dasar.",
      },
      {
        title: "Bab 3 — Teks dan Format Dasar",
        preview:
          "Penggunaan heading <h1>–<h6>, paragraf <p>, format teks (bold, italic, underline), dan penulisan komentar.",
      },
      {
        title: "Bab 4 — Link dan Gambar",
        preview:
          "Membuat hyperlink dasar, anchor dalam halaman, menyisipkan gambar, serta mengatur atribut alt, width, dan height.",
      },
      {
        title: "Bab 5 — Daftar (List)",
        preview:
          "Menyusun informasi menggunakan ordered list <ol>, unordered list <ul>, dan description list <dl>.",
      },
      {
        title: "Bab 6 — Tabel",
        preview:
          "Membuat tabel sederhana, mengatur header, baris, dan kolom, serta penggabungan sel dengan colspan dan rowspan.",
      },
      {
        title: "Bab 7 — Formulir",
        preview:
          "Menggunakan input teks dan password, checkbox dan radio button, dropdown <select> dan textarea, serta tombol dan atribut form.",
      },
      {
        title: "Bab 8 — Semantic HTML5",
        preview:
          "Menggunakan elemen <header>, <nav>, <main>, <section>, <article>, dan <footer> serta memahami pentingnya semantic markup.",
      },
      {
        title: "Bab 9 — Multimedia",
        preview:
          "Menyisipkan audio dan video ke halaman web serta memanfaatkan <iframe> dan embed secara tepat.",
      },
      {
        title: "Bab 10 — Atribut Lanjutan",
        preview:
          "Perbedaan dan penggunaan id dan class serta global attributes seperti title, hidden, lang, dan data-*.",
      },
      {
        title: "Bab 11 — Formulir Lanjutan",
        preview:
          "Tipe input baru (email, number, date, dll.), validasi form HTML5, serta atribut required, pattern, dan autofocus.",
      },
      {
        title: "Bab 12 — Accessibility (A11y)",
        preview:
          "Menulis alt text yang baik, menghubungkan label pada formulir, dan pengenalan ARIA roles.",
      },
      {
        title: "Bab 13 — Optimasi SEO Dasar",
        preview:
          "Menyusun meta description, struktur semantic untuk SEO, serta penerapan Open Graph tag.",
      },
      {
        title: "Bab 14 — Microdata & Structured Data",
        preview:
          "Pengenalan Schema.org dan penerapan JSON-LD untuk kebutuhan structured data dan SEO.",
      },
      {
        title: "Bab 15 — Integrasi dengan CSS & JS",
        preview:
          "Hubungan HTML, CSS, dan JavaScript, penggunaan inline, internal, dan external CSS, serta penyisipan script.",
      },
      {
        title: "Bab 16 — Responsive Design",
        preview:
          "Pengaturan viewport meta, dasar media queries, dan penyusunan layout yang responsif di berbagai ukuran layar.",
      },
      {
        title: "Bab 17 — Performance & Best Practices",
        preview:
          "Menerapkan lazy loading gambar, optimasi struktur HTML, dan best practice semantic.",
      },
      {
        title: "Bab 18 — HTML API Lanjutan",
        preview:
          "Mengenal Geolocation API, Drag & Drop API, serta penyimpanan data di browser lewat LocalStorage dan SessionStorage.",
      },
      {
        title: "Bab 19 — Keamanan di HTML",
        preview:
          "Dasar sanitasi input dan langkah pencegahan celah XSS pada aplikasi web.",
      },
      {
        title: "Bab 20 — Proyek Expert",
        preview:
          "Praktik membangun website portofolio, landing page produk yang SEO friendly, dan formulir registrasi dengan validasi.",
      },
    ],
  },

];