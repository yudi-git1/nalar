export type ExploreArticleId = 'libur-sekolah' | 'foto-ai' | 'sungai-bersih' | 'survei-siswa' | 'diskon';

export interface ExploreArticle {
  id: ExploreArticleId;
  category: string;
  title: string;
  lead: string;
  paragraphs: string[];
  image: string;
  sourceUrl: string;
  imageCredit: string;
  caption: string;
  readingMinutes: number;
  labModeIndex: number;
}

export type ExploreArticleText = Pick<
  ExploreArticle,
  'category' | 'title' | 'lead' | 'paragraphs' | 'imageCredit' | 'caption'
>;

// ===== NALAR · Explore — Typed reading data from the mockup =====
export const EXPLORE_ARTICLES = [
  {
    "id": "libur-sekolah",
    "category": "Informasi viral",
    "title": "Pesan berantai libur sekolah",
    "lead": "Satu pesan di grup kelas bisa membuat ratusan orang percaya dalam semalam.",
    "paragraphs": [
      "# Malam ketika grup ramai",
      "Bayangkan pukul sembilan malam, ponselmu bergetar tanpa henti. Seseorang meneruskan pesan: seluruh sekolah diliburkan selama seminggu mulai besok. Pesannya ditulis rapi, memakai kata “resmi”, dan ditutup dengan ajakan untuk segera menyebarkannya. Dalam lima menit, sudah belasan teman membalas dengan stiker gembira.",
      "Rasanya wajar untuk ikut meneruskan. Kabarnya menyenangkan, datang dari orang yang kamu kenal, dan banyak yang tampak percaya. Tetapi ketiga hal itu tidak ada hubungannya dengan benar atau tidaknya kabar tersebut. Teman yang meneruskan pesan belum tentu tahu dari mana asalnya.",
      "# Apa yang hilang dari pesan itu",
      "Coba baca ulang pelan-pelan. Tidak ada nomor surat, tidak ada tanggal terbit, tidak ada nama pejabat yang bertanggung jawab, dan tidak ada tautan ke kanal sekolah. Pengumuman libur biasanya punya sebagian besar dari hal itu. Ketiadaannya belum membuktikan pesan itu palsu, tetapi cukup menjadi alasan untuk menunggu.",
      "Perhatikan juga desakannya. Kalimat seperti “sebarkan sebelum terlambat” mendorongmu bertindak sebelum berpikir. Pengumuman yang sah tidak bergantung pada kecepatan jarimu, karena sekolah punya cara sendiri untuk memberi tahu semua orang.",
      "# Menelusuri jejaknya",
      "Langkah berikutnya sederhana. Tanyakan kepada pengirim dari siapa ia menerima pesan itu. Kalau jawabannya “dari grup sebelah”, tanyakan lagi ke grup itu. Sering kali jejaknya berhenti pada orang yang juga tidak tahu sumbernya. Sambil menunggu, buka situs sekolah, akun resminya, atau hubungi wali kelas.",
      "Misalkan wali kelas menjawab bahwa libur hanya berlaku satu hari untuk siswa kelas akhir yang ujiannya selesai. Ternyata ada bagian yang benar, lalu berubah sedikit demi sedikit setiap kali diteruskan. Banyak kabar keliru lahir seperti ini: bukan dikarang dari nol, melainkan dari potongan benar yang kehilangan konteks.",
      "# Misinformasi atau disinformasi",
      "Orang yang meneruskan karena percaya ikut menyebarkan misinformasi. Kalau ada yang sengaja mengubah “satu hari” menjadi “seminggu” agar orang panik atau tertipu, itu disinformasi. Isinya bisa sama persis, yang berbeda adalah niatnya, dan niat tidak bisa ditebak hanya dari bunyi pesannya.",
      "Jadi, sebelum menuduh, luruskan dulu. Balas di grup dengan singkat: kabar resminya begini, sumbernya dari wali kelas. Nada yang tenang membuat teman lebih mudah menerima koreksi tanpa merasa dipermalukan. Besok, ketika pesan lain datang, kamu sudah tahu harus mulai dari mana."
    ],
    "image": "/assets/explore/school-holidays.jpg",
    "sourceUrl": "https://share.google/mdE2naEi9F2HD8VtK",
    "imageCredit": "Sumber gambar",
    "caption": "Siswa SMK memakai ponsel di kelas.",
    "readingMinutes": 2,
    "labModeIndex": 0
  },
  {
    "id": "foto-ai",
    "category": "Teknologi dan AI",
    "title": "Foto buatan AI",
    "lead": "Gambar yang meyakinkan belum tentu pernah terjadi.",
    "paragraphs": [
      "# Foto yang terlalu sempurna",
      "Bayangkan sebuah foto muncul di berandamu: jalan utama kota terendam banjir setinggi atap mobil. Cahayanya dramatis, airnya berkilau, dan seorang anak berdiri di atas pagar. Ribuan orang membagikannya dengan doa dan kemarahan. Kamu pun hampir menekan tombol bagikan.",
      "Dulu, foto sering dianggap bukti bahwa sesuatu terjadi. Sekarang gambar bisa dibuat dari beberapa baris perintah. Itu tidak berarti semua foto palsu, tetapi berarti foto saja tidak lagi cukup. Yang perlu dicari adalah cerita di belakangnya.",
      "# Melihat lebih dekat",
      "Perbesar gambarnya. Tulisan di papan toko mungkin berubah menjadi huruf yang tidak terbaca. Jari tangan, pantulan di air, atau bayangan bisa tampak janggal. Petunjuk seperti ini berguna, tetapi rapuh. Teknologi terus membaik, dan foto asli yang dikompres berkali-kali juga bisa terlihat aneh.",
      "Karena itu, jangan berhenti pada mata. Kalau kamu menemukan kejanggalan, anggap itu alasan untuk memeriksa lebih jauh, bukan vonis. Kalau tidak menemukan kejanggalan, itu juga bukan tanda bahwa foto tersebut asli.",
      "# Mencari asal gambar",
      "Gunakan pencarian gambar terbalik untuk melihat di mana foto itu pernah muncul. Cari unggahan paling awal. Siapa pembuatnya? Apakah ia berada di lokasi? Adakah foto lain dari sudut berbeda, laporan warga, atau pernyataan petugas tentang banjir pada hari yang sama?",
      "Banjir besar di jalan utama hampir pasti disaksikan banyak orang. Kalau hanya ada satu gambar dan tidak ada satu pun saksi lain, ketiadaan itu patut diperhitungkan. Sebaliknya, foto lama yang asli juga bisa dipakai ulang untuk kejadian baru. Asli belum tentu sesuai konteks.",
      "# Berani bilang belum tahu",
      "Kadang penelusuranmu tidak menghasilkan jawaban pasti. Itu wajar. Kamu bisa mengatakan bahwa foto tersebut belum terverifikasi dan memilih tidak menyebarkannya. Kalimat “saya belum tahu” lebih jujur daripada kepastian yang dipaksakan.",
      "Ingat anak di atas pagar tadi. Kalau fotonya buatan, kepedulian orang tersedot ke korban yang tidak ada. Kalau fotonya asli, menyebarkannya tanpa lokasi dan waktu tidak membantu penolong menemukannya. Dalam dua keadaan itu, memeriksa lebih dulu tetap langkah yang paling berguna."
    ],
    "image": "/assets/explore/ai-photo.jpg",
    "sourceUrl": "https://share.google/P18vjHmz1F8NcFOHh",
    "imageCredit": "detikcom",
    "caption": "Mobil terendam banjir.",
    "readingMinutes": 2,
    "labModeIndex": 2
  },
  {
    "id": "sungai-bersih",
    "category": "Lingkungan",
    "title": "“Sungai kita sudah bersih”",
    "lead": "Satu kata bisa terdengar pasti, padahal ukurannya belum disebut.",
    "paragraphs": [
      "# Spanduk di tepi sungai",
      "Bayangkan sebuah spanduk besar dipasang di jembatan: “Sungai kita sudah bersih!” Di bawahnya air mengalir tanpa botol plastik. Warga senang, dan beberapa anak mulai turun bermain. Sebulan lalu tempat itu penuh sampah, jadi perubahannya memang terlihat.",
      "Perubahan yang terlihat itu nyata dan layak dihargai. Masalahnya muncul ketika “tidak ada sampah mengapung” dianggap sama dengan “airnya aman”. Keduanya menjawab pertanyaan yang berbeda.",
      "# Bersih menurut siapa",
      "Bagi petugas kebersihan, bersih bisa berarti sampah sudah diangkut. Bagi pemancing, ikan sudah kembali. Bagi petugas kesehatan, kadar bakteri berada di bawah batas. Tanpa menyebut ukurannya, setiap pembaca mengisi sendiri arti kata itu dengan harapannya.",
      "Air yang jernih masih bisa membawa bakteri atau zat terlarut yang tidak terlihat. Sebaliknya, air yang keruh sehabis hujan belum tentu tercemar berbahaya. Mata manusia bukan alat ukur yang cukup untuk klaim seperti ini.",
      "# Bukti yang dibutuhkan",
      "Tanyakan hal yang bisa dijawab: di titik mana sampel diambil, kapan, parameter apa yang diuji, siapa yang menguji, dan standar apa yang dipakai sebagai pembanding. Jawaban atas lima hal itu mengubah slogan menjadi klaim yang bisa diperiksa.",
      "Misalkan ternyata sampel diambil di hulu, jauh sebelum saluran pembuangan permukiman. Angkanya mungkin benar, tetapi tidak mewakili tempat anak-anak bermain. Atau sampel diambil setelah hujan deras yang mengencerkan limbah. Hasil yang sah untuk satu waktu belum tentu berlaku sepanjang tahun.",
      "# Kalimat yang lebih jujur",
      "Spanduk itu bisa ditulis ulang: “Sampah di ruas jembatan sudah diangkut. Uji kualitas air menyusul.” Kalimatnya kurang heboh, tetapi warga tahu apa yang sudah dikerjakan dan apa yang belum diketahui.",
      "Memeriksa klaim bukan berarti meremehkan kerja bakti. Justru orang yang ikut memungut sampah berhak tahu apakah usahanya sudah cukup. Pertanyaan tentang ukuran membantu menentukan pekerjaan berikutnya."
    ],
    "image": "/assets/explore/clean-river.jpg",
    "sourceUrl": "https://share.google/xcz7AGCVJtuisGDiX",
    "imageCredit": "Sumber gambar",
    "caption": "Petugas mengambil sampel di aliran sungai.",
    "readingMinutes": 2,
    "labModeIndex": 1
  },
  {
    "id": "survei-siswa",
    "category": "Pendidikan",
    "title": "Survei “75% siswa”",
    "lead": "Persentase baru bermakna kalau kita tahu siapa yang dihitung.",
    "paragraphs": [
      "# Angka di mading",
      "Bayangkan mading sekolah menampilkan judul tebal: “75% siswa ingin jam masuk diundur.” Sebagian guru mulai membahas perubahan jadwal. Siswa merasa suaranya akhirnya didengar. Angkanya besar dan terdengar meyakinkan.",
      "Tujuh puluh lima persen berarti tiga dari setiap empat. Tiga dari empat siapa? Kalau yang ditanya hanya empat orang, hasil itu berasal dari tiga jawaban. Kalau yang ditanya delapan ratus orang, gambarannya sangat berbeda, walaupun persentasenya sama.",
      "# Siapa yang menjawab",
      "Misalkan formulirnya disebar lewat grup ekstrakurikuler yang latihan pagi. Anggota grup itu mungkin punya alasan khusus untuk menginginkan jam masuk lebih siang. Siswa lain tidak pernah melihat formulirnya, jadi pendapat mereka tidak ikut terhitung.",
      "Cara mengajak orang juga berpengaruh. Kalau tautan diberi pesan “isi kalau kamu capek berangkat pagi”, yang merasa lelah akan lebih bersemangat mengisi. Sampel seperti ini memilih dirinya sendiri, sehingga tidak otomatis mewakili seluruh sekolah.",
      "# Bunyi pertanyaannya",
      "Bandingkan dua pertanyaan. “Apakah kamu ingin tidur lebih lama dengan mengundur jam masuk?” dan “Apakah kamu setuju jam masuk diundur, dengan jam pulang ikut mundur?” Yang pertama hanya menonjolkan untung. Yang kedua mengingatkan ada akibatnya.",
      "Mintalah daftar pertanyaan asli, waktu pengisian, jumlah responden, dan cara mereka dipilih. Peneliti yang baik tidak keberatan membukanya, karena keterangan itu membantu orang lain menilai seberapa kuat hasilnya.",
      "# Menulis ulang kesimpulan",
      "Kalau yang menjawab 40 orang dari satu kegiatan, kalimat yang tepat adalah: “30 dari 40 anggota yang mengisi formulir setuju.” Temuan itu tetap berharga sebagai tanda awal bahwa topiknya perlu dibahas.",
      "Untuk mengubah jadwal seluruh sekolah, dibutuhkan suara yang lebih luas dari tiap tingkat, termasuk siswa yang tidak peduli atau tidak setuju. Angka yang baik bukan yang paling besar, melainkan yang jelas asalnya."
    ],
    "image": "/assets/explore/student-survey.jpg",
    "sourceUrl": "https://share.google/kexUEsgI8Nj1MTDR2",
    "imageCredit": "Sumber gambar",
    "caption": "Siswa mengisi kuesioner di kelas.",
    "readingMinutes": 2,
    "labModeIndex": 2
  },
  {
    "id": "diskon",
    "category": "Ekonomi",
    "title": "Diskon “hari ini saja”",
    "lead": "Harga, batas waktu, dan ajakan membeli perlu dibaca terpisah.",
    "paragraphs": [
      "# Hitung mundur di layar",
      "Bayangkan kamu sedang melihat sepatu di toko daring. Muncul tulisan merah: “Diskon 70%, hari ini saja!” Jam hitung mundur terus berjalan dan keterangan stok berkata tinggal dua. Jantungmu ikut terburu-buru.",
      "Iklan semacam ini menggabungkan beberapa hal sekaligus. Ada informasi yang bisa diperiksa, seperti harga. Ada klaim tentang waktu dan stok. Ada juga ajakan yang dibuat agar kamu tidak sempat membandingkan. Pisahkan ketiganya satu per satu.",
      "# Diskon dari harga berapa",
      "Potongan 70% dihitung dari harga pembanding. Kalau sepatu ditulis turun dari Rp500.000 menjadi Rp150.000, pertanyaannya: apakah sebelumnya benar-benar dijual Rp500.000? Cek harga di toko lain dan riwayat harga kalau tersedia.",
      "Kalau sepatu yang sama biasa dijual Rp160.000, penghematanmu hanya Rp10.000. Angka persennya besar, selisih nyatanya kecil. Perhatikan juga ongkos kirim dan biaya tambahan yang baru muncul di halaman pembayaran.",
      "# Benarkah hanya hari ini",
      "Lihat lagi besok, tanpa harus membeli. Kalau hitung mundurnya mulai dari awal, batas waktu itu lebih berfungsi sebagai pendorong daripada keterangan. Bisa juga promonya memang berakhir. Kamu baru tahu setelah memeriksa syarat dan ketentuannya.",
      "Baca ulasan dengan hati-hati. Pujian yang bunyinya mirip dan muncul bersamaan patut dicurigai, sedangkan ulasan yang menyebut ukuran, kekurangan, dan foto pemakaian biasanya lebih membantu.",
      "# Keputusan tetap milikmu",
      "Sebelum menekan beli, jawab dengan jujur: apakah aku sudah mencari sepatu ini sebelum melihat iklannya? Apakah harga akhirnya masuk anggaran? Apakah toko dan aturan pengembaliannya jelas?",
      "Kalau jawabannya ya, silakan beli tanpa rasa bersalah. Diskon bukan musuh. Yang perlu dijaga adalah jeda kecil antara melihat dan membayar, karena di situlah kamu yang memutuskan, bukan jam hitung mundurnya."
    ],
    "image": "/assets/explore/discount.jpg",
    "sourceUrl": "",
    "imageCredit": "Gemini (Nano Banana)",
    "caption": "Rak sepatu berlabel diskon. Gambar dibuat dengan AI (Gemini), bukan foto toko asli.",
    "readingMinutes": 2,
    "labModeIndex": 1
  }
] satisfies readonly ExploreArticle[];
