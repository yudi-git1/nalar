import type { BilingualDataSource, LabMaterialPage, LabMode } from '../types';

export const LAB_MODES: BilingualDataSource<LabMode[]> = [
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
        "en": "lab-misi-detektif-step-1",
        "type": "r",
        "title": "Receive the mission",
        "paragraphs": [
          "A message in the residents' group: \"Tap water in Contoh Village has been dangerous since Monday, don't use it.\"",
          "Your task: check first, then conclude."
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
            "en": "lab-misi-detektif-step-2-item-1",
            "label": "Water test results",
            "detail": "Village officer, Tuesday: a sample from 1 house was cloudy. The bacterial test is not finished yet.",
            "correct": true
          },
          {
            "id": "lab-misi-detektif-step-2-item-2",
            "label": "Komentar warga",
            "detail": "\"Katanya tetangga sakit perut.\" Tanpa nama dan waktu.",
            "correct": false
          },
          {
            "en": "lab-misi-detektif-step-2-item-2",
            "label": "Resident comment",
            "detail": "\"They say a neighbor had a stomachache.\" No name and no time.",
            "correct": false
          },
          {
            "id": "lab-misi-detektif-step-2-item-3",
            "label": "Pengumuman pengelola air",
            "detail": "Senin ada perbaikan pipa. Air bisa keruh sementara.",
            "correct": true
          },
          {
            "en": "lab-misi-detektif-step-2-item-3",
            "label": "Water utility announcement",
            "detail": "Pipe repair on Monday. Water may be cloudy temporarily.",
            "correct": true
          },
          {
            "id": "lab-misi-detektif-step-2-item-4",
            "label": "Foto air cokelat",
            "detail": "Tidak ada keterangan tempat dan tanggal.",
            "correct": false
          },
          {
            "en": "lab-misi-detektif-step-2-item-4",
            "label": "Photo of brown water",
            "detail": "No location or date information.",
            "correct": false
          }
        ]
      },
      {
        "en": "lab-misi-detektif-step-2",
        "type": "m",
        "title": "Choose the 2 clues most worth checking",
        "required": 2,
        "items": [
          {
            "en": "lab-misi-detektif-step-2-item-1",
            "label": "Water test results",
            "detail": "Village officer, Tuesday: a sample from 1 house was cloudy. The bacterial test is not finished yet.",
            "correct": true
          },
          {
            "id": "lab-misi-detektif-step-2-item-2",
            "label": "Resident comment",
            "detail": "\"They say a neighbor had a stomachache.\" No name and no time.",
            "correct": false
          },
          {
            "en": "lab-misi-detektif-step-2-item-3",
            "label": "Water utility announcement",
            "detail": "Pipe repair on Monday. Water may be cloudy temporarily.",
            "correct": true
          },
          {
            "id": "lab-misi-detektif-step-2-item-4",
            "label": "Photo of brown water",
            "detail": "No location or date information.",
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
            "en": "lab-misi-detektif-step-3-item-1",
            "label": "One cloudy sample",
            "target": 1,
            "feedback": "Cloudy does not necessarily mean dangerous."
          },
          {
            "id": "lab-misi-detektif-step-3-item-2",
            "label": "Ada perbaikan pipa hari Senin",
            "target": 1,
            "feedback": "Menjelaskan keruh, bukan bahaya."
          },
          {
            "en": "lab-misi-detektif-step-3-item-2",
            "label": "Pipe repair on Monday",
            "target": 1,
            "feedback": "Explains the cloudiness, not the danger."
          },
          {
            "id": "lab-misi-detektif-step-3-item-3",
            "label": "Uji bakteri belum selesai",
            "target": 1,
            "feedback": "Belum ada hasil."
          },
          {
            "en": "lab-misi-detektif-step-3-item-3",
            "label": "Bacterial test not finished",
            "target": 1,
            "feedback": "No results yet."
          }
        ]
      },
      {
        "en": "lab-misi-detektif-step-3",
        "type": "g",
        "title": "Connect the findings with the claim \"the water is dangerous\"",
        "categories": [
          "Supports",
          "Not yet proven"
        ],
        "items": [
          {
            "en": "lab-misi-detektif-step-3-item-1",
            "label": "One cloudy sample",
            "target": 1,
            "feedback": "Cloudy does not necessarily mean dangerous."
          },
          {
            "id": "lab-misi-detektif-step-3-item-2",
            "label": "Pipe repair on Monday",
            "target": 1,
            "feedback": "Explains the cloudiness, not the danger."
          },
          {
            "en": "lab-misi-detektif-step-3-item-3",
            "label": "Bacterial test not finished",
            "target": 1,
            "feedback": "No results yet."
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
            "en": "lab-misi-detektif-step-4-option-1",
            "label": "True, the water is dangerous",
            "feedback": "No test result shows danger yet.",
            "correct": false
          },
          {
            "id": "lab-misi-detektif-step-4-option-2",
            "label": "Salah, air pasti aman",
            "feedback": "Uji bakteri belum selesai, jadi aman pun belum pasti.",
            "correct": false
          },
          {
            "en": "lab-misi-detektif-step-4-option-2",
            "label": "False, the water is definitely safe",
            "feedback": "The bacterial test is not finished, so safety is not certain either.",
            "correct": false
          },
          {
            "id": "lab-misi-detektif-step-4-option-3",
            "label": "Belum cukup bukti",
            "feedback": "Tepat. Tunggu hasil uji dan ikuti anjuran pengelola air.",
            "correct": true
          },
          {
            "en": "lab-misi-detektif-step-4-option-3",
            "label": "Not enough evidence",
            "feedback": "Correct. Wait for the test results and follow the water utility's advice.",
            "correct": true
          }
        ]
      },
      {
        "en": "lab-misi-detektif-step-4",
        "type": "o",
        "title": "What is your conclusion?",
        "options": [
          {
            "en": "lab-misi-detektif-step-4-option-1",
            "label": "True, the water is dangerous",
            "feedback": "No test result shows danger yet.",
            "correct": false
          },
          {
            "id": "lab-misi-detektif-step-4-option-2",
            "label": "False, the water is definitely safe",
            "feedback": "The bacterial test is not finished, so safety is not certain either.",
            "correct": false
          },
          {
            "en": "lab-misi-detektif-step-4-option-3",
            "label": "Not enough evidence",
            "feedback": "Correct. Wait for the test results and follow the water utility's advice.",
            "correct": true
          }
        ]
      }
    ]
  },
  {
    "en": "lab-misi-detektif",
    "title": "Detective Mission",
    "building": "kios_berita",
    "description": "Investigate one piece of news from start to conclusion",
    "plus": false,
    "steps": [
      {
        "en": "lab-misi-detektif-step-1",
        "type": "r",
        "title": "Receive the mission",
        "paragraphs": [
          "A message in the residents' group: \"Tap water in Contoh Village has been dangerous since Monday, don't use it.\"",
          "Your task: check first, then conclude."
        ]
      },
      {
        "id": "lab-misi-detektif-step-2",
        "type": "m",
        "title": "Choose the 2 clues most worth checking",
        "required": 2,
        "items": [
          {
            "id": "lab-misi-detektif-step-2-item-1",
            "label": "Water test results",
            "detail": "Village officer, Tuesday: a sample from 1 house was cloudy. The bacterial test is not finished yet.",
            "correct": true
          },
          {
            "id": "lab-misi-detektif-step-2-item-2",
            "label": "Resident comment",
            "detail": "\"They say a neighbor had a stomachache.\" No name and no time.",
            "correct": false
          },
          {
            "id": "lab-misi-detektif-step-2-item-3",
            "label": "Water utility announcement",
            "detail": "Pipe repair on Monday. Water may be cloudy temporarily.",
            "correct": true
          },
          {
            "id": "lab-misi-detektif-step-2-item-4",
            "label": "Photo of brown water",
            "detail": "No location or date information.",
            "correct": false
          }
        ]
      },
      {
        "id": "lab-misi-detektif-step-3",
        "type": "g",
        "title": "Connect the findings with the claim \"the water is dangerous\"",
        "categories": [
          "Supports",
          "Not yet proven"
        ],
        "items": [
          {
            "id": "lab-misi-detektif-step-3-item-1",
            "label": "One cloudy sample",
            "target": 1,
            "feedback": "Cloudy does not necessarily mean dangerous."
          },
          {
            "id": "lab-misi-detektif-step-3-item-2",
            "label": "Pipe repair on Monday",
            "target": 1,
            "feedback": "Explains the cloudiness, not the danger."
          },
          {
            "id": "lab-misi-detektif-step-3-item-3",
            "label": "Bacterial test not finished",
            "target": 1,
            "feedback": "No results yet."
          }
        ]
      },
      {
        "id": "lab-misi-detektif-step-4",
        "type": "o",
        "title": "What is your conclusion?",
        "options": [
          {
            "id": "lab-misi-detektif-step-4-option-1",
            "label": "True, the water is dangerous",
            "feedback": "No test result shows danger yet.",
            "correct": false
          },
          {
            "id": "lab-misi-detektif-step-4-option-2",
            "label": "False, the water is definitely safe",
            "feedback": "The bacterial test is not finished, so safety is not certain either.",
            "correct": false
          },
          {
            "id": "lab-misi-detektif-step-4-option-3",
            "label": "Not enough evidence",
            "feedback": "Correct. Wait for the test results and follow the water utility's advice.",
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
            "en": "lab-bedah-informasi-step-1-item-1",
            "label": "The use of technology in learning is increasing.",
            "target": 0,
            "feedback": "Can be tested; needs time and context data."
          },
          {
            "id": "lab-bedah-informasi-step-1-item-2",
            "label": "Teknologi membuat seluruh siswa menjadi lebih pintar.",
            "target": 1,
            "feedback": "Penilaian yang butuh ukuran hasil belajar."
          },
          {
            "en": "lab-bedah-informasi-step-1-item-2",
            "label": "Technology makes all students smarter.",
            "target": 1,
            "feedback": "A judgment that needs a measure of learning outcomes."
          },
          {
            "id": "lab-bedah-informasi-step-1-item-3",
            "label": "Dalam survei simulasi, 75% responden pernah memakai platform digital.",
            "target": 0,
            "feedback": "Klaim data: perlu sumber, sampel, metode, tanggal."
          },
          {
            "en": "lab-bedah-informasi-step-1-item-3",
            "label": "In a simulated survey, 75% of respondents had used a digital platform.",
            "target": 0,
            "feedback": "A data claim: needs source, sample, method, and date."
          },
          {
            "id": "lab-bedah-informasi-step-1-item-4",
            "label": "Karena itu, teknologi pasti solusi terbaik untuk semua sekolah.",
            "target": 2,
            "feedback": "Menganggap semua sekolah punya kebutuhan sama."
          },
          {
            "en": "lab-bedah-informasi-step-1-item-4",
            "label": "Therefore, technology is definitely the best solution for all schools.",
            "target": 2,
            "feedback": "Assumes all schools have the same needs."
          }
        ]
      },
      {
        "en": "lab-bedah-informasi-step-1",
        "type": "h",
        "title": "Highlight each sentence",
        "categories": [
          "Factual claim",
          "Opinion",
          "Assumption"
        ],
        "items": [
          {
            "en": "lab-bedah-informasi-step-1-item-1",
            "label": "The use of technology in learning is increasing.",
            "target": 0,
            "feedback": "Can be tested; needs time and context data."
          },
          {
            "id": "lab-bedah-informasi-step-1-item-2",
            "label": "Technology makes all students smarter.",
            "target": 1,
            "feedback": "A judgment that needs a measure of learning outcomes."
          },
          {
            "en": "lab-bedah-informasi-step-1-item-3",
            "label": "In a simulated survey, 75% of respondents had used a digital platform.",
            "target": 0,
            "feedback": "A data claim: needs source, sample, method, and date."
          },
          {
            "id": "lab-bedah-informasi-step-1-item-4",
            "label": "Therefore, technology is definitely the best solution for all schools.",
            "target": 2,
            "feedback": "Assumes all schools have the same needs."
          }
        ]
      }
    ]
  },
  {
    "en": "lab-bedah-informasi",
    "title": "Information Dissection",
    "building": "lab_cek_fakta",
    "description": "Read in layers: determine the type of each sentence",
    "plus": false,
    "steps": [
      {
        "en": "lab-bedah-informasi-step-1",
        "type": "h",
        "title": "Highlight each sentence",
        "categories": [
          "Factual claim",
          "Opinion",
          "Assumption"
        ],
        "items": [
          {
            "en": "lab-bedah-informasi-step-1-item-1",
            "label": "The use of technology in learning is increasing.",
            "target": 0,
            "feedback": "Can be tested; needs time and context data."
          },
          {
            "en": "lab-bedah-informasi-step-1-item-2",
            "label": "Technology makes all students smarter.",
            "target": 1,
            "feedback": "A judgment that needs a measure of learning outcomes."
          },
          {
            "en": "lab-bedah-informasi-step-1-item-3",
            "label": "In a simulated survey, 75% of respondents had used a digital platform.",
            "target": 0,
            "feedback": "A data claim: needs source, sample, method, and date."
          },
          {
            "en": "lab-bedah-informasi-step-1-item-4",
            "label": "Therefore, technology is definitely the best solution for all schools.",
            "target": 2,
            "feedback": "Assumes all schools have the same needs."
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
        "en": "lab-periksa-sumber-step-1",
        "type": "r",
        "title": "Task",
        "paragraphs": [
          "Find a source to check: \"The average temperature in Contoh City has risen in the last 10 years.\""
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
            "en": "lab-periksa-sumber-step-2-item-1",
            "label": "City climate station report",
            "detail": "Official agency · daily data 2016-2025 · method explained · primary source.",
            "correct": true
          },
          {
            "id": "lab-periksa-sumber-step-2-item-2",
            "label": "Artikel media \"Kota makin panas!\"",
            "detail": "Media · 2025 · mengutip \"para ahli\" tanpa nama.",
            "correct": false
          },
          {
            "en": "lab-periksa-sumber-step-2-item-2",
            "label": "Media article \"City getting hotter!\"",
            "detail": "Media · 2025 · quotes \"experts\" without names.",
            "correct": false
          },
          {
            "id": "lab-periksa-sumber-step-2-item-3",
            "label": "Unggahan viral",
            "detail": "Akun anonim · tanpa tanggal dan tautan.",
            "correct": false
          },
          {
            "en": "lab-periksa-sumber-step-2-item-3",
            "label": "Viral post",
            "detail": "Anonymous account · no date and no link.",
            "correct": false
          },
          {
            "id": "lab-periksa-sumber-step-2-item-4",
            "label": "Ringkasan blog",
            "detail": "Sekunder · 2019 · tidak mencakup tahun terbaru.",
            "correct": false
          },
          {
            "en": "lab-periksa-sumber-step-2-item-4",
            "label": "Blog summary",
            "detail": "Secondary · 2019 · does not cover the latest years.",
            "correct": false
          }
        ]
      },
      {
        "en": "lab-periksa-sumber-step-2",
        "type": "m",
        "title": "Open the library, choose 1 source",
        "required": 1,
        "items": [
          {
            "en": "lab-periksa-sumber-step-2-item-1",
            "label": "City climate station report",
            "detail": "Official agency · daily data 2016-2025 · method explained · primary source.",
            "correct": true
          },
          {
            "id": "lab-periksa-sumber-step-2-item-2",
            "label": "Media article \"City getting hotter!\"",
            "detail": "Media · 2025 · quotes \"experts\" without names.",
            "correct": false
          },
          {
            "en": "lab-periksa-sumber-step-2-item-3",
            "label": "Viral post",
            "detail": "Anonymous account · no date and no link.",
            "correct": false
          },
          {
            "id": "lab-periksa-sumber-step-2-item-4",
            "label": "Blog summary",
            "detail": "Secondary · 2019 · does not cover the latest years.",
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
            "en": "lab-periksa-sumber-step-3-option-1",
            "label": "Its logo looks official",
            "feedback": "Logos can be copied. Look at the data and method.",
            "correct": false
          },
          {
            "id": "lab-periksa-sumber-step-3-option-2",
            "label": "Data asli, lengkap, dan metodenya terbuka",
            "feedback": "Tepat: relevan, baru, transparan, dan dekat dengan asal data.",
            "correct": true
          },
          {
            "en": "lab-periksa-sumber-step-3-option-2",
            "label": "Original data, complete, and its method is open",
            "feedback": "Correct: relevant, recent, transparent, and close to the data source.",
            "correct": true
          },
          {
            "id": "lab-periksa-sumber-step-3-option-3",
            "label": "Judulnya paling tegas",
            "feedback": "Judul tegas bukan tanda data kuat.",
            "correct": false
          },
          {
            "en": "lab-periksa-sumber-step-3-option-3",
            "label": "Its headline is the most assertive",
            "feedback": "An assertive headline is not a sign of strong data.",
            "correct": false
          }
        ]
      },
      {
        "en": "lab-periksa-sumber-step-3",
        "type": "o",
        "title": "Why was that source chosen?",
        "options": [
          {
            "en": "lab-periksa-sumber-step-3-option-1",
            "label": "Its logo looks official",
            "feedback": "Logos can be copied. Look at the data and method.",
            "correct": false
          },
          {
            "id": "lab-periksa-sumber-step-3-option-2",
            "label": "Original data, complete, and its method is open",
            "feedback": "Correct: relevant, recent, transparent, and close to the data source.",
            "correct": true
          },
          {
            "en": "lab-periksa-sumber-step-3-option-3",
            "label": "Its headline is the most assertive",
            "feedback": "An assertive headline is not a sign of strong data.",
            "correct": false
          }
        ]
      }
    ]
  },
  {
    "en": "lab-periksa-sumber",
    "title": "Check the Source",
    "building": "perpustakaan",
    "description": "Open, compare, then choose the best source",
    "plus": false,
    "steps": [
      {
        "en": "lab-periksa-sumber-step-1",
        "type": "r",
        "title": "Task",
        "paragraphs": [
          "Find a source to check: \"The average temperature in Contoh City has risen in the last 10 years.\""
        ]
      },
      {
        "id": "lab-periksa-sumber-step-2",
        "type": "m",
        "title": "Open the library, choose 1 source",
        "required": 1,
        "items": [
          {
            "id": "lab-periksa-sumber-step-2-item-1",
            "label": "City climate station report",
            "detail": "Official agency · daily data 2016-2025 · method explained · primary source.",
            "correct": true
          },
          {
            "id": "lab-periksa-sumber-step-2-item-2",
            "label": "Media article \"City getting hotter!\"",
            "detail": "Media · 2025 · quotes \"experts\" without names.",
            "correct": false
          },
          {
            "id": "lab-periksa-sumber-step-2-item-3",
            "label": "Viral post",
            "detail": "Anonymous account · no date and no link.",
            "correct": false
          },
          {
            "id": "lab-periksa-sumber-step-2-item-4",
            "label": "Blog summary",
            "detail": "Secondary · 2019 · does not cover the latest years.",
            "correct": false
          }
        ]
      },
      {
        "id": "lab-periksa-sumber-step-3",
        "type": "o",
        "title": "Why was that source chosen?",
        "options": [
          {
            "id": "lab-periksa-sumber-step-3-option-1",
            "label": "Its logo looks official",
            "feedback": "Logos can be copied. Look at the data and method.",
            "correct": false
          },
          {
            "id": "lab-periksa-sumber-step-3-option-2",
            "label": "Original data, complete, and its method is open",
            "feedback": "Correct: relevant, recent, transparent, and close to the data source.",
            "correct": true
          },
          {
            "id": "lab-periksa-sumber-step-3-option-3",
            "label": "Its headline is the most assertive",
            "feedback": "An assertive headline is not a sign of strong data.",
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
            "en": "lab-uji-bukti-step-1-item-1",
            "label": "Book loans rose from 40 to 90 per month after the program.",
            "target": 0,
            "feedback": "Consistent with the claim, though it does not yet prove causation."
          },
          {
            "id": "lab-uji-bukti-step-1-item-2",
            "label": "Survei kelas: minat baca sama saja sebelum dan sesudah.",
            "target": 1,
            "feedback": "Langsung berlawanan."
          },
          {
            "en": "lab-uji-bukti-step-1-item-2",
            "label": "Class survey: reading interest is the same before and after.",
            "target": 1,
            "feedback": "Directly contradicts."
          },
          {
            "id": "lab-uji-bukti-step-1-item-3",
            "label": "Kantin sekolah menambah menu baru.",
            "target": 2,
            "feedback": "Tidak berkaitan."
          },
          {
            "en": "lab-uji-bukti-step-1-item-3",
            "label": "The school canteen added a new menu.",
            "target": 2,
            "feedback": "Unrelated."
          },
          {
            "id": "lab-uji-bukti-step-1-item-4",
            "label": "Seorang guru merasa siswa lebih rajin.",
            "target": 3,
            "feedback": "Kesan satu orang belum cukup."
          },
          {
            "en": "lab-uji-bukti-step-1-item-4",
            "label": "One teacher feels students are more diligent.",
            "target": 3,
            "feedback": "One person's impression is not enough."
          }
        ]
      },
      {
        "en": "lab-uji-bukti-step-1",
        "type": "d",
        "title": "Claim: \"Morning reading time increases students' interest in reading.\"",
        "categories": [
          "Supports",
          "Contradicts",
          "Irrelevant",
          "Not enough"
        ],
        "items": [
          {
            "en": "lab-uji-bukti-step-1-item-1",
            "label": "Book loans rose from 40 to 90 per month after the program.",
            "target": 0,
            "feedback": "Consistent with the claim, though it does not yet prove causation."
          },
          {
            "id": "lab-uji-bukti-step-1-item-2",
            "label": "Class survey: reading interest is the same before and after.",
            "target": 1,
            "feedback": "Directly contradicts."
          },
          {
            "en": "lab-uji-bukti-step-1-item-3",
            "label": "The school canteen added a new menu.",
            "target": 2,
            "feedback": "Unrelated."
          },
          {
            "id": "lab-uji-bukti-step-1-item-4",
            "label": "One teacher feels students are more diligent.",
            "target": 3,
            "feedback": "One person's impression is not enough."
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
            "en": "lab-uji-bukti-step-2-option-1",
            "label": "Definitely proven",
            "feedback": "There is contradicting evidence.",
            "correct": false
          },
          {
            "id": "lab-uji-bukti-step-2-option-2",
            "label": "Belum kuat, perlu data yang sama sebelum dan sesudah",
            "feedback": "Tepat. Buktinya masih bercampur.",
            "correct": true
          },
          {
            "en": "lab-uji-bukti-step-2-option-2",
            "label": "Not strong yet; needs comparable before-and-after data",
            "feedback": "Correct. The evidence is still mixed.",
            "correct": true
          },
          {
            "id": "lab-uji-bukti-step-2-option-3",
            "label": "Pasti salah",
            "feedback": "Ada juga bukti yang sejalan.",
            "correct": false
          },
          {
            "en": "lab-uji-bukti-step-2-option-3",
            "label": "Definitely false",
            "feedback": "There is also supporting evidence.",
            "correct": false
          }
        ]
      },
      {
        "en": "lab-uji-bukti-step-2",
        "type": "o",
        "title": "How strong is the claim now?",
        "options": [
          {
            "en": "lab-uji-bukti-step-2-option-1",
            "label": "Definitely proven",
            "feedback": "There is contradicting evidence.",
            "correct": false
          },
          {
            "id": "lab-uji-bukti-step-2-option-2",
            "label": "Not strong yet; needs comparable before-and-after data",
            "feedback": "Correct. The evidence is still mixed.",
            "correct": true
          },
          {
            "en": "lab-uji-bukti-step-2-option-3",
            "label": "Definitely false",
            "feedback": "There is also supporting evidence.",
            "correct": false
          }
        ]
      }
    ]
  },
  {
    "en": "lab-uji-bukti",
    "title": "Test the Evidence",
    "building": "papan_info",
    "description": "Match evidence with the claim",
    "plus": true,
    "steps": [
      {
        "en": "lab-uji-bukti-step-1",
        "type": "d",
        "title": "Claim: \"Morning reading time increases students' interest in reading.\"",
        "categories": [
          "Supports",
          "Contradicts",
          "Irrelevant",
          "Not enough"
        ],
        "items": [
          {
            "en": "lab-uji-bukti-step-1-item-1",
            "label": "Book loans rose from 40 to 90 per month after the program.",
            "target": 0,
            "feedback": "Consistent with the claim, though it does not yet prove causation."
          },
          {
            "en": "lab-uji-bukti-step-1-item-2",
            "label": "Class survey: reading interest is the same before and after.",
            "target": 1,
            "feedback": "Directly contradicts."
          },
          {
            "en": "lab-uji-bukti-step-1-item-3",
            "label": "The school canteen added a new menu.",
            "target": 2,
            "feedback": "Unrelated."
          },
          {
            "en": "lab-uji-bukti-step-1-item-4",
            "label": "One teacher feels students are more diligent.",
            "target": 3,
            "feedback": "One person's impression is not enough."
          }
        ]
      },
      {
        "id": "lab-uji-bukti-step-2",
        "type": "o",
        "title": "How strong is the claim now?",
        "options": [
          {
            "id": "lab-uji-bukti-step-2-option-1",
            "label": "Definitely proven",
            "feedback": "There is contradicting evidence.",
            "correct": false
          },
          {
            "id": "lab-uji-bukti-step-2-option-2",
            "label": "Not strong yet; needs comparable before-and-after data",
            "feedback": "Correct. The evidence is still mixed.",
            "correct": true
          },
          {
            "id": "lab-uji-bukti-step-2-option-3",
            "label": "Definitely false",
            "feedback": "There is also supporting evidence.",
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
            "en": "lab-susun-argumen-step-1-item-1",
            "label": "Opening hours should be extended by one hour, tried for a month.",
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
            "en": "lab-susun-argumen-step-1-item-2",
            "label": "Many students only have time to come after class.",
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
            "en": "lab-susun-argumen-step-1-item-3",
            "label": "The library paint is blue.",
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
            "en": "lab-susun-argumen-step-1-item-4",
            "label": "One-week record: an average of 20 students were turned away because it was already closed.",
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
            "en": "lab-susun-argumen-step-1-item-5",
            "label": "This means there is a need not yet served by the current hours.",
            "target": 2,
            "feedback": ""
          },
          {
            "id": "lab-susun-argumen-step-1-item-6",
            "label": "Semua sekolah wajib buka sampai malam.",
            "target": -1,
            "feedback": ""
          },
          {
            "en": "lab-susun-argumen-step-1-item-6",
            "label": "All schools must stay open until night.",
            "target": -1,
            "feedback": ""
          }
        ]
      },
      {
        "en": "lab-susun-argumen-step-1",
        "type": "s",
        "title": "Proposal: extend library opening hours",
        "slots": [
          "Reason",
          "Evidence",
          "Connection",
          "Conclusion"
        ],
        "items": [
          {
            "en": "lab-susun-argumen-step-1-item-1",
            "label": "Opening hours should be extended by one hour, tried for a month.",
            "target": 3,
            "feedback": ""
          },
          {
            "id": "lab-susun-argumen-step-1-item-2",
            "label": "Many students only have time to come after class.",
            "target": 0,
            "feedback": ""
          },
          {
            "en": "lab-susun-argumen-step-1-item-3",
            "label": "The library paint is blue.",
            "target": -1,
            "feedback": ""
          },
          {
            "id": "lab-susun-argumen-step-1-item-4",
            "label": "One-week record: an average of 20 students were turned away because it was already closed.",
            "target": 1,
            "feedback": ""
          },
          {
            "en": "lab-susun-argumen-step-1-item-5",
            "label": "This means there is a need not yet served by the current hours.",
            "target": 2,
            "feedback": ""
          },
          {
            "id": "lab-susun-argumen-step-1-item-6",
            "label": "All schools must stay open until night.",
            "target": -1,
            "feedback": ""
          }
        ]
      }
    ]
  },
  {
    "en": "lab-susun-argumen",
    "title": "Build an Argument",
    "building": "sekolah",
    "description": "Assemble reasons into a conclusion",
    "plus": true,
    "steps": [
      {
        "en": "lab-susun-argumen-step-1",
        "type": "s",
        "title": "Proposal: extend library opening hours",
        "slots": [
          "Reason",
          "Evidence",
          "Connection",
          "Conclusion"
        ],
        "items": [
          {
            "en": "lab-susun-argumen-step-1-item-1",
            "label": "Opening hours should be extended by one hour, tried for a month.",
            "target": 3,
            "feedback": ""
          },
          {
            "en": "lab-susun-argumen-step-1-item-2",
            "label": "Many students only have time to come after class.",
            "target": 0,
            "feedback": ""
          },
          {
            "en": "lab-susun-argumen-step-1-item-3",
            "label": "The library paint is blue.",
            "target": -1,
            "feedback": ""
          },
          {
            "en": "lab-susun-argumen-step-1-item-4",
            "label": "One-week record: an average of 20 students were turned away because it was already closed.",
            "target": 1,
            "feedback": ""
          },
          {
            "en": "lab-susun-argumen-step-1-item-5",
            "label": "This means there is a need not yet served by the current hours.",
            "target": 2,
            "feedback": ""
          },
          {
            "en": "lab-susun-argumen-step-1-item-6",
            "label": "All schools must stay open until night.",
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
            "en": "lab-simulasi-kasus-step-1-option-1",
            "label": "Forward to other groups",
            "consequence": "The news spreads. Some friends plan not to come."
          },
          {
            "id": "lab-simulasi-kasus-step-1-option-2",
            "label": "Tanya sumber aslinya",
            "consequence": "Temanmu bilang dapat dari status orang lain."
          },
          {
            "en": "lab-simulasi-kasus-step-1-option-2",
            "label": "Ask for the original source",
            "consequence": "Your friend says they got it from someone else's status."
          },
          {
            "id": "lab-simulasi-kasus-step-1-option-3",
            "label": "Cek pengumuman sekolah",
            "consequence": "Belum ada pengumuman libur apa pun."
          },
          {
            "en": "lab-simulasi-kasus-step-1-option-3",
            "label": "Check the school announcement",
            "consequence": "There is no holiday announcement at all yet."
          }
        ]
      },
      {
        "en": "lab-simulasi-kasus-step-1",
        "type": "b",
        "title": "Your friend shares \"School is closed tomorrow\" to the class group without a source.",
        "options": [
          {
            "en": "lab-simulasi-kasus-step-1-option-1",
            "label": "Forward to other groups",
            "consequence": "The news spreads. Some friends plan not to come."
          },
          {
            "id": "lab-simulasi-kasus-step-1-option-2",
            "label": "Ask for the original source",
            "consequence": "Your friend says they got it from someone else's status."
          },
          {
            "en": "lab-simulasi-kasus-step-1-option-3",
            "label": "Check the school announcement",
            "consequence": "There is no holiday announcement at all yet."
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
            "en": "lab-simulasi-kasus-step-2-option-1",
            "label": "Stay silent",
            "consequence": "The news keeps circulating without correction."
          },
          {
            "id": "lab-simulasi-kasus-step-2-option-2",
            "label": "Tulis: \"Belum ada pengumuman resmi, tunggu dulu ya\"",
            "consequence": "Teman-teman menunda menyebarkan."
          },
          {
            "en": "lab-simulasi-kasus-step-2-option-2",
            "label": "Write: \"There is no official announcement yet, let's wait\"",
            "consequence": "Friends delay spreading it."
          },
          {
            "id": "lab-simulasi-kasus-step-2-option-3",
            "label": "Bilang temanmu pembohong",
            "consequence": "Suasana memanas dan inti masalah terlupakan."
          },
          {
            "en": "lab-simulasi-kasus-step-2-option-3",
            "label": "Tell your friend they are a liar",
            "consequence": "The mood heats up and the core issue is forgotten."
          }
        ]
      },
      {
        "en": "lab-simulasi-kasus-step-2",
        "type": "b",
        "title": "The group is getting busy. What is the next step?",
        "options": [
          {
            "en": "lab-simulasi-kasus-step-2-option-1",
            "label": "Stay silent",
            "consequence": "The news keeps circulating without correction."
          },
          {
            "id": "lab-simulasi-kasus-step-2-option-2",
            "label": "Write: \"There is no official announcement yet, let's wait\"",
            "consequence": "Friends delay spreading it."
          },
          {
            "en": "lab-simulasi-kasus-step-2-option-3",
            "label": "Tell your friend they are a liar",
            "consequence": "The mood heats up and the core issue is forgotten."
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
            "en": "lab-simulasi-kasus-step-3-option-1",
            "label": "Students who end up not coming",
            "consequence": "They may fall behind in lessons. Check before forwarding."
          },
          {
            "id": "lab-simulasi-kasus-step-3-option-2",
            "label": "Temanmu yang membagikan",
            "consequence": "Kepercayaan padanya bisa turun. Koreksi dengan sopan."
          },
          {
            "en": "lab-simulasi-kasus-step-3-option-2",
            "label": "Your friend who shared it",
            "consequence": "Trust in them may drop. Correct politely."
          },
          {
            "id": "lab-simulasi-kasus-step-3-option-3",
            "label": "Sekolah dan orang tua",
            "consequence": "Mereka harus meluruskan kebingungan. Sumber resmi penting."
          },
          {
            "en": "lab-simulasi-kasus-step-3-option-3",
            "label": "The school and parents",
            "consequence": "They have to clear up the confusion. Official sources matter."
          }
        ]
      },
      {
        "en": "lab-simulasi-kasus-step-3",
        "type": "b",
        "title": "Reflection: who is most affected if the news is wrong?",
        "options": [
          {
            "en": "lab-simulasi-kasus-step-3-option-1",
            "label": "Students who end up not coming",
            "consequence": "They may fall behind in lessons. Check before forwarding."
          },
          {
            "id": "lab-simulasi-kasus-step-3-option-2",
            "label": "Your friend who shared it",
            "consequence": "Trust in them may drop. Correct politely."
          },
          {
            "en": "lab-simulasi-kasus-step-3-option-3",
            "label": "The school and parents",
            "consequence": "They have to clear up the confusion. Official sources matter."
          }
        ]
      }
    ]
  },
  {
    "en": "lab-simulasi-kasus",
    "title": "Case Simulation",
    "building": "rumah",
    "description": "Make decisions and see the consequences",
    "plus": true,
    "steps": [
      {
        "en": "lab-simulasi-kasus-step-1",
        "type": "b",
        "title": "Your friend shares \"School is closed tomorrow\" to the class group without a source.",
        "options": [
          {
            "en": "lab-simulasi-kasus-step-1-option-1",
            "label": "Forward to other groups",
            "consequence": "The news spreads. Some friends plan not to come."
          },
          {
            "en": "lab-simulasi-kasus-step-1-option-2",
            "label": "Ask for the original source",
            "consequence": "Your friend says they got it from someone else's status."
          },
          {
            "en": "lab-simulasi-kasus-step-1-option-3",
            "label": "Check the school announcement",
            "consequence": "There is no holiday announcement at all yet."
          }
        ]
      },
      {
        "id": "lab-simulasi-kasus-step-2",
        "type": "b",
        "title": "The group is getting busy. What is the next step?",
        "options": [
          {
            "id": "lab-simulasi-kasus-step-2-option-1",
            "label": "Stay silent",
            "consequence": "The news keeps circulating without correction."
          },
          {
            "id": "lab-simulasi-kasus-step-2-option-2",
            "label": "Write: \"There is no official announcement yet, let's wait\"",
            "consequence": "Friends delay spreading it."
          },
          {
            "id": "lab-simulasi-kasus-step-2-option-3",
            "label": "Tell your friend they are a liar",
            "consequence": "The mood heats up and the core issue is forgotten."
          }
        ]
      },
      {
        "id": "lab-simulasi-kasus-step-3",
        "type": "b",
        "title": "Reflection: who is most affected if the news is wrong?",
        "options": [
          {
            "id": "lab-simulasi-kasus-step-3-option-1",
            "label": "Students who end up not coming",
            "consequence": "They may fall behind in lessons. Check before forwarding."
          },
          {
            "id": "lab-simulasi-kasus-step-3-option-2",
            "label": "Your friend who shared it",
            "consequence": "Trust in them may drop. Correct politely."
          },
          {
            "id": "lab-simulasi-kasus-step-3-option-3",
            "label": "The school and parents",
            "consequence": "They have to clear up the confusion. Official sources matter."
          }
        ]
      }
    ]
  }
];

export const LAB_MATERIALS: Record<string, BilingualDataSource<LabMaterialPage[]>> = {
  "lab-misi-detektif": [
    {
      "id": "lab-misi-detektif-material-1",
      "title": "Cara menyelidiki",
      "body": "Pisahkan apa yang diklaim, apa yang sudah diketahui, dan apa yang belum."
    },
    {
      "en": "lab-misi-detektif-material-1",
      "title": "How to investigate",
      "body": "Separate what is claimed, what is already known, and what is not yet known."
    },
    {
      "id": "lab-misi-detektif-material-2",
      "title": "Simpulkan secukupnya",
      "body": "\"Belum cukup bukti\" adalah kesimpulan yang sah."
    },
    {
      "en": "lab-misi-detektif-material-2",
      "title": "Conclude only as far as the evidence allows",
      "body": "\"Not enough evidence\" is a valid conclusion."
    }
  ],
  "lab-bedah-informasi": [
    {
      "id": "lab-bedah-informasi-material-1",
      "title": "Baca berlapis",
      "body": "Baca utuh dulu, lalu periksa tiap kalimat."
    },
    {
      "en": "lab-bedah-informasi-material-1",
      "title": "Read in layers",
      "body": "Read the whole text first, then check each sentence."
    },
    {
      "id": "lab-bedah-informasi-material-2",
      "title": "Tiga jenis",
      "body": "Klaim faktual bisa diuji. Opini adalah penilaian. Asumsi dianggap benar tanpa disebut buktinya."
    },
    {
      "en": "lab-bedah-informasi-material-2",
      "title": "Three types",
      "body": "A factual claim can be tested. An opinion is a judgment. An assumption is treated as true without its evidence being stated."
    }
  ],
  "lab-periksa-sumber": [
    {
      "id": "lab-periksa-sumber-material-1",
      "title": "Empat pertanyaan",
      "body": "Siapa pembuatnya, kapan, dari mana datanya, dan apa kepentingannya?"
    },
    {
      "en": "lab-periksa-sumber-material-1",
      "title": "Four questions",
      "body": "Who made it, when, where does the data come from, and what is their interest?"
    }
  ],
  "lab-uji-bukti": [
    {
      "id": "lab-uji-bukti-material-1",
      "title": "Kekuatan bukti",
      "body": "Bukti bisa mendukung, membantah, tidak relevan, atau belum cukup."
    },
    {
      "en": "lab-uji-bukti-material-1",
      "title": "Strength of evidence",
      "body": "Evidence can support, contradict, be irrelevant, or be insufficient."
    },
    {
      "id": "lab-uji-bukti-material-2",
      "title": "Sebab-akibat",
      "body": "Dua hal yang naik bersamaan belum tentu saling menyebabkan."
    },
    {
      "en": "lab-uji-bukti-material-2",
      "title": "Cause and effect",
      "body": "Two things that rise together are not necessarily causing each other."
    }
  ],
  "lab-susun-argumen": [
    {
      "id": "lab-susun-argumen-material-1",
      "title": "Bangunan argumen",
      "body": "Alasan menjadi dasar, bukti menguatkan, hubungan menyambung, kesimpulan di puncak."
    },
    {
      "en": "lab-susun-argumen-material-1",
      "title": "Structure of an argument",
      "body": "The reason is the foundation, evidence strengthens it, the connection links them, and the conclusion is at the top."
    }
  ],
  "lab-simulasi-kasus": [
    {
      "id": "lab-simulasi-kasus-material-1",
      "title": "Sebelum memilih",
      "body": "Pikirkan siapa yang terdampak dan apa yang bisa kamu cek dalam satu menit."
    },
    {
      "en": "lab-simulasi-kasus-material-1",
      "title": "Before choosing",
      "body": "Think about who is affected and what you can check in one minute."
    }
  ]
};