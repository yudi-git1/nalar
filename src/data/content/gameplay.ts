import type { GameplayLevelData } from '../types';

export const BAB1_GAMEPLAY: GameplayLevelData[] = [
  {
    "number": 1,
    "title": "Kenalan dengan klaim",
    "reading": "Klaim adalah pernyataan yang diajukan sebagai benar. Kita bisa memeriksa apakah klaim didukung bukti, tetapi bentuk kalimatnya saja belum membuktikan kebenaran. Pertanyaan meminta jawaban; perintah atau ajakan meminta tindakan. Pisahkan ketiganya sebelum menilai sebuah pesan.",
    "source": "UNESCO (2018), Journalism, 'Fake News' & Disinformation, Modul 5: Fact-checking 101",
    "questions": [
      {
        "id": "b1l1-q1",
        "type": "guess",
        "prompt": "“Semua orang bilang begitu, jadi pasti benar.” Setuju?",
        "options": [
          "Belum tentu",
          "Setuju"
        ],
        "answer": 0,
        "explanation": "Banyak orang mengulang pesan bukan bukti bahwa isinya benar.",
        "example": true
      },
      {
        "id": "b1l1-q2",
        "type": "choice",
        "prompt": "Mana yang menyatakan klaim?",
        "options": [
          "Kapan bus tiba?",
          "Bus kota tiba pukul 07.00.",
          "Tolong antre di belakang."
        ],
        "answer": 1,
        "explanation": "Kalimat kedua menyatakan sesuatu yang bisa diperiksa.",
        "memory": false,
        "example": false
      },
      {
        "id": "b1l1-q3",
        "type": "connect",
        "prompt": "Sambungkan kalimat dengan bentuknya.",
        "pairs": [
          {
            "left": "Toko buka pukul 09.00.",
            "right": "Klaim"
          },
          {
            "left": "Apakah toko sudah buka?",
            "right": "Pertanyaan"
          },
          {
            "left": "Silakan masuk.",
            "right": "Perintah"
          }
        ],
        "explanation": "Klaim menyatakan sesuatu; pertanyaan dan perintah punya fungsi berbeda.",
        "memory": false
      },
      {
        "id": "b1l1-q4",
        "type": "choice",
        "prompt": "Apa yang bisa dilakukan terhadap klaim “perpustakaan tutup hari ini”?",
        "options": [
          "Memeriksa pengumuman perpustakaan",
          "Menilainya dari banyaknya emoji",
          "Menganggapnya benar karena terdengar wajar"
        ],
        "answer": 0,
        "explanation": "Jadwal dapat dicocokkan dengan pengumuman atau ditanyakan ke perpustakaan.",
        "memory": true,
        "example": false
      },
      {
        "id": "b1l1-q5",
        "type": "multi",
        "prompt": "Tandai semua kalimat yang berupa klaim.",
        "options": [
          "Lapangan sekolah panjangnya 40 meter.",
          "Siapa yang menjaga gerbang?",
          "Kantin tutup setelah bel pulang.",
          "Ayo belajar bersama."
        ],
        "answers": [
          0,
          2
        ],
        "explanation": "Kalimat pertama dan ketiga menyatakan hal yang dapat diperiksa.",
        "memory": false,
        "activity": "read-mark"
      },
      {
        "id": "b1l1-q6",
        "type": "choice",
        "prompt": "Kalimat “Wah, ramai sekali!” paling tepat disebut apa?",
        "options": [
          "Pernyataan pengamatan atau penilaian, perlu konteks",
          "Bukti pasti bahwa acara berhasil",
          "Perintah kepada pembaca"
        ],
        "answer": 0,
        "explanation": "Kata “ramai” perlu ukuran atau konteks sebelum dipakai sebagai bukti.",
        "memory": false,
        "example": false
      },
      {
        "id": "b1l1-q7",
        "type": "order",
        "prompt": "Susun langkah awal saat menerima klaim baru.",
        "items": [
          "Tentukan pernyataan yang diklaim",
          "Cari hal yang dapat diperiksa",
          "Pilih bukti atau sumber yang sesuai"
        ],
        "sequence": [
          0,
          1,
          2
        ],
        "explanation": "Pahami dulu isi klaimnya, lalu tentukan cara pengecekannya."
      },
      {
        "id": "b1l1-q8",
        "type": "group",
        "prompt": "Kelompokkan bentuk kalimat.",
        "groups": [
          "Klaim",
          "Bukan klaim"
        ],
        "items": [
          {
            "text": "Taman dibuka pukul 06.00.",
            "group": 0
          },
          {
            "text": "Kapan taman dibuka?",
            "group": 1
          },
          {
            "text": "Tolong jaga kebersihan.",
            "group": 1
          },
          {
            "text": "Jembatan itu sedang diperbaiki.",
            "group": 0
          }
        ],
        "explanation": "Klaim menyatakan keadaan yang bisa benar atau salah.",
        "memory": false
      },
      {
        "id": "b1l1-q9",
        "type": "choice",
        "prompt": "Ingat lagi: apakah pertanyaan “Siapa yang mengirim pesan?” merupakan klaim?",
        "options": [
          "Bukan, itu meminta informasi",
          "Ya, karena membahas pesan"
        ],
        "answer": 0,
        "explanation": "Pertanyaan tidak menyatakan jawaban tertentu sebagai benar.",
        "memory": true,
        "example": false
      },
      {
        "id": "b1l1-q10",
        "type": "choice",
        "prompt": "Seseorang menulis “Pintu aula terkunci.” Apa langkah yang masuk akal?",
        "options": [
          "Cek langsung atau tanyakan petugas aula",
          "Sebarkan tanpa memeriksa",
          "Simpulkan dari jumlah suka"
        ],
        "answer": 0,
        "explanation": "Pintu dan keterangannya bisa diperiksa langsung.",
        "memory": false,
        "example": false
      }
    ]
  },
  {
    "number": 2,
    "title": "Fakta atau opini?",
    "reading": "Klaim faktual dapat diperiksa dengan pengamatan, dokumen, atau data yang sesuai. Opini menyampaikan selera dan penilaian seperti “bagus” atau “membosankan”; orang dapat berbeda pendapat tentangnya. Kalimat faktual tetap perlu dicek—bukan berarti otomatis benar. Perhatikan apakah ada ukuran yang jelas dan dapat dicocokkan.",
    "source": "UNESCO (2018), Journalism, 'Fake News' & Disinformation, Modul 5: Fact-checking 101",
    "questions": [
      {
        "id": "b1l2-q1",
        "type": "guess",
        "prompt": "“Novel itu paling seru.” Fakta atau opini?",
        "options": [
          "Opini",
          "Fakta"
        ],
        "answer": 0,
        "explanation": "“Paling seru” adalah penilaian pembaca.",
        "example": true
      },
      {
        "id": "b1l2-q2",
        "type": "choice",
        "prompt": "Pernyataan mana yang lebih mudah diverifikasi?",
        "options": [
          "Gedung itu memiliki 4 lantai.",
          "Gedung itu terlihat paling nyaman.",
          "Gedung itu suasananya sempurna."
        ],
        "answer": 0,
        "explanation": "Jumlah lantai bisa diamati atau dicocokkan dengan data bangunan.",
        "memory": false,
        "example": false
      },
      {
        "id": "b1l2-q3",
        "type": "group",
        "prompt": "Kelompokkan fakta yang bisa dicek dan opini.",
        "groups": [
          "Bisa dicek",
          "Opini"
        ],
        "items": [
          {
            "text": "Pameran dibuka hari Selasa.",
            "group": 0
          },
          {
            "text": "Pameran itu membosankan.",
            "group": 1
          },
          {
            "text": "Ada 12 karya di ruang utama.",
            "group": 0
          },
          {
            "text": "Warna ruangannya paling indah.",
            "group": 1
          }
        ],
        "explanation": "Jadwal dan jumlah dapat dicek; membosankan dan paling indah adalah penilaian.",
        "memory": false
      },
      {
        "id": "b1l2-q4",
        "type": "choice",
        "prompt": "“Ruang kelas terlalu panas.” Informasi apa yang membantu mengujinya?",
        "options": [
          "Catatan suhu dengan waktu dan lokasi",
          "Jumlah komentar yang setuju",
          "Warna tirai kelas"
        ],
        "answer": 0,
        "explanation": "Suhu terukur memberi ukuran; “terlalu” tetap penilaian yang perlu kriteria.",
        "memory": false,
        "example": false
      },
      {
        "id": "b1l2-q5",
        "type": "multi",
        "prompt": "Tandai semua pernyataan yang memuat opini.",
        "options": [
          "Menurutku jalur itu paling aman.",
          "Kegiatan dimulai pukul 10.00.",
          "Makanan kantin ini terasa enak.",
          "Daftar hadir berisi 28 nama."
        ],
        "answers": [
          0,
          2
        ],
        "explanation": "“Paling aman” dan “terasa enak” adalah penilaian, bukan ukuran yang disebutkan.",
        "memory": false
      },
      {
        "id": "b1l2-q6",
        "type": "connect",
        "prompt": "Sambungkan pernyataan dengan cara menilainya.",
        "pairs": [
          {
            "left": "Jumlah peserta",
            "right": "Hitung daftar hadir"
          },
          {
            "left": "Rasa makanan",
            "right": "Selera tiap orang"
          },
          {
            "left": "Waktu mulai",
            "right": "Cocokkan jadwal"
          }
        ],
        "explanation": "Pilih metode yang cocok dengan jenis pernyataan.",
        "memory": false
      },
      {
        "id": "b1l2-q7",
        "type": "choice",
        "prompt": "Apakah angka di dalam kalimat otomatis membuatnya fakta benar?",
        "options": [
          "Tidak, sumber dan cara mengukurnya tetap perlu dicek",
          "Ya, angka selalu akurat"
        ],
        "answer": 0,
        "explanation": "Angka bisa salah, tidak lengkap, atau tidak punya sumber.",
        "memory": true,
        "example": false
      },
      {
        "id": "b1l2-q8",
        "type": "order",
        "prompt": "Urutkan cara memeriksa klaim jumlah pengunjung.",
        "items": [
          "Temukan angka dan periode yang dimaksud",
          "Cari catatan atau sumber penghitungannya",
          "Bandingkan dengan klaim yang ditulis"
        ],
        "sequence": [
          0,
          1,
          2
        ],
        "explanation": "Periksa apa yang dihitung dan sumber datanya sebelum membandingkan."
      },
      {
        "id": "b1l2-q9",
        "type": "choice",
        "prompt": "Mana contoh opini yang ditandai jelas?",
        "options": [
          "Menurut saya, taman itu paling menarik.",
          "Taman dibuka pukul 06.00.",
          "Papan taman memiliki 3 warna."
        ],
        "answer": 0,
        "explanation": "Frasa “menurut saya” menyatakan sudut pandang pribadi.",
        "memory": false,
        "example": false
      },
      {
        "id": "b1l2-q10",
        "type": "choice",
        "prompt": "Ingat lagi: satu kalimat bisa memuat fakta dan opini sekaligus?",
        "options": [
          "Bisa; pisahkan tiap bagiannya",
          "Tidak, semua kalimat hanya punya satu jenis"
        ],
        "answer": 0,
        "explanation": "Contoh: “Toko buka pukul 8” (fakta) dan “terlalu pagi” (opini).",
        "memory": true,
        "example": false
      }
    ]
  },
  {
    "number": 3,
    "title": "Bagaimana cara mengeceknya?",
    "reading": "Mulailah dengan mengubah klaim menjadi pertanyaan yang bisa dijawab. Cari sumber yang dekat dengan peristiwa atau berwenang pada topiknya, lalu periksa apa bukti yang benar-benar ditunjukkan. Satu sumber dapat keliru atau punya keterbatasan; catat tanggal, metode, dan asal datanya sebelum menyimpulkan.",
    "source": "UNESCO (2018), Journalism, 'Fake News' & Disinformation, Modul 5: Fact-checking 101",
    "questions": [
      {
        "id": "b1l3-q1",
        "type": "guess",
        "prompt": "Klaim: “Latihan dimulai pukul 15.00.” Sumber awal yang paling sesuai?",
        "options": [
          "Pengumuman panitia latihan",
          "Komentar akun yang tidak dikenal"
        ],
        "answer": 0,
        "explanation": "Panitia atau pengumuman resmi paling dekat dengan jadwal kegiatan.",
        "example": true
      },
      {
        "id": "b1l3-q2",
        "type": "choice",
        "prompt": "Pesan menyebut jalan ditutup besok. Apa yang sebaiknya dicari?",
        "options": [
          "Pemberitahuan dari pengelola jalan atau pemerintah setempat",
          "Pesan lain yang hanya mengulang klaim",
          "Jumlah orang yang membagikan"
        ],
        "answer": 0,
        "explanation": "Pihak yang mengelola jalan dapat memberi informasi penutupan.",
        "memory": false,
        "example": false
      },
      {
        "id": "b1l3-q3",
        "type": "order",
        "prompt": "Susun proses pengecekan klaim jadwal.",
        "items": [
          "Tulis klaim persis seperti yang diterima",
          "Temukan kanal sumber jadwal",
          "Cocokkan tanggal dan rincian"
        ],
        "sequence": [
          0,
          1,
          2
        ],
        "explanation": "Rincian yang cocok menghindari salah membaca jadwal."
      },
      {
        "id": "b1l3-q4",
        "type": "connect",
        "prompt": "Pasangkan klaim dengan sumber yang cocok.",
        "pairs": [
          {
            "left": "Isi peraturan",
            "right": "Naskah peraturan resmi"
          },
          {
            "left": "Waktu kereta",
            "right": "Jadwal operator"
          },
          {
            "left": "Hasil pertandingan",
            "right": "Catatan penyelenggara"
          }
        ],
        "explanation": "Sumber yang tepat bergantung pada hal yang diperiksa.",
        "memory": false
      },
      {
        "id": "b1l3-q5",
        "type": "multi",
        "prompt": "Pilih langkah yang membantu memeriksa foto tanpa tanggal.",
        "options": [
          "Cari unggahan lebih awal",
          "Bandingkan ciri lokasi",
          "Anggap benar karena fotonya tajam",
          "Telusuri keterangan dari pengunggah"
        ],
        "answers": [
          0,
          1,
          3
        ],
        "explanation": "Asal, waktu, dan lokasi foto perlu ditelusuri; kualitas gambar bukan bukti keaslian.",
        "memory": false
      },
      {
        "id": "b1l3-q6",
        "type": "choice",
        "prompt": "Sebuah tangkapan layar menampilkan pengumuman. Langkah yang berguna?",
        "options": [
          "Cari pengumuman yang sama di kanal aslinya",
          "Percaya karena memakai logo",
          "Sebarkan sebelum tautannya hilang"
        ],
        "answer": 0,
        "explanation": "Logo dan tangkapan layar mudah disalin; cari sumber aslinya.",
        "memory": true,
        "example": false
      },
      {
        "id": "b1l3-q7",
        "type": "group",
        "prompt": "Pilih sumber langsung atau kabar berantai.",
        "groups": [
          "Lebih langsung",
          "Berantai / belum jelas"
        ],
        "items": [
          {
            "text": "Jadwal pada situs operator",
            "group": 0
          },
          {
            "text": "Teman mendengar dari teman",
            "group": 1
          },
          {
            "text": "Pengumuman sekolah bertanggal",
            "group": 0
          },
          {
            "text": "Tangkapan layar tanpa tautan",
            "group": 1
          }
        ],
        "explanation": "Sumber yang dapat dibuka dan diperiksa lebih dekat ke informasi asal.",
        "memory": false
      },
      {
        "id": "b1l3-q8",
        "type": "choice",
        "prompt": "Ingat lagi: mengapa tanggal penting saat memeriksa kabar?",
        "options": [
          "Informasi bisa berubah dan kabar lama bisa dibagikan ulang",
          "Tanggal membuat semua kabar benar"
        ],
        "answer": 0,
        "explanation": "Tanggal memberi konteks kapan informasi berlaku.",
        "memory": true,
        "example": false
      },
      {
        "id": "b1l3-q9",
        "type": "choice",
        "prompt": "Dua unggahan memakai kata-kata yang sama. Apakah itu dua konfirmasi independen?",
        "options": [
          "Belum tentu; keduanya mungkin menyalin sumber yang sama",
          "Pasti, karena akun berbeda"
        ],
        "answer": 0,
        "explanation": "Periksa apakah sumbernya benar-benar berbeda.",
        "memory": false,
        "example": false
      },
      {
        "id": "b1l3-q10",
        "type": "choice",
        "prompt": "Sumber resmi belum ditemukan. Kesimpulan paling jujur?",
        "options": [
          "Belum dapat dikonfirmasi",
          "Klaim pasti benar",
          "Klaim pasti bohong"
        ],
        "answer": 0,
        "explanation": "Ketiadaan sumber yang ditemukan belum membuktikan klaim benar atau salah.",
        "memory": false,
        "example": false
      }
    ]
  },
  {
    "number": 4,
    "title": "Bisa dicek bukan berarti benar",
    "reading": "Suatu pernyataan dapat diuji tetapi hasil pemeriksaannya belum diketahui. Bukti yang relevan dapat mendukung atau membantah klaim; bukti yang kurang tidak memberi jawaban pasti. “Belum cukup bukti” adalah kesimpulan yang berguna ketika data belum tersedia, saling bertentangan, atau tidak menjawab pertanyaan.",
    "source": "UNESCO (2018), Journalism, 'Fake News' & Disinformation, Modul 5: Fact-checking 101",
    "questions": [
      {
        "id": "b1l4-q1",
        "type": "guess",
        "prompt": "“Jumlah peserta acara mencapai 500.” Apakah ini pasti benar karena ada angka?",
        "options": [
          "Tidak, angka dan sumbernya perlu diperiksa",
          "Ya, angka selalu bukti"
        ],
        "answer": 0,
        "explanation": "Angka hanya klaim sampai cara hitung dan sumbernya diperiksa.",
        "example": true
      },
      {
        "id": "b1l4-q2",
        "type": "choice",
        "prompt": "Data yang ada belum memastikan klaim taman dibuka kembali. Kesimpulan?",
        "options": [
          "Belum cukup bukti",
          "Pasti dibuka",
          "Pasti tidak dibuka"
        ],
        "answer": 0,
        "explanation": "Kesimpulan harus sesuai dengan bukti yang tersedia.",
        "memory": false,
        "example": false
      },
      {
        "id": "b1l4-q3",
        "type": "connect",
        "prompt": "Sambungkan hasil pemeriksaan dengan arti.",
        "pairs": [
          {
            "left": "Bukti mendukung",
            "right": "Ada dukungan untuk klaim"
          },
          {
            "left": "Bukti membantah",
            "right": "Ada bukti yang tidak cocok"
          },
          {
            "left": "Belum cukup bukti",
            "right": "Belum bisa dipastikan"
          }
        ],
        "explanation": "Hasil pemeriksaan berbeda dari dugaan awal; gunakan istilah yang sesuai.",
        "memory": false
      },
      {
        "id": "b1l4-q4",
        "type": "multi",
        "prompt": "Pilih keadaan yang layak disebut “belum cukup bukti”.",
        "options": [
          "Data penting belum tersedia",
          "Sumber saling bertentangan dan belum ditelusuri",
          "Satu dokumen langsung sudah cocok lengkap",
          "Angka tidak menyebut periode"
        ],
        "answers": [
          0,
          1,
          3
        ],
        "explanation": "Kekosongan data, pertentangan, atau angka tanpa periode membatasi kesimpulan.",
        "memory": false
      },
      {
        "id": "b1l4-q5",
        "type": "choice",
        "prompt": "Klaim “semua tanaman tumbuh lebih cepat” didukung foto satu pot. Apa batas bukti itu?",
        "options": [
          "Satu pot belum mewakili semua tanaman",
          "Foto selalu salah",
          "Tidak ada yang bisa diperiksa"
        ],
        "answer": 0,
        "explanation": "Contoh tunggal tidak cukup untuk menyimpulkan tentang semua tanaman.",
        "memory": true,
        "example": false
      },
      {
        "id": "b1l4-q6",
        "type": "order",
        "prompt": "Urutkan cara menyimpulkan dari data terbatas.",
        "items": [
          "Catat apa yang ditunjukkan bukti",
          "Catat apa yang belum diketahui",
          "Gunakan kesimpulan sementara yang terbatas"
        ],
        "sequence": [
          0,
          1,
          2
        ],
        "explanation": "Pernyataan batas membuat kesimpulan tidak melampaui bukti."
      },
      {
        "id": "b1l4-q7",
        "type": "group",
        "prompt": "Kelompokkan pernyataan hasil pengecekan.",
        "groups": [
          "Kesimpulan terbatas",
          "Klaim berlebihan"
        ],
        "items": [
          {
            "text": "Dua catatan mendukung kejadian di lokasi itu.",
            "group": 0
          },
          {
            "text": "Satu saksi membuktikan semua kejadian serupa.",
            "group": 1
          },
          {
            "text": "Waktu kejadian belum dapat dipastikan.",
            "group": 0
          },
          {
            "text": "Tidak ada data berarti kejadian mustahil.",
            "group": 1
          }
        ],
        "explanation": "Kesimpulan yang baik menyebut batas data, bukan mengubah kekosongan menjadi kepastian.",
        "memory": false
      },
      {
        "id": "b1l4-q8",
        "type": "choice",
        "prompt": "Ingat lagi: apakah “belum terbukti” sama artinya dengan “pasti salah”?",
        "options": [
          "Tidak, itu berarti bukti yang ada belum cukup",
          "Ya, maknanya selalu sama"
        ],
        "answer": 0,
        "explanation": "Status bukti yang belum cukup tidak otomatis membantah klaim.",
        "memory": true,
        "example": false
      },
      {
        "id": "b1l4-q9",
        "type": "choice",
        "prompt": "Hasil awal berbeda dari laporan lain. Langkah tepat?",
        "options": [
          "Periksa metode dan periode keduanya",
          "Pilih yang paling sering dibagikan",
          "Sembunyikan hasil yang berbeda"
        ],
        "answer": 0,
        "explanation": "Perbedaan dapat muncul dari cara ukur atau waktu yang berlainan.",
        "memory": false,
        "example": false
      },
      {
        "id": "b1l4-q10",
        "type": "choice",
        "prompt": "Kalimat mana yang paling hati-hati?",
        "options": [
          "Data yang tersedia belum cukup untuk memastikan penyebabnya.",
          "Data ini membuktikan semua hal.",
          "Penyebabnya sudah jelas tanpa perlu dicek."
        ],
        "answer": 0,
        "explanation": "Kalimat pertama menyatakan batas bukti secara langsung.",
        "memory": false,
        "example": false
      }
    ]
  },
  {
    "number": 5,
    "title": "Opini yang menyamar",
    "reading": "Ungkapan seperti “semua orang tahu”, “jelas terbukti”, atau “yang terbaik” dapat membuat penilaian terdengar seperti fakta. Kata-kata yang meyakinkan bukan pengganti data. Tanyakan siapa yang mengukur, apa ukuran yang dipakai, dan apakah sumbernya dapat diperiksa secara mandiri.",
    "source": "UNESCO (2018), Journalism, 'Fake News' & Disinformation, Modul 5: Fact-checking 101",
    "questions": [
      {
        "id": "b1l5-q1",
        "type": "guess",
        "prompt": "“Semua orang setuju acara itu gagal.” Apa yang perlu ditanyakan?",
        "options": [
          "Siapa yang ditanya dan bagaimana “gagal” diukur?",
          "Berapa banyak tanda serunya?"
        ],
        "answer": 0,
        "explanation": "Klaim tentang semua orang dan kata “gagal” perlu data serta ukuran.",
        "example": true
      },
      {
        "id": "b1l5-q2",
        "type": "choice",
        "prompt": "Pernyataan mana memakai penilaian tanpa ukuran?",
        "options": [
          "Jelas, desain ini paling bagus.",
          "Desain ini dipublikasikan Selasa.",
          "Berkas desain berukuran 4 MB."
        ],
        "answer": 0,
        "explanation": "“Paling bagus” perlu kriteria dan pendapat siapa yang dinilai.",
        "memory": false,
        "example": false
      },
      {
        "id": "b1l5-q3",
        "type": "multi",
        "prompt": "Tandai frasa yang terdengar pasti tetapi belum menunjukkan bukti.",
        "options": [
          "Semua orang tahu",
          "Data di laporan halaman 3",
          "Terbukti paling hebat",
          "Tak diragukan lagi"
        ],
        "answers": [
          0,
          2,
          3
        ],
        "explanation": "Frasa itu menambah kesan yakin, bukan rincian bukti yang dapat dicek.",
        "memory": false
      },
      {
        "id": "b1l5-q4",
        "type": "connect",
        "prompt": "Sambungkan kata penilaian dengan pertanyaan pemeriksaan.",
        "pairs": [
          {
            "left": "Paling aman",
            "right": "Ukuran risiko apa?"
          },
          {
            "left": "Semua suka",
            "right": "Siapa yang disurvei?"
          },
          {
            "left": "Terbukti ampuh",
            "right": "Bukti dan metodenya apa?"
          }
        ],
        "explanation": "Minta ukuran dan metode yang mendasari kata-kata kuat.",
        "memory": false
      },
      {
        "id": "b1l5-q5",
        "type": "choice",
        "prompt": "Iklan menyebut “produk nomor satu”. Bukti apa yang perlu dicari?",
        "options": [
          "Dasar pemeringkatan dan pihak yang membuatnya",
          "Warna kemasan",
          "Jumlah tanda seru"
        ],
        "answer": 0,
        "explanation": "Klaim peringkat perlu sumber, kriteria, dan waktu penilaian.",
        "memory": true,
        "example": false
      },
      {
        "id": "b1l5-q6",
        "type": "group",
        "prompt": "Pisahkan pengamatan dari penilaian.",
        "groups": [
          "Pengamatan terukur",
          "Penilaian"
        ],
        "items": [
          {
            "text": "Ada 18 kursi di ruangan.",
            "group": 0
          },
          {
            "text": "Ruangan ini membosankan.",
            "group": 1
          },
          {
            "text": "Lampu menyala pukul 19.00.",
            "group": 0
          },
          {
            "text": "Cahayanya terlalu silau.",
            "group": 1
          }
        ],
        "explanation": "Jumlah dan waktu dapat diamati; membosankan dan terlalu silau adalah penilaian.",
        "memory": false
      },
      {
        "id": "b1l5-q7",
        "type": "choice",
        "prompt": "Bagaimana mengubah “tempat ini paling nyaman” menjadi klaim yang bisa diuji?",
        "options": [
          "Tentukan ukuran, misalnya suhu atau tingkat kebisingan",
          "Tambahkan kata “pasti”",
          "Tanyakan berapa kali dibagikan"
        ],
        "answer": 0,
        "explanation": "Ukuran yang jelas memungkinkan pemeriksaan yang lebih terarah.",
        "memory": false,
        "example": false
      },
      {
        "id": "b1l5-q8",
        "type": "order",
        "prompt": "Susun pertanyaan untuk menilai klaim “paling populer”.",
        "items": [
          "Tentukan arti “populer”",
          "Cari data dan periode yang dipakai",
          "Bandingkan kelompok yang sama"
        ],
        "sequence": [
          0,
          1,
          2
        ],
        "explanation": "Kriteria dan periode perlu jelas sebelum angka dibandingkan."
      },
      {
        "id": "b1l5-q9",
        "type": "choice",
        "prompt": "Ingat lagi: apakah kata “terbukti” sendiri menunjukkan bukti?",
        "options": [
          "Tidak, tanyakan siapa membuktikan dan dengan data apa",
          "Ya, kata itu sudah cukup"
        ],
        "answer": 0,
        "explanation": "Kata tersebut perlu didukung sumber atau metode nyata.",
        "memory": true,
        "example": false
      },
      {
        "id": "b1l5-q10",
        "type": "choice",
        "prompt": "Balasan paling tepat pada opini yang disajikan sebagai fakta?",
        "options": [
          "“Ukuran atau sumber apa yang mendukung penilaian itu?”",
          "“Kamu pasti bohong.”",
          "“Semua pendapatmu salah.”"
        ],
        "answer": 0,
        "explanation": "Pertanyaan netral membantu mencari dasar klaim tanpa menyerang orang.",
        "memory": false,
        "example": false
      }
    ]
  },
  {
    "number": 6,
    "title": "Kalimat campuran dan alasan",
    "reading": "Satu kalimat dapat berisi fakta, tafsiran, dan opini sekaligus. Pisahkan tiap bagiannya, lalu cari alasan yang menghubungkan bukti dengan kesimpulan. Alasan yang baik relevan dan dapat diperiksa; suara paling keras atau kalimat paling emosional tidak otomatis membuat hubungan itu kuat.",
    "source": "UNESCO (2018), Journalism, 'Fake News' & Disinformation, Modul 5: Fact-checking 101",
    "questions": [
      {
        "id": "b1l6-q1",
        "type": "guess",
        "prompt": "“Kelas mulai pukul 07.00, terlalu pagi.” Bagian opininya?",
        "options": [
          "“terlalu pagi”",
          "“Kelas mulai pukul 07.00”"
        ],
        "answer": 0,
        "explanation": "Waktu mulai dapat dicek, sedangkan “terlalu pagi” adalah penilaian.",
        "example": true
      },
      {
        "id": "b1l6-q2",
        "type": "choice",
        "prompt": "Alasan mana mendukung usulan menambah lampu taman?",
        "options": [
          "Jalur dipakai malam dan beberapa titik kurang terang",
          "Lampu baru terlihat keren",
          "Semua orang suka warna lampunya"
        ],
        "answer": 0,
        "explanation": "Alasan pertama berkaitan langsung dengan kebutuhan penerangan.",
        "memory": false,
        "example": false
      },
      {
        "id": "b1l6-q3",
        "type": "connect",
        "prompt": "Sambungkan bagian argumen dengan perannya.",
        "pairs": [
          {
            "left": "Taman dipakai setelah gelap",
            "right": "Informasi pendukung"
          },
          {
            "left": "Tambahkan penerangan di jalur utama",
            "right": "Usulan"
          },
          {
            "left": "Jalur perlu aman dilalui",
            "right": "Alasan / tujuan"
          }
        ],
        "explanation": "Argumen menghubungkan informasi dan alasan dengan usulan.",
        "memory": false
      },
      {
        "id": "b1l6-q4",
        "type": "multi",
        "prompt": "Kalimat: “Antrean panjang, maka makanannya pasti enak.” Pilih semua yang tepat.",
        "options": [
          "Antrean panjang adalah pengamatan",
          "“Pasti enak” adalah kesimpulan yang belum terbukti",
          "Antrean membuktikan rasa makanan",
          "Perlu bukti lain tentang rasa"
        ],
        "answers": [
          0,
          1,
          3
        ],
        "explanation": "Panjang antrean tidak mengukur rasa makanan secara langsung.",
        "memory": false
      },
      {
        "id": "b1l6-q5",
        "type": "choice",
        "prompt": "Bukti terbaik untuk alasan “ruang perlu ventilasi” adalah...",
        "options": [
          "Catatan kondisi suhu dan aliran udara di ruang itu",
          "Komentar bahwa jendelanya cantik",
          "Jumlah unggahan tentang ruangan"
        ],
        "answer": 0,
        "explanation": "Kondisi ruang relevan terhadap kebutuhan ventilasi.",
        "memory": true,
        "example": false
      },
      {
        "id": "b1l6-q6",
        "type": "order",
        "prompt": "Rangkai argumen pendek yang bisa diperiksa.",
        "items": [
          "Sebutkan informasi yang diketahui",
          "Jelaskan kaitannya dengan usulan",
          "Buat kesimpulan secukupnya"
        ],
        "sequence": [
          0,
          1,
          2
        ],
        "explanation": "Kesimpulan mengikuti bukti lewat alasan yang relevan."
      },
      {
        "id": "b1l6-q7",
        "type": "group",
        "prompt": "Kelompokkan fakta dan penilaian dalam kalimat.",
        "groups": [
          "Bisa diperiksa",
          "Penilaian"
        ],
        "items": [
          {
            "text": "Bus tiba pukul 08.15.",
            "group": 0
          },
          {
            "text": "Bus itu sangat lambat.",
            "group": 1
          },
          {
            "text": "Perjalanan memakan 35 menit.",
            "group": 0
          },
          {
            "text": "Perjalanan itu melelahkan.",
            "group": 1
          }
        ],
        "explanation": "Waktu dapat dihitung; lambat dan melelahkan memerlukan konteks atau penilaian.",
        "memory": false
      },
      {
        "id": "b1l6-q8",
        "type": "choice",
        "prompt": "Ingat lagi: apakah bukti yang benar selalu relevan dengan kesimpulan?",
        "options": [
          "Tidak; bukti juga harus berkaitan dengan klaim",
          "Ya, semua data mendukung semua klaim"
        ],
        "answer": 0,
        "explanation": "Data yang benar tetapi tidak berkaitan tidak menguatkan kesimpulan.",
        "memory": true,
        "example": false
      },
      {
        "id": "b1l6-q9",
        "type": "choice",
        "prompt": "Argumen “program pasti berhasil karena pemimpinnya populer” lemah karena...",
        "options": [
          "Popularitas bukan bukti keberhasilan program",
          "Popularitas tidak pernah dapat diukur",
          "Pemimpin tidak boleh dikenal"
        ],
        "answer": 0,
        "explanation": "Keberhasilan perlu ukuran hasil yang sesuai, bukan reputasi saja.",
        "memory": false,
        "example": false
      },
      {
        "id": "b1l6-q10",
        "type": "choice",
        "prompt": "Kesimpulan mana paling sepadan dengan bukti satu kelas?",
        "options": [
          "Pada kelas yang diamati, 6 siswa memakai bus.",
          "Semua siswa di kota memakai bus.",
          "Bus pasti moda terbaik."
        ],
        "answer": 0,
        "explanation": "Kesimpulan dibatasi pada kelompok yang benar-benar diamati.",
        "memory": false,
        "example": false
      }
    ]
  },
  {
    "number": 7,
    "title": "Bukti dan cerita",
    "reading": "Cerita pengalaman pribadi dapat menjadi petunjuk awal, tetapi satu kejadian biasanya belum cukup untuk menjelaskan sebab atau mewakili banyak orang. Kejadian dapat memiliki beberapa penjelasan. Catat apa yang diamati langsung, apa yang hanya didengar, lalu cari bukti tambahan yang relevan.",
    "source": "UNESCO (2018), Journalism, 'Fake News' & Disinformation, Modul 5: Fact-checking 101",
    "questions": [
      {
        "id": "b1l7-q1",
        "type": "choice",
        "prompt": "Percaya atau cek? Seseorang merasa pusing setelah naik wahana. Apa yang dapat disimpulkan?",
        "options": [
          "Perlu informasi lain sebelum menyimpulkan penyebab",
          "Wahana pasti membuat semua orang pusing"
        ],
        "answer": 0,
        "explanation": "Urutan kejadian belum membuktikan hubungan sebab-akibat.",
        "memory": false,
        "example": true,
        "chat": [
          {
            "speaker": "Rani",
            "text": "Adikku pusing setelah naik wahana itu."
          },
          {
            "speaker": "Bima",
            "text": "Berarti wahana itu pasti bikin semua orang pusing?"
          }
        ],
        "activity": "trust-check"
      },
      {
        "id": "b1l7-q2",
        "type": "choice",
        "prompt": "Mana contoh laporan langsung?",
        "options": [
          "Saya melihat papan pengumuman dipasang pagi ini.",
          "Teman saya dengar dari sepupunya.",
          "Ada pesan anonim yang bilang begitu."
        ],
        "answer": 0,
        "explanation": "Laporan langsung menyebut apa yang dialami oleh pembicara sendiri.",
        "memory": false,
        "example": false
      },
      {
        "id": "b1l7-q3",
        "type": "connect",
        "prompt": "Sambungkan jenis informasi dengan batasnya.",
        "pairs": [
          {
            "left": "Pengalaman satu orang",
            "right": "Belum mewakili semua orang"
          },
          {
            "left": "Kabar dari perantara",
            "right": "Asal perlu ditelusuri"
          },
          {
            "left": "Catatan bertanggal",
            "right": "Dapat dicocokkan waktunya"
          }
        ],
        "explanation": "Tiap bentuk informasi memberi petunjuk dengan batas yang berbeda.",
        "memory": false
      },
      {
        "id": "b1l7-q4",
        "type": "multi",
        "prompt": "Apa yang membantu menilai cerita tentang kejadian?",
        "options": [
          "Kapan dan di mana terjadi",
          "Apakah penutur melihatnya langsung",
          "Menganggap satu cerita berlaku untuk semua",
          "Mencari sumber lain yang independen"
        ],
        "answers": [
          0,
          1,
          3
        ],
        "explanation": "Waktu, kedekatan, dan konfirmasi independen menambah konteks.",
        "memory": false
      },
      {
        "id": "b1l7-q5",
        "type": "group",
        "prompt": "Kelompokkan sumber cerita.",
        "groups": [
          "Pengamatan langsung",
          "Dengar dari orang lain"
        ],
        "items": [
          {
            "text": "Saya membaca surat itu sendiri.",
            "group": 0
          },
          {
            "text": "Kata teman dari grup lain.",
            "group": 1
          },
          {
            "text": "Saya melihat keran diperbaiki.",
            "group": 0
          },
          {
            "text": "Katanya ada yang mengeluh.",
            "group": 1
          }
        ],
        "explanation": "Bedakan pengalaman langsung dari kabar yang berpindah melalui perantara.",
        "memory": true
      },
      {
        "id": "b1l7-q6",
        "type": "choice",
        "prompt": "Dua orang bercerita hal serupa. Apa pertanyaan lanjutan yang berguna?",
        "options": [
          "Apakah mereka mengamati kejadian yang sama atau berbagi sumber?",
          "Siapa yang lebih populer?",
          "Siapa yang berbicara lebih keras?"
        ],
        "answer": 0,
        "explanation": "Cerita serupa bisa berasal dari satu sumber yang sama.",
        "memory": false,
        "example": false
      },
      {
        "id": "b1l7-q7",
        "type": "order",
        "prompt": "Susun pemeriksaan cerita pengalaman.",
        "items": [
          "Catat kejadian dan waktu yang disebut",
          "Cari penjelasan lain yang mungkin",
          "Cocokkan dengan sumber atau data tambahan"
        ],
        "sequence": [
          0,
          1,
          2
        ],
        "explanation": "Pemeriksaan tidak berhenti pada urutan “sesudah itu”."
      },
      {
        "id": "b1l7-q8",
        "type": "choice",
        "prompt": "Ingat lagi: apakah “setelah” membuktikan “karena”?",
        "options": [
          "Tidak; urutan waktu saja belum menunjukkan sebab",
          "Ya, jika dua kejadian berdekatan"
        ],
        "answer": 0,
        "explanation": "Korelasi waktu belum membuktikan penyebab.",
        "memory": true,
        "example": false
      },
      {
        "id": "b1l7-q9",
        "type": "choice",
        "prompt": "Pesan menyebut seorang siswa terlambat setelah naik bus. Kesimpulan yang adil?",
        "options": [
          "Kita belum tahu penyebab keterlambatannya",
          "Bus selalu terlambat",
          "Siswa itu pasti berbohong"
        ],
        "answer": 0,
        "explanation": "Tanpa jadwal dan keterangan lain, penyebab belum diketahui.",
        "memory": false,
        "example": false
      },
      {
        "id": "b1l7-q10",
        "type": "choice",
        "prompt": "Apa cara memakai cerita pribadi secara bertanggung jawab?",
        "options": [
          "Sebut sebagai pengalaman itu dan jangan menggeneralisasi",
          "Ubah menjadi bukti pasti bagi semua",
          "Hapus rincian waktu dan tempat"
        ],
        "answer": 0,
        "explanation": "Label yang tepat menjaga batas cerita tetap jelas.",
        "memory": false,
        "example": false
      }
    ]
  },
  {
    "number": 8,
    "title": "Memilih sumber",
    "reading": "Sumber dapat dinilai dari kedekatannya dengan informasi, keahlian yang relevan, transparansi, tanggal, dan kepentingannya. Sumber resmi pun tetap perlu dibaca sesuai topiknya; logo atau banyak pengikut tidak menjamin semua unggahannya akurat. Periksa apa yang dijelaskan dan apakah pembaca dapat menelusurinya.",
    "source": "UNESCO (2018), Journalism, 'Fake News' & Disinformation, Modul 5: Fact-checking 101",
    "questions": [
      {
        "id": "b1l8-q1",
        "type": "guess",
        "prompt": "Untuk jadwal sekolah, sumber awal yang paling tepat?",
        "options": [
          "Kanal pengumuman sekolah",
          "Akun anonim yang baru membahasnya"
        ],
        "answer": 0,
        "explanation": "Sekolah adalah pihak yang menetapkan jadwalnya.",
        "example": true
      },
      {
        "id": "b1l8-q2",
        "type": "choice",
        "prompt": "Apa yang sebaiknya dicek pada sebuah sumber?",
        "options": [
          "Identitas, tanggal, metode, dan asal datanya",
          "Jumlah emoji saja",
          "Warna logo saja"
        ],
        "answer": 0,
        "explanation": "Rincian itu membantu menilai relevansi dan keterlacakan sumber.",
        "memory": false,
        "example": false
      },
      {
        "id": "b1l8-q3",
        "type": "group",
        "prompt": "Kelompokkan ciri sumber yang bisa diperiksa.",
        "groups": [
          "Membantu penilaian",
          "Belum cukup sebagai jaminan"
        ],
        "items": [
          {
            "text": "Menjelaskan cara mengumpulkan data",
            "group": 0
          },
          {
            "text": "Memiliki banyak pengikut",
            "group": 1
          },
          {
            "text": "Mencantumkan tanggal dan dokumen asal",
            "group": 0
          },
          {
            "text": "Memakai lambang yang tampak resmi",
            "group": 1
          }
        ],
        "explanation": "Transparansi dan dokumen membantu; popularitas dan tampilan saja tidak menjamin.",
        "memory": false
      },
      {
        "id": "b1l8-q4",
        "type": "connect",
        "prompt": "Pasangkan klaim dengan pemeriksa yang sesuai.",
        "pairs": [
          {
            "left": "Aturan layanan publik",
            "right": "Dokumen dari instansi terkait"
          },
          {
            "left": "Kandungan produk",
            "right": "Label dan keterangan produsen"
          },
          {
            "left": "Hasil survei",
            "right": "Laporan metode dan sampel"
          }
        ],
        "explanation": "Sumber perlu sesuai dengan topik klaim.",
        "memory": false
      },
      {
        "id": "b1l8-q5",
        "type": "multi",
        "prompt": "Tandai tanda transparansi pada sumber.",
        "options": [
          "Nama penulis dan tanggal",
          "Tautan menuju dokumen asal",
          "Metode pengumpulan data",
          "Pernyataan “percaya saja”"
        ],
        "answers": [
          0,
          1,
          2
        ],
        "explanation": "Rincian yang dapat dilacak memungkinkan pemeriksaan lebih lanjut.",
        "memory": false
      },
      {
        "id": "b1l8-q6",
        "type": "choice",
        "prompt": "Akun ahli membahas topik di luar bidangnya. Apa sikap terbaik?",
        "options": [
          "Cari keahlian yang sesuai dan sumber tambahan",
          "Anggap semua pernyataannya benar",
          "Abaikan semua informasi dari akun itu"
        ],
        "answer": 0,
        "explanation": "Keahlian perlu relevan dengan klaim yang dibahas.",
        "memory": true,
        "example": false
      },
      {
        "id": "b1l8-q7",
        "type": "order",
        "prompt": "Urutkan pemeriksaan sederhana terhadap sumber.",
        "items": [
          "Cari siapa pengelolanya",
          "Lihat tanggal dan dokumen yang dirujuk",
          "Bandingkan dengan sumber independen"
        ],
        "sequence": [
          0,
          1,
          2
        ],
        "explanation": "Identitas, rujukan, lalu pembanding memberi gambaran yang lebih kuat."
      },
      {
        "id": "b1l8-q8",
        "type": "choice",
        "prompt": "Ingat lagi: centang verifikasi membuktikan setiap isi unggahan benar?",
        "options": [
          "Tidak; identitas dan kebenaran isi adalah hal berbeda",
          "Ya, semua unggahan pasti benar"
        ],
        "answer": 0,
        "explanation": "Tanda identitas bukan pemeriksaan atas setiap klaim.",
        "memory": true,
        "example": false
      },
      {
        "id": "b1l8-q9",
        "type": "choice",
        "prompt": "Situs menampilkan angka tetapi tidak menjelaskan sumber. Langkah tepat?",
        "options": [
          "Cari laporan asal atau metode angka itu",
          "Anggap benar karena desainnya rapi",
          "Salin tanpa konteks"
        ],
        "answer": 0,
        "explanation": "Rujukan asal diperlukan untuk menilai dan mengulang pemeriksaan.",
        "memory": false,
        "example": false
      },
      {
        "id": "b1l8-q10",
        "type": "choice",
        "prompt": "Sumber yang paling layak dibandingkan dengan kabar perubahan jadwal?",
        "options": [
          "Pengumuman terbaru dari penyelenggara jadwal",
          "Tangkapan layar lama tanpa tanggal",
          "Komentar orang yang tidak menyebut sumber"
        ],
        "answer": 0,
        "explanation": "Informasi terbaru dari pengelola sesuai dengan klaim jadwal.",
        "memory": false,
        "example": false
      }
    ]
  },
  {
    "number": 9,
    "title": "Bukti yang relevan",
    "reading": "Bukti yang kuat bukan hanya bukti yang nyata; bukti itu juga harus berkaitan dengan klaim yang sedang dinilai. Sebuah foto dapat menunjukkan keadaan pada satu waktu, tetapi belum tentu menjelaskan penyebab atau mewakili wilayah yang lebih luas. Cocokkan jenis bukti dengan pertanyaan yang hendak dijawab.",
    "source": "UNESCO (2018), Journalism, 'Fake News' & Disinformation, Modul 5: Fact-checking 101",
    "questions": [
      {
        "id": "b1l9-q1",
        "type": "guess",
        "prompt": "Foto antrean panjang membuktikan makanan di sana paling enak?",
        "options": [
          "Tidak, foto antrean tidak mengukur rasa",
          "Ya, antrean selalu membuktikan rasa"
        ],
        "answer": 0,
        "explanation": "Foto memberi petunjuk tentang antrean, bukan penilaian rasa.",
        "example": true
      },
      {
        "id": "b1l9-q2",
        "type": "choice",
        "prompt": "Klaim: “Lampu jalan mati tadi malam.” Bukti relevan?",
        "options": [
          "Catatan pemeriksaan lampu di lokasi dan waktu itu",
          "Foto lampu dari jalan lain",
          "Ulasan tentang warna lampu"
        ],
        "answer": 0,
        "explanation": "Bukti sebaiknya terkait lokasi dan waktu klaim.",
        "memory": false,
        "example": false
      },
      {
        "id": "b1l9-q3",
        "type": "connect",
        "prompt": "Pasangkan klaim dengan bukti yang relevan.",
        "pairs": [
          {
            "left": "Jadwal acara berubah",
            "right": "Pengumuman penyelenggara bertanggal"
          },
          {
            "left": "Jembatan ditutup",
            "right": "Pemberitahuan pengelola jembatan"
          },
          {
            "left": "Suhu ruang meningkat",
            "right": "Catatan termometer bertanggal"
          }
        ],
        "explanation": "Bukti yang relevan menjawab klaim yang sama.",
        "memory": false
      },
      {
        "id": "b1l9-q4",
        "type": "multi",
        "prompt": "Apa yang membuat sebuah bukti lebih mudah dinilai?",
        "options": [
          "Asal dan tanggalnya diketahui",
          "Metodenya dijelaskan",
          "Topiknya berbeda dari klaim",
          "Bisa dicocokkan dengan sumber lain"
        ],
        "answers": [
          0,
          1,
          3
        ],
        "explanation": "Asal, tanggal, metode, dan pembanding membantu menilai kekuatan bukti.",
        "memory": false
      },
      {
        "id": "b1l9-q5",
        "type": "group",
        "prompt": "Kelompokkan bukti menurut klaim antrean.",
        "groups": [
          "Relevan",
          "Tidak langsung relevan"
        ],
        "items": [
          {
            "text": "Catatan waktu tunggu pada loket itu",
            "group": 0
          },
          {
            "text": "Foto gedung di kota lain",
            "group": 1
          },
          {
            "text": "Jumlah petugas yang bertugas saat itu",
            "group": 0
          },
          {
            "text": "Komentar soal musik di ruangan",
            "group": 1
          }
        ],
        "explanation": "Waktu tunggu dan jumlah petugas berkaitan lebih langsung dengan antrean.",
        "memory": false
      },
      {
        "id": "b1l9-q6",
        "type": "choice",
        "prompt": "Sebuah dokumen mendukung klaim, tetapi dibuat sebelum kebijakan berubah. Apa yang perlu dicek?",
        "options": [
          "Apakah dokumen itu masih berlaku pada tanggal klaim",
          "Apakah sampulnya menarik",
          "Apakah banyak orang menyukainya"
        ],
        "answer": 0,
        "explanation": "Bukti lama mungkin tidak menggambarkan kondisi saat ini.",
        "memory": true,
        "example": false
      },
      {
        "id": "b1l9-q7",
        "type": "order",
        "prompt": "Rangkai penilaian bukti untuk klaim kerusakan fasilitas.",
        "items": [
          "Cocokkan bukti dengan lokasi dan waktu",
          "Periksa siapa yang membuat catatan",
          "Bandingkan dengan pemeriksaan lain"
        ],
        "sequence": [
          0,
          1,
          2
        ],
        "explanation": "Konteks, asal, dan pembanding membantu menilai bukti."
      },
      {
        "id": "b1l9-q8",
        "type": "choice",
        "prompt": "Ingat lagi: apakah bukti yang benar tentang topik lain menguatkan klaim ini?",
        "options": [
          "Tidak, bukti harus relevan",
          "Ya, semua bukti saling menguatkan"
        ],
        "answer": 0,
        "explanation": "Kebenaran bukti tidak otomatis membuatnya relevan.",
        "memory": true,
        "example": false
      },
      {
        "id": "b1l9-q9",
        "type": "choice",
        "prompt": "Sebuah video menunjukkan satu kendaraan melaju cepat. Apa yang belum diketahui?",
        "options": [
          "Kecepatan terukur dan kondisi kejadian",
          "Warna kendaraan saja",
          "Jumlah penonton video"
        ],
        "answer": 0,
        "explanation": "Tanpa ukuran atau konteks, video saja tidak mengungkap kecepatan pasti.",
        "memory": false,
        "example": false
      },
      {
        "id": "b1l9-q10",
        "type": "choice",
        "prompt": "Bukti apa paling tepat untuk memeriksa klaim “perpustakaan punya 300 buku baru”?",
        "options": [
          "Catatan inventaris dengan tanggal dan kategori buku",
          "Foto satu rak tanpa rincian",
          "Pendapat bahwa koleksinya terlihat banyak"
        ],
        "answer": 0,
        "explanation": "Inventaris dapat menunjukkan jumlah dan tanggal pencatatan.",
        "memory": false,
        "example": false
      }
    ]
  },
  {
    "number": 10,
    "title": "Angka perlu konteks",
    "reading": "Persentase dan angka ringkas perlu konteks: jumlah awal, jumlah orang yang dihitung, periode, serta cara pengukuran. “Naik 50%” dapat berarti jumlah kecil bila nilai awalnya kecil. Grafik pun dapat mengubah kesan jika sumbu atau rentang waktunya tidak jelas. Cari tabel atau laporan asal sebelum menafsirkan angka.",
    "source": "UNESCO (2018), Journalism, 'Fake News' & Disinformation, Modul 5: Fact-checking 101",
    "questions": [
      {
        "id": "b1l10-q1",
        "type": "guess",
        "prompt": "“Peserta naik 50%.” Pertanyaan pertama yang berguna?",
        "options": [
          "Naik dari berapa menjadi berapa, dan pada periode apa?",
          "Warna grafiknya apa?"
        ],
        "answer": 0,
        "explanation": "Nilai awal dan rentang waktu memberi arti pada persentase.",
        "example": true
      },
      {
        "id": "b1l10-q2",
        "type": "choice",
        "prompt": "Survei menyebut 80% setuju. Informasi apa yang penting?",
        "options": [
          "Jumlah dan cara peserta dipilih",
          "Jumlah warna pada poster",
          "Nama pembuat ilustrasi saja"
        ],
        "answer": 0,
        "explanation": "Sampel dan metode menentukan cara membaca hasil survei.",
        "memory": false,
        "example": false
      },
      {
        "id": "b1l10-q3",
        "type": "multi",
        "prompt": "Tandai konteks yang membantu memahami angka.",
        "options": [
          "Periode pengukuran",
          "Jumlah peserta atau unit",
          "Cara mengumpulkan data",
          "Jumlah orang yang meneruskan poster"
        ],
        "answers": [
          0,
          1,
          2
        ],
        "explanation": "Periode, ukuran sampel, dan metode memberi konteks; sebaran poster tidak.",
        "memory": false
      },
      {
        "id": "b1l10-q4",
        "type": "connect",
        "prompt": "Sambungkan angka dengan konteks yang perlu dicari.",
        "pairs": [
          {
            "left": "Naik 30%",
            "right": "Nilai awal dan nilai akhir"
          },
          {
            "left": "7 dari 10 setuju",
            "right": "Siapa yang ditanya"
          },
          {
            "left": "Rekor tahunan",
            "right": "Rentang tahun pembanding"
          }
        ],
        "explanation": "Setiap angka memerlukan pembanding yang sesuai.",
        "memory": false
      },
      {
        "id": "b1l10-q5",
        "type": "choice",
        "prompt": "Survei dilakukan pada satu kelas. Kesimpulan paling hati-hati?",
        "options": [
          "Hasil itu menggambarkan responden kelas tersebut",
          "Semua murid di negeri ini setuju",
          "Tidak ada seorang pun yang berbeda"
        ],
        "answer": 0,
        "explanation": "Sampel satu kelas tidak otomatis mewakili populasi yang lebih luas.",
        "memory": true,
        "example": false
      },
      {
        "id": "b1l10-q6",
        "type": "group",
        "prompt": "Kelompokkan informasi yang memberi konteks angka.",
        "groups": [
          "Konteks data",
          "Tidak menjelaskan angka"
        ],
        "items": [
          {
            "text": "Data dicatat selama 3 bulan.",
            "group": 0
          },
          {
            "text": "Jumlah responden 240 orang.",
            "group": 0
          },
          {
            "text": "Grafik memakai warna hijau.",
            "group": 1
          },
          {
            "text": "Pertanyaan survei dicantumkan.",
            "group": 0
          }
        ],
        "explanation": "Waktu, sampel, dan pertanyaan membantu; warna tidak menjelaskan metode.",
        "memory": false
      },
      {
        "id": "b1l10-q7",
        "type": "order",
        "prompt": "Susun pemeriksaan klaim persentase.",
        "items": [
          "Temukan jumlah atau nilai dasar",
          "Periksa periode dan sampel",
          "Bandingkan dengan laporan asal"
        ],
        "sequence": [
          0,
          1,
          2
        ],
        "explanation": "Angka perlu dibaca bersama dasar, waktu, dan sumbernya."
      },
      {
        "id": "b1l10-q8",
        "type": "choice",
        "prompt": "Ingat lagi: apakah kenaikan 50% selalu lebih besar daripada kenaikan 10 orang?",
        "options": [
          "Tidak; perlu tahu jumlah awal dan satuannya",
          "Ya, persentase selalu lebih besar"
        ],
        "answer": 0,
        "explanation": "Persentase dan jumlah absolut menjawab pertanyaan yang berbeda.",
        "memory": true,
        "example": false
      },
      {
        "id": "b1l10-q9",
        "type": "choice",
        "prompt": "Grafik tidak menunjukkan skala sumbu. Apa yang sebaiknya dilakukan?",
        "options": [
          "Cari grafik atau tabel asal dengan sumbu lengkap",
          "Tebak dari bentuk batang",
          "Sebarkan kesimpulannya"
        ],
        "answer": 0,
        "explanation": "Skala yang lengkap diperlukan untuk membaca perbandingan.",
        "memory": false,
        "example": false
      },
      {
        "id": "b1l10-q10",
        "type": "choice",
        "prompt": "Klaim “jumlah keluhan berlipat” tidak menyebut angka awal. Respons tepat?",
        "options": [
          "Minta jumlah pada tiap periode dan sumber pencatatan",
          "Anggap kenaikannya sangat besar",
          "Simpulkan penyebabnya dari judul"
        ],
        "answer": 0,
        "explanation": "Jumlah awal dan data per periode membantu memeriksa klaim.",
        "memory": false,
        "example": false
      }
    ]
  },
  {
    "number": 11,
    "title": "Memilih klaim penting",
    "reading": "Saat banyak klaim beredar, pilih yang dapat diperiksa dan berpotensi berdampak pada keputusan orang. Pertimbangkan jangkauan, risiko, dan apakah ada bukti yang bisa dicari. Klaim yang mengejutkan tidak otomatis paling penting; jelaskan mengapa pemeriksaan diperlukan tanpa ikut menyebarkannya lebih luas.",
    "source": "UNESCO (2018), Journalism, 'Fake News' & Disinformation, Modul 5: Fact-checking 101",
    "questions": [
      {
        "id": "b1l11-q1",
        "type": "guess",
        "prompt": "Mana yang lebih perlu segera diperiksa sebelum warga bertindak?",
        "options": [
          "“Jembatan ditutup hari ini”",
          "“Warna bangunan paling cantik”"
        ],
        "answer": 0,
        "explanation": "Kabar penutupan dapat memengaruhi perjalanan dan bisa dicek.",
        "example": true
      },
      {
        "id": "b1l11-q2",
        "type": "choice",
        "prompt": "Kriteria mana membantu menentukan prioritas pemeriksaan?",
        "options": [
          "Dampak, jangkauan, dan kemungkinan mengecek",
          "Jumlah tanda seru saja",
          "Apakah klaim mendukung pendapat kita"
        ],
        "answer": 0,
        "explanation": "Prioritaskan klaim yang berdampak dan dapat diperiksa.",
        "memory": false,
        "example": false
      },
      {
        "id": "b1l11-q3",
        "type": "group",
        "prompt": "Kelompokkan klaim menurut dampak langsungnya.",
        "groups": [
          "Dampak keputusan",
          "Penilaian pribadi"
        ],
        "items": [
          {
            "text": "Pusat layanan tutup hari ini.",
            "group": 0
          },
          {
            "text": "Kue ini paling enak.",
            "group": 1
          },
          {
            "text": "Air di gedung tidak layak dipakai.",
            "group": 0
          },
          {
            "text": "Lagu itu terlalu panjang.",
            "group": 1
          }
        ],
        "explanation": "Klaim tentang layanan atau keselamatan dapat memengaruhi tindakan, sedangkan selera pribadi berbeda.",
        "memory": false
      },
      {
        "id": "b1l11-q4",
        "type": "connect",
        "prompt": "Pasangkan klaim dengan alasan prioritasnya.",
        "pairs": [
          {
            "left": "Jadwal evakuasi berubah",
            "right": "Dapat mengubah tindakan warga"
          },
          {
            "left": "Warna poster paling bagus",
            "right": "Selera, dampak terbatas"
          },
          {
            "left": "Obat tertentu aman untuk semua",
            "right": "Dapat memengaruhi keputusan kesehatan"
          }
        ],
        "explanation": "Prioritas mempertimbangkan dampak, bukan sensasi.",
        "memory": false
      },
      {
        "id": "b1l11-q5",
        "type": "multi",
        "prompt": "Pilih alasan yang masuk akal untuk memeriksa klaim lebih dulu.",
        "options": [
          "Dapat mengubah keputusan banyak orang",
          "Ada sumber resmi yang bisa dicek",
          "Klaim mendukung keyakinan kita",
          "Dapat menimbulkan risiko bila salah"
        ],
        "answers": [
          0,
          1,
          3
        ],
        "explanation": "Dampak dan kemungkinan pengecekan lebih relevan daripada kesesuaian dengan pendapat sendiri.",
        "memory": false
      },
      {
        "id": "b1l11-q6",
        "type": "choice",
        "prompt": "Klaim viral berdampak besar tetapi belum ada sumber. Apa tindakan bijak?",
        "options": [
          "Tahan sebaran dan cari pihak yang relevan untuk ditanya",
          "Sebarkan agar lebih banyak orang menilai",
          "Buat angka perkiraan"
        ],
        "answer": 0,
        "explanation": "Mengurangi sebaran sambil mencari sumber mencegah kebingungan bertambah.",
        "memory": true,
        "example": false
      },
      {
        "id": "b1l11-q7",
        "type": "order",
        "prompt": "Urutkan penentuan prioritas klaim.",
        "items": [
          "Nilai dampak jika klaim salah",
          "Tentukan apakah bisa diperiksa",
          "Pilih langkah cek yang aman dan relevan"
        ],
        "sequence": [
          0,
          1,
          2
        ],
        "explanation": "Dampak, keterperiksaan, dan metode menjadi dasar prioritas."
      },
      {
        "id": "b1l11-q8",
        "type": "choice",
        "prompt": "Ingat lagi: apakah klaim populer pasti paling berdampak?",
        "options": [
          "Tidak; popularitas dan dampak adalah hal berbeda",
          "Ya, jumlah bagikan mengukur dampak dengan tepat"
        ],
        "answer": 0,
        "explanation": "Jangkauan dapat menjadi konteks, tetapi tidak menggantikan pertimbangan dampak.",
        "memory": true,
        "example": false
      },
      {
        "id": "b1l11-q9",
        "type": "choice",
        "prompt": "Mana tindakan yang tidak memperbesar klaim berbahaya?",
        "options": [
          "Bagikan koreksi dengan tautan sumber dan konteks seperlunya",
          "Ulangi klaim di judul dengan huruf besar",
          "Tambahkan spekulasi"
        ],
        "answer": 0,
        "explanation": "Koreksi ringkas dengan sumber dapat memberi konteks tanpa mengulang sensasi.",
        "memory": false,
        "example": false
      },
      {
        "id": "b1l11-q10",
        "type": "choice",
        "prompt": "Klaim berdampak rendah tetapi mudah diperiksa. Apa pilihan yang masuk akal?",
        "options": [
          "Catat dan cek sesuai waktu yang tersedia",
          "Nyatakan pasti salah",
          "Ubah jadi kabar darurat"
        ],
        "answer": 0,
        "explanation": "Prioritas mengatur urutan kerja, bukan menentukan hasil sebelum pengecekan.",
        "memory": false,
        "example": false
      }
    ]
  },
  {
    "number": 12,
    "title": "Mencari bukti independen",
    "reading": "Beberapa halaman yang menyalin satu unggahan tetap dapat berasal dari satu sumber saja. Cari dokumen asli, data primer, atau laporan independen yang menjelaskan cara memperoleh informasinya. Bandingkan rincian dan tanggalnya; jangan menghitung salinan sebagai konfirmasi terpisah.",
    "source": "UNESCO (2018), Journalism, 'Fake News' & Disinformation, Modul 5: Fact-checking 101",
    "questions": [
      {
        "id": "b1l12-q1",
        "type": "guess",
        "prompt": "Tiga akun menyalin teks pesan yang sama. Berapa sumber asal yang sudah diketahui?",
        "options": [
          "Belum tentu tiga; bisa satu sumber yang disalin",
          "Pasti tiga sumber independen"
        ],
        "answer": 0,
        "explanation": "Akun berbeda tidak membuktikan asal informasinya berbeda.",
        "example": true
      },
      {
        "id": "b1l12-q2",
        "type": "choice",
        "prompt": "Cara mencari sumber asli dari kutipan berita?",
        "options": [
          "Buka tautan dan cari laporan atau dokumen yang dirujuk",
          "Hitung komentar di berita",
          "Percaya dari judul"
        ],
        "answer": 0,
        "explanation": "Tautan atau dokumen yang dirujuk dapat menunjukkan sumber awal.",
        "memory": false,
        "example": false
      },
      {
        "id": "b1l12-q3",
        "type": "connect",
        "prompt": "Pasangkan jenis halaman dengan perannya.",
        "pairs": [
          {
            "left": "Laporan penelitian",
            "right": "Sumber berisi metode dan hasil"
          },
          {
            "left": "Unggahan yang mengutip laporan",
            "right": "Perantara yang perlu dicocokkan"
          },
          {
            "left": "Salinan tanpa tautan",
            "right": "Asal belum terverifikasi"
          }
        ],
        "explanation": "Telusuri asal, bukan hanya pengulangan isi.",
        "memory": false
      },
      {
        "id": "b1l12-q4",
        "type": "multi",
        "prompt": "Pilih tanda sumber yang mungkin independen.",
        "options": [
          "Menyebut data dan metode sendiri",
          "Mengutip dokumen asal yang dapat dibuka",
          "Mengulang kalimat identik tanpa rujukan",
          "Menjelaskan bagaimana memeriksa hasil"
        ],
        "answers": [
          0,
          1,
          3
        ],
        "explanation": "Metode, rujukan, dan langkah cek membuat sumber lebih mudah dinilai.",
        "memory": false
      },
      {
        "id": "b1l12-q5",
        "type": "order",
        "prompt": "Susun penelusuran klaim yang dikutip.",
        "items": [
          "Catat kutipan dan siapa yang menyebarkan",
          "Buka rujukan menuju dokumen paling awal",
          "Cocokkan apakah dokumen mendukung kutipan"
        ],
        "sequence": [
          0,
          1,
          2
        ],
        "explanation": "Tautan perlu dibuka dan dibandingkan dengan klaim yang dibuat."
      },
      {
        "id": "b1l12-q6",
        "type": "choice",
        "prompt": "Tautan pada unggahan mengarah ke artikel yang tidak menyebut klaim itu. Kesimpulan?",
        "options": [
          "Tautan tersebut belum mendukung klaim",
          "Klaim otomatis benar",
          "Artikel itu pasti palsu"
        ],
        "answer": 0,
        "explanation": "Isi rujukan perlu benar-benar cocok dengan klaim.",
        "memory": true,
        "example": false
      },
      {
        "id": "b1l12-q7",
        "type": "group",
        "prompt": "Kelompokkan apakah informasi menunjukkan asal yang bisa ditelusuri.",
        "groups": [
          "Asal dapat ditelusuri",
          "Asal belum jelas"
        ],
        "items": [
          {
            "text": "Tautan ke laporan dengan penulis dan tanggal",
            "group": 0
          },
          {
            "text": "Tangkapan layar tanpa tautan",
            "group": 1
          },
          {
            "text": "Dokumen resmi dengan nomor arsip",
            "group": 0
          },
          {
            "text": "Pesan “sumber terpercaya” tanpa nama",
            "group": 1
          }
        ],
        "explanation": "Rujukan yang dapat dibuka membantu menelusuri asal.",
        "memory": false
      },
      {
        "id": "b1l12-q8",
        "type": "choice",
        "prompt": "Ingat lagi: apa arti “independen” saat membandingkan sumber?",
        "options": [
          "Tidak sekadar menyalin sumber yang sama",
          "Memakai warna halaman berbeda"
        ],
        "answer": 0,
        "explanation": "Sumber independen mempunyai dasar informasi yang tidak hanya saling menyalin.",
        "memory": true,
        "example": false
      },
      {
        "id": "b1l12-q9",
        "type": "choice",
        "prompt": "Laporan kedua mengutip angka dari laporan pertama. Apakah ini konfirmasi baru?",
        "options": [
          "Belum tentu; cari data asalnya",
          "Ya, karena laporan kedua terbit berbeda hari"
        ],
        "answer": 0,
        "explanation": "Pengutipan ulang bukan bukti baru tanpa data atau pemeriksaan mandiri.",
        "memory": false,
        "example": false
      },
      {
        "id": "b1l12-q10",
        "type": "choice",
        "prompt": "Dua sumber independen berbeda hasilnya. Langkah berikut?",
        "options": [
          "Bandingkan tanggal, cakupan, dan metode keduanya",
          "Pilih angka paling besar",
          "Abaikan keduanya"
        ],
        "answer": 0,
        "explanation": "Perbedaan bisa dijelaskan oleh cakupan atau cara ukur.",
        "memory": false,
        "example": false
      }
    ]
  },
  {
    "number": 13,
    "title": "Menimbang hasil",
    "reading": "Kesimpulan sebaiknya sekuat bukti, bukan sekuat keyakinan kita. Bukti yang mendukung, membantah, atau belum menjawab klaim perlu dipisahkan. Bila informasi berubah, perbarui kesimpulan dan jelaskan apa yang baru diketahui. Mengakui ketidakpastian bukan kegagalan; itu cara menjaga ketepatan.",
    "source": "UNESCO (2018), Journalism, 'Fake News' & Disinformation, Modul 5: Fact-checking 101",
    "questions": [
      {
        "id": "b1l13-q1",
        "type": "guess",
        "prompt": "Data baru belum lengkap. Kesimpulan yang paling jujur?",
        "options": [
          "Belum dapat dipastikan",
          "Sudah pasti benar"
        ],
        "answer": 0,
        "explanation": "Kesimpulan sementara sesuai dengan data yang terbatas.",
        "example": true
      },
      {
        "id": "b1l13-q2",
        "type": "choice",
        "prompt": "Sebuah dokumen menyangkal satu bagian klaim tetapi tidak membahas bagian lainnya. Apa simpulan tepat?",
        "options": [
          "Hanya bagian yang dibahas yang dapat dinilai dari dokumen itu",
          "Seluruh klaim pasti salah",
          "Seluruh klaim pasti benar"
        ],
        "answer": 0,
        "explanation": "Jangan memperluas hasil pemeriksaan melewati cakupan dokumen.",
        "memory": false,
        "example": false
      },
      {
        "id": "b1l13-q3",
        "type": "connect",
        "prompt": "Sambungkan keadaan bukti dengan kesimpulan.",
        "pairs": [
          {
            "left": "Bukti cocok pada rincian utama",
            "right": "Dapat mendukung klaim terbatas"
          },
          {
            "left": "Bukti bertentangan",
            "right": "Perlu dijelaskan atau ditelusuri"
          },
          {
            "left": "Data belum tersedia",
            "right": "Belum cukup untuk memastikan"
          }
        ],
        "explanation": "Tiap keadaan membutuhkan bahasa kesimpulan yang berbeda.",
        "memory": false
      },
      {
        "id": "b1l13-q4",
        "type": "multi",
        "prompt": "Pilih kebiasaan yang menjaga kesimpulan tetap akurat.",
        "options": [
          "Sebutkan batas bukti",
          "Bedakan fakta dan dugaan",
          "Hilangkan data yang tidak cocok",
          "Perbarui saat ada informasi kuat"
        ],
        "answers": [
          0,
          1,
          3
        ],
        "explanation": "Batas, pembedaan, dan pembaruan membantu menjaga kejujuran.",
        "memory": false
      },
      {
        "id": "b1l13-q5",
        "type": "group",
        "prompt": "Kelompokkan simpulan yang sepadan.",
        "groups": [
          "Terbatas dan jelas",
          "Melebihi bukti"
        ],
        "items": [
          {
            "text": "Catatan menunjukkan penutupan pada Selasa.",
            "group": 0
          },
          {
            "text": "Semua jalan selalu ditutup.",
            "group": 1
          },
          {
            "text": "Penyebab belum dapat ditentukan.",
            "group": 0
          },
          {
            "text": "Tidak ada laporan berarti kejadian mustahil.",
            "group": 1
          }
        ],
        "explanation": "Kesimpulan terbatas menyebut apa yang memang diketahui.",
        "memory": false
      },
      {
        "id": "b1l13-q6",
        "type": "choice",
        "prompt": "Pemeriksaan awal salah karena memakai tanggal lama. Apa tindakan tepat?",
        "options": [
          "Koreksi dan jelaskan tanggal serta informasi terbaru",
          "Hapus tanpa penjelasan",
          "Salahkan pembaca"
        ],
        "answer": 0,
        "explanation": "Koreksi terbuka membantu orang memahami perubahan kesimpulan.",
        "memory": true,
        "example": false
      },
      {
        "id": "b1l13-q7",
        "type": "order",
        "prompt": "Urutkan menyusun simpulan.",
        "items": [
          "Rangkum bukti yang relevan",
          "Sebutkan bagian yang belum diketahui",
          "Nyatakan hasil tanpa melampaui data"
        ],
        "sequence": [
          0,
          1,
          2
        ],
        "explanation": "Rangkuman, batas, lalu kesimpulan menjaga proporsi."
      },
      {
        "id": "b1l13-q8",
        "type": "choice",
        "prompt": "Ingat lagi: apa arti “belum terverifikasi”?",
        "options": [
          "Pemeriksaan belum menghasilkan dukungan cukup",
          "Klaim pasti bohong"
        ],
        "answer": 0,
        "explanation": "Istilah ini menyatakan status pengecekan, bukan niat pembuat pesan.",
        "memory": true,
        "example": false
      },
      {
        "id": "b1l13-q9",
        "type": "choice",
        "prompt": "Sumber baru mengoreksi angka sebelumnya. Apa yang dilakukan?",
        "options": [
          "Periksa koreksinya lalu perbarui keterangan yang kita bagikan",
          "Pertahankan angka lama agar konsisten"
        ],
        "answer": 0,
        "explanation": "Informasi perlu diperbarui ketika koreksi dapat ditelusuri.",
        "memory": false,
        "example": false
      },
      {
        "id": "b1l13-q10",
        "type": "choice",
        "prompt": "Kalimat mana yang menunjukkan tingkat kepastian secara wajar?",
        "options": [
          "Dua dokumen mendukung bagian ini; penyebabnya masih belum jelas.",
          "Semua hal sudah terbukti.",
          "Tidak mungkin ada informasi baru."
        ],
        "answer": 0,
        "explanation": "Kalimat pertama membedakan hal yang didukung dan belum diketahui.",
        "memory": false,
        "example": false
      }
    ]
  },
  {
    "number": 14,
    "title": "Berbagi dengan bertanggung jawab",
    "reading": "Sebelum meneruskan informasi, jeda untuk memeriksa klaim, sumber, tanggal, dan konteks. Jika informasi salah atau belum jelas, jangan memperluas sebarannya. Jika pernah membagikan kekeliruan, sampaikan koreksi dengan sopan dan jelas, sertakan sumber, serta hindari mempermalukan orang yang meneruskannya.",
    "source": "UNESCO (2018), Journalism, 'Fake News' & Disinformation, Modul 5: Fact-checking 101",
    "questions": [
      {
        "id": "b1l14-q1",
        "type": "choice",
        "prompt": "Percaya atau cek? Pesan membuatmu kaget dan meminta segera diteruskan. Langkah awal?",
        "options": [
          "Berhenti sebentar dan periksa sumbernya",
          "Teruskan sebelum terlambat"
        ],
        "answer": 0,
        "explanation": "Desakan bisa membuat orang melewatkan pemeriksaan.",
        "memory": false,
        "example": true,
        "chat": [
          {
            "speaker": "Tari",
            "text": "Pesan ini bilang harus diteruskan sebelum tengah hari!"
          },
          {
            "speaker": "Nala",
            "text": "Jeda sebentar. Cari sumber dan tanggalnya dulu."
          }
        ],
        "activity": "trust-check"
      },
      {
        "id": "b1l14-q2",
        "type": "choice",
        "prompt": "Kamu menemukan pesan grup tidak punya sumber. Respons terbaik?",
        "options": [
          "Tahan dulu dan cari sumber yang dapat diperiksa",
          "Tambahkan nama lembaga agar meyakinkan",
          "Kirim ke semua grup"
        ],
        "answer": 0,
        "explanation": "Jangan menambah klaim yang belum didukung.",
        "memory": false,
        "example": false
      },
      {
        "id": "b1l14-q3",
        "type": "order",
        "prompt": "Urutkan tindakan sebelum membagikan kabar.",
        "items": [
          "Kenali klaimnya",
          "Periksa sumber dan tanggal",
          "Putuskan apakah aman dan berguna dibagikan"
        ],
        "sequence": [
          0,
          1,
          2
        ],
        "explanation": "Jeda dan cek sebelum menyebarkan membantu mencegah kekeliruan."
      },
      {
        "id": "b1l14-q4",
        "type": "connect",
        "prompt": "Pasangkan situasi dengan tindakan yang sesuai.",
        "pairs": [
          {
            "left": "Klaim sudah dikoreksi",
            "right": "Bagikan koreksi dengan sumber"
          },
          {
            "left": "Asal pesan belum jelas",
            "right": "Jangan teruskan dulu"
          },
          {
            "left": "Teman keliru membagikan",
            "right": "Koreksi dengan sopan"
          }
        ],
        "explanation": "Tujuan koreksi adalah memperbaiki informasi, bukan mempermalukan.",
        "memory": false
      },
      {
        "id": "b1l14-q5",
        "type": "multi",
        "prompt": "Pilih unsur koreksi yang membantu pembaca.",
        "options": [
          "Sebutkan bagian yang keliru",
          "Sertakan rujukan yang dapat dibuka",
          "Gunakan hinaan agar diingat",
          "Jelaskan bila hasilnya masih belum pasti"
        ],
        "answers": [
          0,
          1,
          3
        ],
        "explanation": "Koreksi yang jelas dan bersumber membantu orang memeriksa ulang.",
        "memory": false
      },
      {
        "id": "b1l14-q6",
        "type": "choice",
        "prompt": "Kamu sudah mengirim informasi keliru. Apa langkah berikut?",
        "options": [
          "Kirim ralat yang jelas ke tempat yang sama",
          "Diam agar tidak terlihat",
          "Hapus pesan orang lain"
        ],
        "answer": 0,
        "explanation": "Ralat menjangkau orang yang mungkin menerima pesan awal.",
        "memory": true,
        "example": false
      },
      {
        "id": "b1l14-q7",
        "type": "group",
        "prompt": "Kelompokkan tindakan berbagi.",
        "groups": [
          "Bertanggung jawab",
          "Berisiko memperluas kabar"
        ],
        "items": [
          {
            "text": "Menunggu sumber resmi sebelum meneruskan",
            "group": 0
          },
          {
            "text": "Menambah kalimat “sebarkan cepat”",
            "group": 1
          },
          {
            "text": "Menyebut bahwa bukti belum cukup",
            "group": 0
          },
          {
            "text": "Memotong kutipan hingga maknanya berubah",
            "group": 1
          }
        ],
        "explanation": "Jujur tentang sumber dan ketidakpastian mengurangi salah paham.",
        "memory": false
      },
      {
        "id": "b1l14-q8",
        "type": "choice",
        "prompt": "Ingat lagi: tujuan koreksi yang baik adalah...",
        "options": [
          "Memperbaiki informasi sambil menjaga percakapan tetap hormat",
          "Membuktikan orang lain tidak pintar"
        ],
        "answer": 0,
        "explanation": "Fokus pada isi dan sumber lebih membantu daripada menyerang orang.",
        "memory": true,
        "example": false
      },
      {
        "id": "b1l14-q9",
        "type": "choice",
        "prompt": "Klaim belum diperiksa tetapi mungkin berdampak pada keselamatan. Pilih tindakan?",
        "options": [
          "Cari kanal resmi terkait dan jangan menyebar spekulasi",
          "Buat dugaan agar orang waspada",
          "Anggap pasti salah"
        ],
        "answer": 0,
        "explanation": "Periksa sumber relevan dan hindari menambah klaim tak terverifikasi.",
        "memory": false,
        "example": false
      },
      {
        "id": "b1l14-q10",
        "type": "choice",
        "prompt": "Informasi yang sudah dikoreksi masih beredar. Apa yang paling berguna?",
        "options": [
          "Sampaikan koreksi dan tautan ke sumber pembaruan",
          "Ulangi judul lama tanpa konteks",
          "Hapus sumber koreksi"
        ],
        "answer": 0,
        "explanation": "Koreksi dengan rujukan membantu pembaca menelusuri pembaruan.",
        "memory": false,
        "example": false
      }
    ]
  },
  {
    "number": 15,
    "title": "Boss Bab 1 · Kabar air keruh",
    "reading": "",
    "source": "UNESCO (2018), Journalism, 'Fake News' & Disinformation, Modul 5: Fact-checking 101",
    "story": [
      {
        "speaker": "Nala",
        "text": "Contoh buatan: Senin pagi, grup warga membahas air keran yang tampak keruh."
      },
      {
        "speaker": "Dina",
        "text": "Pesan yang kuterima bilang air seluruh kampung berbahaya. Katanya ada warga sakit."
      },
      {
        "speaker": "Rafi",
        "text": "Aku juga lihat foto air cokelat, tapi tidak ada tanggal atau nama tempat."
      },
      {
        "speaker": "Bu Sari",
        "text": "Pengelola air mengumumkan ada perbaikan pipa hari itu. Hasil uji sampel belum terbit."
      },
      {
        "speaker": "Dina",
        "text": "Jadi, kita belum tahu apakah airnya berbahaya. Sebaiknya tahan pesan itu dan cek pembaruan resmi."
      }
    ],
    "questions": [
      {
        "id": "b1boss-q1",
        "type": "choice",
        "prompt": "Apa klaim utama dalam pesan yang diteruskan?",
        "options": [
          "Air seluruh kampung berbahaya",
          "Ada perbaikan pipa",
          "Foto tidak bertanggal"
        ],
        "answer": 0,
        "explanation": "Pernyataan tentang bahaya bagi seluruh kampung adalah klaim utama.",
        "memory": false,
        "example": true,
        "chat": [
          {
            "speaker": "Nala",
            "text": "Contoh buatan: Senin pagi, grup warga membahas air keran yang tampak keruh."
          },
          {
            "speaker": "Dina",
            "text": "Pesan yang kuterima bilang air seluruh kampung berbahaya. Katanya ada warga sakit."
          }
        ]
      },
      {
        "id": "b1boss-q2",
        "type": "choice",
        "prompt": "Foto air cokelat tanpa tanggal dan lokasi membuktikan apa?",
        "options": [
          "Hanya menunjukkan gambar; konteksnya belum diketahui",
          "Membuktikan semua air kampung berbahaya"
        ],
        "answer": 0,
        "explanation": "Tanpa asal dan waktu, foto tidak menjawab kondisi seluruh kampung.",
        "memory": false,
        "example": true,
        "chat": [
          {
            "speaker": "Dina",
            "text": "Pesan yang kuterima bilang air seluruh kampung berbahaya. Katanya ada warga sakit."
          },
          {
            "speaker": "Rafi",
            "text": "Aku juga lihat foto air cokelat, tapi tidak ada tanggal atau nama tempat."
          }
        ]
      },
      {
        "id": "b1boss-q3",
        "type": "multi",
        "prompt": "Informasi mana yang perlu dicocokkan dengan pengumuman pengelola?",
        "options": [
          "Waktu perbaikan pipa",
          "Lokasi pekerjaan",
          "Kabar “katanya ada warga sakit” tanpa sumber",
          "Pembaruan hasil uji"
        ],
        "answers": [
          0,
          1,
          3
        ],
        "explanation": "Jadwal, lokasi, dan hasil uji dapat diperiksa melalui sumber terkait.",
        "memory": false
      },
      {
        "id": "b1boss-q4",
        "type": "connect",
        "prompt": "Pasangkan informasi dengan statusnya.",
        "pairs": [
          {
            "left": "Pengumuman perbaikan pipa",
            "right": "Bisa dicocokkan dengan pengelola"
          },
          {
            "left": "Foto tanpa tanggal",
            "right": "Konteks belum diketahui"
          },
          {
            "left": "Hasil uji belum terbit",
            "right": "Belum cukup untuk menyimpulkan bahaya"
          }
        ],
        "explanation": "Pisahkan informasi yang diketahui dari yang belum tersedia.",
        "memory": true
      },
      {
        "id": "b1boss-q5",
        "type": "choice",
        "prompt": "Apakah kabar satu warga sakit membuktikan air kampung menjadi penyebabnya?",
        "options": [
          "Tidak, perlu keterangan dan pemeriksaan lain",
          "Ya, urutan waktu membuktikan sebab"
        ],
        "answer": 0,
        "explanation": "Satu kabar tanpa rincian tidak memastikan sebab-akibat.",
        "memory": false,
        "example": true,
        "chat": [
          {
            "speaker": "Nala",
            "text": "Contoh buatan: Senin pagi, grup warga membahas air keran yang tampak keruh."
          },
          {
            "speaker": "Dina",
            "text": "Pesan yang kuterima bilang air seluruh kampung berbahaya. Katanya ada warga sakit."
          },
          {
            "speaker": "Rafi",
            "text": "Aku juga lihat foto air cokelat, tapi tidak ada tanggal atau nama tempat."
          },
          {
            "speaker": "Bu Sari",
            "text": "Pengelola air mengumumkan ada perbaikan pipa hari itu. Hasil uji sampel belum terbit."
          }
        ]
      },
      {
        "id": "b1boss-q6",
        "type": "order",
        "prompt": "Susun tindakan Dina sebelum membagikan kabar.",
        "items": [
          "Tahan pesan yang belum jelas",
          "Buka pengumuman pengelola air",
          "Tunggu atau cari hasil uji yang relevan"
        ],
        "sequence": [
          0,
          1,
          2
        ],
        "explanation": "Jangan meneruskan klaim sebelum sumber dan hasil yang relevan diperiksa."
      },
      {
        "id": "b1boss-q7",
        "type": "group",
        "prompt": "Kelompokkan informasi kasus.",
        "groups": [
          "Diketahui dari cerita",
          "Belum terverifikasi"
        ],
        "items": [
          {
            "text": "Ada pesan yang menyebut air berbahaya.",
            "group": 0
          },
          {
            "text": "Air seluruh kampung terbukti berbahaya.",
            "group": 1
          },
          {
            "text": "Pengumuman menyebut perbaikan pipa.",
            "group": 0
          },
          {
            "text": "Foto itu pasti diambil hari Senin.",
            "group": 1
          }
        ],
        "explanation": "Pesan dan pengumuman disebut dalam kasus; cakupan bahaya dan tanggal foto belum terbukti.",
        "memory": false
      },
      {
        "id": "b1boss-q8",
        "type": "choice",
        "prompt": "Ingat lagi: apa kesimpulan yang tepat sebelum hasil uji tersedia?",
        "options": [
          "Belum cukup bukti untuk memastikan bahaya",
          "Air pasti aman",
          "Air pasti berbahaya"
        ],
        "answer": 0,
        "explanation": "Hasil uji yang belum tersedia berarti kesimpulan perlu menunggu.",
        "memory": true,
        "example": false
      },
      {
        "id": "b1boss-q9",
        "type": "choice",
        "prompt": "Balasan paling bertanggung jawab di grup?",
        "options": [
          "“Ada pengumuman perbaikan; mari cek pembaruan resmi dan jangan sebar dugaan dulu.”",
          "“Pasti berbahaya, teruskan!”",
          "“Yang membagikan pasti sengaja berbohong.”"
        ],
        "answer": 0,
        "explanation": "Balasan itu menyebut informasi yang dapat dicek tanpa menyalahkan orang.",
        "memory": false,
        "example": true,
        "chat": [
          {
            "speaker": "Rafi",
            "text": "Aku juga lihat foto air cokelat, tapi tidak ada tanggal atau nama tempat."
          },
          {
            "speaker": "Bu Sari",
            "text": "Pengelola air mengumumkan ada perbaikan pipa hari itu. Hasil uji sampel belum terbit."
          },
          {
            "speaker": "Dina",
            "text": "Jadi, kita belum tahu apakah airnya berbahaya. Sebaiknya tahan pesan itu dan cek pembaruan resmi."
          }
        ]
      },
      {
        "id": "b1boss-q10",
        "type": "choice",
        "prompt": "Jika kemudian hasil uji terbit, langkah berikut?",
        "options": [
          "Baca cakupan, tanggal, dan hasilnya sebelum memperbarui kesimpulan",
          "Anggap hasil apa pun berlaku untuk semua lokasi dan waktu",
          "Abaikan karena pesan awal sudah viral"
        ],
        "answer": 0,
        "explanation": "Baca konteks hasil sebelum mengubah atau membagikan kesimpulan baru.",
        "memory": false,
        "example": false
      }
    ]
  }
];
