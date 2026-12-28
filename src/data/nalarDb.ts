/* Sample/reference database; not account data. Database konten NALAR.
   Bab 1-5 dan bacaan Jelajah diadaptasi dari konsep dalam UNESCO, Journalism, 'Fake News' & Disinformation (2018),
   eds. C. Ireton & J. Posetti, lisensi CC BY-SA 3.0 IGO. Contoh kasus buatan sendiri. Bukan terbitan atau dukungan resmi UNESCO. */
const NALAR_DB={
// level: judul|materi|soal|benar|salah|alasan
bab:[{"sumber": "UNESCO (2018), Journalism, 'Fake News' & Disinformation, Modul 5: Fact-checking 101", "level": ["Kenalan dengan klaim|Klaim adalah pernyataan bahwa sesuatu benar.|Mana yang berupa klaim?|\"Kantin buka pukul 07.00.\"|\"Tolong buka jendela.\"|Klaim menyatakan sesuatu yang bisa dinilai benar atau salah.", "Fakta atau opini?|Klaim faktual bisa diperiksa; opini berisi penilaian.|\"Sekolah kami punya 12 kelas.\"|Klaim faktual|Opini|Jumlah kelas bisa dihitung.", "Bagaimana mengeceknya?|Cari bukti dari pihak yang tahu langsung.|Cara mengecek jadwal ujian?|Lihat pengumuman sekolah|Tanya akun anonim|Sekolah adalah sumber langsungnya.", "Bisa dicek belum tentu benar|Klaim yang bisa diperiksa masih mungkin salah.|\"Ada 500 siswa.\" Ini pasti benar?|Belum, perlu dicek|Pasti, karena ada angka|Angka tidak menjamin kebenaran.", "Opini yang menyamar|Kata seperti \"jelas\" tidak menambah bukti.|\"Jelas sekali guru baru paling hebat.\"|Opini|Klaim faktual|\"Paling hebat\" adalah penilaian.", "Kalimat campuran|Satu kalimat bisa memuat fakta dan opini.|\"Kelas mulai 07.00, terlalu pagi.\" Bagian opininya?|\"terlalu pagi\"|\"Kelas mulai 07.00\"|Terlalu atau tidak tergantung penilaian.", "Alasan di balik klaim|Alasan menjelaskan kenapa klaim patut dipercaya.|Alasan paling berguna untuk \"taman perlu lampu\"?|Jalur gelap dan sering dipakai malam|Lampu itu keren|Alasan harus berkaitan dengan klaim.", "Bukti dan cerita|Satu pengalaman belum tentu mewakili semua.|\"Temanku sakit setelah makan di sana, jadi kantinnya kotor.\"|Buktinya belum cukup|Sudah terbukti|Satu kejadian bisa punya banyak sebab.", "Angka perlu konteks|Tanyakan angka dari siapa, kapan, dan dibanding apa.|\"Penjualan naik 50%.\" Tanyakan apa?|Naik dari berapa dan sejak kapan|Warna grafiknya|Tanpa pembanding, persen bisa menipu.", "Memilih klaim penting|Pemeriksa fakta mendahulukan klaim yang bisa dicek dan berdampak.|Mana yang lebih perlu diperiksa?|\"Air keran kota beracun.\"|\"Biru warna terbaik.\"|Berdampak besar dan bisa diuji.", "Mencari bukti|Bandingkan lebih dari satu sumber yang independen.|Dua situs menyalin satu unggahan. Itu berarti?|Masih satu sumber|Dua bukti kuat|Salinan bukan konfirmasi.", "Menimbang hasil|Kesimpulan boleh: benar, salah, menyesatkan, atau belum cukup bukti.|Data belum tersedia. Kesimpulanmu?|Belum cukup bukti|Pasti salah|Tidak ada bukti bukan bukti salah.", "Meralat dengan jujur|Kalau keliru, akui dan perbaiki secara terbuka.|Kamu menyebarkan info salah. Lakukan?|Kirim ralat yang jelas|Diam saja|Ralat mengurangi penyebaran lanjutan.", "Berhenti sebelum berbagi|Jeda sebentar memberi ruang untuk memeriksa.|Pesan membuatmu kaget. Pertama?|Berhenti lalu cek|Teruskan cepat|Emosi kuat membuat orang terburu-buru."]}, {"sumber": "UNESCO (2018), Journalism, 'Fake News' & Disinformation, Modul 5: Fact-checking 101", "level": ["Tiga lapis|Pisahkan fakta, tafsiran, dan opini.|\"Jalan basah.\" Ini|Pengamatan|Opini|Bisa dilihat langsung.", "Tafsiran atau fakta?|Tafsiran adalah arti yang diberikan pada fakta.|\"Jalan basah, pasti habis hujan.\"|Tafsiran|Fakta|Bisa juga karena disiram.", "Data sama, tafsiran beda|Satu data bisa punya beberapa penjelasan.|Nilai naik. Pasti karena metode baru?|Belum tentu|Pasti|Soal bisa saja lebih mudah.", "Kalimat berlapis|Pecah kalimat panjang menjadi bagian kecil.|\"Antrean panjang, makanannya pasti enak.\" Faktanya?|Antrean panjang|Makanannya enak|Antrean bisa diamati.", "Memisahkan paragraf|Periksa tiap kalimat, bukan hanya kesan akhirnya.|Paragraf berisi satu fakta benar. Semua isinya benar?|Belum tentu|Ya|Fakta benar bisa dipakai menopang klaim lemah.", "Korelasi dan sebab|Dua hal terjadi bersamaan belum tentu saling menyebabkan.|Es krim laris saat banyak orang berenang. Es krim menyebabkannya?|Belum tentu, bisa karena cuaca panas|Ya, pasti|Ada faktor ketiga.", "Kata bermuatan|Pilihan kata bisa menggiring perasaan.|Mana yang lebih netral?|\"Warga berunjuk rasa.\"|\"Gerombolan mengamuk.\"|Kata netral tidak menghakimi.", "Judul dan isi|Judul bisa melebih-lebihkan isi.|Sebelum menilai berita, sebaiknya|Baca isinya sampai selesai|Cukup baca judul|Judul sering tidak memuat konteks.", "Fakta yang dipilih|Menonjolkan sebagian fakta bisa mengubah kesan.|Hanya testimoni puas yang ditampilkan. Artinya?|Gambaran belum lengkap|Semua pasti puas|Yang tidak puas tidak terlihat.", "Satire|Satire memakai humor atau berlebihan, bukan laporan fakta.|Artikel lucu dari situs satire. Perlakukan sebagai|Satire, bukan berita|Berita resmi|Tujuannya mengkritik lewat humor.", "Iklan terselubung|Konten berbayar bisa tampak seperti berita.|Ada label \"konten bersponsor\". Artinya?|Ada pihak yang membayar|Pasti netral|Kepentingan sponsor perlu diingat.", "Sudut pandang|Cari pihak yang belum didengar.|Konflik diceritakan satu pihak saja. Lakukan?|Cari versi pihak lain|Langsung percaya|Satu sisi belum lengkap.", "Kesimpulan sepadan|Jangan menyimpulkan melebihi bukti.|Survei satu kelas. Boleh disebut \"semua siswa\"?|Tidak|Boleh|Sampelnya terlalu sempit.", "Menyusun alasan|Alasan yang baik bisa ditunjukkan dan diperiksa.|Penopang tafsiran yang kuat?|Data yang relevan|Suara paling keras|Data bisa diperiksa orang lain."]}, {"sumber": "UNESCO (2018), Journalism, 'Fake News' & Disinformation, Modul 2: kekacauan informasi", "level": ["Kekacauan informasi|UNESCO memakai istilah misinformasi, disinformasi, dan malinformasi.|Kenapa istilah \"hoaks\" saja kurang?|Niat dan bahayanya berbeda-beda|Karena terlalu pendek|Jenisnya perlu dibedakan.", "Misinformasi|Informasi salah yang disebar tanpa niat merugikan.|Nenek meneruskan kabar palsu yang ia percaya.|Misinformasi|Disinformasi|Tidak ada niat menipu.", "Disinformasi|Informasi salah yang sengaja dibuat atau disebar untuk merugikan.|Akun sengaja membuat surat palsu.|Disinformasi|Misinformasi|Ada kesengajaan.", "Malinformasi|Informasi benar yang dipakai untuk merugikan.|Alamat asli disebar untuk meneror.|Malinformasi|Misinformasi|Benar tetapi dipakai menyakiti.", "Konten palsu|Sebagian konten sepenuhnya dikarang.|Kejadian yang tidak pernah ada ditulis sebagai berita.|Konten rekaan|Salah ketik|Seluruh isinya dibuat-buat.", "Konteks keliru|Konten asli bisa diberi keterangan waktu atau tempat yang salah.|Foto banjir lama disebut hari ini.|Konteks keliru|Foto rekaan|Fotonya asli, waktunya salah.", "Manipulasi|Gambar atau kutipan asli bisa diubah.|Angka di tangkapan layar diedit.|Konten dimanipulasi|Satire|Isi asli diubah.", "Peniruan sumber|Penipu meniru nama atau logo lembaga.|Akun memakai logo resmi tetapi alamatnya aneh.|Cek akun resmi aslinya|Percaya karena logonya|Logo mudah disalin.", "Sambungan menyesatkan|Judul atau gambar tidak cocok dengan isinya.|Judul heboh, isinya biasa saja.|Sambungan menyesatkan|Laporan akurat|Judul menjanjikan yang tidak ada.", "Siapa dan untuk apa|Tanyakan pembuat, pesan, dan penerimanya.|Pertanyaan paling membantu?|Siapa membuat dan apa untungnya?|Berapa emojinya?|Motif membantu menilai.", "Peran penyebar|Orang biasa bisa memperluas jangkauan tanpa sadar.|Membagikan tanpa cek berarti|Ikut memperluas|Tidak berpengaruh|Tiap bagikan menambah jangkauan.", "Emosi|Konten yang memancing marah atau takut cepat menyebar.|Pesan \"sebarkan sebelum dihapus!\"|Waspadai desakannya|Segera turuti|Desakan menghalangi pemeriksaan.", "Ruang gema|Kita cenderung melihat yang sejalan dengan pendapat kita.|Cara mengurangi ruang gema?|Baca sumber dengan sudut berbeda|Blokir semua yang beda|Perbandingan memperluas pandangan.", "Merespons dengan baik|Koreksi fakta tanpa mempermalukan orang.|Teman salah sebar. Balasanmu?|Beri sumber dengan sopan|Ejek di grup|Orang lebih mau menerima koreksi sopan."]}, {"sumber": "UNESCO (2018), Journalism, 'Fake News' & Disinformation, Modul 6: verifikasi sumber dan konten visual", "level": ["Siapa sumbernya|Cek nama dan identitas pembuat informasi.|Sumber tanpa nama sebaiknya|Dicari dulu asalnya|Langsung dipercaya|Tanpa identitas sulit diperiksa.", "Keahlian yang relevan|Keahlian harus sesuai topiknya.|Dokter gigi memprediksi gempa.|Keahliannya tidak sesuai|Pasti benar|Gelar tidak berlaku untuk semua topik.", "Kepentingan|Tanyakan apa yang didapat sumber.|Penjual memuji produknya sendiri.|Ada kepentingan|Netral sepenuhnya|Ia untung bila kamu percaya.", "Kedekatan|Saksi langsung lebih dekat daripada cerita berantai.|Mana yang lebih dekat dengan kejadian?|Orang yang melihat sendiri|Teman dari teman|Tiap perantara bisa mengubah cerita.", "Riwayat akun|Akun baru atau sering ganti nama perlu dicermati.|Akun dibuat kemarin, isinya heboh.|Perlu ekstra hati-hati|Pasti tepercaya|Riwayatnya belum bisa dinilai.", "Jejak di tempat lain|Cari apa kata pihak lain tentang sumber itu.|Cara menilai situs asing?|Cari ulasan di luar situs itu|Percaya halaman \"Tentang\"|Penilaian luar lebih independen.", "Alamat situs|Perhatikan ejaan domain.|Domain mirip resmi tetapi beda satu huruf.|Kemungkinan tiruan|Sama saja|Peniru memanfaatkan kemiripan.", "Transparansi|Sumber baik menjelaskan data dan caranya.|Laporan mana lebih baik?|Yang menjelaskan metode|Yang hanya memberi angka|Metode bisa diperiksa.", "Kebijakan ralat|Media yang bertanggung jawab mengumumkan ralat.|Media memasang ralat terbuka. Itu|Tanda akuntabilitas|Bukti selalu bohong|Mengakui salah menunjukkan tanggung jawab.", "Anonim|Anonim bisa sah, tetapi klaimnya butuh penguat.|Klaim dari akun anonim.|Cari bukti pendukung|Sebarkan saja|Nilai buktinya.", "Pengikut banyak|Popularitas bukan ukuran akurasi.|Akun sejuta pengikut pasti benar?|Tidak|Ya|Pengikut tidak memeriksa fakta.", "Verifikasi akun|Centang tidak menjamin isi unggahan benar.|Akun bercentang mengunggah angka.|Tetap cek angkanya|Tidak perlu dicek|Identitas dan isi itu berbeda.", "Membandingkan sumber|Bandingkan sumber yang tidak saling menyalin.|Perbandingan yang baik?|Lembaga dan liputan independen|Tiga salinan pesan sama|Independen berarti asalnya beda.", "Menentukan pilihan|Pilih sumber yang relevan, baru, dan terbuka.|Data penduduk terbaik?|Publikasi statistik terbaru|Status tahun lalu|Relevan, resmi, dan mutakhir."]}, {"sumber": "UNESCO (2018), Journalism, 'Fake News' & Disinformation, Modul 6: verifikasi sumber dan konten visual", "level": ["Sumber asli|Cari tempat informasi pertama muncul.|Sumber asli hasil riset?|Laporan penelitinya|Tangkapan layar grup|Di sana ada data lengkap.", "Ikuti tautan|Buka tautan dan pastikan isinya mendukung klaim.|Berita mencantumkan tautan. Lakukan?|Buka dan cocokkan|Anggap sudah benar|Tautan belum tentu mendukung.", "Tanggal|Periksa kapan pertama terbit.|Artikel lama dibagikan lagi.|Cek tanggalnya|Anggap baru|Waktu mengubah arti.", "Kutipan utuh|Potongan kutipan bisa mengubah makna.|Video 5 detik seorang pejabat.|Cari rekaman utuh|Langsung nilai|Konteks ada di sekitarnya.", "Pencarian gambar|Pencarian gambar terbalik menemukan unggahan lebih awal.|Mencari asal foto?|Pencarian gambar terbalik|Menambah kecerahan|Bisa menunjukkan pemakaian lama.", "Lokasi|Cocokkan bangunan, papan nama, dan lanskap.|Foto diklaim di kotamu. Cek?|Ciri tempat yang terlihat|Jumlah suka|Ciri fisik bisa dibandingkan.", "Waktu dalam gambar|Cuaca dan bayangan bisa jadi petunjuk.|Foto cerah, diklaim saat badai.|Ada ketidakcocokan|Cocok|Petunjuk ini perlu ditelusuri.", "Pengunggah pertama|Akun yang mengunggah belum tentu pembuatnya.|Cara memastikan pemilik video?|Tanya dan cari unggahan awal|Anggap penyebar terbanyak|Banyak akun mengunggah ulang.", "Data tambahan berkas|Metadata bisa membantu, tetapi bisa hilang atau diubah.|Metadata foto itu|Petunjuk, bukan bukti mutlak|Pasti akurat|Bisa dimodifikasi.", "Arsip web|Arsip membantu melihat versi lama halaman.|Halaman sudah berubah. Cari di|Arsip web|Komentar acak|Arsip menyimpan versi lama.", "Angka ke asalnya|Cari tabel atau laporan asal angka.|\"90% warga setuju.\" Cari apa?|Laporan surveinya|Poster kampanye|Perlu tahu sampel dan pertanyaan.", "Terjemahan|Bandingkan terjemahan dengan teks asli.|Kutipan berbahasa asing terdengar ekstrem.|Cek teks aslinya|Percaya terjemahannya|Terjemahan bisa keliru.", "Mencatat langkah|Catat sumber agar orang lain bisa mengulang.|Hasil cek yang baik menyertakan|Sumber dan langkahnya|Kesimpulan saja|Terbuka berarti bisa diperiksa.", "Belum terverifikasi|Jujur bila asalnya tidak ditemukan.|Sumber asli tidak ketemu.|Tandai belum terverifikasi|Nyatakan benar|Ketidakpastian harus disebut."]}],
materiLab:{
'Misi Detektif':[['Cara menyelidiki','Pisahkan apa yang diklaim, apa yang sudah diketahui, dan apa yang belum.'],['Simpulkan secukupnya','"Belum cukup bukti" adalah kesimpulan yang sah.']],
'Bedah Informasi':[['Baca berlapis','Baca utuh dulu, lalu periksa tiap kalimat.'],['Tiga jenis','Klaim faktual bisa diuji. Opini adalah penilaian. Asumsi dianggap benar tanpa disebut buktinya.']],
'Periksa Sumber':[['Empat pertanyaan','Siapa pembuatnya, kapan, dari mana datanya, dan apa kepentingannya?']],
'Uji Bukti':[['Kekuatan bukti','Bukti bisa mendukung, membantah, tidak relevan, atau belum cukup.'],['Sebab-akibat','Dua hal yang naik bersamaan belum tentu saling menyebabkan.']],
'Susun Argumen':[['Bangunan argumen','Alasan menjadi dasar, bukti menguatkan, hubungan menyambung, kesimpulan di puncak.']],
'Simulasi Kasus':[['Sebelum memilih','Pikirkan siapa yang terdampak dan apa yang bisa kamu cek dalam satu menit.']]},
artikel:[
["Informasi viral","Pesan berantai soal libur sekolah: apa yang perlu dicek?","menara_siar",[["Kasusnya","Pesan menyebut sekolah libur seminggu tanpa nomor surat."],["Jenisnya","Kalau dikirim karena percaya, itu misinformasi. Kalau sengaja dikarang, disinformasi."],["Periksa","Cari pengumuman di kanal resmi, tanggal, dan pengirim pertama."],["Bertindak","Belum jelas? Jangan teruskan, beri tahu grup dengan sopan."]],"UNESCO (2018), Journalism, 'Fake News' & Disinformation, Modul 5: Fact-checking 101"],
["Teknologi dan AI","Foto buatan AI: apa yang bisa diperiksa?","lab_cek_fakta",[["Asal","Cari unggahan paling awal dan siapa pembuatnya."],["Detail","Bentuk janggal atau teks kacau hanya petunjuk, bukan bukti pasti."],["Bandingkan","Gunakan pencarian gambar terbalik dan sumber independen."],["Simpulkan","Kalau asal tidak ditemukan, sebut belum terverifikasi."]],"UNESCO (2018), Journalism, 'Fake News' & Disinformation, Modul 6: verifikasi sumber dan konten visual"],
["Lingkungan","\"Sungai kita sudah bersih\": bersih menurut ukuran apa?","papan_info",[["Klaim","Spanduk menyatakan sungai bersih tanpa pengukuran."],["Bisa dicek?","\"Bersih\" perlu ukuran: bebas sampah atau lolos uji air."],["Bukti","Cari lokasi sampel, waktu uji, dan pengujinya."],["Hasil","Tanpa data, kesimpulannya belum cukup bukti."]],"UNESCO (2018), Journalism, 'Fake News' & Disinformation, Modul 5: Fact-checking 101"],
["Pendidikan","Survei 75% siswa: siapa yang ditanya?","perpustakaan",[["Angka","\"75% siswa memakai platform belajar.\""],["Sumber","Siapa penyelenggaranya dan apa kepentingannya?"],["Metode","Berapa orang, dari mana, dan bagaimana dipilih?"],["Batas","Satu sekolah tidak mewakili semua siswa."]],"UNESCO (2018), Journalism, 'Fake News' & Disinformation, Modul 6: verifikasi sumber dan konten visual"],
["Ekonomi","Diskon hari ini saja: fakta atau ajakan?","kios_berita",[["Desakan","\"Hari ini saja\" mendorong keputusan cepat."],["Pisahkan","Harga bisa dicek; \"paling murah\" perlu pembanding."],["Cek","Bandingkan harga sebelumnya dan toko lain."],["Putuskan","Beli karena butuh, bukan karena panik."]],"UNESCO (2018), Journalism, 'Fake News' & Disinformation, Modul 2: kekacauan informasi"],
["Teknologi dan AI","Video rapat singkat ini benar-benar autentik?","lab_cek_fakta",[["Potongan","Cuplikan pendek mudah kehilangan konteks."],["Sumber","Temukan rekaman utuh dari saluran resmi."],["Teknik","Periksa sinkronisasi suara, latar, dan rekaman terpisah."],["Keterangan","Pilih istilah belum terverifikasi sampai bukti lengkap."]],"UNESCO (2018), Journalism, 'Fake News' & Disinformation, Modul 6: verifikasi sumber dan konten visual"],
["Lingkungan","Cuaca ekstrem berarti musimnya berubah?","papan_info",[["Perbedaan","Cuaca sehari-hari berbeda dari tren iklim."],["Sumber","Bandingkan data observasi tahunan dan laporan ilmiah."],["Skala","Satu peristiwa tidak cukup untuk menyimpulkan perubahan global."],["Bahasa","Gunakan \"misalnya\", \"cenderung\", dan rentang ketidakpastian."]],"UNESCO (2018), Journalism, 'Fake News' & Disinformation, Modul 5: Fact-checking 101"],
["Informasi viral","Headline besar, isi beritanya kosong?","menara_siar",[["Judul","Judul mengejutkan dibuat untuk perhatian."],["Isi","Baca paragraf utama; catat klaim dan bukti."],["Pembanding","Buka dua sumber berbeda sebelum membagikan."],["Keputusan","Kirim koreksi bila temuan awal ternyata salah."]],"UNESCO (2018), Journalism, 'Fake News' & Disinformation, Modul 3: membangun respons media"],
["Pendidikan","Nilai naik 40 persen: bandingkan apa?","perpustakaan",[["Angka","Kenaikan bisa dihitung dari basis berbeda."],["Basis","Cari nilai awal, jumlah siswa, dan periode."],["Konteks","Program baru mungkin bertepatan dengan faktor lain."],["Kesimpulan","Dari korelasi belum otomatis ada sebab-akibat."]],"UNESCO (2018), Journalism, 'Fake News' & Disinformation, Modul 5: Fact-checking 101"],
["Ekonomi","Produk ini menjamin untung besar?","kios_berita",[["Janji","Imbal hasil pasti biasanya perlu bukti dan izin."],["Dokumen","Cari risiko, biaya, sampel kontrak, dan identitas pengelola."],["Konsultasi","Bandingkan dengan lembaga resmi sebelum memutuskan."],["Hati-hati","Desakan cepat dan rahasia adalah sinyal peringatan."]],"UNESCO (2018), Journalism, 'Fake News' & Disinformation, Modul 4: manipulasi digital"],
["Kesehatan","Ramuan viral menyembuhkan flu dalam satu hari?","rumah",[["Klaim","Satu cerita pribadi belum menjadi bukti klinis."],["Sumber","Cari uji terkontrol dan otoritas kesehatan."],["Risiko","Campuran bahan bisa berinteraksi dengan obat."],["Langkah","Jangan berhenti dari pengobatan tanpa petugas kesehatan."]],"UNESCO (2018), Journalism, 'Fake News' & Disinformation, Modul 2: kekacauan informasi"],
["Teknologi dan AI","Asisten AI menjawab dengan suara sangat yakin","lab_cek_fakta",[["Yakin","Nada percaya diri tidak memastikan kebenaran."],["Cek silang","Bandingkan jawaban dengan sumber primer."],["Jejak","Catat kapan dan sumber apa yang digunakan."],["Gunakan","Minta AI menjelaskan batas dan ketidakpastiannya."]],"UNESCO (2018), Journalism, 'Fake News' & Disinformation, Modul 7: penguatan literasi digital"],
["Lingkungan","Foto banjir lama dipakai untuk kejadian sekarang","papan_info",[["Tanggal","Cari jejak metadata dan unggahan paling awal."],["Lokasi","Bandingkan bangunan, jalan, dan bahasa rambu."],["Konteks","Video lama bisa asli tetapi salah waktu."],["Caption","Ubah narasi agar jelas tentang asal dan tahun foto."]],"UNESCO (2018), Journalism, 'Fake News' & Disinformation, Modul 6: verifikasi sumber dan konten visual"],
["Pendidikan","Kelulusan 100 persen membuktikan sekolah terbaik?","perpustakaan",[["Indikator","Kelulusan bukan satu-satunya ukuran kualitas."],["Perbandingan","Lihat proses seleksi dan karakteristik peserta."],["Sumber","Cari data publik, tahun, dan metode penghitungan."],["Sudut pandang","Pelajar dan keluarga dapat memberi konteks tambahan."]],"UNESCO (2018), Journalism, 'Fake News' & Disinformation, Modul 5: Fact-checking 101"],
["Ekonomi","Harga selalu naik setelah kebijakan ini","kios_berita",[["Kronologi","Catat sebelum dan sesudah kebijakan."],["Alternatif","Faktor pasokan, cuaca, dan kurs mungkin ikut berperan."],["Data","Gunakan seri data yang seragam dan rentang cukup panjang."],["Bahasa","Sebut hubungan yang terukur, bukan sebab mutlak."]],"UNESCO (2018), Journalism, 'Fake News' & Disinformation, Modul 5: Fact-checking 101"]],
// kasus gameplay Lab
lab:[["Misi Detektif", "kios_berita", "Selidiki satu kabar dari awal sampai kesimpulan", "Gratis", [["r", "Terima misi", ["Sebuah pesan di grup warga: \"Air keran di Desa Contoh berbahaya sejak Senin, jangan dipakai.\"", "Tugasmu: periksa dulu, baru simpulkan."]], ["m", "Pilih 2 petunjuk yang paling layak diperiksa", 2, [["Hasil uji air", "Petugas desa, Selasa: sampel dari 1 rumah keruh. Uji bakteri belum selesai.", 1], ["Komentar warga", "\"Katanya tetangga sakit perut.\" Tanpa nama dan waktu.", 0], ["Pengumuman pengelola air", "Senin ada perbaikan pipa. Air bisa keruh sementara.", 1], ["Foto air cokelat", "Tidak ada keterangan tempat dan tanggal.", 0]]], ["g", "Hubungkan temuan dengan klaim \"air berbahaya\"", ["Mendukung", "Belum membuktikan"], [["Satu sampel keruh", 1, "Keruh belum tentu berbahaya."], ["Ada perbaikan pipa hari Senin", 1, "Menjelaskan keruh, bukan bahaya."], ["Uji bakteri belum selesai", 1, "Belum ada hasil."]]], ["o", "Apa kesimpulanmu?", [["Benar, air berbahaya", "Belum ada hasil uji yang menunjukkan bahaya.", 0], ["Salah, air pasti aman", "Uji bakteri belum selesai, jadi aman pun belum pasti.", 0], ["Belum cukup bukti", "Tepat. Tunggu hasil uji dan ikuti anjuran pengelola air.", 1]]]]], ["Bedah Informasi", "lab_cek_fakta", "Baca berlapis: tentukan jenis tiap kalimat", "Gratis", [["h", "Stabilo tiap kalimat", ["Klaim faktual", "Opini", "Asumsi"], [["Penggunaan teknologi dalam pembelajaran semakin meningkat.", 0, "Bisa diuji, perlu data waktu dan konteks."], ["Teknologi membuat seluruh siswa menjadi lebih pintar.", 1, "Penilaian yang butuh ukuran hasil belajar."], ["Dalam survei simulasi, 75% responden pernah memakai platform digital.", 0, "Klaim data: perlu sumber, sampel, metode, tanggal."], ["Karena itu, teknologi pasti solusi terbaik untuk semua sekolah.", 2, "Menganggap semua sekolah punya kebutuhan sama."]]]]], ["Periksa Sumber", "perpustakaan", "Buka, bandingkan, lalu pilih sumber terbaik", "Gratis", [["r", "Tugas", ["Cari sumber untuk memeriksa: \"Suhu rata-rata Kota Contoh naik dalam 10 tahun terakhir.\""]], ["m", "Buka perpustakaan, pilih 1 sumber", 1, [["Laporan stasiun iklim kota", "Lembaga resmi · data harian 2016-2025 · metode dijelaskan · sumber primer.", 1], ["Artikel media \"Kota makin panas!\"", "Media · 2025 · mengutip \"para ahli\" tanpa nama.", 0], ["Unggahan viral", "Akun anonim · tanpa tanggal dan tautan.", 0], ["Ringkasan blog", "Sekunder · 2019 · tidak mencakup tahun terbaru.", 0]]], ["o", "Kenapa sumber itu yang dipilih?", [["Logonya terlihat resmi", "Logo bisa ditiru. Lihat data dan metodenya.", 0], ["Data asli, lengkap, dan metodenya terbuka", "Tepat: relevan, baru, transparan, dan dekat dengan asal data.", 1], ["Judulnya paling tegas", "Judul tegas bukan tanda data kuat.", 0]]]]], ["Uji Bukti", "papan_info", "Cocokkan bukti dengan klaim", "Plus", [["d", "Klaim: \"Jam baca pagi meningkatkan minat baca siswa.\"", ["Mendukung", "Membantah", "Tidak relevan", "Belum cukup"], [["Pinjaman buku naik dari 40 ke 90 per bulan setelah program.", 0, "Sejalan dengan klaim, walau belum membuktikan sebab."], ["Survei kelas: minat baca sama saja sebelum dan sesudah.", 1, "Langsung berlawanan."], ["Kantin sekolah menambah menu baru.", 2, "Tidak berkaitan."], ["Seorang guru merasa siswa lebih rajin.", 3, "Kesan satu orang belum cukup."]]], ["o", "Seberapa kuat klaimnya sekarang?", [["Terbukti pasti", "Ada bukti yang berlawanan.", 0], ["Belum kuat, perlu data yang sama sebelum dan sesudah", "Tepat. Buktinya masih bercampur.", 1], ["Pasti salah", "Ada juga bukti yang sejalan.", 0]]]]], ["Susun Argumen", "sekolah", "Rangkai alasan sampai kesimpulan", "Plus", [["s", "Usul: tambah jam buka perpustakaan", ["Alasan", "Bukti", "Hubungan", "Kesimpulan"], [["Jam buka sebaiknya ditambah satu jam, dicoba sebulan.", 3, ""], ["Banyak siswa hanya sempat datang setelah pelajaran.", 0, ""], ["Cat perpustakaan berwarna biru.", -1, ""], ["Catatan seminggu: rata-rata 20 siswa ditolak karena sudah tutup.", 1, ""], ["Artinya, ada kebutuhan yang belum terlayani oleh jam sekarang.", 2, ""], ["Semua sekolah wajib buka sampai malam.", -1, ""]]]]], ["Simulasi Kasus", "rumah", "Ambil keputusan dan lihat akibatnya", "Plus", [["b", "Temanmu membagikan \"Besok sekolah libur\" ke grup kelas tanpa sumber.", [["Teruskan ke grup lain", "Kabar menyebar. Sebagian teman berencana tidak masuk."], ["Tanya sumber aslinya", "Temanmu bilang dapat dari status orang lain."], ["Cek pengumuman sekolah", "Belum ada pengumuman libur apa pun."]]], ["b", "Grup makin ramai. Apa langkah berikutnya?", [["Diam saja", "Kabar tetap beredar tanpa koreksi."], ["Tulis: \"Belum ada pengumuman resmi, tunggu dulu ya\"", "Teman-teman menunda menyebarkan."], ["Bilang temanmu pembohong", "Suasana memanas dan inti masalah terlupakan."]]], ["b", "Refleksi: siapa yang paling terdampak kalau kabar itu salah?", [["Siswa yang jadi tidak masuk", "Mereka bisa tertinggal pelajaran. Cek sebelum meneruskan."], ["Temanmu yang membagikan", "Kepercayaan padanya bisa turun. Koreksi dengan sopan."], ["Sekolah dan orang tua", "Mereka harus meluruskan kebingungan. Sumber resmi penting."]]]]]]};

export const NALAR_DB_CREDIT = {
  source: "UNESCO (2018), Journalism, 'Fake News' & Disinformation",
  editors: 'C. Ireton & J. Posetti',
  license: 'CC BY-SA 3.0 IGO',
  notice: 'Contoh kasus buatan sendiri. Bukan terbitan atau dukungan resmi UNESCO.'
} as const;

export type GameplayChatLine = {
  speaker: string;
  text: string;
};

type GameplayQuestionBase = {
  id: string;
  prompt: string;
  explanation: string;
  activity?: 'trust-check' | 'read-mark';
  memory?: boolean;
  example?: boolean;
  chat?: GameplayChatLine[];
};

export type GameplayQuestion =
  | (GameplayQuestionBase & {
      type: 'choice' | 'guess';
      options: string[];
      answer: number;
    })
  | (GameplayQuestionBase & {
      type: 'multi';
      options: string[];
      answers: number[];
    })
  | (GameplayQuestionBase & {
      type: 'connect';
      pairs: Array<{ left: string; right: string }>;
    })
  | (GameplayQuestionBase & {
      type: 'order';
      items: string[];
      sequence: number[];
    })
  | (GameplayQuestionBase & {
      type: 'group';
      groups: string[];
      items: Array<{ text: string; group: number }>;
    });

export type GameplayLevelData = {
  number: number;
  title: string;
  reading: string;
  source: string;
  questions: GameplayQuestion[];
  story?: GameplayChatLine[];
};

const BAB1_SOURCE = NALAR_DB.bab[0].sumber;
const choice = (
  id: string,
  prompt: string,
  options: string[],
  answer: number,
  explanation: string,
  memory = false,
  chat?: GameplayChatLine[],
  activity?: 'trust-check' | 'read-mark',
): GameplayQuestion => ({ id, type: 'choice', prompt, options, answer, explanation, memory, example: Boolean(chat), chat, activity });
const guess = (
  id: string,
  prompt: string,
  options: string[],
  answer: number,
  explanation: string,
): GameplayQuestion => ({ id, type: 'guess', prompt, options, answer, explanation, example: true });
const multi = (
  id: string,
  prompt: string,
  options: string[],
  answers: number[],
  explanation: string,
  memory = false,
  activity?: 'trust-check' | 'read-mark',
): GameplayQuestion => ({ id, type: 'multi', prompt, options, answers, explanation, memory, activity });
const connect = (
  id: string,
  prompt: string,
  pairs: Array<{ left: string; right: string }>,
  explanation: string,
  memory = false,
): GameplayQuestion => ({ id, type: 'connect', prompt, pairs, explanation, memory });
const order = (
  id: string,
  prompt: string,
  items: string[],
  sequence: number[],
  explanation: string,
): GameplayQuestion => ({ id, type: 'order', prompt, items, sequence, explanation });
const group = (
  id: string,
  prompt: string,
  groups: string[],
  items: Array<{ text: string; group: number }>,
  explanation: string,
  memory = false,
): GameplayQuestion => ({ id, type: 'group', prompt, groups, items, explanation, memory });
const chatLine = (speaker: string, text: string): GameplayChatLine => ({ speaker, text });

const bossStory: GameplayChatLine[] = [
  chatLine('Nala', 'Contoh buatan: Senin pagi, grup warga membahas air keran yang tampak keruh.'),
  chatLine('Dina', 'Pesan yang kuterima bilang air seluruh kampung berbahaya. Katanya ada warga sakit.'),
  chatLine('Rafi', 'Aku juga lihat foto air cokelat, tapi tidak ada tanggal atau nama tempat.'),
  chatLine('Bu Sari', 'Pengelola air mengumumkan ada perbaikan pipa hari itu. Hasil uji sampel belum terbit.'),
  chatLine('Dina', 'Jadi, kita belum tahu apakah airnya berbahaya. Sebaiknya tahan pesan itu dan cek pembaruan resmi.')
];

export const BAB1_GAMEPLAY: GameplayLevelData[] = [
  {
    number: 1,
    title: 'Kenalan dengan klaim',
    reading: 'Klaim adalah pernyataan yang diajukan sebagai benar. Kita bisa memeriksa apakah klaim didukung bukti, tetapi bentuk kalimatnya saja belum membuktikan kebenaran. Pertanyaan meminta jawaban; perintah atau ajakan meminta tindakan. Pisahkan ketiganya sebelum menilai sebuah pesan.',
    source: BAB1_SOURCE,
    questions: [
      guess('b1l1-q1', '“Semua orang bilang begitu, jadi pasti benar.” Setuju?', ['Belum tentu', 'Setuju'], 0, 'Banyak orang mengulang pesan bukan bukti bahwa isinya benar.'),
      choice('b1l1-q2', 'Mana yang menyatakan klaim?', ['Kapan bus tiba?', 'Bus kota tiba pukul 07.00.', 'Tolong antre di belakang.'], 1, 'Kalimat kedua menyatakan sesuatu yang bisa diperiksa.'),
      connect('b1l1-q3', 'Sambungkan kalimat dengan bentuknya.', [
        { left: 'Toko buka pukul 09.00.', right: 'Klaim' },
        { left: 'Apakah toko sudah buka?', right: 'Pertanyaan' },
        { left: 'Silakan masuk.', right: 'Perintah' }
      ], 'Klaim menyatakan sesuatu; pertanyaan dan perintah punya fungsi berbeda.'),
      choice('b1l1-q4', 'Apa yang bisa dilakukan terhadap klaim “perpustakaan tutup hari ini”?', ['Memeriksa pengumuman perpustakaan', 'Menilainya dari banyaknya emoji', 'Menganggapnya benar karena terdengar wajar'], 0, 'Jadwal dapat dicocokkan dengan pengumuman atau ditanyakan ke perpustakaan.', true),
      multi('b1l1-q5', 'Tandai semua kalimat yang berupa klaim.', ['Lapangan sekolah panjangnya 40 meter.', 'Siapa yang menjaga gerbang?', 'Kantin tutup setelah bel pulang.', 'Ayo belajar bersama.'], [0, 2], 'Kalimat pertama dan ketiga menyatakan hal yang dapat diperiksa.', false, 'read-mark'),
      choice('b1l1-q6', 'Kalimat “Wah, ramai sekali!” paling tepat disebut apa?', ['Pernyataan pengamatan atau penilaian, perlu konteks', 'Bukti pasti bahwa acara berhasil', 'Perintah kepada pembaca'], 0, 'Kata “ramai” perlu ukuran atau konteks sebelum dipakai sebagai bukti.'),
      order('b1l1-q7', 'Susun langkah awal saat menerima klaim baru.', ['Tentukan pernyataan yang diklaim', 'Cari hal yang dapat diperiksa', 'Pilih bukti atau sumber yang sesuai'], [0, 1, 2], 'Pahami dulu isi klaimnya, lalu tentukan cara pengecekannya.'),
      group('b1l1-q8', 'Kelompokkan bentuk kalimat.', ['Klaim', 'Bukan klaim'], [
        { text: 'Taman dibuka pukul 06.00.', group: 0 },
        { text: 'Kapan taman dibuka?', group: 1 },
        { text: 'Tolong jaga kebersihan.', group: 1 },
        { text: 'Jembatan itu sedang diperbaiki.', group: 0 }
      ], 'Klaim menyatakan keadaan yang bisa benar atau salah.'),
      choice('b1l1-q9', 'Ingat lagi: apakah pertanyaan “Siapa yang mengirim pesan?” merupakan klaim?', ['Bukan, itu meminta informasi', 'Ya, karena membahas pesan'], 0, 'Pertanyaan tidak menyatakan jawaban tertentu sebagai benar.', true),
      choice('b1l1-q10', 'Seseorang menulis “Pintu aula terkunci.” Apa langkah yang masuk akal?', ['Cek langsung atau tanyakan petugas aula', 'Sebarkan tanpa memeriksa', 'Simpulkan dari jumlah suka'], 0, 'Pintu dan keterangannya bisa diperiksa langsung.')
    ]
  },
  {
    number: 2,
    title: 'Fakta atau opini?',
    reading: 'Klaim faktual dapat diperiksa dengan pengamatan, dokumen, atau data yang sesuai. Opini menyampaikan selera dan penilaian seperti “bagus” atau “membosankan”; orang dapat berbeda pendapat tentangnya. Kalimat faktual tetap perlu dicek—bukan berarti otomatis benar. Perhatikan apakah ada ukuran yang jelas dan dapat dicocokkan.',
    source: BAB1_SOURCE,
    questions: [
      guess('b1l2-q1', '“Novel itu paling seru.” Fakta atau opini?', ['Opini', 'Fakta'], 0, '“Paling seru” adalah penilaian pembaca.'),
      choice('b1l2-q2', 'Pernyataan mana yang lebih mudah diverifikasi?', ['Gedung itu memiliki 4 lantai.', 'Gedung itu terlihat paling nyaman.', 'Gedung itu suasananya sempurna.'], 0, 'Jumlah lantai bisa diamati atau dicocokkan dengan data bangunan.'),
      group('b1l2-q3', 'Kelompokkan fakta yang bisa dicek dan opini.', ['Bisa dicek', 'Opini'], [
        { text: 'Pameran dibuka hari Selasa.', group: 0 },
        { text: 'Pameran itu membosankan.', group: 1 },
        { text: 'Ada 12 karya di ruang utama.', group: 0 },
        { text: 'Warna ruangannya paling indah.', group: 1 }
      ], 'Jadwal dan jumlah dapat dicek; membosankan dan paling indah adalah penilaian.'),
      choice('b1l2-q4', '“Ruang kelas terlalu panas.” Informasi apa yang membantu mengujinya?', ['Catatan suhu dengan waktu dan lokasi', 'Jumlah komentar yang setuju', 'Warna tirai kelas'], 0, 'Suhu terukur memberi ukuran; “terlalu” tetap penilaian yang perlu kriteria.'),
      multi('b1l2-q5', 'Tandai semua pernyataan yang memuat opini.', ['Menurutku jalur itu paling aman.', 'Kegiatan dimulai pukul 10.00.', 'Makanan kantin ini terasa enak.', 'Daftar hadir berisi 28 nama.'], [0, 2], '“Paling aman” dan “terasa enak” adalah penilaian, bukan ukuran yang disebutkan.'),
      connect('b1l2-q6', 'Sambungkan pernyataan dengan cara menilainya.', [
        { left: 'Jumlah peserta', right: 'Hitung daftar hadir' },
        { left: 'Rasa makanan', right: 'Selera tiap orang' },
        { left: 'Waktu mulai', right: 'Cocokkan jadwal' }
      ], 'Pilih metode yang cocok dengan jenis pernyataan.'),
      choice('b1l2-q7', 'Apakah angka di dalam kalimat otomatis membuatnya fakta benar?', ['Tidak, sumber dan cara mengukurnya tetap perlu dicek', 'Ya, angka selalu akurat'], 0, 'Angka bisa salah, tidak lengkap, atau tidak punya sumber.', true),
      order('b1l2-q8', 'Urutkan cara memeriksa klaim jumlah pengunjung.', ['Temukan angka dan periode yang dimaksud', 'Cari catatan atau sumber penghitungannya', 'Bandingkan dengan klaim yang ditulis'], [0, 1, 2], 'Periksa apa yang dihitung dan sumber datanya sebelum membandingkan.'),
      choice('b1l2-q9', 'Mana contoh opini yang ditandai jelas?', ['Menurut saya, taman itu paling menarik.', 'Taman dibuka pukul 06.00.', 'Papan taman memiliki 3 warna.'], 0, 'Frasa “menurut saya” menyatakan sudut pandang pribadi.'),
      choice('b1l2-q10', 'Ingat lagi: satu kalimat bisa memuat fakta dan opini sekaligus?', ['Bisa; pisahkan tiap bagiannya', 'Tidak, semua kalimat hanya punya satu jenis'], 0, 'Contoh: “Toko buka pukul 8” (fakta) dan “terlalu pagi” (opini).', true)
    ]
  },
  {
    number: 3,
    title: 'Bagaimana cara mengeceknya?',
    reading: 'Mulailah dengan mengubah klaim menjadi pertanyaan yang bisa dijawab. Cari sumber yang dekat dengan peristiwa atau berwenang pada topiknya, lalu periksa apa bukti yang benar-benar ditunjukkan. Satu sumber dapat keliru atau punya keterbatasan; catat tanggal, metode, dan asal datanya sebelum menyimpulkan.',
    source: BAB1_SOURCE,
    questions: [
      guess('b1l3-q1', 'Klaim: “Latihan dimulai pukul 15.00.” Sumber awal yang paling sesuai?', ['Pengumuman panitia latihan', 'Komentar akun yang tidak dikenal'], 0, 'Panitia atau pengumuman resmi paling dekat dengan jadwal kegiatan.'),
      choice('b1l3-q2', 'Pesan menyebut jalan ditutup besok. Apa yang sebaiknya dicari?', ['Pemberitahuan dari pengelola jalan atau pemerintah setempat', 'Pesan lain yang hanya mengulang klaim', 'Jumlah orang yang membagikan'], 0, 'Pihak yang mengelola jalan dapat memberi informasi penutupan.'),
      order('b1l3-q3', 'Susun proses pengecekan klaim jadwal.', ['Tulis klaim persis seperti yang diterima', 'Temukan kanal sumber jadwal', 'Cocokkan tanggal dan rincian'], [0, 1, 2], 'Rincian yang cocok menghindari salah membaca jadwal.'),
      connect('b1l3-q4', 'Pasangkan klaim dengan sumber yang cocok.', [
        { left: 'Isi peraturan', right: 'Naskah peraturan resmi' },
        { left: 'Waktu kereta', right: 'Jadwal operator' },
        { left: 'Hasil pertandingan', right: 'Catatan penyelenggara' }
      ], 'Sumber yang tepat bergantung pada hal yang diperiksa.'),
      multi('b1l3-q5', 'Pilih langkah yang membantu memeriksa foto tanpa tanggal.', ['Cari unggahan lebih awal', 'Bandingkan ciri lokasi', 'Anggap benar karena fotonya tajam', 'Telusuri keterangan dari pengunggah'], [0, 1, 3], 'Asal, waktu, dan lokasi foto perlu ditelusuri; kualitas gambar bukan bukti keaslian.'),
      choice('b1l3-q6', 'Sebuah tangkapan layar menampilkan pengumuman. Langkah yang berguna?', ['Cari pengumuman yang sama di kanal aslinya', 'Percaya karena memakai logo', 'Sebarkan sebelum tautannya hilang'], 0, 'Logo dan tangkapan layar mudah disalin; cari sumber aslinya.', true),
      group('b1l3-q7', 'Pilih sumber langsung atau kabar berantai.', ['Lebih langsung', 'Berantai / belum jelas'], [
        { text: 'Jadwal pada situs operator', group: 0 },
        { text: 'Teman mendengar dari teman', group: 1 },
        { text: 'Pengumuman sekolah bertanggal', group: 0 },
        { text: 'Tangkapan layar tanpa tautan', group: 1 }
      ], 'Sumber yang dapat dibuka dan diperiksa lebih dekat ke informasi asal.'),
      choice('b1l3-q8', 'Ingat lagi: mengapa tanggal penting saat memeriksa kabar?', ['Informasi bisa berubah dan kabar lama bisa dibagikan ulang', 'Tanggal membuat semua kabar benar'], 0, 'Tanggal memberi konteks kapan informasi berlaku.', true),
      choice('b1l3-q9', 'Dua unggahan memakai kata-kata yang sama. Apakah itu dua konfirmasi independen?', ['Belum tentu; keduanya mungkin menyalin sumber yang sama', 'Pasti, karena akun berbeda'], 0, 'Periksa apakah sumbernya benar-benar berbeda.'),
      choice('b1l3-q10', 'Sumber resmi belum ditemukan. Kesimpulan paling jujur?', ['Belum dapat dikonfirmasi', 'Klaim pasti benar', 'Klaim pasti bohong'], 0, 'Ketiadaan sumber yang ditemukan belum membuktikan klaim benar atau salah.')
    ]
  },
  {
    number: 4,
    title: 'Bisa dicek bukan berarti benar',
    reading: 'Suatu pernyataan dapat diuji tetapi hasil pemeriksaannya belum diketahui. Bukti yang relevan dapat mendukung atau membantah klaim; bukti yang kurang tidak memberi jawaban pasti. “Belum cukup bukti” adalah kesimpulan yang berguna ketika data belum tersedia, saling bertentangan, atau tidak menjawab pertanyaan.',
    source: BAB1_SOURCE,
    questions: [
      guess('b1l4-q1', '“Jumlah peserta acara mencapai 500.” Apakah ini pasti benar karena ada angka?', ['Tidak, angka dan sumbernya perlu diperiksa', 'Ya, angka selalu bukti'], 0, 'Angka hanya klaim sampai cara hitung dan sumbernya diperiksa.'),
      choice('b1l4-q2', 'Data yang ada belum memastikan klaim taman dibuka kembali. Kesimpulan?', ['Belum cukup bukti', 'Pasti dibuka', 'Pasti tidak dibuka'], 0, 'Kesimpulan harus sesuai dengan bukti yang tersedia.'),
      connect('b1l4-q3', 'Sambungkan hasil pemeriksaan dengan arti.', [
        { left: 'Bukti mendukung', right: 'Ada dukungan untuk klaim' },
        { left: 'Bukti membantah', right: 'Ada bukti yang tidak cocok' },
        { left: 'Belum cukup bukti', right: 'Belum bisa dipastikan' }
      ], 'Hasil pemeriksaan berbeda dari dugaan awal; gunakan istilah yang sesuai.'),
      multi('b1l4-q4', 'Pilih keadaan yang layak disebut “belum cukup bukti”.', ['Data penting belum tersedia', 'Sumber saling bertentangan dan belum ditelusuri', 'Satu dokumen langsung sudah cocok lengkap', 'Angka tidak menyebut periode'], [0, 1, 3], 'Kekosongan data, pertentangan, atau angka tanpa periode membatasi kesimpulan.'),
      choice('b1l4-q5', 'Klaim “semua tanaman tumbuh lebih cepat” didukung foto satu pot. Apa batas bukti itu?', ['Satu pot belum mewakili semua tanaman', 'Foto selalu salah', 'Tidak ada yang bisa diperiksa'], 0, 'Contoh tunggal tidak cukup untuk menyimpulkan tentang semua tanaman.', true),
      order('b1l4-q6', 'Urutkan cara menyimpulkan dari data terbatas.', ['Catat apa yang ditunjukkan bukti', 'Catat apa yang belum diketahui', 'Gunakan kesimpulan sementara yang terbatas'], [0, 1, 2], 'Pernyataan batas membuat kesimpulan tidak melampaui bukti.'),
      group('b1l4-q7', 'Kelompokkan pernyataan hasil pengecekan.', ['Kesimpulan terbatas', 'Klaim berlebihan'], [
        { text: 'Dua catatan mendukung kejadian di lokasi itu.', group: 0 },
        { text: 'Satu saksi membuktikan semua kejadian serupa.', group: 1 },
        { text: 'Waktu kejadian belum dapat dipastikan.', group: 0 },
        { text: 'Tidak ada data berarti kejadian mustahil.', group: 1 }
      ], 'Kesimpulan yang baik menyebut batas data, bukan mengubah kekosongan menjadi kepastian.'),
      choice('b1l4-q8', 'Ingat lagi: apakah “belum terbukti” sama artinya dengan “pasti salah”?', ['Tidak, itu berarti bukti yang ada belum cukup', 'Ya, maknanya selalu sama'], 0, 'Status bukti yang belum cukup tidak otomatis membantah klaim.', true),
      choice('b1l4-q9', 'Hasil awal berbeda dari laporan lain. Langkah tepat?', ['Periksa metode dan periode keduanya', 'Pilih yang paling sering dibagikan', 'Sembunyikan hasil yang berbeda'], 0, 'Perbedaan dapat muncul dari cara ukur atau waktu yang berlainan.'),
      choice('b1l4-q10', 'Kalimat mana yang paling hati-hati?', ['Data yang tersedia belum cukup untuk memastikan penyebabnya.', 'Data ini membuktikan semua hal.', 'Penyebabnya sudah jelas tanpa perlu dicek.'], 0, 'Kalimat pertama menyatakan batas bukti secara langsung.')
    ]
  },
  {
    number: 5,
    title: 'Opini yang menyamar',
    reading: 'Ungkapan seperti “semua orang tahu”, “jelas terbukti”, atau “yang terbaik” dapat membuat penilaian terdengar seperti fakta. Kata-kata yang meyakinkan bukan pengganti data. Tanyakan siapa yang mengukur, apa ukuran yang dipakai, dan apakah sumbernya dapat diperiksa secara mandiri.',
    source: BAB1_SOURCE,
    questions: [
      guess('b1l5-q1', '“Semua orang setuju acara itu gagal.” Apa yang perlu ditanyakan?', ['Siapa yang ditanya dan bagaimana “gagal” diukur?', 'Berapa banyak tanda serunya?'], 0, 'Klaim tentang semua orang dan kata “gagal” perlu data serta ukuran.'),
      choice('b1l5-q2', 'Pernyataan mana memakai penilaian tanpa ukuran?', ['Jelas, desain ini paling bagus.', 'Desain ini dipublikasikan Selasa.', 'Berkas desain berukuran 4 MB.'], 0, '“Paling bagus” perlu kriteria dan pendapat siapa yang dinilai.'),
      multi('b1l5-q3', 'Tandai frasa yang terdengar pasti tetapi belum menunjukkan bukti.', ['Semua orang tahu', 'Data di laporan halaman 3', 'Terbukti paling hebat', 'Tak diragukan lagi'], [0, 2, 3], 'Frasa itu menambah kesan yakin, bukan rincian bukti yang dapat dicek.'),
      connect('b1l5-q4', 'Sambungkan kata penilaian dengan pertanyaan pemeriksaan.', [
        { left: 'Paling aman', right: 'Ukuran risiko apa?' },
        { left: 'Semua suka', right: 'Siapa yang disurvei?' },
        { left: 'Terbukti ampuh', right: 'Bukti dan metodenya apa?' }
      ], 'Minta ukuran dan metode yang mendasari kata-kata kuat.'),
      choice('b1l5-q5', 'Iklan menyebut “produk nomor satu”. Bukti apa yang perlu dicari?', ['Dasar pemeringkatan dan pihak yang membuatnya', 'Warna kemasan', 'Jumlah tanda seru'], 0, 'Klaim peringkat perlu sumber, kriteria, dan waktu penilaian.', true),
      group('b1l5-q6', 'Pisahkan pengamatan dari penilaian.', ['Pengamatan terukur', 'Penilaian'], [
        { text: 'Ada 18 kursi di ruangan.', group: 0 },
        { text: 'Ruangan ini membosankan.', group: 1 },
        { text: 'Lampu menyala pukul 19.00.', group: 0 },
        { text: 'Cahayanya terlalu silau.', group: 1 }
      ], 'Jumlah dan waktu dapat diamati; membosankan dan terlalu silau adalah penilaian.'),
      choice('b1l5-q7', 'Bagaimana mengubah “tempat ini paling nyaman” menjadi klaim yang bisa diuji?', ['Tentukan ukuran, misalnya suhu atau tingkat kebisingan', 'Tambahkan kata “pasti”', 'Tanyakan berapa kali dibagikan'], 0, 'Ukuran yang jelas memungkinkan pemeriksaan yang lebih terarah.'),
      order('b1l5-q8', 'Susun pertanyaan untuk menilai klaim “paling populer”.', ['Tentukan arti “populer”', 'Cari data dan periode yang dipakai', 'Bandingkan kelompok yang sama'], [0, 1, 2], 'Kriteria dan periode perlu jelas sebelum angka dibandingkan.'),
      choice('b1l5-q9', 'Ingat lagi: apakah kata “terbukti” sendiri menunjukkan bukti?', ['Tidak, tanyakan siapa membuktikan dan dengan data apa', 'Ya, kata itu sudah cukup'], 0, 'Kata tersebut perlu didukung sumber atau metode nyata.', true),
      choice('b1l5-q10', 'Balasan paling tepat pada opini yang disajikan sebagai fakta?', ['“Ukuran atau sumber apa yang mendukung penilaian itu?”', '“Kamu pasti bohong.”', '“Semua pendapatmu salah.”'], 0, 'Pertanyaan netral membantu mencari dasar klaim tanpa menyerang orang.')
    ]
  },
  {
    number: 6,
    title: 'Kalimat campuran dan alasan',
    reading: 'Satu kalimat dapat berisi fakta, tafsiran, dan opini sekaligus. Pisahkan tiap bagiannya, lalu cari alasan yang menghubungkan bukti dengan kesimpulan. Alasan yang baik relevan dan dapat diperiksa; suara paling keras atau kalimat paling emosional tidak otomatis membuat hubungan itu kuat.',
    source: BAB1_SOURCE,
    questions: [
      guess('b1l6-q1', '“Kelas mulai pukul 07.00, terlalu pagi.” Bagian opininya?', ['“terlalu pagi”', '“Kelas mulai pukul 07.00”'], 0, 'Waktu mulai dapat dicek, sedangkan “terlalu pagi” adalah penilaian.'),
      choice('b1l6-q2', 'Alasan mana mendukung usulan menambah lampu taman?', ['Jalur dipakai malam dan beberapa titik kurang terang', 'Lampu baru terlihat keren', 'Semua orang suka warna lampunya'], 0, 'Alasan pertama berkaitan langsung dengan kebutuhan penerangan.'),
      connect('b1l6-q3', 'Sambungkan bagian argumen dengan perannya.', [
        { left: 'Taman dipakai setelah gelap', right: 'Informasi pendukung' },
        { left: 'Tambahkan penerangan di jalur utama', right: 'Usulan' },
        { left: 'Jalur perlu aman dilalui', right: 'Alasan / tujuan' }
      ], 'Argumen menghubungkan informasi dan alasan dengan usulan.'),
      multi('b1l6-q4', 'Kalimat: “Antrean panjang, maka makanannya pasti enak.” Pilih semua yang tepat.', ['Antrean panjang adalah pengamatan', '“Pasti enak” adalah kesimpulan yang belum terbukti', 'Antrean membuktikan rasa makanan', 'Perlu bukti lain tentang rasa'], [0, 1, 3], 'Panjang antrean tidak mengukur rasa makanan secara langsung.'),
      choice('b1l6-q5', 'Bukti terbaik untuk alasan “ruang perlu ventilasi” adalah...', ['Catatan kondisi suhu dan aliran udara di ruang itu', 'Komentar bahwa jendelanya cantik', 'Jumlah unggahan tentang ruangan'], 0, 'Kondisi ruang relevan terhadap kebutuhan ventilasi.', true),
      order('b1l6-q6', 'Rangkai argumen pendek yang bisa diperiksa.', ['Sebutkan informasi yang diketahui', 'Jelaskan kaitannya dengan usulan', 'Buat kesimpulan secukupnya'], [0, 1, 2], 'Kesimpulan mengikuti bukti lewat alasan yang relevan.'),
      group('b1l6-q7', 'Kelompokkan fakta dan penilaian dalam kalimat.', ['Bisa diperiksa', 'Penilaian'], [
        { text: 'Bus tiba pukul 08.15.', group: 0 },
        { text: 'Bus itu sangat lambat.', group: 1 },
        { text: 'Perjalanan memakan 35 menit.', group: 0 },
        { text: 'Perjalanan itu melelahkan.', group: 1 }
      ], 'Waktu dapat dihitung; lambat dan melelahkan memerlukan konteks atau penilaian.'),
      choice('b1l6-q8', 'Ingat lagi: apakah bukti yang benar selalu relevan dengan kesimpulan?', ['Tidak; bukti juga harus berkaitan dengan klaim', 'Ya, semua data mendukung semua klaim'], 0, 'Data yang benar tetapi tidak berkaitan tidak menguatkan kesimpulan.', true),
      choice('b1l6-q9', 'Argumen “program pasti berhasil karena pemimpinnya populer” lemah karena...', ['Popularitas bukan bukti keberhasilan program', 'Popularitas tidak pernah dapat diukur', 'Pemimpin tidak boleh dikenal'], 0, 'Keberhasilan perlu ukuran hasil yang sesuai, bukan reputasi saja.'),
      choice('b1l6-q10', 'Kesimpulan mana paling sepadan dengan bukti satu kelas?', ['Pada kelas yang diamati, 6 siswa memakai bus.', 'Semua siswa di kota memakai bus.', 'Bus pasti moda terbaik.'], 0, 'Kesimpulan dibatasi pada kelompok yang benar-benar diamati.')
    ]
  },
  {
    number: 7,
    title: 'Bukti dan cerita',
    reading: 'Cerita pengalaman pribadi dapat menjadi petunjuk awal, tetapi satu kejadian biasanya belum cukup untuk menjelaskan sebab atau mewakili banyak orang. Kejadian dapat memiliki beberapa penjelasan. Catat apa yang diamati langsung, apa yang hanya didengar, lalu cari bukti tambahan yang relevan.',
    source: BAB1_SOURCE,
    questions: [
      choice('b1l7-q1', 'Percaya atau cek? Seseorang merasa pusing setelah naik wahana. Apa yang dapat disimpulkan?', ['Perlu informasi lain sebelum menyimpulkan penyebab', 'Wahana pasti membuat semua orang pusing'], 0, 'Urutan kejadian belum membuktikan hubungan sebab-akibat.', false, [
        chatLine('Rani', 'Adikku pusing setelah naik wahana itu.'),
        chatLine('Bima', 'Berarti wahana itu pasti bikin semua orang pusing?')
      ], 'trust-check'),
      choice('b1l7-q2', 'Mana contoh laporan langsung?', ['Saya melihat papan pengumuman dipasang pagi ini.', 'Teman saya dengar dari sepupunya.', 'Ada pesan anonim yang bilang begitu.'], 0, 'Laporan langsung menyebut apa yang dialami oleh pembicara sendiri.'),
      connect('b1l7-q3', 'Sambungkan jenis informasi dengan batasnya.', [
        { left: 'Pengalaman satu orang', right: 'Belum mewakili semua orang' },
        { left: 'Kabar dari perantara', right: 'Asal perlu ditelusuri' },
        { left: 'Catatan bertanggal', right: 'Dapat dicocokkan waktunya' }
      ], 'Tiap bentuk informasi memberi petunjuk dengan batas yang berbeda.'),
      multi('b1l7-q4', 'Apa yang membantu menilai cerita tentang kejadian?', ['Kapan dan di mana terjadi', 'Apakah penutur melihatnya langsung', 'Menganggap satu cerita berlaku untuk semua', 'Mencari sumber lain yang independen'], [0, 1, 3], 'Waktu, kedekatan, dan konfirmasi independen menambah konteks.'),
      group('b1l7-q5', 'Kelompokkan sumber cerita.', ['Pengamatan langsung', 'Dengar dari orang lain'], [
        { text: 'Saya membaca surat itu sendiri.', group: 0 },
        { text: 'Kata teman dari grup lain.', group: 1 },
        { text: 'Saya melihat keran diperbaiki.', group: 0 },
        { text: 'Katanya ada yang mengeluh.', group: 1 }
      ], 'Bedakan pengalaman langsung dari kabar yang berpindah melalui perantara.', true),
      choice('b1l7-q6', 'Dua orang bercerita hal serupa. Apa pertanyaan lanjutan yang berguna?', ['Apakah mereka mengamati kejadian yang sama atau berbagi sumber?', 'Siapa yang lebih populer?', 'Siapa yang berbicara lebih keras?'], 0, 'Cerita serupa bisa berasal dari satu sumber yang sama.'),
      order('b1l7-q7', 'Susun pemeriksaan cerita pengalaman.', ['Catat kejadian dan waktu yang disebut', 'Cari penjelasan lain yang mungkin', 'Cocokkan dengan sumber atau data tambahan'], [0, 1, 2], 'Pemeriksaan tidak berhenti pada urutan “sesudah itu”.'),
      choice('b1l7-q8', 'Ingat lagi: apakah “setelah” membuktikan “karena”?', ['Tidak; urutan waktu saja belum menunjukkan sebab', 'Ya, jika dua kejadian berdekatan'], 0, 'Korelasi waktu belum membuktikan penyebab.', true),
      choice('b1l7-q9', 'Pesan menyebut seorang siswa terlambat setelah naik bus. Kesimpulan yang adil?', ['Kita belum tahu penyebab keterlambatannya', 'Bus selalu terlambat', 'Siswa itu pasti berbohong'], 0, 'Tanpa jadwal dan keterangan lain, penyebab belum diketahui.'),
      choice('b1l7-q10', 'Apa cara memakai cerita pribadi secara bertanggung jawab?', ['Sebut sebagai pengalaman itu dan jangan menggeneralisasi', 'Ubah menjadi bukti pasti bagi semua', 'Hapus rincian waktu dan tempat'], 0, 'Label yang tepat menjaga batas cerita tetap jelas.')
    ]
  },
  {
    number: 8,
    title: 'Memilih sumber',
    reading: 'Sumber dapat dinilai dari kedekatannya dengan informasi, keahlian yang relevan, transparansi, tanggal, dan kepentingannya. Sumber resmi pun tetap perlu dibaca sesuai topiknya; logo atau banyak pengikut tidak menjamin semua unggahannya akurat. Periksa apa yang dijelaskan dan apakah pembaca dapat menelusurinya.',
    source: BAB1_SOURCE,
    questions: [
      guess('b1l8-q1', 'Untuk jadwal sekolah, sumber awal yang paling tepat?', ['Kanal pengumuman sekolah', 'Akun anonim yang baru membahasnya'], 0, 'Sekolah adalah pihak yang menetapkan jadwalnya.'),
      choice('b1l8-q2', 'Apa yang sebaiknya dicek pada sebuah sumber?', ['Identitas, tanggal, metode, dan asal datanya', 'Jumlah emoji saja', 'Warna logo saja'], 0, 'Rincian itu membantu menilai relevansi dan keterlacakan sumber.'),
      group('b1l8-q3', 'Kelompokkan ciri sumber yang bisa diperiksa.', ['Membantu penilaian', 'Belum cukup sebagai jaminan'], [
        { text: 'Menjelaskan cara mengumpulkan data', group: 0 },
        { text: 'Memiliki banyak pengikut', group: 1 },
        { text: 'Mencantumkan tanggal dan dokumen asal', group: 0 },
        { text: 'Memakai lambang yang tampak resmi', group: 1 }
      ], 'Transparansi dan dokumen membantu; popularitas dan tampilan saja tidak menjamin.'),
      connect('b1l8-q4', 'Pasangkan klaim dengan pemeriksa yang sesuai.', [
        { left: 'Aturan layanan publik', right: 'Dokumen dari instansi terkait' },
        { left: 'Kandungan produk', right: 'Label dan keterangan produsen' },
        { left: 'Hasil survei', right: 'Laporan metode dan sampel' }
      ], 'Sumber perlu sesuai dengan topik klaim.'),
      multi('b1l8-q5', 'Tandai tanda transparansi pada sumber.', ['Nama penulis dan tanggal', 'Tautan menuju dokumen asal', 'Metode pengumpulan data', 'Pernyataan “percaya saja”'], [0, 1, 2], 'Rincian yang dapat dilacak memungkinkan pemeriksaan lebih lanjut.'),
      choice('b1l8-q6', 'Akun ahli membahas topik di luar bidangnya. Apa sikap terbaik?', ['Cari keahlian yang sesuai dan sumber tambahan', 'Anggap semua pernyataannya benar', 'Abaikan semua informasi dari akun itu'], 0, 'Keahlian perlu relevan dengan klaim yang dibahas.', true),
      order('b1l8-q7', 'Urutkan pemeriksaan sederhana terhadap sumber.', ['Cari siapa pengelolanya', 'Lihat tanggal dan dokumen yang dirujuk', 'Bandingkan dengan sumber independen'], [0, 1, 2], 'Identitas, rujukan, lalu pembanding memberi gambaran yang lebih kuat.'),
      choice('b1l8-q8', 'Ingat lagi: centang verifikasi membuktikan setiap isi unggahan benar?', ['Tidak; identitas dan kebenaran isi adalah hal berbeda', 'Ya, semua unggahan pasti benar'], 0, 'Tanda identitas bukan pemeriksaan atas setiap klaim.', true),
      choice('b1l8-q9', 'Situs menampilkan angka tetapi tidak menjelaskan sumber. Langkah tepat?', ['Cari laporan asal atau metode angka itu', 'Anggap benar karena desainnya rapi', 'Salin tanpa konteks'], 0, 'Rujukan asal diperlukan untuk menilai dan mengulang pemeriksaan.'),
      choice('b1l8-q10', 'Sumber yang paling layak dibandingkan dengan kabar perubahan jadwal?', ['Pengumuman terbaru dari penyelenggara jadwal', 'Tangkapan layar lama tanpa tanggal', 'Komentar orang yang tidak menyebut sumber'], 0, 'Informasi terbaru dari pengelola sesuai dengan klaim jadwal.')
    ]
  },
  {
    number: 9,
    title: 'Bukti yang relevan',
    reading: 'Bukti yang kuat bukan hanya bukti yang nyata; bukti itu juga harus berkaitan dengan klaim yang sedang dinilai. Sebuah foto dapat menunjukkan keadaan pada satu waktu, tetapi belum tentu menjelaskan penyebab atau mewakili wilayah yang lebih luas. Cocokkan jenis bukti dengan pertanyaan yang hendak dijawab.',
    source: BAB1_SOURCE,
    questions: [
      guess('b1l9-q1', 'Foto antrean panjang membuktikan makanan di sana paling enak?', ['Tidak, foto antrean tidak mengukur rasa', 'Ya, antrean selalu membuktikan rasa'], 0, 'Foto memberi petunjuk tentang antrean, bukan penilaian rasa.'),
      choice('b1l9-q2', 'Klaim: “Lampu jalan mati tadi malam.” Bukti relevan?', ['Catatan pemeriksaan lampu di lokasi dan waktu itu', 'Foto lampu dari jalan lain', 'Ulasan tentang warna lampu'], 0, 'Bukti sebaiknya terkait lokasi dan waktu klaim.'),
      connect('b1l9-q3', 'Pasangkan klaim dengan bukti yang relevan.', [
        { left: 'Jadwal acara berubah', right: 'Pengumuman penyelenggara bertanggal' },
        { left: 'Jembatan ditutup', right: 'Pemberitahuan pengelola jembatan' },
        { left: 'Suhu ruang meningkat', right: 'Catatan termometer bertanggal' }
      ], 'Bukti yang relevan menjawab klaim yang sama.'),
      multi('b1l9-q4', 'Apa yang membuat sebuah bukti lebih mudah dinilai?', ['Asal dan tanggalnya diketahui', 'Metodenya dijelaskan', 'Topiknya berbeda dari klaim', 'Bisa dicocokkan dengan sumber lain'], [0, 1, 3], 'Asal, tanggal, metode, dan pembanding membantu menilai kekuatan bukti.'),
      group('b1l9-q5', 'Kelompokkan bukti menurut klaim antrean.', ['Relevan', 'Tidak langsung relevan'], [
        { text: 'Catatan waktu tunggu pada loket itu', group: 0 },
        { text: 'Foto gedung di kota lain', group: 1 },
        { text: 'Jumlah petugas yang bertugas saat itu', group: 0 },
        { text: 'Komentar soal musik di ruangan', group: 1 }
      ], 'Waktu tunggu dan jumlah petugas berkaitan lebih langsung dengan antrean.'),
      choice('b1l9-q6', 'Sebuah dokumen mendukung klaim, tetapi dibuat sebelum kebijakan berubah. Apa yang perlu dicek?', ['Apakah dokumen itu masih berlaku pada tanggal klaim', 'Apakah sampulnya menarik', 'Apakah banyak orang menyukainya'], 0, 'Bukti lama mungkin tidak menggambarkan kondisi saat ini.', true),
      order('b1l9-q7', 'Rangkai penilaian bukti untuk klaim kerusakan fasilitas.', ['Cocokkan bukti dengan lokasi dan waktu', 'Periksa siapa yang membuat catatan', 'Bandingkan dengan pemeriksaan lain'], [0, 1, 2], 'Konteks, asal, dan pembanding membantu menilai bukti.'),
      choice('b1l9-q8', 'Ingat lagi: apakah bukti yang benar tentang topik lain menguatkan klaim ini?', ['Tidak, bukti harus relevan', 'Ya, semua bukti saling menguatkan'], 0, 'Kebenaran bukti tidak otomatis membuatnya relevan.', true),
      choice('b1l9-q9', 'Sebuah video menunjukkan satu kendaraan melaju cepat. Apa yang belum diketahui?', ['Kecepatan terukur dan kondisi kejadian', 'Warna kendaraan saja', 'Jumlah penonton video'], 0, 'Tanpa ukuran atau konteks, video saja tidak mengungkap kecepatan pasti.'),
      choice('b1l9-q10', 'Bukti apa paling tepat untuk memeriksa klaim “perpustakaan punya 300 buku baru”?', ['Catatan inventaris dengan tanggal dan kategori buku', 'Foto satu rak tanpa rincian', 'Pendapat bahwa koleksinya terlihat banyak'], 0, 'Inventaris dapat menunjukkan jumlah dan tanggal pencatatan.')
    ]
  },
  {
    number: 10,
    title: 'Angka perlu konteks',
    reading: 'Persentase dan angka ringkas perlu konteks: jumlah awal, jumlah orang yang dihitung, periode, serta cara pengukuran. “Naik 50%” dapat berarti jumlah kecil bila nilai awalnya kecil. Grafik pun dapat mengubah kesan jika sumbu atau rentang waktunya tidak jelas. Cari tabel atau laporan asal sebelum menafsirkan angka.',
    source: BAB1_SOURCE,
    questions: [
      guess('b1l10-q1', '“Peserta naik 50%.” Pertanyaan pertama yang berguna?', ['Naik dari berapa menjadi berapa, dan pada periode apa?', 'Warna grafiknya apa?'], 0, 'Nilai awal dan rentang waktu memberi arti pada persentase.'),
      choice('b1l10-q2', 'Survei menyebut 80% setuju. Informasi apa yang penting?', ['Jumlah dan cara peserta dipilih', 'Jumlah warna pada poster', 'Nama pembuat ilustrasi saja'], 0, 'Sampel dan metode menentukan cara membaca hasil survei.'),
      multi('b1l10-q3', 'Tandai konteks yang membantu memahami angka.', ['Periode pengukuran', 'Jumlah peserta atau unit', 'Cara mengumpulkan data', 'Jumlah orang yang meneruskan poster'], [0, 1, 2], 'Periode, ukuran sampel, dan metode memberi konteks; sebaran poster tidak.'),
      connect('b1l10-q4', 'Sambungkan angka dengan konteks yang perlu dicari.', [
        { left: 'Naik 30%', right: 'Nilai awal dan nilai akhir' },
        { left: '7 dari 10 setuju', right: 'Siapa yang ditanya' },
        { left: 'Rekor tahunan', right: 'Rentang tahun pembanding' }
      ], 'Setiap angka memerlukan pembanding yang sesuai.'),
      choice('b1l10-q5', 'Survei dilakukan pada satu kelas. Kesimpulan paling hati-hati?', ['Hasil itu menggambarkan responden kelas tersebut', 'Semua murid di negeri ini setuju', 'Tidak ada seorang pun yang berbeda'], 0, 'Sampel satu kelas tidak otomatis mewakili populasi yang lebih luas.', true),
      group('b1l10-q6', 'Kelompokkan informasi yang memberi konteks angka.', ['Konteks data', 'Tidak menjelaskan angka'], [
        { text: 'Data dicatat selama 3 bulan.', group: 0 },
        { text: 'Jumlah responden 240 orang.', group: 0 },
        { text: 'Grafik memakai warna hijau.', group: 1 },
        { text: 'Pertanyaan survei dicantumkan.', group: 0 }
      ], 'Waktu, sampel, dan pertanyaan membantu; warna tidak menjelaskan metode.'),
      order('b1l10-q7', 'Susun pemeriksaan klaim persentase.', ['Temukan jumlah atau nilai dasar', 'Periksa periode dan sampel', 'Bandingkan dengan laporan asal'], [0, 1, 2], 'Angka perlu dibaca bersama dasar, waktu, dan sumbernya.'),
      choice('b1l10-q8', 'Ingat lagi: apakah kenaikan 50% selalu lebih besar daripada kenaikan 10 orang?', ['Tidak; perlu tahu jumlah awal dan satuannya', 'Ya, persentase selalu lebih besar'], 0, 'Persentase dan jumlah absolut menjawab pertanyaan yang berbeda.', true),
      choice('b1l10-q9', 'Grafik tidak menunjukkan skala sumbu. Apa yang sebaiknya dilakukan?', ['Cari grafik atau tabel asal dengan sumbu lengkap', 'Tebak dari bentuk batang', 'Sebarkan kesimpulannya'], 0, 'Skala yang lengkap diperlukan untuk membaca perbandingan.'),
      choice('b1l10-q10', 'Klaim “jumlah keluhan berlipat” tidak menyebut angka awal. Respons tepat?', ['Minta jumlah pada tiap periode dan sumber pencatatan', 'Anggap kenaikannya sangat besar', 'Simpulkan penyebabnya dari judul'], 0, 'Jumlah awal dan data per periode membantu memeriksa klaim.')
    ]
  },
  {
    number: 11,
    title: 'Memilih klaim penting',
    reading: 'Saat banyak klaim beredar, pilih yang dapat diperiksa dan berpotensi berdampak pada keputusan orang. Pertimbangkan jangkauan, risiko, dan apakah ada bukti yang bisa dicari. Klaim yang mengejutkan tidak otomatis paling penting; jelaskan mengapa pemeriksaan diperlukan tanpa ikut menyebarkannya lebih luas.',
    source: BAB1_SOURCE,
    questions: [
      guess('b1l11-q1', 'Mana yang lebih perlu segera diperiksa sebelum warga bertindak?', ['“Jembatan ditutup hari ini”', '“Warna bangunan paling cantik”'], 0, 'Kabar penutupan dapat memengaruhi perjalanan dan bisa dicek.'),
      choice('b1l11-q2', 'Kriteria mana membantu menentukan prioritas pemeriksaan?', ['Dampak, jangkauan, dan kemungkinan mengecek', 'Jumlah tanda seru saja', 'Apakah klaim mendukung pendapat kita'], 0, 'Prioritaskan klaim yang berdampak dan dapat diperiksa.'),
      group('b1l11-q3', 'Kelompokkan klaim menurut dampak langsungnya.', ['Dampak keputusan', 'Penilaian pribadi'], [
        { text: 'Pusat layanan tutup hari ini.', group: 0 },
        { text: 'Kue ini paling enak.', group: 1 },
        { text: 'Air di gedung tidak layak dipakai.', group: 0 },
        { text: 'Lagu itu terlalu panjang.', group: 1 }
      ], 'Klaim tentang layanan atau keselamatan dapat memengaruhi tindakan, sedangkan selera pribadi berbeda.'),
      connect('b1l11-q4', 'Pasangkan klaim dengan alasan prioritasnya.', [
        { left: 'Jadwal evakuasi berubah', right: 'Dapat mengubah tindakan warga' },
        { left: 'Warna poster paling bagus', right: 'Selera, dampak terbatas' },
        { left: 'Obat tertentu aman untuk semua', right: 'Dapat memengaruhi keputusan kesehatan' }
      ], 'Prioritas mempertimbangkan dampak, bukan sensasi.'),
      multi('b1l11-q5', 'Pilih alasan yang masuk akal untuk memeriksa klaim lebih dulu.', ['Dapat mengubah keputusan banyak orang', 'Ada sumber resmi yang bisa dicek', 'Klaim mendukung keyakinan kita', 'Dapat menimbulkan risiko bila salah'], [0, 1, 3], 'Dampak dan kemungkinan pengecekan lebih relevan daripada kesesuaian dengan pendapat sendiri.'),
      choice('b1l11-q6', 'Klaim viral berdampak besar tetapi belum ada sumber. Apa tindakan bijak?', ['Tahan sebaran dan cari pihak yang relevan untuk ditanya', 'Sebarkan agar lebih banyak orang menilai', 'Buat angka perkiraan'], 0, 'Mengurangi sebaran sambil mencari sumber mencegah kebingungan bertambah.', true),
      order('b1l11-q7', 'Urutkan penentuan prioritas klaim.', ['Nilai dampak jika klaim salah', 'Tentukan apakah bisa diperiksa', 'Pilih langkah cek yang aman dan relevan'], [0, 1, 2], 'Dampak, keterperiksaan, dan metode menjadi dasar prioritas.'),
      choice('b1l11-q8', 'Ingat lagi: apakah klaim populer pasti paling berdampak?', ['Tidak; popularitas dan dampak adalah hal berbeda', 'Ya, jumlah bagikan mengukur dampak dengan tepat'], 0, 'Jangkauan dapat menjadi konteks, tetapi tidak menggantikan pertimbangan dampak.', true),
      choice('b1l11-q9', 'Mana tindakan yang tidak memperbesar klaim berbahaya?', ['Bagikan koreksi dengan tautan sumber dan konteks seperlunya', 'Ulangi klaim di judul dengan huruf besar', 'Tambahkan spekulasi'], 0, 'Koreksi ringkas dengan sumber dapat memberi konteks tanpa mengulang sensasi.'),
      choice('b1l11-q10', 'Klaim berdampak rendah tetapi mudah diperiksa. Apa pilihan yang masuk akal?', ['Catat dan cek sesuai waktu yang tersedia', 'Nyatakan pasti salah', 'Ubah jadi kabar darurat'], 0, 'Prioritas mengatur urutan kerja, bukan menentukan hasil sebelum pengecekan.')
    ]
  },
  {
    number: 12,
    title: 'Mencari bukti independen',
    reading: 'Beberapa halaman yang menyalin satu unggahan tetap dapat berasal dari satu sumber saja. Cari dokumen asli, data primer, atau laporan independen yang menjelaskan cara memperoleh informasinya. Bandingkan rincian dan tanggalnya; jangan menghitung salinan sebagai konfirmasi terpisah.',
    source: BAB1_SOURCE,
    questions: [
      guess('b1l12-q1', 'Tiga akun menyalin teks pesan yang sama. Berapa sumber asal yang sudah diketahui?', ['Belum tentu tiga; bisa satu sumber yang disalin', 'Pasti tiga sumber independen'], 0, 'Akun berbeda tidak membuktikan asal informasinya berbeda.'),
      choice('b1l12-q2', 'Cara mencari sumber asli dari kutipan berita?', ['Buka tautan dan cari laporan atau dokumen yang dirujuk', 'Hitung komentar di berita', 'Percaya dari judul'], 0, 'Tautan atau dokumen yang dirujuk dapat menunjukkan sumber awal.'),
      connect('b1l12-q3', 'Pasangkan jenis halaman dengan perannya.', [
        { left: 'Laporan penelitian', right: 'Sumber berisi metode dan hasil' },
        { left: 'Unggahan yang mengutip laporan', right: 'Perantara yang perlu dicocokkan' },
        { left: 'Salinan tanpa tautan', right: 'Asal belum terverifikasi' }
      ], 'Telusuri asal, bukan hanya pengulangan isi.'),
      multi('b1l12-q4', 'Pilih tanda sumber yang mungkin independen.', ['Menyebut data dan metode sendiri', 'Mengutip dokumen asal yang dapat dibuka', 'Mengulang kalimat identik tanpa rujukan', 'Menjelaskan bagaimana memeriksa hasil'], [0, 1, 3], 'Metode, rujukan, dan langkah cek membuat sumber lebih mudah dinilai.'),
      order('b1l12-q5', 'Susun penelusuran klaim yang dikutip.', ['Catat kutipan dan siapa yang menyebarkan', 'Buka rujukan menuju dokumen paling awal', 'Cocokkan apakah dokumen mendukung kutipan'], [0, 1, 2], 'Tautan perlu dibuka dan dibandingkan dengan klaim yang dibuat.'),
      choice('b1l12-q6', 'Tautan pada unggahan mengarah ke artikel yang tidak menyebut klaim itu. Kesimpulan?', ['Tautan tersebut belum mendukung klaim', 'Klaim otomatis benar', 'Artikel itu pasti palsu'], 0, 'Isi rujukan perlu benar-benar cocok dengan klaim.', true),
      group('b1l12-q7', 'Kelompokkan apakah informasi menunjukkan asal yang bisa ditelusuri.', ['Asal dapat ditelusuri', 'Asal belum jelas'], [
        { text: 'Tautan ke laporan dengan penulis dan tanggal', group: 0 },
        { text: 'Tangkapan layar tanpa tautan', group: 1 },
        { text: 'Dokumen resmi dengan nomor arsip', group: 0 },
        { text: 'Pesan “sumber terpercaya” tanpa nama', group: 1 }
      ], 'Rujukan yang dapat dibuka membantu menelusuri asal.'),
      choice('b1l12-q8', 'Ingat lagi: apa arti “independen” saat membandingkan sumber?', ['Tidak sekadar menyalin sumber yang sama', 'Memakai warna halaman berbeda'], 0, 'Sumber independen mempunyai dasar informasi yang tidak hanya saling menyalin.', true),
      choice('b1l12-q9', 'Laporan kedua mengutip angka dari laporan pertama. Apakah ini konfirmasi baru?', ['Belum tentu; cari data asalnya', 'Ya, karena laporan kedua terbit berbeda hari'], 0, 'Pengutipan ulang bukan bukti baru tanpa data atau pemeriksaan mandiri.'),
      choice('b1l12-q10', 'Dua sumber independen berbeda hasilnya. Langkah berikut?', ['Bandingkan tanggal, cakupan, dan metode keduanya', 'Pilih angka paling besar', 'Abaikan keduanya'], 0, 'Perbedaan bisa dijelaskan oleh cakupan atau cara ukur.')
    ]
  },
  {
    number: 13,
    title: 'Menimbang hasil',
    reading: 'Kesimpulan sebaiknya sekuat bukti, bukan sekuat keyakinan kita. Bukti yang mendukung, membantah, atau belum menjawab klaim perlu dipisahkan. Bila informasi berubah, perbarui kesimpulan dan jelaskan apa yang baru diketahui. Mengakui ketidakpastian bukan kegagalan; itu cara menjaga ketepatan.',
    source: BAB1_SOURCE,
    questions: [
      guess('b1l13-q1', 'Data baru belum lengkap. Kesimpulan yang paling jujur?', ['Belum dapat dipastikan', 'Sudah pasti benar'], 0, 'Kesimpulan sementara sesuai dengan data yang terbatas.'),
      choice('b1l13-q2', 'Sebuah dokumen menyangkal satu bagian klaim tetapi tidak membahas bagian lainnya. Apa simpulan tepat?', ['Hanya bagian yang dibahas yang dapat dinilai dari dokumen itu', 'Seluruh klaim pasti salah', 'Seluruh klaim pasti benar'], 0, 'Jangan memperluas hasil pemeriksaan melewati cakupan dokumen.'),
      connect('b1l13-q3', 'Sambungkan keadaan bukti dengan kesimpulan.', [
        { left: 'Bukti cocok pada rincian utama', right: 'Dapat mendukung klaim terbatas' },
        { left: 'Bukti bertentangan', right: 'Perlu dijelaskan atau ditelusuri' },
        { left: 'Data belum tersedia', right: 'Belum cukup untuk memastikan' }
      ], 'Tiap keadaan membutuhkan bahasa kesimpulan yang berbeda.'),
      multi('b1l13-q4', 'Pilih kebiasaan yang menjaga kesimpulan tetap akurat.', ['Sebutkan batas bukti', 'Bedakan fakta dan dugaan', 'Hilangkan data yang tidak cocok', 'Perbarui saat ada informasi kuat'], [0, 1, 3], 'Batas, pembedaan, dan pembaruan membantu menjaga kejujuran.'),
      group('b1l13-q5', 'Kelompokkan simpulan yang sepadan.', ['Terbatas dan jelas', 'Melebihi bukti'], [
        { text: 'Catatan menunjukkan penutupan pada Selasa.', group: 0 },
        { text: 'Semua jalan selalu ditutup.', group: 1 },
        { text: 'Penyebab belum dapat ditentukan.', group: 0 },
        { text: 'Tidak ada laporan berarti kejadian mustahil.', group: 1 }
      ], 'Kesimpulan terbatas menyebut apa yang memang diketahui.'),
      choice('b1l13-q6', 'Pemeriksaan awal salah karena memakai tanggal lama. Apa tindakan tepat?', ['Koreksi dan jelaskan tanggal serta informasi terbaru', 'Hapus tanpa penjelasan', 'Salahkan pembaca'], 0, 'Koreksi terbuka membantu orang memahami perubahan kesimpulan.', true),
      order('b1l13-q7', 'Urutkan menyusun simpulan.', ['Rangkum bukti yang relevan', 'Sebutkan bagian yang belum diketahui', 'Nyatakan hasil tanpa melampaui data'], [0, 1, 2], 'Rangkuman, batas, lalu kesimpulan menjaga proporsi.'),
      choice('b1l13-q8', 'Ingat lagi: apa arti “belum terverifikasi”?', ['Pemeriksaan belum menghasilkan dukungan cukup', 'Klaim pasti bohong'], 0, 'Istilah ini menyatakan status pengecekan, bukan niat pembuat pesan.', true),
      choice('b1l13-q9', 'Sumber baru mengoreksi angka sebelumnya. Apa yang dilakukan?', ['Periksa koreksinya lalu perbarui keterangan yang kita bagikan', 'Pertahankan angka lama agar konsisten'], 0, 'Informasi perlu diperbarui ketika koreksi dapat ditelusuri.'),
      choice('b1l13-q10', 'Kalimat mana yang menunjukkan tingkat kepastian secara wajar?', ['Dua dokumen mendukung bagian ini; penyebabnya masih belum jelas.', 'Semua hal sudah terbukti.', 'Tidak mungkin ada informasi baru.'], 0, 'Kalimat pertama membedakan hal yang didukung dan belum diketahui.')
    ]
  },
  {
    number: 14,
    title: 'Berbagi dengan bertanggung jawab',
    reading: 'Sebelum meneruskan informasi, jeda untuk memeriksa klaim, sumber, tanggal, dan konteks. Jika informasi salah atau belum jelas, jangan memperluas sebarannya. Jika pernah membagikan kekeliruan, sampaikan koreksi dengan sopan dan jelas, sertakan sumber, serta hindari mempermalukan orang yang meneruskannya.',
    source: BAB1_SOURCE,
    questions: [
      choice('b1l14-q1', 'Percaya atau cek? Pesan membuatmu kaget dan meminta segera diteruskan. Langkah awal?', ['Berhenti sebentar dan periksa sumbernya', 'Teruskan sebelum terlambat'], 0, 'Desakan bisa membuat orang melewatkan pemeriksaan.', false, [
        chatLine('Tari', 'Pesan ini bilang harus diteruskan sebelum tengah hari!'),
        chatLine('Nala', 'Jeda sebentar. Cari sumber dan tanggalnya dulu.')
      ], 'trust-check'),
      choice('b1l14-q2', 'Kamu menemukan pesan grup tidak punya sumber. Respons terbaik?', ['Tahan dulu dan cari sumber yang dapat diperiksa', 'Tambahkan nama lembaga agar meyakinkan', 'Kirim ke semua grup'], 0, 'Jangan menambah klaim yang belum didukung.'),
      order('b1l14-q3', 'Urutkan tindakan sebelum membagikan kabar.', ['Kenali klaimnya', 'Periksa sumber dan tanggal', 'Putuskan apakah aman dan berguna dibagikan'], [0, 1, 2], 'Jeda dan cek sebelum menyebarkan membantu mencegah kekeliruan.'),
      connect('b1l14-q4', 'Pasangkan situasi dengan tindakan yang sesuai.', [
        { left: 'Klaim sudah dikoreksi', right: 'Bagikan koreksi dengan sumber' },
        { left: 'Asal pesan belum jelas', right: 'Jangan teruskan dulu' },
        { left: 'Teman keliru membagikan', right: 'Koreksi dengan sopan' }
      ], 'Tujuan koreksi adalah memperbaiki informasi, bukan mempermalukan.'),
      multi('b1l14-q5', 'Pilih unsur koreksi yang membantu pembaca.', ['Sebutkan bagian yang keliru', 'Sertakan rujukan yang dapat dibuka', 'Gunakan hinaan agar diingat', 'Jelaskan bila hasilnya masih belum pasti'], [0, 1, 3], 'Koreksi yang jelas dan bersumber membantu orang memeriksa ulang.'),
      choice('b1l14-q6', 'Kamu sudah mengirim informasi keliru. Apa langkah berikut?', ['Kirim ralat yang jelas ke tempat yang sama', 'Diam agar tidak terlihat', 'Hapus pesan orang lain'], 0, 'Ralat menjangkau orang yang mungkin menerima pesan awal.', true),
      group('b1l14-q7', 'Kelompokkan tindakan berbagi.', ['Bertanggung jawab', 'Berisiko memperluas kabar'], [
        { text: 'Menunggu sumber resmi sebelum meneruskan', group: 0 },
        { text: 'Menambah kalimat “sebarkan cepat”', group: 1 },
        { text: 'Menyebut bahwa bukti belum cukup', group: 0 },
        { text: 'Memotong kutipan hingga maknanya berubah', group: 1 }
      ], 'Jujur tentang sumber dan ketidakpastian mengurangi salah paham.'),
      choice('b1l14-q8', 'Ingat lagi: tujuan koreksi yang baik adalah...', ['Memperbaiki informasi sambil menjaga percakapan tetap hormat', 'Membuktikan orang lain tidak pintar'], 0, 'Fokus pada isi dan sumber lebih membantu daripada menyerang orang.', true),
      choice('b1l14-q9', 'Klaim belum diperiksa tetapi mungkin berdampak pada keselamatan. Pilih tindakan?', ['Cari kanal resmi terkait dan jangan menyebar spekulasi', 'Buat dugaan agar orang waspada', 'Anggap pasti salah'], 0, 'Periksa sumber relevan dan hindari menambah klaim tak terverifikasi.'),
      choice('b1l14-q10', 'Informasi yang sudah dikoreksi masih beredar. Apa yang paling berguna?', ['Sampaikan koreksi dan tautan ke sumber pembaruan', 'Ulangi judul lama tanpa konteks', 'Hapus sumber koreksi'], 0, 'Koreksi dengan rujukan membantu pembaca menelusuri pembaruan.')
    ]
  },
  {
    number: 15,
    title: 'Boss Bab 1 · Kabar air keruh',
    reading: '',
    source: BAB1_SOURCE,
    story: bossStory,
    questions: [
      choice('b1boss-q1', 'Apa klaim utama dalam pesan yang diteruskan?', ['Air seluruh kampung berbahaya', 'Ada perbaikan pipa', 'Foto tidak bertanggal'], 0, 'Pernyataan tentang bahaya bagi seluruh kampung adalah klaim utama.', false, bossStory.slice(0, 2)),
      choice('b1boss-q2', 'Foto air cokelat tanpa tanggal dan lokasi membuktikan apa?', ['Hanya menunjukkan gambar; konteksnya belum diketahui', 'Membuktikan semua air kampung berbahaya'], 0, 'Tanpa asal dan waktu, foto tidak menjawab kondisi seluruh kampung.', false, bossStory.slice(1, 3)),
      multi('b1boss-q3', 'Informasi mana yang perlu dicocokkan dengan pengumuman pengelola?', ['Waktu perbaikan pipa', 'Lokasi pekerjaan', 'Kabar “katanya ada warga sakit” tanpa sumber', 'Pembaruan hasil uji'], [0, 1, 3], 'Jadwal, lokasi, dan hasil uji dapat diperiksa melalui sumber terkait.'),
      connect('b1boss-q4', 'Pasangkan informasi dengan statusnya.', [
        { left: 'Pengumuman perbaikan pipa', right: 'Bisa dicocokkan dengan pengelola' },
        { left: 'Foto tanpa tanggal', right: 'Konteks belum diketahui' },
        { left: 'Hasil uji belum terbit', right: 'Belum cukup untuk menyimpulkan bahaya' }
      ], 'Pisahkan informasi yang diketahui dari yang belum tersedia.', true),
      choice('b1boss-q5', 'Apakah kabar satu warga sakit membuktikan air kampung menjadi penyebabnya?', ['Tidak, perlu keterangan dan pemeriksaan lain', 'Ya, urutan waktu membuktikan sebab'], 0, 'Satu kabar tanpa rincian tidak memastikan sebab-akibat.', false, bossStory.slice(0, 4)),
      order('b1boss-q6', 'Susun tindakan Dina sebelum membagikan kabar.', ['Tahan pesan yang belum jelas', 'Buka pengumuman pengelola air', 'Tunggu atau cari hasil uji yang relevan'], [0, 1, 2], 'Jangan meneruskan klaim sebelum sumber dan hasil yang relevan diperiksa.'),
      group('b1boss-q7', 'Kelompokkan informasi kasus.', ['Diketahui dari cerita', 'Belum terverifikasi'], [
        { text: 'Ada pesan yang menyebut air berbahaya.', group: 0 },
        { text: 'Air seluruh kampung terbukti berbahaya.', group: 1 },
        { text: 'Pengumuman menyebut perbaikan pipa.', group: 0 },
        { text: 'Foto itu pasti diambil hari Senin.', group: 1 }
      ], 'Pesan dan pengumuman disebut dalam kasus; cakupan bahaya dan tanggal foto belum terbukti.'),
      choice('b1boss-q8', 'Ingat lagi: apa kesimpulan yang tepat sebelum hasil uji tersedia?', ['Belum cukup bukti untuk memastikan bahaya', 'Air pasti aman', 'Air pasti berbahaya'], 0, 'Hasil uji yang belum tersedia berarti kesimpulan perlu menunggu.', true),
      choice('b1boss-q9', 'Balasan paling bertanggung jawab di grup?', ['“Ada pengumuman perbaikan; mari cek pembaruan resmi dan jangan sebar dugaan dulu.”', '“Pasti berbahaya, teruskan!”', '“Yang membagikan pasti sengaja berbohong.”'], 0, 'Balasan itu menyebut informasi yang dapat dicek tanpa menyalahkan orang.', false, bossStory.slice(2)),
      choice('b1boss-q10', 'Jika kemudian hasil uji terbit, langkah berikut?', ['Baca cakupan, tanggal, dan hasilnya sebelum memperbarui kesimpulan', 'Anggap hasil apa pun berlaku untuk semua lokasi dan waktu', 'Abaikan karena pesan awal sudah viral'], 0, 'Baca konteks hasil sebelum mengubah atau membagikan kesimpulan baru.')
    ]
  }
];

const gameplayIds = new Set<string>();
const gameplayPrompts = new Set<string>();
for (const level of BAB1_GAMEPLAY) {
  if (level.questions.length !== 10) {
    throw new Error(`Bab 1 level ${level.number} harus memiliki tepat 10 soal.`);
  }
  if (level.number < 15) {
    const recallCount = level.questions.filter((question) => question.memory).length;
    if (level.reading.trim().length < 120 || recallCount < 1 || recallCount > 2) {
      throw new Error(`Bab 1 level ${level.number} harus punya bacaan sedang dan 1-2 soal ingat lagi.`);
    }
  } else if (!level.story?.length) {
    throw new Error('Boss Bab 1 harus memiliki cerita kasus.');
  }
  for (const question of level.questions) {
    if (!question.explanation.trim()) {
      throw new Error(`Soal Bab 1 tanpa penjelasan: ${question.id}.`);
    }
    const prompt = question.prompt.trim().toLocaleLowerCase('id-ID');
    if (gameplayIds.has(question.id) || gameplayPrompts.has(prompt)) {
      throw new Error(`ID atau teks soal duplikat di Bab 1: ${question.id}.`);
    }
    gameplayIds.add(question.id);
    gameplayPrompts.add(prompt);
  }
}

export default NALAR_DB;