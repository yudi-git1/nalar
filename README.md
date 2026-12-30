![NALAR Banner](public/assets/banner/nalar-banner.png)

# NALAR

**Think Before You Believe.**

NALAR adalah platform pembelajaran interaktif untuk meningkatkan literasi informasi dan kemampuan berpikir kritis. Pengguna diajak mengenali informasi menyesatkan, memeriksa sumber, mengevaluasi bukti, memahami konteks, dan menyusun kesimpulan secara bertanggung jawab.

## Fitur Utama

### Jalur Belajar
Pembelajaran bertahap yang disusun dalam Bab, Level, Soal, dan Ujian Bab.

### Lab NALAR
Ruang latihan interaktif dengan enam mode:

| Mode | Latihan |
|---|---|
| Misi Detektif | Menyelidiki informasi dan menemukan petunjuk |
| Bedah Informasi | Mengurai informasi dan bagian pentingnya |
| Periksa Sumber | Mengevaluasi kredibilitas dan asal sumber |
| Uji Bukti | Memeriksa kekuatan dan relevansi bukti |
| Susun Argumen | Membangun argumen dari informasi dan bukti |
| Simulasi Kasus | Menerapkan analisis dalam situasi nyata |

### Jelajah
Artikel, berita, dan fenomena dunia nyata beserta konteks dan sumbernya.

### Sistem Progres
XP dan level, streak, mastery, liga dan rank, achievement, serta Energi Otak.

### Profil dan Pengaturan
Melihat perkembangan belajar, pencapaian, dan mengatur preferensi.

## Teknologi

React 18, TypeScript, Vite 6, JavaScript, dan CSS.

## Menjalankan Project

Pastikan Node.js dan npm sudah terpasang.

```bash
git clone https://github.com/yudi-git1/nalar
cd nalar
npm ci
npm run dev
```

| Perintah | Fungsi |
|---|---|
| `npm run build` | Build produksi |
| `npm run preview` | Preview hasil build |
| `npm run check:runtime` | Cek sintaks runtime lama |

## Struktur Project

```text
nalar/
├── public/
│   ├── assets/          # Gambar, ikon, dan suara
│   └── legacy/runtime/  # JavaScript lama
├── src/
│   ├── App.tsx          # Kerangka aplikasi
│   ├── main.tsx         # Entry point
│   ├── audio/           # Efek suara
│   ├── components/      # Komponen bersama
│   ├── config/          # Konfigurasi brand
│   ├── data/            # Data, tipe, dan konten belajar
│   ├── features/        # Fitur utama
│   ├── i18n/            # Terjemahan
│   ├── legacy/          # Integrasi kode lama
│   ├── pages/           # Halaman aplikasi
│   └── styles/          # Styling
└── README.md
```

## Prinsip NALAR

- Berpikir kritis sebelum mempercayai informasi.
- Memeriksa sumber sebelum mengambil kesimpulan.
- Mengutamakan bukti daripada asumsi.
- Memahami konteks secara menyeluruh.
- Mengakui ketika bukti belum cukup untuk menyimpulkan.

---

**NALAR — Think Before You Believe.**