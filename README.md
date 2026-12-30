"NALAR Banner" (public/assets/nalar-banner.png)

NALAR

Think Before You Believe.

NALAR adalah platform pembelajaran interaktif yang dirancang untuk meningkatkan literasi informasi dan kemampuan berpikir kritis. Pengguna diajak untuk mengenali informasi menyesatkan, memeriksa sumber, mengevaluasi bukti, memahami konteks, dan menyusun kesimpulan secara bertanggung jawab.

Fitur Utama

1. Jalur Belajar

Sistem pembelajaran bertahap yang disusun dalam struktur Bab, Level, Soal, dan Ujian Bab.

2. Lab NALAR

Ruang latihan interaktif untuk mengasah kemampuan berpikir kritis melalui enam mode:

- Misi Detektif — menyelidiki informasi dan menemukan petunjuk.
- Bedah Informasi — mengurai informasi dan mengidentifikasi bagian-bagian penting.
- Periksa Sumber — mengevaluasi kredibilitas dan asal sumber.
- Uji Bukti — memeriksa kekuatan dan relevansi bukti.
- Susun Argumen — membangun argumen berdasarkan informasi dan bukti.
- Simulasi Kasus — menerapkan kemampuan analisis dalam situasi nyata.

3. Jelajah

Ruang eksplorasi untuk mempelajari artikel, berita, fenomena, dan berbagai informasi dari dunia nyata dengan memperhatikan konteks serta sumbernya.

4. Sistem Progres

Perjalanan belajar dilengkapi dengan berbagai elemen progres:

- XP dan Level akun.
- Streak belajar.
- Mastery berdasarkan penguasaan materi.
- Liga dan Rank.
- Achievement.
- Energi Otak.

5. Profil dan Pengaturan

Pengguna dapat melihat perkembangan belajar, pencapaian, serta mengatur preferensi akun melalui halaman profil.

Teknologi

NALAR dikembangkan menggunakan:

- React 18
- TypeScript
- Vite 6
- JavaScript
- CSS

Menjalankan Project

Pastikan Node.js dan npm sudah terpasang.

# Clone repository
git clone <repository-url>

# Masuk ke direktori project
cd nalar

# Install dependencies
npm ci

# Jalankan development server
npm run dev

Build dan Pemeriksaan

# Build production
npm run build

# Preview hasil build
npm run preview

# Periksa kompatibilitas runtime
npm run check:runtime

Struktur Project

nalar/
├── public/
│   ├── assets/           # Gambar dan ikon
│   └── legacy/
│       └── runtime/      # JavaScript lama
│
├── src/
│   ├── App.tsx           # Kerangka aplikasi
│   ├── main.tsx          # Entry point
│   ├── audio/            # Efek suara
│   ├── components/       # Komponen bersama
│   ├── config/           # Konfigurasi brand
│   ├── data/             # Data, tipe, dan konten belajar
│   ├── features/         # Fitur utama aplikasi
│   ├── i18n/             # Terjemahan bahasa
│   ├── legacy/           # Integrasi kode lama
│   ├── pages/            # Halaman aplikasi
│   └── styles/           # Styling aplikasi
│
└── README.md

Prinsip NALAR

NALAR dibangun dengan pendekatan pembelajaran yang menekankan:

- Berpikir kritis sebelum mempercayai informasi.
- Memeriksa sumber sebelum mengambil kesimpulan.
- Mengutamakan bukti daripada asumsi.
- Memahami konteks secara menyeluruh.
- Mengakui ketika bukti belum cukup untuk menghasilkan kesimpulan.

---

NALAR — Think Before You Believe.