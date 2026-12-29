import type { LabMaterialPage, LabMode } from '../types';

export const LAB_MODES: LabMode[] = [
  {
    "id": "lab-misi-detektif",
    "title": "Misi Detektif",
    "building": "kios_berita",
    "description": "Selidiki satu kabar dari awal sampai kesimpulan",
    "plus": false,
    "steps": [
      {
        "id": "lab-misi-detektif-step-1",
        "type": "r",
        "title": "Terima misi",
        "paragraphs": [
          "Sebuah pesan di grup warga: \"Air keran di Desa Contoh berbahaya sejak Senin, jangan dipakai.\"",
          "Tugasmu: periksa dulu, baru simpulkan."
        ]
      },
      {
        "id": "lab-misi-detektif-step-2",
        "type": "m",
        "title": "Pilih 2 petunjuk yang paling layak diperiksa",
        "required": 2,
        "items": [
          {
            "id": "lab-misi-detektif-step-2-item-1",
            "label": "Hasil uji air",
            "detail": "Petugas desa, Selasa: sampel dari 1 rumah keruh. Uji bakteri belum selesai.",
            "correct": true
          },
          {
            "id": "lab-misi-detektif-step-2-item-2",
            "label": "Komentar warga",
            "detail": "\"Katanya tetangga sakit perut.\" Tanpa nama dan waktu.",
            "correct": false
          },
          {
            "id": "lab-misi-detektif-step-2-item-3",
            "label": "Pengumuman pengelola air",
            "detail": "Senin ada perbaikan pipa. Air bisa keruh sementara.",
            "correct": true
          },
          {
            "id": "lab-misi-detektif-step-2-item-4",
            "label": "Foto air cokelat",
            "detail": "Tidak ada keterangan tempat dan tanggal.",
            "correct": false
          }
        ]
      },
      {
        "id": "lab-misi-detektif-step-3",
        "type": "g",
        "title": "Hubungkan temuan dengan klaim \"air berbahaya\"",
        "categories": [
          "Mendukung",
          "Belum membuktikan"
        ],
        "items": [
          {
            "id": "lab-misi-detektif-step-3-item-1",
            "label": "Satu sampel keruh",
            "target": 1,
            "feedback": "Keruh belum tentu berbahaya."
          },
          {
            "id": "lab-misi-detektif-step-3-item-2",
            "label": "Ada perbaikan pipa hari Senin",
            "target": 1,
            "feedback": "Menjelaskan keruh, bukan bahaya."
          },
          {
            "id": "lab-misi-detektif-step-3-item-3",
            "label": "Uji bakteri belum selesai",
            "target": 1,
            "feedback": "Belum ada hasil."
          }
        ]
      },
      {
        "id": "lab-misi-detektif-step-4",
        "type": "o",
        "title": "Apa kesimpulanmu?",
        "options": [
          {
            "id": "lab-misi-detektif-step-4-option-1",
            "label": "Benar, air berbahaya",
            "feedback": "Belum ada hasil uji yang menunjukkan bahaya.",
            "correct": false
          },
          {
            "id": "lab-misi-detektif-step-4-option-2",
            "label": "Salah, air pasti aman",
            "feedback": "Uji bakteri belum selesai, jadi aman pun belum pasti.",
            "correct": false
          },
          {
            "id": "lab-misi-detektif-step-4-option-3",
            "label": "Belum cukup bukti",
            "feedback": "Tepat. Tunggu hasil uji dan ikuti anjuran pengelola air.",
            "correct": true
          }
        ]
      }
    ]
  },
  {
    "id": "lab-bedah-informasi",
    "title": "Bedah Informasi",
    "building": "lab_cek_fakta",
    "description": "Baca berlapis: tentukan jenis tiap kalimat",
    "plus": false,
    "steps": [
      {
        "id": "lab-bedah-informasi-step-1",
        "type": "h",
        "title": "Stabilo tiap kalimat",
        "categories": [
          "Klaim faktual",
          "Opini",
          "Asumsi"
        ],
        "items": [
          {
            "id": "lab-bedah-informasi-step-1-item-1",
            "label": "Penggunaan teknologi dalam pembelajaran semakin meningkat.",
            "target": 0,
            "feedback": "Bisa diuji, perlu data waktu dan konteks."
          },
          {
            "id": "lab-bedah-informasi-step-1-item-2",
            "label": "Teknologi membuat seluruh siswa menjadi lebih pintar.",
            "target": 1,
            "feedback": "Penilaian yang butuh ukuran hasil belajar."
          },
          {
            "id": "lab-bedah-informasi-step-1-item-3",
            "label": "Dalam survei simulasi, 75% responden pernah memakai platform digital.",
            "target": 0,
            "feedback": "Klaim data: perlu sumber, sampel, metode, tanggal."
          },
          {
            "id": "lab-bedah-informasi-step-1-item-4",
            "label": "Karena itu, teknologi pasti solusi terbaik untuk semua sekolah.",
            "target": 2,
            "feedback": "Menganggap semua sekolah punya kebutuhan sama."
          }
        ]
      }
    ]
  },
  {
    "id": "lab-periksa-sumber",
    "title": "Periksa Sumber",
    "building": "perpustakaan",
    "description": "Buka, bandingkan, lalu pilih sumber terbaik",
    "plus": false,
    "steps": [
      {
        "id": "lab-periksa-sumber-step-1",
        "type": "r",
        "title": "Tugas",
        "paragraphs": [
          "Cari sumber untuk memeriksa: \"Suhu rata-rata Kota Contoh naik dalam 10 tahun terakhir.\""
        ]
      },
      {
        "id": "lab-periksa-sumber-step-2",
        "type": "m",
        "title": "Buka perpustakaan, pilih 1 sumber",
        "required": 1,
        "items": [
          {
            "id": "lab-periksa-sumber-step-2-item-1",
            "label": "Laporan stasiun iklim kota",
            "detail": "Lembaga resmi · data harian 2016-2025 · metode dijelaskan · sumber primer.",
            "correct": true
          },
          {
            "id": "lab-periksa-sumber-step-2-item-2",
            "label": "Artikel media \"Kota makin panas!\"",
            "detail": "Media · 2025 · mengutip \"para ahli\" tanpa nama.",
            "correct": false
          },
          {
            "id": "lab-periksa-sumber-step-2-item-3",
            "label": "Unggahan viral",
            "detail": "Akun anonim · tanpa tanggal dan tautan.",
            "correct": false
          },
          {
            "id": "lab-periksa-sumber-step-2-item-4",
            "label": "Ringkasan blog",
            "detail": "Sekunder · 2019 · tidak mencakup tahun terbaru.",
            "correct": false
          }
        ]
      },
      {
        "id": "lab-periksa-sumber-step-3",
        "type": "o",
        "title": "Kenapa sumber itu yang dipilih?",
        "options": [
          {
            "id": "lab-periksa-sumber-step-3-option-1",
            "label": "Logonya terlihat resmi",
            "feedback": "Logo bisa ditiru. Lihat data dan metodenya.",
            "correct": false
          },
          {
            "id": "lab-periksa-sumber-step-3-option-2",
            "label": "Data asli, lengkap, dan metodenya terbuka",
            "feedback": "Tepat: relevan, baru, transparan, dan dekat dengan asal data.",
            "correct": true
          },
          {
            "id": "lab-periksa-sumber-step-3-option-3",
            "label": "Judulnya paling tegas",
            "feedback": "Judul tegas bukan tanda data kuat.",
            "correct": false
          }
        ]
      }
    ]
  },
  {
    "id": "lab-uji-bukti",
    "title": "Uji Bukti",
    "building": "papan_info",
    "description": "Cocokkan bukti dengan klaim",
    "plus": true,
    "steps": [
      {
        "id": "lab-uji-bukti-step-1",
        "type": "d",
        "title": "Klaim: \"Jam baca pagi meningkatkan minat baca siswa.\"",
        "categories": [
          "Mendukung",
          "Membantah",
          "Tidak relevan",
          "Belum cukup"
        ],
        "items": [
          {
            "id": "lab-uji-bukti-step-1-item-1",
            "label": "Pinjaman buku naik dari 40 ke 90 per bulan setelah program.",
            "target": 0,
            "feedback": "Sejalan dengan klaim, walau belum membuktikan sebab."
          },
          {
            "id": "lab-uji-bukti-step-1-item-2",
            "label": "Survei kelas: minat baca sama saja sebelum dan sesudah.",
            "target": 1,
            "feedback": "Langsung berlawanan."
          },
          {
            "id": "lab-uji-bukti-step-1-item-3",
            "label": "Kantin sekolah menambah menu baru.",
            "target": 2,
            "feedback": "Tidak berkaitan."
          },
          {
            "id": "lab-uji-bukti-step-1-item-4",
            "label": "Seorang guru merasa siswa lebih rajin.",
            "target": 3,
            "feedback": "Kesan satu orang belum cukup."
          }
        ]
      },
      {
        "id": "lab-uji-bukti-step-2",
        "type": "o",
        "title": "Seberapa kuat klaimnya sekarang?",
        "options": [
          {
            "id": "lab-uji-bukti-step-2-option-1",
            "label": "Terbukti pasti",
            "feedback": "Ada bukti yang berlawanan.",
            "correct": false
          },
          {
            "id": "lab-uji-bukti-step-2-option-2",
            "label": "Belum kuat, perlu data yang sama sebelum dan sesudah",
            "feedback": "Tepat. Buktinya masih bercampur.",
            "correct": true
          },
          {
            "id": "lab-uji-bukti-step-2-option-3",
            "label": "Pasti salah",
            "feedback": "Ada juga bukti yang sejalan.",
            "correct": false
          }
        ]
      }
    ]
  },
  {
    "id": "lab-susun-argumen",
    "title": "Susun Argumen",
    "building": "sekolah",
    "description": "Rangkai alasan sampai kesimpulan",
    "plus": true,
    "steps": [
      {
        "id": "lab-susun-argumen-step-1",
        "type": "s",
        "title": "Usul: tambah jam buka perpustakaan",
        "slots": [
          "Alasan",
          "Bukti",
          "Hubungan",
          "Kesimpulan"
        ],
        "items": [
          {
            "id": "lab-susun-argumen-step-1-item-1",
            "label": "Jam buka sebaiknya ditambah satu jam, dicoba sebulan.",
            "target": 3,
            "feedback": ""
          },
          {
            "id": "lab-susun-argumen-step-1-item-2",
            "label": "Banyak siswa hanya sempat datang setelah pelajaran.",
            "target": 0,
            "feedback": ""
          },
          {
            "id": "lab-susun-argumen-step-1-item-3",
            "label": "Cat perpustakaan berwarna biru.",
            "target": -1,
            "feedback": ""
          },
          {
            "id": "lab-susun-argumen-step-1-item-4",
            "label": "Catatan seminggu: rata-rata 20 siswa ditolak karena sudah tutup.",
            "target": 1,
            "feedback": ""
          },
          {
            "id": "lab-susun-argumen-step-1-item-5",
            "label": "Artinya, ada kebutuhan yang belum terlayani oleh jam sekarang.",
            "target": 2,
            "feedback": ""
          },
          {
            "id": "lab-susun-argumen-step-1-item-6",
            "label": "Semua sekolah wajib buka sampai malam.",
            "target": -1,
            "feedback": ""
          }
        ]
      }
    ]
  },
  {
    "id": "lab-simulasi-kasus",
    "title": "Simulasi Kasus",
    "building": "rumah",
    "description": "Ambil keputusan dan lihat akibatnya",
    "plus": true,
    "steps": [
      {
        "id": "lab-simulasi-kasus-step-1",
        "type": "b",
        "title": "Temanmu membagikan \"Besok sekolah libur\" ke grup kelas tanpa sumber.",
        "options": [
          {
            "id": "lab-simulasi-kasus-step-1-option-1",
            "label": "Teruskan ke grup lain",
            "consequence": "Kabar menyebar. Sebagian teman berencana tidak masuk."
          },
          {
            "id": "lab-simulasi-kasus-step-1-option-2",
            "label": "Tanya sumber aslinya",
            "consequence": "Temanmu bilang dapat dari status orang lain."
          },
          {
            "id": "lab-simulasi-kasus-step-1-option-3",
            "label": "Cek pengumuman sekolah",
            "consequence": "Belum ada pengumuman libur apa pun."
          }
        ]
      },
      {
        "id": "lab-simulasi-kasus-step-2",
        "type": "b",
        "title": "Grup makin ramai. Apa langkah berikutnya?",
        "options": [
          {
            "id": "lab-simulasi-kasus-step-2-option-1",
            "label": "Diam saja",
            "consequence": "Kabar tetap beredar tanpa koreksi."
          },
          {
            "id": "lab-simulasi-kasus-step-2-option-2",
            "label": "Tulis: \"Belum ada pengumuman resmi, tunggu dulu ya\"",
            "consequence": "Teman-teman menunda menyebarkan."
          },
          {
            "id": "lab-simulasi-kasus-step-2-option-3",
            "label": "Bilang temanmu pembohong",
            "consequence": "Suasana memanas dan inti masalah terlupakan."
          }
        ]
      },
      {
        "id": "lab-simulasi-kasus-step-3",
        "type": "b",
        "title": "Refleksi: siapa yang paling terdampak kalau kabar itu salah?",
        "options": [
          {
            "id": "lab-simulasi-kasus-step-3-option-1",
            "label": "Siswa yang jadi tidak masuk",
            "consequence": "Mereka bisa tertinggal pelajaran. Cek sebelum meneruskan."
          },
          {
            "id": "lab-simulasi-kasus-step-3-option-2",
            "label": "Temanmu yang membagikan",
            "consequence": "Kepercayaan padanya bisa turun. Koreksi dengan sopan."
          },
          {
            "id": "lab-simulasi-kasus-step-3-option-3",
            "label": "Sekolah dan orang tua",
            "consequence": "Mereka harus meluruskan kebingungan. Sumber resmi penting."
          }
        ]
      }
    ]
  }
];

export const LAB_MATERIALS: Record<string, LabMaterialPage[]> = {
  "lab-misi-detektif": [
    {
      "id": "lab-misi-detektif-material-1",
      "title": "Cara menyelidiki",
      "body": "Pisahkan apa yang diklaim, apa yang sudah diketahui, dan apa yang belum."
    },
    {
      "id": "lab-misi-detektif-material-2",
      "title": "Simpulkan secukupnya",
      "body": "\"Belum cukup bukti\" adalah kesimpulan yang sah."
    }
  ],
  "lab-bedah-informasi": [
    {
      "id": "lab-bedah-informasi-material-1",
      "title": "Baca berlapis",
      "body": "Baca utuh dulu, lalu periksa tiap kalimat."
    },
    {
      "id": "lab-bedah-informasi-material-2",
      "title": "Tiga jenis",
      "body": "Klaim faktual bisa diuji. Opini adalah penilaian. Asumsi dianggap benar tanpa disebut buktinya."
    }
  ],
  "lab-periksa-sumber": [
    {
      "id": "lab-periksa-sumber-material-1",
      "title": "Empat pertanyaan",
      "body": "Siapa pembuatnya, kapan, dari mana datanya, dan apa kepentingannya?"
    }
  ],
  "lab-uji-bukti": [
    {
      "id": "lab-uji-bukti-material-1",
      "title": "Kekuatan bukti",
      "body": "Bukti bisa mendukung, membantah, tidak relevan, atau belum cukup."
    },
    {
      "id": "lab-uji-bukti-material-2",
      "title": "Sebab-akibat",
      "body": "Dua hal yang naik bersamaan belum tentu saling menyebabkan."
    }
  ],
  "lab-susun-argumen": [
    {
      "id": "lab-susun-argumen-material-1",
      "title": "Bangunan argumen",
      "body": "Alasan menjadi dasar, bukti menguatkan, hubungan menyambung, kesimpulan di puncak."
    }
  ],
  "lab-simulasi-kasus": [
    {
      "id": "lab-simulasi-kasus-material-1",
      "title": "Sebelum memilih",
      "body": "Pikirkan siapa yang terdampak dan apa yang bisa kamu cek dalam satu menit."
    }
  ]
};
