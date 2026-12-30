# NALAR — Think Before You Believe

Aplikasi web untuk melatih literasi informasi dan berpikir kritis lewat materi, latihan, dan studi kasus. Tersedia dalam bahasa Indonesia dan Inggris.

## Fitur

- Landing page, login, daftar, dan onboarding
- Jalur Belajar dan gameplay per level
- NALAR Lab untuk latihan memeriksa informasi
- Jelajah, Liga, Profil, Streak, dan Pengaturan
- Halaman NALAR Plus

## Teknologi

React 18, TypeScript, Vite 6, dan sebagian runtime JavaScript lama.

## Menjalankan proyek

```bash
npm ci
npm run dev
```

| Perintah | Fungsi |
|---|---|
| `npm run dev` | Server pengembangan |
| `npm run build` | Cek tipe dan build produksi |
| `npm run preview` | Melihat hasil build |
| `npm run check:runtime` | Cek sintaks runtime lama |

## Struktur

```text
public/
  assets/           gambar dan ikon
  legacy/runtime/   JavaScript lama, dimuat berurutan
src/
  App.tsx           kerangka aplikasi
  main.tsx          titik masuk
  audio/            efek suara
  components/       komponen yang dipakai bersama
  config/           pengaturan brand
  data/             penyimpanan, tipe, dan konten belajar
  features/         landing, auth, onboarding, jalur, Lab, Jelajah
  i18n/             terjemahan Indonesia dan Inggris
  legacy/           markup HTML lama dan pengatur rute
  pages/            gameplay, profil, liga, pengaturan, dan lainnya
  styles/           CSS
```

## Catatan

- Data belajar dan pengaturan disimpan di browser. Menghapus data browser akan menghapus progres.
- Pilihan bahasa berlaku dari landing page sampai aplikasi.
- Sebagian materi belum tersedia dalam bahasa Inggris.