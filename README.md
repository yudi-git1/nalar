# NALAR

Proyek ini adalah migrasi bertahap dari `index.html` asli NALAR. Desain dan markup asli tidak digambar ulang: landing page, login/register/forgot, onboarding, jalur belajar, Lab Nalar, Jelajah, Liga/Rank, profil, pengaturan, NALAR Plus, SVG sprite, serta gameplay tetap dipakai dari sumber asli.

## Struktur

- `src/App.tsx` — React app shell dan pemuatan runtime lama secara berurutan.
- `src/features/` — fitur landing, auth, onboarding, learning path, Lab, Explore, dan halaman aplikasi lainnya.
- `src/pages/` — shell aplikasi dan halaman yang belum dipindah ke folder fitur.
- `src/legacy/views/` — markup HTML hasil ekstraksi langsung dari file asli (bukan desain baru).
- `src/legacy/routeController.ts` — controller login/onboarding/rute yang sudah diperbaiki, sekarang TypeScript.
- `src/styles/` — CSS global dan kompatibilitas; CSS khusus fitur berada bersama fiturnya.
- `public/legacy/runtime/` — runtime kompatibilitas lama yang dimuat setelah React memasang semua markup.

## Jalankan

```bash
npm install
npm run dev
```

Build production:

```bash
npm run build
npm run preview
```

## Alur aplikasi lokal

- Landing → Login/Register → Onboarding → aplikasi utama.
- Login menerima email dan kata sandi; kata sandi tidak diverifikasi atau disimpan.
- Sesi lokal disimpan pada `localStorage`. Ini bukan autentikasi produksi dan tidak memverifikasi identitas.
- Rute hash memakai nama Inggris: `#/app/learning-path`, `#/app/lab`, `#/app/explore`, dan `#/app/league`.
- Rute lama `#/app/jalur-belajar`, `#/app/lab-nalar`, `#/app/jelajah`, dan `#/app/rank` tetap dialihkan ke rute baru.

## Catatan migrasi

Ini adalah migrasi struktur yang mempertahankan seluruh UI dan logika lama, bukan rewrite visual. Shell, komponen halaman, entry point, dan route controller menggunakan React/TypeScript. Interaksi gameplay yang masih bergantung pada DOM lama sengaja dipertahankan sebagai JavaScript terpisah untuk menghindari hilangnya fitur. Konversi seluruh runtime ke TypeScript dapat dilakukan bertahap setelah setiap fitur diuji.

## Deployment

- **Vercel:** `vercel.json` sudah memakai rewrite ke `index.html`; import repository dan deploy dengan build `npm run build`, output `dist`.
