# Struktur Proyek NALAR

## Teknologi

- React 18 dan TypeScript untuk app shell, halaman, serta komponen.
- Vite 6 untuk dev server dan bundel production.
- Runtime JavaScript lama tetap dimuat berurutan untuk menjaga interaksi yang belum dimigrasikan.
- Navigasi aplikasi mempertahankan URL hash.

## Folder dan entry point

```text
.
├── index.html                    # Dokumen HTML dan root React
├── src/
│   ├── main.tsx                  # Mount React
│   ├── App.tsx                   # Shell dan pemuatan runtime
│   ├── components/               # Komponen bersama
│   ├── features/                 # Fitur beserta komponen dan stylesheet khusus
│   │   ├── auth/
│   │   ├── explore/
│   │   ├── lab/
│   │   ├── landing/
│   │   ├── learning-path/
│   │   └── onboarding/
│   ├── pages/                    # Shell aplikasi dan halaman yang belum dipindahkan
│   ├── data/                     # Data fitur, bacaan Explore, dan Learning Path
│   ├── legacy/
│   │   ├── routeController.ts    # Auth, onboarding, dan route hash
│   │   └── views/                # Fragmen HTML legacy yang dipasang oleh React
│   └── styles/                   # CSS halaman dan global
├── public/
│   ├── assets/                   # SVG, gambar, avatar, dan screenshot landing
│   └── legacy/runtime/           # Runtime legacy dalam urutan pemuatan
├── vercel.json                   # Rewrite route ke index.html
└── vite.config.ts                # Konfigurasi bundel dan base path
```

## Halaman dan route

- Landing: `#top`
- Login, daftar, lupa kata sandi: `#/login`, `#/register`, `#/forgot`
- Onboarding: `#/onboarding`
- Learning Path: `#/app/learning-path`
- Lab NALAR: `#/app/lab`
- Explore: `#/app/explore`
- League/Rank: `#/app/league`
- Profil: `#/app/profile`
- Pengaturan: `#/app/settings`
- NALAR Plus: `#/app/plus`
- Streak: `#/app/streak`

Rute lama `#/app/jalur-belajar`, `#/app/lab-nalar`, `#/app/jelajah`, dan `#/app/rank` tetap diterima lalu diganti ke rute Inggris.

## Tanggung jawab utama

- `src/features/`: komponen halaman dan stylesheet yang sudah dikelompokkan per fitur.
- `src/pages/`: `LearningApp` dan halaman yang belum dipindahkan.
- `src/components/`: header, navigasi, kartu, tombol, bottom sheet, sprite bangunan, dan pembungkus markup legacy.
- `src/data/exploreArticles.ts`: bacaan Explore; `src/data/learningPathProps.ts`: aset properti Learning Path.
- `src/legacy/views/`: markup fitur yang dirender lewat komponen React.
- `public/legacy/runtime/`: aset, landing, badge rank, sesi lokal, interaksi app, dan lesson player.
- `src/styles/index.css`: urutan import stylesheet global dan fitur. CSS khusus fitur berada di `src/features/<feature>/`.
- `public/assets/landing-photo/`: empat screenshot UI untuk kartu fitur landing.

## Perintah

```bash
npm run dev
npm run check:runtime
npm run build
npm run preview
```

Deploy memakai Vercel (`vercel.json`). Sesi akun disimpan lokal; kata sandi tidak diverifikasi. Ini bukan pengganti backend produksi.
