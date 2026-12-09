# Portfolio Architecture & Warm Atelier Specification
**Rayhan Christian Wewengkang — UI/UX Designer & Web Developer**

Dokumentasi lengkap mengenai tujuan, filosofi desain, struktur arsitektur, dan panduan pengelolaan portofolio telah disusun dan dapat Anda pelajari di bawah ini.

---

## 1. Untuk Apa & Buat Apa Portofolio Ini Dibuat?

| Aspek | Tujuan & Manfaat Utama |
| :--- | :--- |
| **Bespoke Human-Grade Design** | Menghilangkan kesan "AI generated / template buatan AI" (*anti-slop*). Menunjukkan cita rasa estetika tinggi (*good taste*) dengan tipe editorial **Warm Atelier** yang tenang, percaya diri, dan berbobot. |
| **Penyajian Karya Terkurasi** | Mengelompokkan proyek nyata (UI/UX enterprise, mobile design system, 3D environment, dan visual identity) dalam layout editorial monograf yang nyaman dieksplorasi. |
| **Validasi Akademik & Kompetisi** | Menampilkan bukti pencapaian riset Machine Learning (*SEMNASLIT 2025 Best Presenter*) dan kompetisi (*Hackfest 2025*) dalam format katalog arsip institusional. |
| **Pintu Masuk Karir 2026** | Sebagai instrumen resmi untuk melamar posisi magang (*internship*) dan kolaborasi desain produk digital di tahun 2026. |

---

## 2. Poin Kunci Filosofi Desain Warm Atelier

1. **Kanvas Hangat & Taktil:** Menggunakan latar belakang warna kertas seni halus (`#f9f9f8`) dan teks tinta pekat (`#1a1c1c`) yang menjamin keterbacaan tinggi (*high-contrast WCAG 2.1 AA*).
2. **Tipografi Kelas Galeri:** Perpaduan harmonis antara **Newsreader** (klasik editorial serif) untuk display/judul dan **Hanken Grotesk** (humanist sans) untuk teks penjelasan dan navigasi.
3. **Struktur Garis Hairline 1px:** Menolak bayangan blur murahan (*cheap drop-shadows*), menggantikannya dengan garis batas 1px (`#e5e5e3`) yang tegas dan rapi.
4. **Interaktivitas Scroll-Driven (Modern Web Guidance):** Setiap elemen bereaksi mulus saat halaman di-scroll ke bawah (*swipe-down*) menggunakan **Native CSS View Timelines** yang diproses langsung oleh GPU browser (60fps tanpa jank).
5. **Penanganan Gambar Anti-Pecah:** Rasio gambar proyek dikalibrasi ke `21/10` (Hero) dan `16/11` (Grid) dengan wadah surface container yang menjaga proporsi piksel asli tanpa distorsi.

---

## 3. Struktur Dokumen & File Terkait

- **Dokumentasi Lengkap Artifact:** [WARM_ATELIER_PORTFOLIO_DOCS.md](file:///Users/therinchiss/.gemini/antigravity/brain/0f5574e3-d842-4f58-95d8-78358d1716fb/WARM_ATELIER_PORTFOLIO_DOCS.md)
- **Sumber Data Proyek:** [projectsData.js](file:///Users/therinchiss/UPJ/coding%20/therinchis.github.io/portfolio/src/data/projectsData.js)
- **Token Desain & Scroll Animation:** [index.css](file:///Users/therinchiss/UPJ/coding%20/therinchis.github.io/portfolio/src/index.css)
- **Komponen Utama:**
  - Navigasi: [Navbar.jsx](file:///Users/therinchiss/UPJ/coding%20/therinchis.github.io/portfolio/src/components/Navbar.jsx)
  - Hero Section: [Hero.jsx](file:///Users/therinchiss/UPJ/coding%20/therinchis.github.io/portfolio/src/components/Hero.jsx)
  - Selected Projects: [Projects.jsx](file:///Users/therinchiss/UPJ/coding%20/therinchis.github.io/portfolio/src/components/Projects.jsx)
  - Manifesto & Disciplines: [About.jsx](file:///Users/therinchiss/UPJ/coding%20/therinchis.github.io/portfolio/src/components/About.jsx)
  - Recognition Archive: [Achievement.jsx](file:///Users/therinchiss/UPJ/coding%20/therinchis.github.io/portfolio/src/components/Achievement.jsx)
  - Toolchain: [TechStack.jsx](file:///Users/therinchiss/UPJ/coding%20/therinchis.github.io/portfolio/src/components/TechStack.jsx)
  - Contact & Colophon: [Contact.jsx](file:///Users/therinchiss/UPJ/coding%20/therinchis.github.io/portfolio/src/components/Contact.jsx)
