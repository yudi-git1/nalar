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
│   ├── pages/                    # Landing, auth, onboarding, dan halaman aplikasi
│   ├── data/                     # Data Jalur Belajar dan bacaan Jelajah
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
- Jalur Belajar: `#/app/jalur-belajar`
- Lab NALAR: `#/app/lab-nalar`
- Jelajah: `#/app/jelajah`
- Liga/Rank: `#/app/rank`
- Profil: `#/app/profile`
- Pengaturan: `#/app/settings`
- NALAR Plus: `#/app/plus`
- Streak: `#/app/streak`

## Tanggung jawab utama

- `src/pages/`: `LandingPage`, `AuthPage`, `OnboardingPage`, `LearningApp`, dan halaman fitur.
- `src/components/`: header, navigasi, kartu, tombol, bottom sheet, sprite bangunan, dan pembungkus markup legacy.
- `src/data/nalarDb.ts`: konten Jelajah; `src/data/jalurProps.ts`: aset properti Jalur Belajar.
- `src/legacy/views/`: markup fitur yang dirender lewat komponen React.
- `public/legacy/runtime/`: aset, landing, badge rank, sesi lokal, interaksi app, dan lesson player.
- `src/styles/index.css`: urutan import seluruh stylesheet. File halaman berada di `src/styles/`; beberapa style kompatibilitas legacy tetap dipertahankan.
- `public/assets/landing-photo/`: empat screenshot UI untuk kartu fitur landing.

## Perintah

```bash
npm run dev
npm run check:runtime
npm run build
npm run preview
```

Deploy memakai Vercel (`vercel.json`). Sesi akun disimpan lokal; kata sandi tidak diverifikasi. Ini bukan pengganti backend produksi.
