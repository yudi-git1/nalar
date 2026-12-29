import type { BilingualDataSource, GameplayLevelData, GameplayQuestion } from '../types';

const L1Q: BilingualDataSource<GameplayQuestion[]> = [
  {
    "id": "b1l1-q1",
    "type": "guess",
    "prompt": "“Semua orang bilang begitu, jadi pasti benar.” Setuju?",
    "options": ["Belum tentu", "Setuju"],
    "answer": 0,
    "explanation": "Banyak orang mengulang pesan bukan bukti bahwa isinya benar.",
    "example": true
  },
  {
    "en": "b1l1-q1",
    "type": "guess",
    "prompt": "“Everyone says so, so it must be true.” Agree?",
    "options": ["Not necessarily", "Agree"],
    "answer": 0,
    "explanation": "Many people repeating a message is not proof that it is true.",
    "example": true
  },
  {
    "id": "b1l1-q2",
    "type": "choice",
    "prompt": "Mana yang menyatakan klaim?",
    "options": ["Kapan bus tiba?", "Bus kota tiba pukul 07.00.", "Tolong antre di belakang."],
    "answer": 1,
    "explanation": "Kalimat kedua menyatakan sesuatu yang bisa diperiksa.",
    "memory": false,
    "example": false
  },
  {
    "en": "b1l1-q2",
    "type": "choice",
    "prompt": "Which one states a claim?",
    "options": ["When does the bus arrive?", "The city bus arrives at 07.00.", "Please queue at the back."],
    "answer": 1,
    "explanation": "The second sentence states something that can be checked.",
    "memory": false,
    "example": false
  },
  {
    "id": "b1l1-q3",
    "type": "connect",
    "prompt": "Sambungkan kalimat dengan bentuknya.",
    "pairs": [
      { "left": "Toko buka pukul 09.00.", "right": "Klaim" },
      { "left": "Apakah toko sudah buka?", "right": "Pertanyaan" },
      { "left": "Silakan masuk.", "right": "Perintah" }
    ],
    "explanation": "Klaim menyatakan sesuatu; pertanyaan dan perintah punya fungsi berbeda.",
    "memory": false
  },
  {
    "en": "b1l1-q3",
    "type": "connect",
    "prompt": "Match each sentence with its form.",
    "pairs": [
      { "left": "The shop opens at 09.00.", "right": "Claim" },
      { "left": "Is the shop open yet?", "right": "Question" },
      { "left": "Please come in.", "right": "Command" }
    ],
    "explanation": "A claim states something; questions and commands have different functions.",
    "memory": false
  },
  {
    "id": "b1l1-q4",
    "type": "choice",
    "prompt": "Apa yang bisa dilakukan terhadap klaim “perpustakaan tutup hari ini”?",
    "options": ["Memeriksa pengumuman perpustakaan", "Menilainya dari banyaknya emoji", "Menganggapnya benar karena terdengar wajar"],
    "answer": 0,
    "explanation": "Jadwal dapat dicocokkan dengan pengumuman atau ditanyakan ke perpustakaan.",
    "memory": true,
    "example": false
  },
  {
    "en": "b1l1-q4",
    "type": "choice",
    "prompt": "What can be done about the claim “the library is closed today”?",
    "options": ["Check the library announcement", "Judge it by the number of emojis", "Assume it is true because it sounds reasonable"],
    "answer": 0,
    "explanation": "The schedule can be matched with an announcement or asked about at the library.",
    "memory": true,
    "example": false
  },
  {
    "id": "b1l1-q5",
    "type": "multi",
    "prompt": "Tandai semua kalimat yang berupa klaim.",
    "options": ["Lapangan sekolah panjangnya 40 meter.", "Siapa yang menjaga gerbang?", "Kantin tutup setelah bel pulang.", "Ayo belajar bersama."],
    "answers": [0, 2],
    "explanation": "Kalimat pertama dan ketiga menyatakan hal yang dapat diperiksa.",
    "memory": false,
    "activity": "read-mark"
  },
  {
    "en": "b1l1-q5",
    "type": "multi",
    "prompt": "Mark all sentences that are claims.",
    "options": ["The school field is 40 meters long.", "Who guards the gate?", "The canteen closes after the home bell.", "Let's study together."],
    "answers": [0, 2],
    "explanation": "The first and third sentences state things that can be checked.",
    "memory": false,
    "activity": "read-mark"
  },
  {
    "id": "b1l1-q6",
    "type": "choice",
    "prompt": "Kalimat “Wah, ramai sekali!” paling tepat disebut apa?",
    "options": ["Pernyataan pengamatan atau penilaian, perlu konteks", "Bukti pasti bahwa acara berhasil", "Perintah kepada pembaca"],
    "answer": 0,
    "explanation": "Kata “ramai” perlu ukuran atau konteks sebelum dipakai sebagai bukti.",
    "memory": false,
    "example": false
  },
  {
    "en": "b1l1-q6",
    "type": "choice",
    "prompt": "What is the sentence “Wow, it's so crowded!” best called?",
    "options": ["An observation or evaluation statement; context is needed", "Definite proof that the event succeeded", "A command to the reader"],
    "answer": 0,
    "explanation": "The word “crowded” needs a measure or context before it is used as evidence.",
    "memory": false,
    "example": false
  },
  {
    "id": "b1l1-q7",
    "type": "order",
    "prompt": "Susun langkah awal saat menerima klaim baru.",
    "items": ["Tentukan pernyataan yang diklaim", "Cari hal yang dapat diperiksa", "Pilih bukti atau sumber yang sesuai"],
    "sequence": [0, 1, 2],
    "explanation": "Pahami dulu isi klaimnya, lalu tentukan cara pengecekannya."
  },
  {
    "en": "b1l1-q7",
    "type": "order",
    "prompt": "Arrange the first steps when receiving a new claim.",
    "items": ["Identify the statement being claimed", "Find what can be checked", "Choose suitable evidence or sources"],
    "sequence": [0, 1, 2],
    "explanation": "Understand the claim first, then decide how to check it."
  },
  {
    "id": "b1l1-q8",
    "type": "group",
    "prompt": "Kelompokkan bentuk kalimat.",
    "groups": ["Klaim", "Bukan klaim"],
    "items": [
      { "text": "Taman dibuka pukul 06.00.", "group": 0 },
      { "text": "Kapan taman dibuka?", "group": 1 },
      { "text": "Tolong jaga kebersihan.", "group": 1 },
      { "text": "Jembatan itu sedang diperbaiki.", "group": 0 }
    ],
    "explanation": "Klaim menyatakan keadaan yang bisa benar atau salah.",
    "memory": false
  },
  {
    "en": "b1l1-q8",
    "type": "group",
    "prompt": "Group the sentence forms.",
    "groups": ["Claim", "Not a claim"],
    "items": [
      { "text": "The park opens at 06.00.", "group": 0 },
      { "text": "When does the park open?", "group": 1 },
      { "text": "Please keep the area clean.", "group": 1 },
      { "text": "That bridge is being repaired.", "group": 0 }
    ],
    "explanation": "A claim states a condition that can be true or false.",
    "memory": false
  },
  {
    "id": "b1l1-q9",
    "type": "choice",
    "prompt": "Ingat lagi: apakah pertanyaan “Siapa yang mengirim pesan?” merupakan klaim?",
    "options": ["Bukan, itu meminta informasi", "Ya, karena membahas pesan"],
    "answer": 0,
    "explanation": "Pertanyaan tidak menyatakan jawaban tertentu sebagai benar.",
    "memory": true,
    "example": false
  },
  {
    "en": "b1l1-q9",
    "type": "choice",
    "prompt": "Remember: is the question “Who sent the message?” a claim?",
    "options": ["No, it asks for information", "Yes, because it is about a message"],
    "answer": 0,
    "explanation": "A question does not state a particular answer as true.",
    "memory": true,
    "example": false
  },
  {
    "id": "b1l1-q10",
    "type": "choice",
    "prompt": "Seseorang menulis “Pintu aula terkunci.” Apa langkah yang masuk akal?",
    "options": ["Cek langsung atau tanyakan petugas aula", "Sebarkan tanpa memeriksa", "Simpulkan dari jumlah suka"],
    "answer": 0,
    "explanation": "Pintu dan keterangannya bisa diperiksa langsung.",
    "memory": false,
    "example": false
  },
  {
    "en": "b1l1-q10",
    "type": "choice",
    "prompt": "Someone writes “The hall door is locked.” What is a reasonable step?",
    "options": ["Check directly or ask the hall staff", "Share it without checking", "Conclude from the number of likes"],
    "answer": 0,
    "explanation": "The door and its condition can be checked directly.",
    "memory": false,
    "example": false
  }
];

const L2Q: BilingualDataSource<GameplayQuestion[]> = [
  {
    "id": "b1l2-q1",
    "type": "guess",
    "prompt": "“Novel itu paling seru.” Fakta atau opini?",
    "options": ["Opini", "Fakta"],
    "answer": 0,
    "explanation": "“Paling seru” adalah penilaian pembaca.",
    "example": true
  },
  {
    "en": "b1l2-q1",
    "type": "guess",
    "prompt": "“That novel is the most exciting.” Fact or opinion?",
    "options": ["Opinion", "Fact"],
    "answer": 0,
    "explanation": "“Most exciting” is a reader's judgment.",
    "example": true
  },
  {
    "id": "b1l2-q2",
    "type": "choice",
    "prompt": "Pernyataan mana yang lebih mudah diverifikasi?",
    "options": ["Gedung itu memiliki 4 lantai.", "Gedung itu terlihat paling nyaman.", "Gedung itu suasananya sempurna."],
    "answer": 0,
    "explanation": "Jumlah lantai bisa diamati atau dicocokkan dengan data bangunan.",
    "memory": false,
    "example": false
  },
  {
    "en": "b1l2-q2",
    "type": "choice",
    "prompt": "Which statement is easier to verify?",
    "options": ["The building has 4 floors.", "The building looks the most comfortable.", "The building's atmosphere is perfect."],
    "answer": 0,
    "explanation": "The number of floors can be observed or matched with building data.",
    "memory": false,
    "example": false
  },
  {
    "id": "b1l2-q3",
    "type": "group",
    "prompt": "Kelompokkan fakta yang bisa dicek dan opini.",
    "groups": ["Bisa dicek", "Opini"],
    "items": [
      { "text": "Pameran dibuka hari Selasa.", "group": 0 },
      { "text": "Pameran itu membosankan.", "group": 1 },
      { "text": "Ada 12 karya di ruang utama.", "group": 0 },
      { "text": "Warna ruangannya paling indah.", "group": 1 }
    ],
    "explanation": "Jadwal dan jumlah dapat dicek; membosankan dan paling indah adalah penilaian.",
    "memory": false
  },
  {
    "en": "b1l2-q3",
    "type": "group",
    "prompt": "Group checkable facts and opinions.",
    "groups": ["Checkable", "Opinion"],
    "items": [
      { "text": "The exhibition opens on Tuesday.", "group": 0 },
      { "text": "The exhibition is boring.", "group": 1 },
      { "text": "There are 12 works in the main room.", "group": 0 },
      { "text": "The room's colors are the most beautiful.", "group": 1 }
    ],
    "explanation": "The schedule and number can be checked; boring and most beautiful are judgments.",
    "memory": false
  },
  {
    "id": "b1l2-q4",
    "type": "choice",
    "prompt": "“Ruang kelas terlalu panas.” Informasi apa yang membantu mengujinya?",
    "options": ["Catatan suhu dengan waktu dan lokasi", "Jumlah komentar yang setuju", "Warna tirai kelas"],
    "answer": 0,
    "explanation": "Suhu terukur memberi ukuran; “terlalu” tetap penilaian yang perlu kriteria.",
    "memory": false,
    "example": false
  },
  {
    "en": "b1l2-q4",
    "type": "choice",
    "prompt": "“The classroom is too hot.” What information helps test it?",
    "options": ["Temperature records with time and location", "The number of agreeing comments", "The color of the classroom curtains"],
    "answer": 0,
    "explanation": "Measured temperature gives a measure; “too” remains a judgment that needs criteria.",
    "memory": false,
    "example": false
  },
  {
    "id": "b1l2-q5",
    "type": "multi",
    "prompt": "Tandai semua pernyataan yang memuat opini.",
    "options": ["Menurutku jalur itu paling aman.", "Kegiatan dimulai pukul 10.00.", "Makanan kantin ini terasa enak.", "Daftar hadir berisi 28 nama."],
    "answers": [0, 2],
    "explanation": "“Paling aman” dan “terasa enak” adalah penilaian, bukan ukuran yang disebutkan.",
    "memory": false
  },
  {
    "en": "b1l2-q5",
    "type": "multi",
    "prompt": "Mark all statements that contain opinion.",
    "options": ["In my view, that route is the safest.", "The activity starts at 10.00.", "The canteen food tastes good.", "The attendance list contains 28 names."],
    "answers": [0, 2],
    "explanation": "“Safest” and “tastes good” are judgments, not stated measures.",
    "memory": false
  },
  {
    "id": "b1l2-q6",
    "type": "connect",
    "prompt": "Sambungkan pernyataan dengan cara menilainya.",
    "pairs": [
      { "left": "Jumlah peserta", "right": "Hitung daftar hadir" },
      { "left": "Rasa makanan", "right": "Selera tiap orang" },
      { "left": "Waktu mulai", "right": "Cocokkan jadwal" }
    ],
    "explanation": "Pilih metode yang cocok dengan jenis pernyataan.",
    "memory": false
  },
  {
    "en": "b1l2-q6",
    "type": "connect",
    "prompt": "Match each statement with how to assess it.",
    "pairs": [
      { "left": "Number of participants", "right": "Count the attendance list" },
      { "left": "Taste of food", "right": "Each person's preference" },
      { "left": "Start time", "right": "Match it with the schedule" }
    ],
    "explanation": "Choose a method that fits the type of statement.",
    "memory": false
  },
  {
    "id": "b1l2-q7",
    "type": "choice",
    "prompt": "Apakah angka di dalam kalimat otomatis membuatnya fakta benar?",
    "options": ["Tidak, sumber dan cara mengukurnya tetap perlu dicek", "Ya, angka selalu akurat"],
    "answer": 0,
    "explanation": "Angka bisa salah, tidak lengkap, atau tidak punya sumber.",
    "memory": true,
    "example": false
  },
  {
    "en": "b1l2-q7",
    "type": "choice",
    "prompt": "Does a number in a sentence automatically make it a true fact?",
    "options": ["No, the source and measurement method still need checking", "Yes, numbers are always accurate"],
    "answer": 0,
    "explanation": "Numbers can be wrong, incomplete, or unsourced.",
    "memory": true,
    "example": false
  },
  {
    "id": "b1l2-q8",
    "type": "order",
    "prompt": "Urutkan cara memeriksa klaim jumlah pengunjung.",
    "items": ["Temukan angka dan periode yang dimaksud", "Cari catatan atau sumber penghitungannya", "Bandingkan dengan klaim yang ditulis"],
    "sequence": [0, 1, 2],
    "explanation": "Periksa apa yang dihitung dan sumber datanya sebelum membandingkan."
  },
  {
    "en": "b1l2-q8",
    "type": "order",
    "prompt": "Arrange the steps to check a visitor-count claim.",
    "items": ["Find the number and period referred to", "Look for the record or source of the count", "Compare it with the written claim"],
    "sequence": [0, 1, 2],
    "explanation": "Check what was counted and the data source before comparing."
  },
  {
    "id": "b1l2-q9",
    "type": "choice",
    "prompt": "Mana contoh opini yang ditandai jelas?",
    "options": ["Menurut saya, taman itu paling menarik.", "Taman dibuka pukul 06.00.", "Papan taman memiliki 3 warna."],
    "answer": 0,
    "explanation": "Frasa “menurut saya” menyatakan sudut pandang pribadi.",
    "memory": false,
    "example": false
  },
  {
    "en": "b1l2-q9",
    "type": "choice",
    "prompt": "Which is a clearly marked opinion?",
    "options": ["In my opinion, that park is the most interesting.", "The park opens at 06.00.", "The park sign has 3 colors."],
    "answer": 0,
    "explanation": "The phrase “in my opinion” states a personal viewpoint.",
    "memory": false,
    "example": false
  },
  {
    "id": "b1l2-q10",
    "type": "choice",
    "prompt": "Ingat lagi: satu kalimat bisa memuat fakta dan opini sekaligus?",
    "options": ["Bisa; pisahkan tiap bagiannya", "Tidak, semua kalimat hanya punya satu jenis"],
    "answer": 0,
    "explanation": "Contoh: “Toko buka pukul 8” (fakta) dan “terlalu pagi” (opini).",
    "memory": true,
    "example": false
  },
  {
    "en": "b1l2-q10",
    "type": "choice",
    "prompt": "Remember: can one sentence contain both fact and opinion?",
    "options": ["Yes; separate each part", "No, every sentence has only one type"],
    "answer": 0,
    "explanation": "Example: “The shop opens at 8” (fact) and “too early” (opinion).",
    "memory": true,
    "example": false
  }
];

const L3Q: BilingualDataSource<GameplayQuestion[]> = [
  {
    "id": "b1l3-q1",
    "type": "guess",
    "prompt": "Klaim: “Latihan dimulai pukul 15.00.” Sumber awal yang paling sesuai?",
    "options": ["Pengumuman panitia latihan", "Komentar akun yang tidak dikenal"],
    "answer": 0,
    "explanation": "Panitia atau pengumuman resmi paling dekat dengan jadwal kegiatan.",
    "example": true
  },
  {
    "en": "b1l3-q1",
    "type": "guess",
    "prompt": "Claim: “Practice starts at 15.00.” Which initial source is most suitable?",
    "options": ["The practice committee's announcement", "A comment from an unknown account"],
    "answer": 0,
    "explanation": "The committee or an official announcement is closest to the activity schedule.",
    "example": true
  },
  {
    "id": "b1l3-q2",
    "type": "choice",
    "prompt": "Pesan menyebut jalan ditutup besok. Apa yang sebaiknya dicari?",
    "options": ["Pemberitahuan dari pengelola jalan atau pemerintah setempat", "Pesan lain yang hanya mengulang klaim", "Jumlah orang yang membagikan"],
    "answer": 0,
    "explanation": "Pihak yang mengelola jalan dapat memberi informasi penutupan.",
    "memory": false,
    "example": false
  },
  {
    "en": "b1l3-q2",
    "type": "choice",
    "prompt": "A message says the road is closed tomorrow. What should be sought?",
    "options": ["A notice from the road manager or local government", "Other messages that only repeat the claim", "The number of people who shared it"],
    "answer": 0,
    "explanation": "The party managing the road can provide closure information.",
    "memory": false,
    "example": false
  },
  {
    "id": "b1l3-q3",
    "type": "order",
    "prompt": "Susun proses pengecekan klaim jadwal.",
    "items": ["Tulis klaim persis seperti yang diterima", "Temukan kanal sumber jadwal", "Cocokkan tanggal dan rincian"],
    "sequence": [0, 1, 2],
    "explanation": "Rincian yang cocok menghindari salah membaca jadwal."
  },
  {
    "en": "b1l3-q3",
    "type": "order",
    "prompt": "Arrange the process for checking a schedule claim.",
    "items": ["Write the claim exactly as received", "Find the schedule source channel", "Match the date and details"],
    "sequence": [0, 1, 2],
    "explanation": "Matching details prevents misreading the schedule."
  },
  {
    "id": "b1l3-q4",
    "type": "connect",
    "prompt": "Pasangkan klaim dengan sumber yang cocok.",
    "pairs": [
      { "left": "Isi peraturan", "right": "Naskah peraturan resmi" },
      { "left": "Waktu kereta", "right": "Jadwal operator" },
      { "left": "Hasil pertandingan", "right": "Catatan penyelenggara" }
    ],
    "explanation": "Sumber yang tepat bergantung pada hal yang diperiksa.",
    "memory": false
  },
  {
    "en": "b1l3-q4",
    "type": "connect",
    "prompt": "Match each claim with a suitable source.",
    "pairs": [
      { "left": "Content of a regulation", "right": "Official regulation text" },
      { "left": "Train time", "right": "Operator schedule" },
      { "left": "Match result", "right": "Organizer record" }
    ],
    "explanation": "The right source depends on what is being checked.",
    "memory": false
  },
  {
    "id": "b1l3-q5",
    "type": "multi",
    "prompt": "Pilih langkah yang membantu memeriksa foto tanpa tanggal.",
    "options": ["Cari unggahan lebih awal", "Bandingkan ciri lokasi", "Anggap benar karena fotonya tajam", "Telusuri keterangan dari pengunggah"],
    "answers": [0, 1, 3],
    "explanation": "Asal, waktu, dan lokasi foto perlu ditelusuri; kualitas gambar bukan bukti keaslian.",
    "memory": false
  },
  {
    "en": "b1l3-q5",
    "type": "multi",
    "prompt": "Choose steps that help check a photo without a date.",
    "options": ["Search for earlier uploads", "Compare location features", "Assume it is true because the photo is sharp", "Trace the uploader's caption"],
    "answers": [0, 1, 3],
    "explanation": "The photo's origin, time, and location need tracing; image quality is not proof of authenticity.",
    "memory": false
  },
  {
    "id": "b1l3-q6",
    "type": "choice",
    "prompt": "Sebuah tangkapan layar menampilkan pengumuman. Langkah yang berguna?",
    "options": ["Cari pengumuman yang sama di kanal aslinya", "Percaya karena memakai logo", "Sebarkan sebelum tautannya hilang"],
    "answer": 0,
    "explanation": "Logo dan tangkapan layar mudah disalin; cari sumber aslinya.",
    "memory": true,
    "example": false
  },
  {
    "en": "b1l3-q6",
    "type": "choice",
    "prompt": "A screenshot shows an announcement. What is a useful step?",
    "options": ["Find the same announcement on its original channel", "Trust it because it uses a logo", "Share it before the link disappears"],
    "answer": 0,
    "explanation": "Logos and screenshots are easy to copy; find the original source.",
    "memory": true,
    "example": false
  },
  {
    "id": "b1l3-q7",
    "type": "group",
    "prompt": "Pilih sumber langsung atau kabar berantai.",
    "groups": ["Lebih langsung", "Berantai / belum jelas"],
    "items": [
      { "text": "Jadwal pada situs operator", "group": 0 },
      { "text": "Teman mendengar dari teman", "group": 1 },
      { "text": "Pengumuman sekolah bertanggal", "group": 0 },
      { "text": "Tangkapan layar tanpa tautan", "group": 1 }
    ],
    "explanation": "Sumber yang dapat dibuka dan diperiksa lebih dekat ke informasi asal.",
    "memory": false
  },
  {
    "en": "b1l3-q7",
    "type": "group",
    "prompt": "Choose direct sources or chain messages.",
    "groups": ["More direct", "Chain / unclear"],
    "items": [
      { "text": "Schedule on the operator's site", "group": 0 },
      { "text": "A friend heard from a friend", "group": 1 },
      { "text": "Dated school announcement", "group": 0 },
      { "text": "Screenshot without a link", "group": 1 }
    ],
    "explanation": "A source that can be opened and checked is closer to the original information.",
    "memory": false
  },
  {
    "id": "b1l3-q8",
    "type": "choice",
    "prompt": "Ingat lagi: mengapa tanggal penting saat memeriksa kabar?",
    "options": ["Informasi bisa berubah dan kabar lama bisa dibagikan ulang", "Tanggal membuat semua kabar benar"],
    "answer": 0,
    "explanation": "Tanggal memberi konteks kapan informasi berlaku.",
    "memory": true,
    "example": false
  },
  {
    "en": "b1l3-q8",
    "type": "choice",
    "prompt": "Remember: why is the date important when checking news?",
    "options": ["Information can change and old news can be reshared", "A date makes all news true"],
    "answer": 0,
    "explanation": "The date gives context for when the information applies.",
    "memory": true,
    "example": false
  },
  {
    "id": "b1l3-q9",
    "type": "choice",
    "prompt": "Dua unggahan memakai kata-kata yang sama. Apakah itu dua konfirmasi independen?",
    "options": ["Belum tentu; keduanya mungkin menyalin sumber yang sama", "Pasti, karena akun berbeda"],
    "answer": 0,
    "explanation": "Periksa apakah sumbernya benar-benar berbeda.",
    "memory": false,
    "example": false
  },
  {
    "en": "b1l3-q9",
    "type": "choice",
    "prompt": "Two posts use the same wording. Are they two independent confirmations?",
    "options": ["Not necessarily; both may copy the same source", "Definitely, because the accounts are different"],
    "answer": 0,
    "explanation": "Check whether the sources are truly different.",
    "memory": false,
    "example": false
  },
  {
    "id": "b1l3-q10",
    "type": "choice",
    "prompt": "Sumber resmi belum ditemukan. Kesimpulan paling jujur?",
    "options": ["Belum dapat dikonfirmasi", "Klaim pasti benar", "Klaim pasti bohong"],
    "answer": 0,
    "explanation": "Ketiadaan sumber yang ditemukan belum membuktikan klaim benar atau salah.",
    "memory": false,
    "example": false
  },
  {
    "en": "b1l3-q10",
    "type": "choice",
    "prompt": "No official source has been found yet. What is the most honest conclusion?",
    "options": ["It cannot yet be confirmed", "The claim is definitely true", "The claim is definitely false"],
    "answer": 0,
    "explanation": "Not finding a source does not yet prove the claim true or false.",
    "memory": false,
    "example": false
  }
];

const L4Q: BilingualDataSource<GameplayQuestion[]> = [
  {
    "id": "b1l4-q1",
    "type": "guess",
    "prompt": "“Jumlah peserta acara mencapai 500.” Apakah ini pasti benar karena ada angka?",
    "options": ["Tidak, angka dan sumbernya perlu diperiksa", "Ya, angka selalu bukti"],
    "answer": 0,
    "explanation": "Angka hanya klaim sampai cara hitung dan sumbernya diperiksa.",
    "example": true
  },
  {
    "en": "b1l4-q1",
    "type": "guess",
    "prompt": "“The event had 500 participants.” Is this definitely true because there is a number?",
    "options": ["No, the number and its source need checking", "Yes, numbers are always evidence"],
    "answer": 0,
    "explanation": "A number is only a claim until the counting method and source are checked.",
    "example": true
  },
  {
    "id": "b1l4-q2",
    "type": "choice",
    "prompt": "Data yang ada belum memastikan klaim taman dibuka kembali. Kesimpulan?",
    "options": ["Belum cukup bukti", "Pasti dibuka", "Pasti tidak dibuka"],
    "answer": 0,
    "explanation": "Kesimpulan harus sesuai dengan bukti yang tersedia.",
    "memory": false,
    "example": false
  },
  {
    "en": "b1l4-q2",
    "type": "choice",
    "prompt": "The available data does not yet confirm the claim that the park has reopened. Conclusion?",
    "options": ["Not enough evidence", "Definitely reopened", "Definitely not reopened"],
    "answer": 0,
    "explanation": "The conclusion must match the available evidence.",
    "memory": false,
    "example": false
  },
  {
    "id": "b1l4-q3",
    "type": "connect",
    "prompt": "Sambungkan hasil pemeriksaan dengan arti.",
    "pairs": [
      { "left": "Bukti mendukung", "right": "Ada dukungan untuk klaim" },
      { "left": "Bukti membantah", "right": "Ada bukti yang tidak cocok" },
      { "left": "Belum cukup bukti", "right": "Belum bisa dipastikan" }
    ],
    "explanation": "Hasil pemeriksaan berbeda dari dugaan awal; gunakan istilah yang sesuai.",
    "memory": false
  },
  {
    "en": "b1l4-q3",
    "type": "connect",
    "prompt": "Match each check result with its meaning.",
    "pairs": [
      { "left": "Evidence supports", "right": "There is support for the claim" },
      { "left": "Evidence refutes", "right": "There is evidence that does not fit" },
      { "left": "Not enough evidence", "right": "It cannot yet be determined" }
    ],
    "explanation": "Check results differ from initial assumptions; use the appropriate term.",
    "memory": false
  },
  {
    "id": "b1l4-q4",
    "type": "multi",
    "prompt": "Pilih keadaan yang layak disebut “belum cukup bukti”.",
    "options": ["Data penting belum tersedia", "Sumber saling bertentangan dan belum ditelusuri", "Satu dokumen langsung sudah cocok lengkap", "Angka tidak menyebut periode"],
    "answers": [0, 1, 3],
    "explanation": "Kekosongan data, pertentangan, atau angka tanpa periode membatasi kesimpulan.",
    "memory": false
  },
  {
    "en": "b1l4-q4",
    "type": "multi",
    "prompt": "Choose situations that deserve to be called “not enough evidence”.",
    "options": ["Important data is not yet available", "Sources conflict and have not been traced", "One direct document already matches completely", "A number does not state its period"],
    "answers": [0, 1, 3],
    "explanation": "Missing data, conflict, or numbers without a period limit the conclusion.",
    "memory": false
  },
  {
    "id": "b1l4-q5",
    "type": "choice",
    "prompt": "Klaim “semua tanaman tumbuh lebih cepat” didukung foto satu pot. Apa batas bukti itu?",
    "options": ["Satu pot belum mewakili semua tanaman", "Foto selalu salah", "Tidak ada yang bisa diperiksa"],
    "answer": 0,
    "explanation": "Contoh tunggal tidak cukup untuk menyimpulkan tentang semua tanaman.",
    "memory": true,
    "example": false
  },
  {
    "en": "b1l4-q5",
    "type": "choice",
    "prompt": "The claim “all plants grow faster” is supported by a photo of one pot. What is the limit of that evidence?",
    "options": ["One pot does not yet represent all plants", "Photos are always wrong", "Nothing can be checked"],
    "answer": 0,
    "explanation": "A single example is not enough to conclude about all plants.",
    "memory": true,
    "example": false
  },
  {
    "id": "b1l4-q6",
    "type": "order",
    "prompt": "Urutkan cara menyimpulkan dari data terbatas.",
    "items": ["Catat apa yang ditunjukkan bukti", "Catat apa yang belum diketahui", "Gunakan kesimpulan sementara yang terbatas"],
    "sequence": [0, 1, 2],
    "explanation": "Pernyataan batas membuat kesimpulan tidak melampaui bukti."
  },
  {
    "en": "b1l4-q6",
    "type": "order",
    "prompt": "Arrange how to conclude from limited data.",
    "items": ["Record what the evidence shows", "Record what is not yet known", "Use a limited provisional conclusion"],
    "sequence": [0, 1, 2],
    "explanation": "Stating limits keeps the conclusion from going beyond the evidence."
  },
  {
    "id": "b1l4-q7",
    "type": "group",
    "prompt": "Kelompokkan pernyataan hasil pengecekan.",
    "groups": ["Kesimpulan terbatas", "Klaim berlebihan"],
    "items": [
      { "text": "Dua catatan mendukung kejadian di lokasi itu.", "group": 0 },
      { "text": "Satu saksi membuktikan semua kejadian serupa.", "group": 1 },
      { "text": "Waktu kejadian belum dapat dipastikan.", "group": 0 },
      { "text": "Tidak ada data berarti kejadian mustahil.", "group": 1 }
    ],
    "explanation": "Kesimpulan yang baik menyebut batas data, bukan mengubah kekosongan menjadi kepastian.",
    "memory": false
  },
  {
    "en": "b1l4-q7",
    "type": "group",
    "prompt": "Group the check-result statements.",
    "groups": ["Limited conclusion", "Overstated claim"],
    "items": [
      { "text": "Two records support the incident at that location.", "group": 0 },
      { "text": "One witness proves every similar incident.", "group": 1 },
      { "text": "The time of the incident cannot yet be determined.", "group": 0 },
      { "text": "No data means the incident was impossible.", "group": 1 }
    ],
    "explanation": "A good conclusion states the limits of the data, not turns absence into certainty.",
    "memory": false
  },
  {
    "id": "b1l4-q8",
    "type": "choice",
    "prompt": "Ingat lagi: apakah “belum terbukti” sama artinya dengan “pasti salah”?",
    "options": ["Tidak, itu berarti bukti yang ada belum cukup", "Ya, maknanya selalu sama"],
    "answer": 0,
    "explanation": "Status bukti yang belum cukup tidak otomatis membantah klaim.",
    "memory": true,
    "example": false
  },
  {
    "en": "b1l4-q8",
    "type": "choice",
    "prompt": "Remember: does “not yet proven” mean the same as “definitely false”?",
    "options": ["No, it means the available evidence is not yet enough", "Yes, they always mean the same"],
    "answer": 0,
    "explanation": "Insufficient evidence does not automatically refute the claim.",
    "memory": true,
    "example": false
  },
  {
    "id": "b1l4-q9",
    "type": "choice",
    "prompt": "Hasil awal berbeda dari laporan lain. Langkah tepat?",
    "options": ["Periksa metode dan periode keduanya", "Pilih yang paling sering dibagikan", "Sembunyikan hasil yang berbeda"],
    "answer": 0,
    "explanation": "Perbedaan dapat muncul dari cara ukur atau waktu yang berlainan.",
    "memory": false,
    "example": false
  },
  {
    "en": "b1l4-q9",
    "type": "choice",
    "prompt": "An initial result differs from another report. What is the right step?",
    "options": ["Check both methods and periods", "Choose the one shared most often", "Hide the differing result"],
    "answer": 0,
    "explanation": "Differences can arise from different measurement methods or times.",
    "memory": false,
    "example": false
  },
  {
    "id": "b1l4-q10",
    "type": "choice",
    "prompt": "Kalimat mana yang paling hati-hati?",
    "options": ["Data yang tersedia belum cukup untuk memastikan penyebabnya.", "Data ini membuktikan semua hal.", "Penyebabnya sudah jelas tanpa perlu dicek."],
    "answer": 0,
    "explanation": "Kalimat pertama menyatakan batas bukti secara langsung.",
    "memory": false,
    "example": false
  },
  {
    "en": "b1l4-q10",
    "type": "choice",
    "prompt": "Which sentence is the most careful?",
    "options": ["The available data is not yet enough to determine the cause.", "This data proves everything.", "The cause is already clear without checking."],
    "answer": 0,
    "explanation": "The first sentence directly states the limits of the evidence.",
    "memory": false,
    "example": false
  }
];

const L5Q: BilingualDataSource<GameplayQuestion[]> = [
  {
    "id": "b1l5-q1",
    "type": "guess",
    "prompt": "“Semua orang setuju acara itu gagal.” Apa yang perlu ditanyakan?",
    "options": ["Siapa yang ditanya dan bagaimana “gagal” diukur?", "Berapa banyak tanda serunya?"],
    "answer": 0,
    "explanation": "Klaim tentang semua orang dan kata “gagal” perlu data serta ukuran.",
    "example": true
  },
  {
    "en": "b1l5-q1",
    "type": "guess",
    "prompt": "“Everyone agrees the event failed.” What needs to be asked?",
    "options": ["Who was asked and how is “failed” measured?", "How many exclamation marks are there?"],
    "answer": 0,
    "explanation": "A claim about everyone and the word “failed” need data and a measure.",
    "example": true
  },
  {
    "id": "b1l5-q2",
    "type": "choice",
    "prompt": "Pernyataan mana memakai penilaian tanpa ukuran?",
    "options": ["Jelas, desain ini paling bagus.", "Desain ini dipublikasikan Selasa.", "Berkas desain berukuran 4 MB."],
    "answer": 0,
    "explanation": "“Paling bagus” perlu kriteria dan pendapat siapa yang dinilai.",
    "memory": false,
    "example": false
  },
  {
    "en": "b1l5-q2",
    "type": "choice",
    "prompt": "Which statement uses a judgment without a measure?",
    "options": ["Clearly, this design is the best.", "This design was published on Tuesday.", "The design file is 4 MB."],
    "answer": 0,
    "explanation": "“Best” needs criteria and whose opinion is being judged.",
    "memory": false,
    "example": false
  },
  {
    "id": "b1l5-q3",
    "type": "multi",
    "prompt": "Tandai frasa yang terdengar pasti tetapi belum menunjukkan bukti.",
    "options": ["Semua orang tahu", "Data di laporan halaman 3", "Terbukti paling hebat", "Tak diragukan lagi"],
    "answers": [0, 2, 3],
    "explanation": "Frasa itu menambah kesan yakin, bukan rincian bukti yang dapat dicek.",
    "memory": false
  },
  {
    "en": "b1l5-q3",
    "type": "multi",
    "prompt": "Mark phrases that sound certain but do not yet show evidence.",
    "options": ["Everyone knows", "The data is on page 3 of the report", "Proven to be the best", "Beyond doubt"],
    "answers": [0, 2, 3],
    "explanation": "Those phrases add an impression of confidence, not checkable evidence details.",
    "memory": false
  },
  {
    "id": "b1l5-q4",
    "type": "connect",
    "prompt": "Sambungkan kata penilaian dengan pertanyaan pemeriksaan.",
    "pairs": [
      { "left": "Paling aman", "right": "Ukuran risiko apa?" },
      { "left": "Semua suka", "right": "Siapa yang disurvei?" },
      { "left": "Terbukti ampuh", "right": "Bukti dan metodenya apa?" }
    ],
    "explanation": "Minta ukuran dan metode yang mendasari kata-kata kuat.",
    "memory": false
  },
  {
    "en": "b1l5-q4",
    "type": "connect",
    "prompt": "Match each judgment word with a checking question.",
    "pairs": [
      { "left": "Safest", "right": "What measure of risk?" },
      { "left": "Everyone likes it", "right": "Who was surveyed?" },
      { "left": "Proven effective", "right": "What is the evidence and method?" }
    ],
    "explanation": "Ask for the measure and method behind strong words.",
    "memory": false
  },
  {
    "id": "b1l5-q5",
    "type": "choice",
    "prompt": "Iklan menyebut “produk nomor satu”. Bukti apa yang perlu dicari?",
    "options": ["Dasar pemeringkatan dan pihak yang membuatnya", "Warna kemasan", "Jumlah tanda seru"],
    "answer": 0,
    "explanation": "Klaim peringkat perlu sumber, kriteria, dan waktu penilaian.",
    "memory": true,
    "example": false
  },
  {
    "en": "b1l5-q5",
    "type": "choice",
    "prompt": "An ad says “number-one product.” What evidence should be sought?",
    "options": ["The ranking basis and who made it", "The packaging color", "The number of exclamation marks"],
    "answer": 0,
    "explanation": "A ranking claim needs a source, criteria, and assessment date.",
    "memory": true,
    "example": false
  },
  {
    "id": "b1l5-q6",
    "type": "group",
    "prompt": "Pisahkan pengamatan dari penilaian.",
    "groups": ["Pengamatan terukur", "Penilaian"],
    "items": [
      { "text": "Ada 18 kursi di ruangan.", "group": 0 },
      { "text": "Ruangan ini membosankan.", "group": 1 },
      { "text": "Lampu menyala pukul 19.00.", "group": 0 },
      { "text": "Cahayanya terlalu silau.", "group": 1 }
    ],
    "explanation": "Jumlah dan waktu dapat diamati; membosankan dan terlalu silau adalah penilaian.",
    "memory": false
  },
  {
    "en": "b1l5-q6",
    "type": "group",
    "prompt": "Separate observation from judgment.",
    "groups": ["Measurable observation", "Judgment"],
    "items": [
      { "text": "There are 18 chairs in the room.", "group": 0 },
      { "text": "This room is boring.", "group": 1 },
      { "text": "The lights turn on at 19.00.", "group": 0 },
      { "text": "The light is too glaring.", "group": 1 }
    ],
    "explanation": "Number and time can be observed; boring and too glaring are judgments.",
    "memory": false
  },
  {
    "id": "b1l5-q7",
    "type": "choice",
    "prompt": "Bagaimana mengubah “tempat ini paling nyaman” menjadi klaim yang bisa diuji?",
    "options": ["Tentukan ukuran, misalnya suhu atau tingkat kebisingan", "Tambahkan kata “pasti”", "Tanyakan berapa kali dibagikan"],
    "answer": 0,
    "explanation": "Ukuran yang jelas memungkinkan pemeriksaan yang lebih terarah.",
    "memory": false,
    "example": false
  },
  {
    "en": "b1l5-q7",
    "type": "choice",
    "prompt": "How do you turn “this place is the most comfortable” into a testable claim?",
    "options": ["Define a measure, such as temperature or noise level", "Add the word “definitely”", "Ask how many times it was shared"],
    "answer": 0,
    "explanation": "A clear measure allows a more focused check.",
    "memory": false,
    "example": false
  },
  {
    "id": "b1l5-q8",
    "type": "order",
    "prompt": "Susun pertanyaan untuk menilai klaim “paling populer”.",
    "items": ["Tentukan arti “populer”", "Cari data dan periode yang dipakai", "Bandingkan kelompok yang sama"],
    "sequence": [0, 1, 2],
    "explanation": "Kriteria dan periode perlu jelas sebelum angka dibandingkan."
  },
  {
    "en": "b1l5-q8",
    "type": "order",
    "prompt": "Arrange questions for assessing the claim “most popular”.",
    "items": ["Define what “popular” means", "Find the data and period used", "Compare the same group"],
    "sequence": [0, 1, 2],
    "explanation": "Criteria and period need to be clear before numbers are compared."
  },
  {
    "id": "b1l5-q9",
    "type": "choice",
    "prompt": "Ingat lagi: apakah kata “terbukti” sendiri menunjukkan bukti?",
    "options": ["Tidak, tanyakan siapa membuktikan dan dengan data apa", "Ya, kata itu sudah cukup"],
    "answer": 0,
    "explanation": "Kata tersebut perlu didukung sumber atau metode nyata.",
    "memory": true,
    "example": false
  },
  {
    "en": "b1l5-q9",
    "type": "choice",
    "prompt": "Remember: does the word “proven” itself show evidence?",
    "options": ["No, ask who proved it and with what data", "Yes, the word is enough"],
    "answer": 0,
    "explanation": "That word needs support from a real source or method.",
    "memory": true,
    "example": false
  },
  {
    "id": "b1l5-q10",
    "type": "choice",
    "prompt": "Balasan paling tepat pada opini yang disajikan sebagai fakta?",
    "options": ["“Ukuran atau sumber apa yang mendukung penilaian itu?”", "“Kamu pasti bohong.”", "“Semua pendapatmu salah.”"],
    "answer": 0,
    "explanation": "Pertanyaan netral membantu mencari dasar klaim tanpa menyerang orang.",
    "memory": false,
    "example": false
  },
  {
    "en": "b1l5-q10",
    "type": "choice",
    "prompt": "What is the most appropriate reply to an opinion presented as fact?",
    "options": ["“What measure or source supports that judgment?”", "“You are definitely lying.”", "“All your opinions are wrong.”"],
    "answer": 0,
    "explanation": "A neutral question helps find the basis of the claim without attacking the person.",
    "memory": false,
    "example": false
  }
];

const L6Q: BilingualDataSource<GameplayQuestion[]> = [
  {
    "id": "b1l6-q1",
    "type": "guess",
    "prompt": "“Kelas mulai pukul 07.00, terlalu pagi.” Bagian opininya?",
    "options": ["“terlalu pagi”", "“Kelas mulai pukul 07.00”"],
    "answer": 0,
    "explanation": "Waktu mulai dapat dicek, sedangkan “terlalu pagi” adalah penilaian.",
    "example": true
  },
  {
    "en": "b1l6-q1",
    "type": "guess",
    "prompt": "“Class starts at 07.00, too early.” Which part is opinion?",
    "options": ["“too early”", "“Class starts at 07.00”"],
    "answer": 0,
    "explanation": "The start time can be checked, while “too early” is a judgment.",
    "example": true
  },
  {
    "id": "b1l6-q2",
    "type": "choice",
    "prompt": "Alasan mana mendukung usulan menambah lampu taman?",
    "options": ["Jalur dipakai malam dan beberapa titik kurang terang", "Lampu baru terlihat keren", "Semua orang suka warna lampunya"],
    "answer": 0,
    "explanation": "Alasan pertama berkaitan langsung dengan kebutuhan penerangan.",
    "memory": false,
    "example": false
  },
  {
    "en": "b1l6-q2",
    "type": "choice",
    "prompt": "Which reason supports the proposal to add park lights?",
    "options": ["The path is used at night and some points are poorly lit", "New lights look cool", "Everyone likes the color of the lights"],
    "answer": 0,
    "explanation": "The first reason directly relates to the need for lighting.",
    "memory": false,
    "example": false
  },
  {
    "id": "b1l6-q3",
    "type": "connect",
    "prompt": "Sambungkan bagian argumen dengan perannya.",
    "pairs": [
      { "left": "Taman dipakai setelah gelap", "right": "Informasi pendukung" },
      { "left": "Tambahkan penerangan di jalur utama", "right": "Usulan" },
      { "left": "Jalur perlu aman dilalui", "right": "Alasan / tujuan" }
    ],
    "explanation": "Argumen menghubungkan informasi dan alasan dengan usulan.",
    "memory": false
  },
  {
    "en": "b1l6-q3",
    "type": "connect",
    "prompt": "Match each argument part with its role.",
    "pairs": [
      { "left": "The park is used after dark", "right": "Supporting information" },
      { "left": "Add lighting on the main path", "right": "Proposal" },
      { "left": "The path needs to be safe to use", "right": "Reason / purpose" }
    ],
    "explanation": "An argument links information and reasons to a proposal.",
    "memory": false
  },
  {
    "id": "b1l6-q4",
    "type": "multi",
    "prompt": "Kalimat: “Antrean panjang, maka makanannya pasti enak.” Pilih semua yang tepat.",
    "options": ["Antrean panjang adalah pengamatan", "“Pasti enak” adalah kesimpulan yang belum terbukti", "Antrean membuktikan rasa makanan", "Perlu bukti lain tentang rasa"],
    "answers": [0, 1, 3],
    "explanation": "Panjang antrean tidak mengukur rasa makanan secara langsung.",
    "memory": false
  },
  {
    "en": "b1l6-q4",
    "type": "multi",
    "prompt": "Sentence: “The queue is long, so the food must be delicious.” Choose all that are correct.",
    "options": ["The long queue is an observation", "“Must be delicious” is an unproven conclusion", "The queue proves the food tastes good", "More evidence about taste is needed"],
    "answers": [0, 1, 3],
    "explanation": "Queue length does not directly measure how food tastes.",
    "memory": false
  },
  {
    "id": "b1l6-q5",
    "type": "choice",
    "prompt": "Bukti terbaik untuk alasan “ruang perlu ventilasi” adalah...",
    "options": ["Catatan kondisi suhu dan aliran udara di ruang itu", "Komentar bahwa jendelanya cantik", "Jumlah unggahan tentang ruangan"],
    "answer": 0,
    "explanation": "Kondisi ruang relevan terhadap kebutuhan ventilasi.",
    "memory": true,
    "example": false
  },
  {
    "en": "b1l6-q5",
    "type": "choice",
    "prompt": "The best evidence for the reason “the room needs ventilation” is...",
    "options": ["Records of temperature and airflow conditions in that room", "A comment that the windows are pretty", "The number of posts about the room"],
    "answer": 0,
    "explanation": "Room conditions are relevant to the need for ventilation.",
    "memory": true,
    "example": false
  },
  {
    "id": "b1l6-q6",
    "type": "order",
    "prompt": "Rangkai argumen pendek yang bisa diperiksa.",
    "items": ["Sebutkan informasi yang diketahui", "Jelaskan kaitannya dengan usulan", "Buat kesimpulan secukupnya"],
    "sequence": [0, 1, 2],
    "explanation": "Kesimpulan mengikuti bukti lewat alasan yang relevan."
  },
  {
    "en": "b1l6-q6",
    "type": "order",
    "prompt": "Build a short, checkable argument.",
    "items": ["State the known information", "Explain its link to the proposal", "Make a conclusion only as far as warranted"],
    "sequence": [0, 1, 2],
    "explanation": "The conclusion follows the evidence through a relevant reason."
  },
  {
    "id": "b1l6-q7",
    "type": "group",
    "prompt": "Kelompokkan fakta dan penilaian dalam kalimat.",
    "groups": ["Bisa diperiksa", "Penilaian"],
    "items": [
      { "text": "Bus tiba pukul 08.15.", "group": 0 },
      { "text": "Bus itu sangat lambat.", "group": 1 },
      { "text": "Perjalanan memakan 35 menit.", "group": 0 },
      { "text": "Perjalanan itu melelahkan.", "group": 1 }
    ],
    "explanation": "Waktu dapat dihitung; lambat dan melelahkan memerlukan konteks atau penilaian.",
    "memory": false
  },
  {
    "en": "b1l6-q7",
    "type": "group",
    "prompt": "Group facts and judgments in sentences.",
    "groups": ["Checkable", "Judgment"],
    "items": [
      { "text": "The bus arrives at 08.15.", "group": 0 },
      { "text": "That bus is very slow.", "group": 1 },
      { "text": "The trip takes 35 minutes.", "group": 0 },
      { "text": "The trip is tiring.", "group": 1 }
    ],
    "explanation": "Time can be counted; slow and tiring need context or judgment.",
    "memory": false
  },
  {
    "id": "b1l6-q8",
    "type": "choice",
    "prompt": "Ingat lagi: apakah bukti yang benar selalu relevan dengan kesimpulan?",
    "options": ["Tidak; bukti juga harus berkaitan dengan klaim", "Ya, semua data mendukung semua klaim"],
    "answer": 0,
    "explanation": "Data yang benar tetapi tidak berkaitan tidak menguatkan kesimpulan.",
    "memory": true,
    "example": false
  },
  {
    "en": "b1l6-q8",
    "type": "choice",
    "prompt": "Remember: is true evidence always relevant to the conclusion?",
    "options": ["No; evidence must also relate to the claim", "Yes, all data supports all claims"],
    "answer": 0,
    "explanation": "True but unrelated data does not strengthen the conclusion.",
    "memory": true,
    "example": false
  },
  {
    "id": "b1l6-q9",
    "type": "choice",
    "prompt": "Argumen “program pasti berhasil karena pemimpinnya populer” lemah karena...",
    "options": ["Popularitas bukan bukti keberhasilan program", "Popularitas tidak pernah dapat diukur", "Pemimpin tidak boleh dikenal"],
    "answer": 0,
    "explanation": "Keberhasilan perlu ukuran hasil yang sesuai, bukan reputasi saja.",
    "memory": false,
    "example": false
  },
  {
    "en": "b1l6-q9",
    "type": "choice",
    "prompt": "The argument “the program must succeed because its leader is popular” is weak because...",
    "options": ["Popularity is not proof of program success", "Popularity can never be measured", "Leaders must not be known"],
    "answer": 0,
    "explanation": "Success needs suitable outcome measures, not reputation alone.",
    "memory": false,
    "example": false
  },
  {
    "id": "b1l6-q10",
    "type": "choice",
    "prompt": "Kesimpulan mana paling sepadan dengan bukti satu kelas?",
    "options": ["Pada kelas yang diamati, 6 siswa memakai bus.", "Semua siswa di kota memakai bus.", "Bus pasti moda terbaik."],
    "answer": 0,
    "explanation": "Kesimpulan dibatasi pada kelompok yang benar-benar diamati.",
    "memory": false,
    "example": false
  },
  {
    "en": "b1l6-q10",
    "type": "choice",
    "prompt": "Which conclusion best matches evidence from one class?",
    "options": ["In the observed class, 6 students use the bus.", "All students in the city use the bus.", "The bus is definitely the best mode."],
    "answer": 0,
    "explanation": "The conclusion is limited to the group actually observed.",
    "memory": false,
    "example": false
  }
];

const L7Q: BilingualDataSource<GameplayQuestion[]> = [
  {
    "id": "b1l7-q1",
    "type": "choice",
    "prompt": "Percaya atau cek? Seseorang merasa pusing setelah naik wahana. Apa yang dapat disimpulkan?",
    "options": ["Perlu informasi lain sebelum menyimpulkan penyebab", "Wahana pasti membuat semua orang pusing"],
    "answer": 0,
    "explanation": "Urutan kejadian belum membuktikan hubungan sebab-akibat.",
    "memory": false,
    "example": true,
    "chat": [
      { "speaker": "Rani", "text": "Adikku pusing setelah naik wahana itu." },
      { "speaker": "Bima", "text": "Berarti wahana itu pasti bikin semua orang pusing?" }
    ],
    "activity": "trust-check"
  },
  {
    "en": "b1l7-q1",
    "type": "choice",
    "prompt": "Trust or check? Someone felt dizzy after riding the ride. What can be concluded?",
    "options": ["More information is needed before concluding the cause", "The ride definitely makes everyone dizzy"],
    "answer": 0,
    "explanation": "The sequence of events does not yet prove a cause-and-effect relationship.",
    "memory": false,
    "example": true,
    "chat": [
      { "speaker": "Rani", "text": "My sibling felt dizzy after riding that ride." },
      { "speaker": "Bima", "text": "So that ride definitely makes everyone dizzy?" }
    ],
    "activity": "trust-check"
  },
  {
    "id": "b1l7-q2",
    "type": "choice",
    "prompt": "Mana contoh laporan langsung?",
    "options": ["Saya melihat papan pengumuman dipasang pagi ini.", "Teman saya dengar dari sepupunya.", "Ada pesan anonim yang bilang begitu."],
    "answer": 0,
    "explanation": "Laporan langsung menyebut apa yang dialami oleh pembicara sendiri.",
    "memory": false,
    "example": false
  },
  {
    "en": "b1l7-q2",
    "type": "choice",
    "prompt": "Which is an example of a direct report?",
    "options": ["I saw the notice board being put up this morning.", "My friend heard from their cousin.", "There is an anonymous message saying so."],
    "answer": 0,
    "explanation": "A direct report states what the speaker personally experienced.",
    "memory": false,
    "example": false
  },
  {
    "id": "b1l7-q3",
    "type": "connect",
    "prompt": "Sambungkan jenis informasi dengan batasnya.",
    "pairs": [
      { "left": "Pengalaman satu orang", "right": "Belum mewakili semua orang" },
      { "left": "Kabar dari perantara", "right": "Asal perlu ditelusuri" },
      { "left": "Catatan bertanggal", "right": "Dapat dicocokkan waktunya" }
    ],
    "explanation": "Tiap bentuk informasi memberi petunjuk dengan batas yang berbeda.",
    "memory": false
  },
  {
    "en": "b1l7-q3",
    "type": "connect",
    "prompt": "Match each type of information with its limit.",
    "pairs": [
      { "left": "One person's experience", "right": "Does not yet represent everyone" },
      { "left": "News from an intermediary", "right": "Its origin needs tracing" },
      { "left": "Dated record", "right": "Its time can be matched" }
    ],
    "explanation": "Each form of information gives a clue with different limits.",
    "memory": false
  },
  {
    "id": "b1l7-q4",
    "type": "multi",
    "prompt": "Apa yang membantu menilai cerita tentang kejadian?",
    "options": ["Kapan dan di mana terjadi", "Apakah penutur melihatnya langsung", "Menganggap satu cerita berlaku untuk semua", "Mencari sumber lain yang independen"],
    "answers": [0, 1, 3],
    "explanation": "Waktu, kedekatan, dan konfirmasi independen menambah konteks.",
    "memory": false
  },
  {
    "en": "b1l7-q4",
    "type": "multi",
    "prompt": "What helps assess a story about an incident?",
    "options": ["When and where it happened", "Whether the speaker saw it directly", "Assuming one story applies to everyone", "Looking for other independent sources"],
    "answers": [0, 1, 3],
    "explanation": "Time, closeness, and independent confirmation add context.",
    "memory": false
  },
  {
    "id": "b1l7-q5",
    "type": "group",
    "prompt": "Kelompokkan sumber cerita.",
    "groups": ["Pengamatan langsung", "Dengar dari orang lain"],
    "items": [
      { "text": "Saya membaca surat itu sendiri.", "group": 0 },
      { "text": "Kata teman dari grup lain.", "group": 1 },
      { "text": "Saya melihat keran diperbaiki.", "group": 0 },
      { "text": "Katanya ada yang mengeluh.", "group": 1 }
    ],
    "explanation": "Bedakan pengalaman langsung dari kabar yang berpindah melalui perantara.",
    "memory": true
  },
  {
    "en": "b1l7-q5",
    "type": "group",
    "prompt": "Group the story sources.",
    "groups": ["Direct observation", "Heard from others"],
    "items": [
      { "text": "I read the letter myself.", "group": 0 },
      { "text": "A friend from another group said so.", "group": 1 },
      { "text": "I saw the tap being repaired.", "group": 0 },
      { "text": "They say someone complained.", "group": 1 }
    ],
    "explanation": "Distinguish direct experience from news passed through intermediaries.",
    "memory": true
  },
  {
    "id": "b1l7-q6",
    "type": "choice",
    "prompt": "Dua orang bercerita hal serupa. Apa pertanyaan lanjutan yang berguna?",
    "options": ["Apakah mereka mengamati kejadian yang sama atau berbagi sumber?", "Siapa yang lebih populer?", "Siapa yang berbicara lebih keras?"],
    "answer": 0,
    "explanation": "Cerita serupa bisa berasal dari satu sumber yang sama.",
    "memory": false,
    "example": false
  },
  {
    "en": "b1l7-q6",
    "type": "choice",
    "prompt": "Two people tell similar stories. What follow-up question is useful?",
    "options": ["Did they observe the same incident or share a source?", "Who is more popular?", "Who speaks louder?"],
    "answer": 0,
    "explanation": "Similar stories can come from the same source.",
    "memory": false,
    "example": false
  },
  {
    "id": "b1l7-q7",
    "type": "order",
    "prompt": "Susun pemeriksaan cerita pengalaman.",
    "items": ["Catat kejadian dan waktu yang disebut", "Cari penjelasan lain yang mungkin", "Cocokkan dengan sumber atau data tambahan"],
    "sequence": [0, 1, 2],
    "explanation": "Pemeriksaan tidak berhenti pada urutan “sesudah itu”."
  },
  {
    "en": "b1l7-q7",
    "type": "order",
    "prompt": "Arrange the check of an experience story.",
    "items": ["Record the incident and time mentioned", "Look for other possible explanations", "Match it with additional sources or data"],
    "sequence": [0, 1, 2],
    "explanation": "Checking does not stop at the sequence “after that”."
  },
  {
    "id": "b1l7-q8",
    "type": "choice",
    "prompt": "Ingat lagi: apakah “setelah” membuktikan “karena”?",
    "options": ["Tidak; urutan waktu saja belum menunjukkan sebab", "Ya, jika dua kejadian berdekatan"],
    "answer": 0,
    "explanation": "Korelasi waktu belum membuktikan penyebab.",
    "memory": true,
    "example": false
  },
  {
    "en": "b1l7-q8",
    "type": "choice",
    "prompt": "Remember: does “after” prove “because”?",
    "options": ["No; time order alone does not show cause", "Yes, if two events are close together"],
    "answer": 0,
    "explanation": "Time correlation does not yet prove cause.",
    "memory": true,
    "example": false
  },
  {
    "id": "b1l7-q9",
    "type": "choice",
    "prompt": "Pesan menyebut seorang siswa terlambat setelah naik bus. Kesimpulan yang adil?",
    "options": ["Kita belum tahu penyebab keterlambatannya", "Bus selalu terlambat", "Siswa itu pasti berbohong"],
    "answer": 0,
    "explanation": "Tanpa jadwal dan keterangan lain, penyebab belum diketahui.",
    "memory": false,
    "example": false
  },
  {
    "en": "b1l7-q9",
    "type": "choice",
    "prompt": "A message says a student was late after taking the bus. What is a fair conclusion?",
    "options": ["We do not yet know the cause of the lateness", "The bus is always late", "The student is definitely lying"],
    "answer": 0,
    "explanation": "Without the schedule and other information, the cause is unknown.",
    "memory": false,
    "example": false
  },
  {
    "id": "b1l7-q10",
    "type": "choice",
    "prompt": "Apa cara memakai cerita pribadi secara bertanggung jawab?",
    "options": ["Sebut sebagai pengalaman itu dan jangan menggeneralisasi", "Ubah menjadi bukti pasti bagi semua", "Hapus rincian waktu dan tempat"],
    "answer": 0,
    "explanation": "Label yang tepat menjaga batas cerita tetap jelas.",
    "memory": false,
    "example": false
  },
  {
    "en": "b1l7-q10",
    "type": "choice",
    "prompt": "How do you use a personal story responsibly?",
    "options": ["Present it as that experience and do not generalize", "Turn it into definite proof for everyone", "Remove the time and place details"],
    "answer": 0,
    "explanation": "The right label keeps the limits of the story clear.",
    "memory": false,
    "example": false
  }
];

const L8Q: BilingualDataSource<GameplayQuestion[]> = [
  {
    "id": "b1l8-q1",
    "type": "guess",
    "prompt": "Untuk jadwal sekolah, sumber awal yang paling tepat?",
    "options": ["Kanal pengumuman sekolah", "Akun anonim yang baru membahasnya"],
    "answer": 0,
    "explanation": "Sekolah adalah pihak yang menetapkan jadwalnya.",
    "example": true
  },
  {
    "en": "b1l8-q1",
    "type": "guess",
    "prompt": "For a school schedule, which initial source is most suitable?",
    "options": ["The school announcement channel", "An anonymous account that just discussed it"],
    "answer": 0,
    "explanation": "The school is the party that sets its schedule.",
    "example": true
  },
  {
    "id": "b1l8-q2",
    "type": "choice",
    "prompt": "Apa yang sebaiknya dicek pada sebuah sumber?",
    "options": ["Identitas, tanggal, metode, dan asal datanya", "Jumlah emoji saja", "Warna logo saja"],
    "answer": 0,
    "explanation": "Rincian itu membantu menilai relevansi dan keterlacakan sumber.",
    "memory": false,
    "example": false
  },
  {
    "en": "b1l8-q2",
    "type": "choice",
    "prompt": "What should be checked about a source?",
    "options": ["Identity, date, method, and data origin", "Only the number of emojis", "Only the logo color"],
    "answer": 0,
    "explanation": "Those details help assess the source's relevance and traceability.",
    "memory": false,
    "example": false
  },
  {
    "id": "b1l8-q3",
    "type": "group",
    "prompt": "Kelompokkan ciri sumber yang bisa diperiksa.",
    "groups": ["Membantu penilaian", "Belum cukup sebagai jaminan"],
    "items": [
      { "text": "Menjelaskan cara mengumpulkan data", "group": 0 },
      { "text": "Memiliki banyak pengikut", "group": 1 },
      { "text": "Mencantumkan tanggal dan dokumen asal", "group": 0 },
      { "text": "Memakai lambang yang tampak resmi", "group": 1 }
    ],
    "explanation": "Transparansi dan dokumen membantu; popularitas dan tampilan saja tidak menjamin.",
    "memory": false
  },
  {
    "en": "b1l8-q3",
    "type": "group",
    "prompt": "Group checkable source characteristics.",
    "groups": ["Helps assessment", "Not enough as a guarantee"],
    "items": [
      { "text": "Explains how data was collected", "group": 0 },
      { "text": "Has many followers", "group": 1 },
      { "text": "Includes a date and source document", "group": 0 },
      { "text": "Uses a symbol that looks official", "group": 1 }
    ],
    "explanation": "Transparency and documents help; popularity and appearance alone do not guarantee.",
    "memory": false
  },
  {
    "id": "b1l8-q4",
    "type": "connect",
    "prompt": "Pasangkan klaim dengan pemeriksa yang sesuai.",
    "pairs": [
      { "left": "Aturan layanan publik", "right": "Dokumen dari instansi terkait" },
      { "left": "Kandungan produk", "right": "Label dan keterangan produsen" },
      { "left": "Hasil survei", "right": "Laporan metode dan sampel" }
    ],
    "explanation": "Sumber perlu sesuai dengan topik klaim.",
    "memory": false
  },
  {
    "en": "b1l8-q4",
    "type": "connect",
    "prompt": "Match each claim with the appropriate checker.",
    "pairs": [
      { "left": "Public service rules", "right": "Document from the relevant agency" },
      { "left": "Product contents", "right": "Label and manufacturer information" },
      { "left": "Survey results", "right": "Report on method and sample" }
    ],
    "explanation": "The source needs to match the claim's topic.",
    "memory": false
  },
  {
    "id": "b1l8-q5",
    "type": "multi",
    "prompt": "Tandai tanda transparansi pada sumber.",
    "options": ["Nama penulis dan tanggal", "Tautan menuju dokumen asal", "Metode pengumpulan data", "Pernyataan “percaya saja”"],
    "answers": [0, 1, 2],
    "explanation": "Rincian yang dapat dilacak memungkinkan pemeriksaan lebih lanjut.",
    "memory": false
  },
  {
    "en": "b1l8-q5",
    "type": "multi",
    "prompt": "Mark signs of transparency in a source.",
    "options": ["Author name and date", "Link to the original document", "Data collection method", "The statement “just trust it”"],
    "answers": [0, 1, 2],
    "explanation": "Traceable details allow further checking.",
    "memory": false
  },
  {
    "id": "b1l8-q6",
    "type": "choice",
    "prompt": "Akun ahli membahas topik di luar bidangnya. Apa sikap terbaik?",
    "options": ["Cari keahlian yang sesuai dan sumber tambahan", "Anggap semua pernyataannya benar", "Abaikan semua informasi dari akun itu"],
    "answer": 0,
    "explanation": "Keahlian perlu relevan dengan klaim yang dibahas.",
    "memory": true,
    "example": false
  },
  {
    "en": "b1l8-q6",
    "type": "choice",
    "prompt": "An expert account discusses a topic outside its field. What is the best attitude?",
    "options": ["Look for relevant expertise and additional sources", "Assume all its statements are true", "Ignore all information from that account"],
    "answer": 0,
    "explanation": "Expertise needs to be relevant to the claim being discussed.",
    "memory": true,
    "example": false
  },
  {
    "id": "b1l8-q7",
    "type": "order",
    "prompt": "Urutkan pemeriksaan sederhana terhadap sumber.",
    "items": ["Cari siapa pengelolanya", "Lihat tanggal dan dokumen yang dirujuk", "Bandingkan dengan sumber independen"],
    "sequence": [0, 1, 2],
    "explanation": "Identitas, rujukan, lalu pembanding memberi gambaran yang lebih kuat."
  },
  {
    "en": "b1l8-q7",
    "type": "order",
    "prompt": "Arrange a simple source check.",
    "items": ["Find who manages it", "Look at the date and referenced documents", "Compare with independent sources"],
    "sequence": [0, 1, 2],
    "explanation": "Identity, references, then comparison give a stronger picture."
  },
  {
    "id": "b1l8-q8",
    "type": "choice",
    "prompt": "Ingat lagi: centang verifikasi membuktikan setiap isi unggahan benar?",
    "options": ["Tidak; identitas dan kebenaran isi adalah hal berbeda", "Ya, semua unggahan pasti benar"],
    "answer": 0,
    "explanation": "Tanda identitas bukan pemeriksaan atas setiap klaim.",
    "memory": true,
    "example": false
  },
  {
    "en": "b1l8-q8",
    "type": "choice",
    "prompt": "Remember: does a verification checkmark prove every post's content is true?",
    "options": ["No; identity and content truth are different things", "Yes, all posts are definitely true"],
    "answer": 0,
    "explanation": "An identity mark is not a check of every claim.",
    "memory": true,
    "example": false
  },
  {
    "id": "b1l8-q9",
    "type": "choice",
    "prompt": "Situs menampilkan angka tetapi tidak menjelaskan sumber. Langkah tepat?",
    "options": ["Cari laporan asal atau metode angka itu", "Anggap benar karena desainnya rapi", "Salin tanpa konteks"],
    "answer": 0,
    "explanation": "Rujukan asal diperlukan untuk menilai dan mengulang pemeriksaan.",
    "memory": false,
    "example": false
  },
  {
    "en": "b1l8-q9",
    "type": "choice",
    "prompt": "A site shows a number but does not explain the source. What is the right step?",
    "options": ["Look for the original report or the number's method", "Assume it is true because the design is neat", "Copy it without context"],
    "answer": 0,
    "explanation": "The original reference is needed to assess and repeat the check.",
    "memory": false,
    "example": false
  },
  {
    "id": "b1l8-q10",
    "type": "choice",
    "prompt": "Sumber yang paling layak dibandingkan dengan kabar perubahan jadwal?",
    "options": ["Pengumuman terbaru dari penyelenggara jadwal", "Tangkapan layar lama tanpa tanggal", "Komentar orang yang tidak menyebut sumber"],
    "answer": 0,
    "explanation": "Informasi terbaru dari pengelola sesuai dengan klaim jadwal.",
    "memory": false,
    "example": false
  },
  {
    "en": "b1l8-q10",
    "type": "choice",
    "prompt": "Which source is most suitable to compare with news of a schedule change?",
    "options": ["The latest announcement from the schedule organizer", "An old screenshot without a date", "A comment from someone who names no source"],
    "answer": 0,
    "explanation": "The latest information from the manager matches the schedule claim.",
    "memory": false,
    "example": false
  }
];

const L9Q: BilingualDataSource<GameplayQuestion[]> = [
  {
    "id": "b1l9-q1",
    "type": "guess",
    "prompt": "Foto antrean panjang membuktikan makanan di sana paling enak?",
    "options": ["Tidak, foto antrean tidak mengukur rasa", "Ya, antrean selalu membuktikan rasa"],
    "answer": 0,
    "explanation": "Foto memberi petunjuk tentang antrean, bukan penilaian rasa.",
    "example": true
  },
  {
    "en": "b1l9-q1",
    "type": "guess",
    "prompt": "Does a photo of a long queue prove the food there is the most delicious?",
    "options": ["No, a queue photo does not measure taste", "Yes, a queue always proves taste"],
    "answer": 0,
    "explanation": "The photo gives a clue about the queue, not a judgment of taste.",
    "example": true
  },
  {
    "id": "b1l9-q2",
    "type": "choice",
    "prompt": "Klaim: “Lampu jalan mati tadi malam.” Bukti relevan?",
    "options": ["Catatan pemeriksaan lampu di lokasi dan waktu itu", "Foto lampu dari jalan lain", "Ulasan tentang warna lampu"],
    "answer": 0,
    "explanation": "Bukti sebaiknya terkait lokasi dan waktu klaim.",
    "memory": false,
    "example": false
  },
  {
    "en": "b1l9-q2",
    "type": "choice",
    "prompt": "Claim: “The streetlight was off last night.” What is relevant evidence?",
    "options": ["A record of a light inspection at that location and time", "A photo of a light from another street", "A review of the light's color"],
    "answer": 0,
    "explanation": "Evidence should relate to the claim's location and time.",
    "memory": false,
    "example": false
  },
  {
    "id": "b1l9-q3",
    "type": "connect",
    "prompt": "Pasangkan klaim dengan bukti yang relevan.",
    "pairs": [
      { "left": "Jadwal acara berubah", "right": "Pengumuman penyelenggara bertanggal" },
      { "left": "Jembatan ditutup", "right": "Pemberitahuan pengelola jembatan" },
      { "left": "Suhu ruang meningkat", "right": "Catatan termometer bertanggal" }
    ],
    "explanation": "Bukti yang relevan menjawab klaim yang sama.",
    "memory": false
  },
  {
    "en": "b1l9-q3",
    "type": "connect",
    "prompt": "Match each claim with relevant evidence.",
    "pairs": [
      { "left": "The event schedule changed", "right": "Dated organizer announcement" },
      { "left": "The bridge is closed", "right": "Notice from the bridge manager" },
      { "left": "The room temperature rose", "right": "Dated thermometer record" }
    ],
    "explanation": "Relevant evidence answers the same claim.",
    "memory": false
  },
  {
    "id": "b1l9-q4",
    "type": "multi",
    "prompt": "Apa yang membuat sebuah bukti lebih mudah dinilai?",
    "options": ["Asal dan tanggalnya diketahui", "Metodenya dijelaskan", "Topiknya berbeda dari klaim", "Bisa dicocokkan dengan sumber lain"],
    "answers": [0, 1, 3],
    "explanation": "Asal, tanggal, metode, dan pembanding membantu menilai kekuatan bukti.",
    "memory": false
  },
  {
    "en": "b1l9-q4",
    "type": "multi",
    "prompt": "What makes evidence easier to assess?",
    "options": ["Its origin and date are known", "Its method is explained", "Its topic differs from the claim", "It can be matched with other sources"],
    "answers": [0, 1, 3],
    "explanation": "Origin, date, method, and comparison help assess the strength of evidence.",
    "memory": false
  },
  {
    "id": "b1l9-q5",
    "type": "group",
    "prompt": "Kelompokkan bukti menurut klaim antrean.",
    "groups": ["Relevan", "Tidak langsung relevan"],
    "items": [
      { "text": "Catatan waktu tunggu pada loket itu", "group": 0 },
      { "text": "Foto gedung di kota lain", "group": 1 },
      { "text": "Jumlah petugas yang bertugas saat itu", "group": 0 },
      { "text": "Komentar soal musik di ruangan", "group": 1 }
    ],
    "explanation": "Waktu tunggu dan jumlah petugas berkaitan lebih langsung dengan antrean.",
    "memory": false
  },
  {
    "en": "b1l9-q5",
    "type": "group",
    "prompt": "Group evidence according to the queue claim.",
    "groups": ["Relevant", "Not directly relevant"],
    "items": [
      { "text": "A record of waiting time at that counter", "group": 0 },
      { "text": "A photo of a building in another city", "group": 1 },
      { "text": "The number of staff on duty at that time", "group": 0 },
      { "text": "A comment about the music in the room", "group": 1 }
    ],
    "explanation": "Waiting time and staff numbers relate more directly to the queue.",
    "memory": false
  },
  {
    "id": "b1l9-q6",
    "type": "choice",
    "prompt": "Sebuah dokumen mendukung klaim, tetapi dibuat sebelum kebijakan berubah. Apa yang perlu dicek?",
    "options": ["Apakah dokumen itu masih berlaku pada tanggal klaim", "Apakah sampulnya menarik", "Apakah banyak orang menyukainya"],
    "answer": 0,
    "explanation": "Bukti lama mungkin tidak menggambarkan kondisi saat ini.",
    "memory": true,
    "example": false
  },
  {
    "en": "b1l9-q6",
    "type": "choice",
    "prompt": "A document supports the claim, but it was made before the policy changed. What needs checking?",
    "options": ["Whether the document was still valid on the claim's date", "Whether its cover is attractive", "Whether many people like it"],
    "answer": 0,
    "explanation": "Old evidence may not describe current conditions.",
    "memory": true,
    "example": false
  },
  {
    "id": "b1l9-q7",
    "type": "order",
    "prompt": "Rangkai penilaian bukti untuk klaim kerusakan fasilitas.",
    "items": ["Cocokkan bukti dengan lokasi dan waktu", "Periksa siapa yang membuat catatan", "Bandingkan dengan pemeriksaan lain"],
    "sequence": [0, 1, 2],
    "explanation": "Konteks, asal, dan pembanding membantu menilai bukti."
  },
  {
    "en": "b1l9-q7",
    "type": "order",
    "prompt": "Arrange the evidence assessment for a facility-damage claim.",
    "items": ["Match the evidence with location and time", "Check who made the record", "Compare with other inspections"],
    "sequence": [0, 1, 2],
    "explanation": "Context, origin, and comparison help assess evidence."
  },
  {
    "id": "b1l9-q8",
    "type": "choice",
    "prompt": "Ingat lagi: apakah bukti yang benar tentang topik lain menguatkan klaim ini?",
    "options": ["Tidak, bukti harus relevan", "Ya, semua bukti saling menguatkan"],
    "answer": 0,
    "explanation": "Kebenaran bukti tidak otomatis membuatnya relevan.",
    "memory": true,
    "example": false
  },
  {
    "en": "b1l9-q8",
    "type": "choice",
    "prompt": "Remember: does true evidence about another topic strengthen this claim?",
    "options": ["No, evidence must be relevant", "Yes, all evidence strengthens each other"],
    "answer": 0,
    "explanation": "Evidence being true does not automatically make it relevant.",
    "memory": true,
    "example": false
  },
  {
    "id": "b1l9-q9",
    "type": "choice",
    "prompt": "Sebuah video menunjukkan satu kendaraan melaju cepat. Apa yang belum diketahui?",
    "options": ["Kecepatan terukur dan kondisi kejadian", "Warna kendaraan saja", "Jumlah penonton video"],
    "answer": 0,
    "explanation": "Tanpa ukuran atau konteks, video saja tidak mengungkap kecepatan pasti.",
    "memory": false,
    "example": false
  },
  {
    "en": "b1l9-q9",
    "type": "choice",
    "prompt": "A video shows one vehicle moving fast. What is not yet known?",
    "options": ["The measured speed and incident conditions", "Only the vehicle's color", "The number of video viewers"],
    "answer": 0,
    "explanation": "Without a measure or context, the video alone does not reveal exact speed.",
    "memory": false,
    "example": false
  },
  {
    "id": "b1l9-q10",
    "type": "choice",
    "prompt": "Bukti apa paling tepat untuk memeriksa klaim “perpustakaan punya 300 buku baru”?",
    "options": ["Catatan inventaris dengan tanggal dan kategori buku", "Foto satu rak tanpa rincian", "Pendapat bahwa koleksinya terlihat banyak"],
    "answer": 0,
    "explanation": "Inventaris dapat menunjukkan jumlah dan tanggal pencatatan.",
    "memory": false,
    "example": false
  },
  {
    "en": "b1l9-q10",
    "type": "choice",
    "prompt": "What evidence is most suitable for checking the claim “the library has 300 new books”?",
    "options": ["An inventory record with dates and book categories", "A photo of one shelf without details", "An opinion that the collection looks large"],
    "answer": 0,
    "explanation": "An inventory can show the number and date of recording.",
    "memory": false,
    "example": false
  }
];

const L10Q: BilingualDataSource<GameplayQuestion[]> = [
  {
    "id": "b1l10-q1",
    "type": "guess",
    "prompt": "“Peserta naik 50%.” Pertanyaan pertama yang berguna?",
    "options": ["Naik dari berapa menjadi berapa, dan pada periode apa?", "Warna grafiknya apa?"],
    "answer": 0,
    "explanation": "Nilai awal dan rentang waktu memberi arti pada persentase.",
    "example": true
  },
  {
    "en": "b1l10-q1",
    "type": "guess",
    "prompt": "“Participants increased by 50%.” What is a useful first question?",
    "options": ["From how many to how many, and in what period?", "What color is the graph?"],
    "answer": 0,
    "explanation": "The starting value and time range give meaning to the percentage.",
    "example": true
  },
  {
    "id": "b1l10-q2",
    "type": "choice",
    "prompt": "Survei menyebut 80% setuju. Informasi apa yang penting?",
    "options": ["Jumlah dan cara peserta dipilih", "Jumlah warna pada poster", "Nama pembuat ilustrasi saja"],
    "answer": 0,
    "explanation": "Sampel dan metode menentukan cara membaca hasil survei.",
    "memory": false,
    "example": false
  },
  {
    "en": "b1l10-q2",
    "type": "choice",
    "prompt": "A survey says 80% agree. What information is important?",
    "options": ["The number of participants and how they were selected", "The number of colors on the poster", "Only the illustrator's name"],
    "answer": 0,
    "explanation": "The sample and method determine how to read the survey result.",
    "memory": false,
    "example": false
  },
  {
    "id": "b1l10-q3",
    "type": "multi",
    "prompt": "Tandai konteks yang membantu memahami angka.",
    "options": ["Periode pengukuran", "Jumlah peserta atau unit", "Cara mengumpulkan data", "Jumlah orang yang meneruskan poster"],
    "answers": [0, 1, 2],
    "explanation": "Periode, ukuran sampel, dan metode memberi konteks; sebaran poster tidak.",
    "memory": false
  },
  {
    "en": "b1l10-q3",
    "type": "multi",
    "prompt": "Mark the context that helps understand a number.",
    "options": ["Measurement period", "Number of participants or units", "Data collection method", "Number of people who forwarded the poster"],
    "answers": [0, 1, 2],
    "explanation": "Period, sample size, and method give context; poster sharing does not.",
    "memory": false
  },
  {
    "id": "b1l10-q4",
    "type": "connect",
    "prompt": "Sambungkan angka dengan konteks yang perlu dicari.",
    "pairs": [
      { "left": "Naik 30%", "right": "Nilai awal dan nilai akhir" },
      { "left": "7 dari 10 setuju", "right": "Siapa yang ditanya" },
      { "left": "Rekor tahunan", "right": "Rentang tahun pembanding" }
    ],
    "explanation": "Setiap angka memerlukan pembanding yang sesuai.",
    "memory": false
  },
  {
    "en": "b1l10-q4",
    "type": "connect",
    "prompt": "Match each number with the context to look for.",
    "pairs": [
      { "left": "Up 30%", "right": "Starting and ending values" },
      { "left": "7 out of 10 agree", "right": "Who was asked" },
      { "left": "Annual record", "right": "Comparison year range" }
    ],
    "explanation": "Each number needs an appropriate comparison.",
    "memory": false
  },
  {
    "id": "b1l10-q5",
    "type": "choice",
    "prompt": "Survei dilakukan pada satu kelas. Kesimpulan paling hati-hati?",
    "options": ["Hasil itu menggambarkan responden kelas tersebut", "Semua murid di negeri ini setuju", "Tidak ada seorang pun yang berbeda"],
    "answer": 0,
    "explanation": "Sampel satu kelas tidak otomatis mewakili populasi yang lebih luas.",
    "memory": true,
    "example": false
  },
  {
    "en": "b1l10-q5",
    "type": "choice",
    "prompt": "A survey was conducted in one class. What is the most careful conclusion?",
    "options": ["The result describes the respondents in that class", "All students in this country agree", "No one disagrees"],
    "answer": 0,
    "explanation": "A one-class sample does not automatically represent a wider population.",
    "memory": true,
    "example": false
  },
  {
    "id": "b1l10-q6",
    "type": "group",
    "prompt": "Kelompokkan informasi yang memberi konteks angka.",
    "groups": ["Konteks data", "Tidak menjelaskan angka"],
    "items": [
      { "text": "Data dicatat selama 3 bulan.", "group": 0 },
      { "text": "Jumlah responden 240 orang.", "group": 0 },
      { "text": "Grafik memakai warna hijau.", "group": 1 },
      { "text": "Pertanyaan survei dicantumkan.", "group": 0 }
    ],
    "explanation": "Waktu, sampel, dan pertanyaan membantu; warna tidak menjelaskan metode.",
    "memory": false
  },
  {
    "en": "b1l10-q6",
    "type": "group",
    "prompt": "Group information that gives context to numbers.",
    "groups": ["Data context", "Does not explain the number"],
    "items": [
      { "text": "Data was recorded for 3 months.", "group": 0 },
      { "text": "The number of respondents was 240.", "group": 0 },
      { "text": "The graph uses green.", "group": 1 },
      { "text": "The survey questions are listed.", "group": 0 }
    ],
    "explanation": "Time, sample, and questions help; color does not explain the method.",
    "memory": false
  },
  {
    "id": "b1l10-q7",
    "type": "order",
    "prompt": "Susun pemeriksaan klaim persentase.",
    "items": ["Temukan jumlah atau nilai dasar", "Periksa periode dan sampel", "Bandingkan dengan laporan asal"],
    "sequence": [0, 1, 2],
    "explanation": "Angka perlu dibaca bersama dasar, waktu, dan sumbernya."
  },
  {
    "en": "b1l10-q7",
    "type": "order",
    "prompt": "Arrange the check of a percentage claim.",
    "items": ["Find the base number or value", "Check the period and sample", "Compare with the original report"],
    "sequence": [0, 1, 2],
    "explanation": "Numbers need to be read with their base, time, and source."
  },
  {
    "id": "b1l10-q8",
    "type": "choice",
    "prompt": "Ingat lagi: apakah kenaikan 50% selalu lebih besar daripada kenaikan 10 orang?",
    "options": ["Tidak; perlu tahu jumlah awal dan satuannya", "Ya, persentase selalu lebih besar"],
    "answer": 0,
    "explanation": "Persentase dan jumlah absolut menjawab pertanyaan yang berbeda.",
    "memory": true,
    "example": false
  },
  {
    "en": "b1l10-q8",
    "type": "choice",
    "prompt": "Remember: is a 50% increase always larger than an increase of 10 people?",
    "options": ["No; you need to know the starting amount and unit", "Yes, percentages are always larger"],
    "answer": 0,
    "explanation": "Percentages and absolute numbers answer different questions.",
    "memory": true,
    "example": false
  },
  {
    "id": "b1l10-q9",
    "type": "choice",
    "prompt": "Grafik tidak menunjukkan skala sumbu. Apa yang sebaiknya dilakukan?",
    "options": ["Cari grafik atau tabel asal dengan sumbu lengkap", "Tebak dari bentuk batang", "Sebarkan kesimpulannya"],
    "answer": 0,
    "explanation": "Skala yang lengkap diperlukan untuk membaca perbandingan.",
    "memory": false,
    "example": false
  },
  {
    "en": "b1l10-q9",
    "type": "choice",
    "prompt": "A graph does not show its axis scale. What should be done?",
    "options": ["Find the original graph or table with complete axes", "Guess from the bar shapes", "Share its conclusion"],
    "answer": 0,
    "explanation": "A complete scale is needed to read the comparison.",
    "memory": false,
    "example": false
  },
  {
    "id": "b1l10-q10",
    "type": "choice",
    "prompt": "Klaim “jumlah keluhan berlipat” tidak menyebut angka awal. Respons tepat?",
    "options": ["Minta jumlah pada tiap periode dan sumber pencatatan", "Anggap kenaikannya sangat besar", "Simpulkan penyebabnya dari judul"],
    "answer": 0,
    "explanation": "Jumlah awal dan data per periode membantu memeriksa klaim.",
    "memory": false,
    "example": false
  },
  {
    "en": "b1l10-q10",
    "type": "choice",
    "prompt": "The claim “complaints doubled” does not state the starting number. What is the right response?",
    "options": ["Ask for the number in each period and the recording source", "Assume the increase is very large", "Conclude the cause from the headline"],
    "answer": 0,
    "explanation": "The starting number and per-period data help check the claim.",
    "memory": false,
    "example": false
  }
];

const L11Q: BilingualDataSource<GameplayQuestion[]> = [
  {
    "id": "b1l11-q1",
    "type": "guess",
    "prompt": "Mana yang lebih perlu segera diperiksa sebelum warga bertindak?",
    "options": ["“Jembatan ditutup hari ini”", "“Warna bangunan paling cantik”"],
    "answer": 0,
    "explanation": "Kabar penutupan dapat memengaruhi perjalanan dan bisa dicek.",
    "example": true
  },
  {
    "en": "b1l11-q1",
    "type": "guess",
    "prompt": "Which is more in need of immediate checking before residents act?",
    "options": ["“The bridge is closed today”", "“The building's color is the most beautiful”"],
    "answer": 0,
    "explanation": "Closure news can affect travel and can be checked.",
    "example": true
  },
  {
    "id": "b1l11-q2",
    "type": "choice",
    "prompt": "Kriteria mana membantu menentukan prioritas pemeriksaan?",
    "options": ["Dampak, jangkauan, dan kemungkinan mengecek", "Jumlah tanda seru saja", "Apakah klaim mendukung pendapat kita"],
    "answer": 0,
    "explanation": "Prioritaskan klaim yang berdampak dan dapat diperiksa.",
    "memory": false,
    "example": false
  },
  {
    "en": "b1l11-q2",
    "type": "choice",
    "prompt": "Which criteria help determine checking priority?",
    "options": ["Impact, reach, and whether it can be checked", "Only the number of exclamation marks", "Whether the claim supports our opinion"],
    "answer": 0,
    "explanation": "Prioritize claims that have impact and can be checked.",
    "memory": false,
    "example": false
  },
  {
    "id": "b1l11-q3",
    "type": "group",
    "prompt": "Kelompokkan klaim menurut dampak langsungnya.",
    "groups": ["Dampak keputusan", "Penilaian pribadi"],
    "items": [
      { "text": "Pusat layanan tutup hari ini.", "group": 0 },
      { "text": "Kue ini paling enak.", "group": 1 },
      { "text": "Air di gedung tidak layak dipakai.", "group": 0 },
      { "text": "Lagu itu terlalu panjang.", "group": 1 }
    ],
    "explanation": "Klaim tentang layanan atau keselamatan dapat memengaruhi tindakan, sedangkan selera pribadi berbeda.",
    "memory": false
  },
  {
    "en": "b1l11-q3",
    "type": "group",
    "prompt": "Group claims by their direct impact.",
    "groups": ["Decision impact", "Personal preference"],
    "items": [
      { "text": "The service center is closed today.", "group": 0 },
      { "text": "This cake is the most delicious.", "group": 1 },
      { "text": "The water in the building is not safe to use.", "group": 0 },
      { "text": "That song is too long.", "group": 1 }
    ],
    "explanation": "Claims about services or safety can affect action, while personal taste is different.",
    "memory": false
  },
  {
    "id": "b1l11-q4",
    "type": "connect",
    "prompt": "Pasangkan klaim dengan alasan prioritasnya.",
    "pairs": [
      { "left": "Jadwal evakuasi berubah", "right": "Dapat mengubah tindakan warga" },
      { "left": "Warna poster paling bagus", "right": "Selera, dampak terbatas" },
      { "left": "Obat tertentu aman untuk semua", "right": "Dapat memengaruhi keputusan kesehatan" }
    ],
    "explanation": "Prioritas mempertimbangkan dampak, bukan sensasi.",
    "memory": false
  },
  {
    "en": "b1l11-q4",
    "type": "connect",
    "prompt": "Match each claim with the reason for its priority.",
    "pairs": [
      { "left": "The evacuation schedule changed", "right": "Can change residents' actions" },
      { "left": "The poster color is the best", "right": "Taste, limited impact" },
      { "left": "A certain medicine is safe for everyone", "right": "Can affect health decisions" }
    ],
    "explanation": "Priority considers impact, not sensation.",
    "memory": false
  },
  {
    "id": "b1l11-q5",
    "type": "multi",
    "prompt": "Pilih alasan yang masuk akal untuk memeriksa klaim lebih dulu.",
    "options": ["Dapat mengubah keputusan banyak orang", "Ada sumber resmi yang bisa dicek", "Klaim mendukung keyakinan kita", "Dapat menimbulkan risiko bila salah"],
    "answers": [0, 1, 3],
    "explanation": "Dampak dan kemungkinan pengecekan lebih relevan daripada kesesuaian dengan pendapat sendiri.",
    "memory": false
  },
  {
    "en": "b1l11-q5",
    "type": "multi",
    "prompt": "Choose reasonable reasons to check a claim first.",
    "options": ["It can change many people's decisions", "There is an official source that can be checked", "The claim supports our beliefs", "It can create risk if wrong"],
    "answers": [0, 1, 3],
    "explanation": "Impact and checkability are more relevant than agreement with our own opinion.",
    "memory": false
  },
  {
    "id": "b1l11-q6",
    "type": "choice",
    "prompt": "Klaim viral berdampak besar tetapi belum ada sumber. Apa tindakan bijak?",
    "options": ["Tahan sebaran dan cari pihak yang relevan untuk ditanya", "Sebarkan agar lebih banyak orang menilai", "Buat angka perkiraan"],
    "answer": 0,
    "explanation": "Mengurangi sebaran sambil mencari sumber mencegah kebingungan bertambah.",
    "memory": true,
    "example": false
  },
  {
    "en": "b1l11-q6",
    "type": "choice",
    "prompt": "A viral claim has high impact but no source yet. What is a wise action?",
    "options": ["Hold its spread and ask relevant parties", "Share it so more people can judge", "Make up an estimated number"],
    "answer": 0,
    "explanation": "Reducing spread while looking for a source prevents confusion from growing.",
    "memory": true,
    "example": false
  },
  {
    "id": "b1l11-q7",
    "type": "order",
    "prompt": "Urutkan penentuan prioritas klaim.",
    "items": ["Nilai dampak jika klaim salah", "Tentukan apakah bisa diperiksa", "Pilih langkah cek yang aman dan relevan"],
    "sequence": [0, 1, 2],
    "explanation": "Dampak, keterperiksaan, dan metode menjadi dasar prioritas."
  },
  {
    "en": "b1l11-q7",
    "type": "order",
    "prompt": "Arrange claim prioritization.",
    "items": ["Assess the impact if the claim is wrong", "Determine whether it can be checked", "Choose a safe and relevant checking step"],
    "sequence": [0, 1, 2],
    "explanation": "Impact, checkability, and method form the basis of priority."
  },
  {
    "id": "b1l11-q8",
    "type": "choice",
    "prompt": "Ingat lagi: apakah klaim populer pasti paling berdampak?",
    "options": ["Tidak; popularitas dan dampak adalah hal berbeda", "Ya, jumlah bagikan mengukur dampak dengan tepat"],
    "answer": 0,
    "explanation": "Jangkauan dapat menjadi konteks, tetapi tidak menggantikan pertimbangan dampak.",
    "memory": true,
    "example": false
  },
  {
    "en": "b1l11-q8",
    "type": "choice",
    "prompt": "Remember: is a popular claim necessarily the most impactful?",
    "options": ["No; popularity and impact are different things", "Yes, the number of shares measures impact exactly"],
    "answer": 0,
    "explanation": "Reach can be context, but it does not replace consideration of impact.",
    "memory": true,
    "example": false
  },
  {
    "id": "b1l11-q9",
    "type": "choice",
    "prompt": "Mana tindakan yang tidak memperbesar klaim berbahaya?",
    "options": ["Bagikan koreksi dengan tautan sumber dan konteks seperlunya", "Ulangi klaim di judul dengan huruf besar", "Tambahkan spekulasi"],
    "answer": 0,
    "explanation": "Koreksi ringkas dengan sumber dapat memberi konteks tanpa mengulang sensasi.",
    "memory": false,
    "example": false
  },
  {
    "en": "b1l11-q9",
    "type": "choice",
    "prompt": "Which action does not amplify a harmful claim?",
    "options": ["Share a correction with a source link and only necessary context", "Repeat the claim in a large uppercase headline", "Add speculation"],
    "answer": 0,
    "explanation": "A concise correction with a source can give context without repeating the sensation.",
    "memory": false,
    "example": false
  },
  {
    "id": "b1l11-q10",
    "type": "choice",
    "prompt": "Klaim berdampak rendah tetapi mudah diperiksa. Apa pilihan yang masuk akal?",
    "options": ["Catat dan cek sesuai waktu yang tersedia", "Nyatakan pasti salah", "Ubah jadi kabar darurat"],
    "answer": 0,
    "explanation": "Prioritas mengatur urutan kerja, bukan menentukan hasil sebelum pengecekan.",
    "memory": false,
    "example": false
  },
  {
    "en": "b1l11-q10",
    "type": "choice",
    "prompt": "A claim has low impact but is easy to check. What is a reasonable choice?",
    "options": ["Record it and check as time allows", "Declare it definitely false", "Turn it into an emergency alert"],
    "answer": 0,
    "explanation": "Priority organizes the work order; it does not determine the result before checking.",
    "memory": false,
    "example": false
  }
];

const L12Q: BilingualDataSource<GameplayQuestion[]> = [
  {
    "id": "b1l12-q1",
    "type": "guess",
    "prompt": "Tiga akun menyalin teks pesan yang sama. Berapa sumber asal yang sudah diketahui?",
    "options": ["Belum tentu tiga; bisa satu sumber yang disalin", "Pasti tiga sumber independen"],
    "answer": 0,
    "explanation": "Akun berbeda tidak membuktikan asal informasinya berbeda.",
    "example": true
  },
  {
    "en": "b1l12-q1",
    "type": "guess",
    "prompt": "Three accounts copy the same message text. How many original sources are known?",
    "options": ["Not necessarily three; it could be one copied source", "Definitely three independent sources"],
    "answer": 0,
    "explanation": "Different accounts do not prove the information has different origins.",
    "example": true
  },
  {
    "id": "b1l12-q2",
    "type": "choice",
    "prompt": "Cara mencari sumber asli dari kutipan berita?",
    "options": ["Buka tautan dan cari laporan atau dokumen yang dirujuk", "Hitung komentar di berita", "Percaya dari judul"],
    "answer": 0,
    "explanation": "Tautan atau dokumen yang dirujuk dapat menunjukkan sumber awal.",
    "memory": false,
    "example": false
  },
  {
    "en": "b1l12-q2",
    "type": "choice",
    "prompt": "How do you find the original source of a news quote?",
    "options": ["Open the link and look for the report or document referenced", "Count the comments on the news", "Trust the headline"],
    "answer": 0,
    "explanation": "A link or referenced document can show the original source.",
    "memory": false,
    "example": false
  },
  {
    "id": "b1l12-q3",
    "type": "connect",
    "prompt": "Pasangkan jenis halaman dengan perannya.",
    "pairs": [
      { "left": "Laporan penelitian", "right": "Sumber berisi metode dan hasil" },
      { "left": "Unggahan yang mengutip laporan", "right": "Perantara yang perlu dicocokkan" },
      { "left": "Salinan tanpa tautan", "right": "Asal belum terverifikasi" }
    ],
    "explanation": "Telusuri asal, bukan hanya pengulangan isi.",
    "memory": false
  },
  {
    "en": "b1l12-q3",
    "type": "connect",
    "prompt": "Match each page type with its role.",
    "pairs": [
      { "left": "Research report", "right": "Source containing method and results" },
      { "left": "Post quoting the report", "right": "Intermediary that needs matching" },
      { "left": "Copy without a link", "right": "Origin not yet verified" }
    ],
    "explanation": "Trace the origin, not just the repetition of content.",
    "memory": false
  },
  {
    "id": "b1l12-q4",
    "type": "multi",
    "prompt": "Pilih tanda sumber yang mungkin independen.",
    "options": ["Menyebut data dan metode sendiri", "Mengutip dokumen asal yang dapat dibuka", "Mengulang kalimat identik tanpa rujukan", "Menjelaskan bagaimana memeriksa hasil"],
    "answers": [0, 1, 3],
    "explanation": "Metode, rujukan, dan langkah cek membuat sumber lebih mudah dinilai.",
    "memory": false
  },
  {
    "en": "b1l12-q4",
    "type": "multi",
    "prompt": "Choose signs of a potentially independent source.",
    "options": ["States its own data and method", "Quotes an original document that can be opened", "Repeats identical wording without a reference", "Explains how to check the result"],
    "answers": [0, 1, 3],
    "explanation": "Method, references, and checking steps make a source easier to assess.",
    "memory": false
  },
  {
    "id": "b1l12-q5",
    "type": "order",
    "prompt": "Susun penelusuran klaim yang dikutip.",
    "items": ["Catat kutipan dan siapa yang menyebarkan", "Buka rujukan menuju dokumen paling awal", "Cocokkan apakah dokumen mendukung kutipan"],
    "sequence": [0, 1, 2],
    "explanation": "Tautan perlu dibuka dan dibandingkan dengan klaim yang dibuat."
  },
  {
    "en": "b1l12-q5",
    "type": "order",
    "prompt": "Arrange the tracing of a quoted claim.",
    "items": ["Record the quote and who spread it", "Open the reference to the earliest document", "Match whether the document supports the quote"],
    "sequence": [0, 1, 2],
    "explanation": "The link needs to be opened and compared with the claim made.",
    "memory": false
  },
  {
    "id": "b1l12-q6",
    "type": "choice",
    "prompt": "Tautan pada unggahan mengarah ke artikel yang tidak menyebut klaim itu. Kesimpulan?",
    "options": ["Tautan tersebut belum mendukung klaim", "Klaim otomatis benar", "Artikel itu pasti palsu"],
    "answer": 0,
    "explanation": "Isi rujukan perlu benar-benar cocok dengan klaim.",
    "memory": true,
    "example": false
  },
  {
    "en": "b1l12-q6",
    "type": "choice",
    "prompt": "A link in a post leads to an article that does not mention the claim. Conclusion?",
    "options": ["That link does not yet support the claim", "The claim is automatically true", "The article is definitely fake"],
    "answer": 0,
    "explanation": "The referenced content must actually match the claim.",
    "memory": true,
    "example": false
  },
  {
    "id": "b1l12-q7",
    "type": "group",
    "prompt": "Kelompokkan apakah informasi menunjukkan asal yang bisa ditelusuri.",
    "groups": ["Asal dapat ditelusuri", "Asal belum jelas"],
    "items": [
      { "text": "Tautan ke laporan dengan penulis dan tanggal", "group": 0 },
      { "text": "Tangkapan layar tanpa tautan", "group": 1 },
      { "text": "Dokumen resmi dengan nomor arsip", "group": 0 },
      { "text": "Pesan “sumber terpercaya” tanpa nama", "group": 1 }
    ],
    "explanation": "Rujukan yang dapat dibuka membantu menelusuri asal.",
    "memory": false
  },
  {
    "en": "b1l12-q7",
    "type": "group",
    "prompt": "Group whether the information shows a traceable origin.",
    "groups": ["Origin traceable", "Origin unclear"],
    "items": [
      { "text": "A link to a report with author and date", "group": 0 },
      { "text": "A screenshot without a link", "group": 1 },
      { "text": "An official document with an archive number", "group": 0 },
      { "text": "A message saying “trusted source” without a name", "group": 1 }
    ],
    "explanation": "A reference that can be opened helps trace the origin.",
    "memory": false
  },
  {
    "id": "b1l12-q8",
    "type": "choice",
    "prompt": "Ingat lagi: apa arti “independen” saat membandingkan sumber?",
    "options": ["Tidak sekadar menyalin sumber yang sama", "Memakai warna halaman berbeda"],
    "answer": 0,
    "explanation": "Sumber independen mempunyai dasar informasi yang tidak hanya saling menyalin.",
    "memory": true,
    "example": false
  },
  {
    "en": "b1l12-q8",
    "type": "choice",
    "prompt": "Remember: what does “independent” mean when comparing sources?",
    "options": ["Not merely copying the same source", "Using a different page color"],
    "answer": 0,
    "explanation": "Independent sources have information bases that are not just copied from one another.",
    "memory": true,
    "example": false
  },
  {
    "id": "b1l12-q9",
    "type": "choice",
    "prompt": "Laporan kedua mengutip angka dari laporan pertama. Apakah ini konfirmasi baru?",
    "options": ["Belum tentu; cari data asalnya", "Ya, karena laporan kedua terbit berbeda hari"],
    "answer": 0,
    "explanation": "Pengutipan ulang bukan bukti baru tanpa data atau pemeriksaan mandiri.",
    "memory": false,
    "example": false
  },
  {
    "en": "b1l12-q9",
    "type": "choice",
    "prompt": "A second report quotes a number from the first report. Is this new confirmation?",
    "options": ["Not necessarily; look for the original data", "Yes, because the second report was published on a different day"],
    "answer": 0,
    "explanation": "Quoting again is not new evidence without original data or an independent check.",
    "memory": false,
    "example": false
  },
  {
    "id": "b1l12-q10",
    "type": "choice",
    "prompt": "Dua sumber independen berbeda hasilnya. Langkah berikut?",
    "options": ["Bandingkan tanggal, cakupan, dan metode keduanya", "Pilih angka paling besar", "Abaikan keduanya"],
    "answer": 0,
    "explanation": "Perbedaan bisa dijelaskan oleh cakupan atau cara ukur.",
    "memory": false,
    "example": false
  },
  {
    "en": "b1l12-q10",
    "type": "choice",
    "prompt": "Two independent sources give different results. What is the next step?",
    "options": ["Compare their dates, scope, and methods", "Choose the larger number", "Ignore both"],
    "answer": 0,
    "explanation": "Differences can be explained by scope or measurement method.",
    "memory": false,
    "example": false
  }
];

const L13Q: BilingualDataSource<GameplayQuestion[]> = [
  {
    "id": "b1l13-q1",
    "type": "guess",
    "prompt": "Data baru belum lengkap. Kesimpulan yang paling jujur?",
    "options": ["Belum dapat dipastikan", "Sudah pasti benar"],
    "answer": 0,
    "explanation": "Kesimpulan sementara sesuai dengan data yang terbatas.",
    "example": true
  },
  {
    "en": "b1l13-q1",
    "type": "guess",
    "prompt": "New data is not yet complete. What is the most honest conclusion?",
    "options": ["It cannot yet be determined", "It is already definitely true"],
    "answer": 0,
    "explanation": "A provisional conclusion matches the limited data.",
    "example": true
  },
  {
    "id": "b1l13-q2",
    "type": "choice",
    "prompt": "Sebuah dokumen menyangkal satu bagian klaim tetapi tidak membahas bagian lainnya. Apa simpulan tepat?",
    "options": ["Hanya bagian yang dibahas yang dapat dinilai dari dokumen itu", "Seluruh klaim pasti salah", "Seluruh klaim pasti benar"],
    "answer": 0,
    "explanation": "Jangan memperluas hasil pemeriksaan melewati cakupan dokumen.",
    "memory": false,
    "example": false
  },
  {
    "en": "b1l13-q2",
    "type": "choice",
    "prompt": "A document refutes one part of a claim but does not address the rest. What is the right conclusion?",
    "options": ["Only the part addressed can be assessed from that document", "The whole claim is definitely false", "The whole claim is definitely true"],
    "answer": 0,
    "explanation": "Do not extend the check result beyond the document's scope.",
    "memory": false,
    "example": false
  },
  {
    "id": "b1l13-q3",
    "type": "connect",
    "prompt": "Sambungkan keadaan bukti dengan kesimpulan.",
    "pairs": [
      { "left": "Bukti cocok pada rincian utama", "right": "Dapat mendukung klaim terbatas" },
      { "left": "Bukti bertentangan", "right": "Perlu dijelaskan atau ditelusuri" },
      { "left": "Data belum tersedia", "right": "Belum cukup untuk memastikan" }
    ],
    "explanation": "Tiap keadaan membutuhkan bahasa kesimpulan yang berbeda.",
    "memory": false
  },
  {
    "en": "b1l13-q3",
    "type": "connect",
    "prompt": "Match each evidence condition with a conclusion.",
    "pairs": [
      { "left": "Evidence matches the main details", "right": "Can support a limited claim" },
      { "left": "Evidence conflicts", "right": "Needs explanation or tracing" },
      { "left": "Data is not yet available", "right": "Not enough to determine" }
    ],
    "explanation": "Each condition requires different conclusion language.",
    "memory": false
  },
  {
    "id": "b1l13-q4",
    "type": "multi",
    "prompt": "Pilih kebiasaan yang menjaga kesimpulan tetap akurat.",
    "options": ["Sebutkan batas bukti", "Bedakan fakta dan dugaan", "Hilangkan data yang tidak cocok", "Perbarui saat ada informasi kuat"],
    "answers": [0, 1, 3],
    "explanation": "Batas, pembedaan, dan pembaruan membantu menjaga kejujuran.",
    "memory": false
  },
  {
    "en": "b1l13-q4",
    "type": "multi",
    "prompt": "Choose habits that keep conclusions accurate.",
    "options": ["State the limits of the evidence", "Distinguish fact from assumption", "Remove data that does not fit", "Update when strong information arrives"],
    "answers": [0, 1, 3],
    "explanation": "Limits, distinction, and updating help maintain honesty.",
    "memory": false
  },
  {
    "id": "b1l13-q5",
    "type": "group",
    "prompt": "Kelompokkan simpulan yang sepadan.",
    "groups": ["Terbatas dan jelas", "Melebihi bukti"],
    "items": [
      { "text": "Catatan menunjukkan penutupan pada Selasa.", "group": 0 },
      { "text": "Semua jalan selalu ditutup.", "group": 1 },
      { "text": "Penyebab belum dapat ditentukan.", "group": 0 },
      { "text": "Tidak ada laporan berarti kejadian mustahil.", "group": 1 }
    ],
    "explanation": "Kesimpulan terbatas menyebut apa yang memang diketahui.",
    "memory": false
  },
  {
    "en": "b1l13-q5",
    "type": "group",
    "prompt": "Group conclusions that match the evidence.",
    "groups": ["Limited and clear", "Goes beyond the evidence"],
    "items": [
      { "text": "The record shows a closure on Tuesday.", "group": 0 },
      { "text": "All roads are always closed.", "group": 1 },
      { "text": "The cause cannot yet be determined.", "group": 0 },
      { "text": "No report means the incident was impossible.", "group": 1 }
    ],
    "explanation": "A limited conclusion states what is actually known.",
    "memory": false
  },
  {
    "id": "b1l13-q6",
    "type": "choice",
    "prompt": "Pemeriksaan awal salah karena memakai tanggal lama. Apa tindakan tepat?",
    "options": ["Koreksi dan jelaskan tanggal serta informasi terbaru", "Hapus tanpa penjelasan", "Salahkan pembaca"],
    "answer": 0,
    "explanation": "Koreksi terbuka membantu orang memahami perubahan kesimpulan.",
    "memory": true,
    "example": false
  },
  {
    "en": "b1l13-q6",
    "type": "choice",
    "prompt": "An initial check was wrong because it used an old date. What is the right action?",
    "options": ["Correct it and explain the date and updated information", "Delete it without explanation", "Blame the reader"],
    "answer": 0,
    "explanation": "An open correction helps people understand the change in conclusion.",
    "memory": true,
    "example": false
  },
  {
    "id": "b1l13-q7",
    "type": "order",
    "prompt": "Urutkan menyusun simpulan.",
    "items": ["Rangkum bukti yang relevan", "Sebutkan bagian yang belum diketahui", "Nyatakan hasil tanpa melampaui data"],
    "sequence": [0, 1, 2],
    "explanation": "Rangkuman, batas, lalu kesimpulan menjaga proporsi."
  },
  {
    "en": "b1l13-q7",
    "type": "order",
    "prompt": "Arrange how to compose a conclusion.",
    "items": ["Summarize relevant evidence", "State what is not yet known", "State the result without going beyond the data"],
    "sequence": [0, 1, 2],
    "explanation": "Summary, limits, then conclusion keep the proportions right."
  },
  {
    "id": "b1l13-q8",
    "type": "choice",
    "prompt": "Ingat lagi: apa arti “belum terverifikasi”?",
    "options": ["Pemeriksaan belum menghasilkan dukungan cukup", "Klaim pasti bohong"],
    "answer": 0,
    "explanation": "Istilah ini menyatakan status pengecekan, bukan niat pembuat pesan.",
    "memory": true,
    "example": false
  },
  {
    "en": "b1l13-q8",
    "type": "choice",
    "prompt": "Remember: what does “not yet verified” mean?",
    "options": ["Checking has not yet produced enough support", "The claim is definitely false"],
    "answer": 0,
    "explanation": "This term states the checking status, not the message creator's intent.",
    "memory": true,
    "example": false
  },
  {
    "id": "b1l13-q9",
    "type": "choice",
    "prompt": "Sumber baru mengoreksi angka sebelumnya. Apa yang dilakukan?",
    "options": ["Periksa koreksinya lalu perbarui keterangan yang kita bagikan", "Pertahankan angka lama agar konsisten"],
    "answer": 0,
    "explanation": "Informasi perlu diperbarui ketika koreksi dapat ditelusuri.",
    "memory": false,
    "example": false
  },
  {
    "en": "b1l13-q9",
    "type": "choice",
    "prompt": "A new source corrects an earlier number. What should be done?",
    "options": ["Check the correction and update the information we shared", "Keep the old number for consistency"],
    "answer": 0,
    "explanation": "Information needs updating when a correction can be traced.",
    "memory": false,
    "example": false
  },
  {
    "id": "b1l13-q10",
    "type": "choice",
    "prompt": "Kalimat mana yang menunjukkan tingkat kepastian secara wajar?",
    "options": ["Dua dokumen mendukung bagian ini; penyebabnya masih belum jelas.", "Semua hal sudah terbukti.", "Tidak mungkin ada informasi baru."],
    "answer": 0,
    "explanation": "Kalimat pertama membedakan hal yang didukung dan belum diketahui.",
    "memory": false,
    "example": false
  },
  {
    "en": "b1l13-q10",
    "type": "choice",
    "prompt": "Which sentence shows a reasonable level of certainty?",
    "options": ["Two documents support this part; the cause is still unclear.", "Everything has been proven.", "No new information is possible."],
    "answer": 0,
    "explanation": "The first sentence distinguishes what is supported from what is not yet known.",
    "memory": false,
    "example": false
  }
];

const L14Q: BilingualDataSource<GameplayQuestion[]> = [
  {
    "id": "b1l14-q1",
    "type": "choice",
    "prompt": "Percaya atau cek? Pesan membuatmu kaget dan meminta segera diteruskan. Langkah awal?",
    "options": ["Berhenti sebentar dan periksa sumbernya", "Teruskan sebelum terlambat"],
    "answer": 0,
    "explanation": "Desakan bisa membuat orang melewatkan pemeriksaan.",
    "memory": false,
    "example": true,
    "chat": [
      { "speaker": "Tari", "text": "Pesan ini bilang harus diteruskan sebelum tengah hari!" },
      { "speaker": "Nala", "text": "Jeda sebentar. Cari sumber dan tanggalnya dulu." }
    ],
    "activity": "trust-check"
  },
  {
    "en": "b1l14-q1",
    "type": "choice",
    "prompt": "Trust or check? A message shocks you and asks you to forward it immediately. What is the first step?",
    "options": ["Pause and check its source", "Forward it before it is too late"],
    "answer": 0,
    "explanation": "Urgency can make people skip checking.",
    "memory": false,
    "example": true,
    "chat": [
      { "speaker": "Tari", "text": "This message says it must be forwarded before noon!" },
      { "speaker": "Nala", "text": "Pause for a moment. Check its source and date first." }
    ],
    "activity": "trust-check"
  },
  {
    "id": "b1l14-q2",
    "type": "choice",
    "prompt": "Kamu menemukan pesan grup tidak punya sumber. Respons terbaik?",
    "options": ["Tahan dulu dan cari sumber yang dapat diperiksa", "Tambahkan nama lembaga agar meyakinkan", "Kirim ke semua grup"],
    "answer": 0,
    "explanation": "Jangan menambah klaim yang belum didukung.",
    "memory": false,
    "example": false
  },
  {
    "en": "b1l14-q2",
    "type": "choice",
    "prompt": "You find a group message with no source. What is the best response?",
    "options": ["Hold it and look for a checkable source", "Add an institution's name to make it convincing", "Send it to every group"],
    "answer": 0,
    "explanation": "Do not add claims that are not yet supported.",
    "memory": false,
    "example": false
  },
  {
    "id": "b1l14-q3",
    "type": "order",
    "prompt": "Urutkan tindakan sebelum membagikan kabar.",
    "items": ["Kenali klaimnya", "Periksa sumber dan tanggal", "Putuskan apakah aman dan berguna dibagikan"],
    "sequence": [0, 1, 2],
    "explanation": "Jeda dan cek sebelum menyebarkan membantu mencegah kekeliruan."
  },
  {
    "en": "b1l14-q3",
    "type": "order",
    "prompt": "Arrange actions before sharing news.",
    "items": ["Identify the claim", "Check the source and date", "Decide whether it is safe and useful to share"],
    "sequence": [0, 1, 2],
    "explanation": "Pausing and checking before spreading helps prevent errors."
  },
  {
    "id": "b1l14-q4",
    "type": "connect",
    "prompt": "Pasangkan situasi dengan tindakan yang sesuai.",
    "pairs": [
      { "left": "Klaim sudah dikoreksi", "right": "Bagikan koreksi dengan sumber" },
      { "left": "Asal pesan belum jelas", "right": "Jangan teruskan dulu" },
      { "left": "Teman keliru membagikan", "right": "Koreksi dengan sopan" }
    ],
    "explanation": "Tujuan koreksi adalah memperbaiki informasi, bukan mempermalukan.",
    "memory": false
  },
  {
    "en": "b1l14-q4",
    "type": "connect",
    "prompt": "Match each situation with the appropriate action.",
    "pairs": [
      { "left": "The claim has been corrected", "right": "Share the correction with a source" },
      { "left": "The message origin is unclear", "right": "Do not forward it yet" },
      { "left": "A friend shared it by mistake", "right": "Correct it politely" }
    ],
    "explanation": "The purpose of correction is to fix information, not humiliate.",
    "memory": false
  },
  {
    "id": "b1l14-q5",
    "type": "multi",
    "prompt": "Pilih unsur koreksi yang membantu pembaca.",
    "options": ["Sebutkan bagian yang keliru", "Sertakan rujukan yang dapat dibuka", "Gunakan hinaan agar diingat", "Jelaskan bila hasilnya masih belum pasti"],
    "answers": [0, 1, 3],
    "explanation": "Koreksi yang jelas dan bersumber membantu orang memeriksa ulang.",
    "memory": false
  },
  {
    "en": "b1l14-q5",
    "type": "multi",
    "prompt": "Choose elements of a correction that help readers.",
    "options": ["State the wrong part", "Include a reference that can be opened", "Use insults so it is remembered", "Explain if the result is still uncertain"],
    "answers": [0, 1, 3],
    "explanation": "A clear, sourced correction helps people check again.",
    "memory": false
  },
  {
    "id": "b1l14-q6",
    "type": "choice",
    "prompt": "Kamu sudah mengirim informasi keliru. Apa langkah berikut?",
    "options": ["Kirim ralat yang jelas ke tempat yang sama", "Diam agar tidak terlihat", "Hapus pesan orang lain"],
    "answer": 0,
    "explanation": "Ralat menjangkau orang yang mungkin menerima pesan awal.",
    "memory": true,
    "example": false
  },
  {
    "en": "b1l14-q6",
    "type": "choice",
    "prompt": "You have sent wrong information. What is the next step?",
    "options": ["Send a clear correction to the same place", "Stay silent so it is not noticed", "Delete other people's messages"],
    "answer": 0,
    "explanation": "A correction reaches people who may have received the first message.",
    "memory": true,
    "example": false
  },
  {
    "id": "b1l14-q7",
    "type": "group",
    "prompt": "Kelompokkan tindakan berbagi.",
    "groups": ["Bertanggung jawab", "Berisiko memperluas kabar"],
    "items": [
      { "text": "Menunggu sumber resmi sebelum meneruskan", "group": 0 },
      { "text": "Menambah kalimat “sebarkan cepat”", "group": 1 },
      { "text": "Menyebut bahwa bukti belum cukup", "group": 0 },
      { "text": "Memotong kutipan hingga maknanya berubah", "group": 1 }
    ],
    "explanation": "Jujur tentang sumber dan ketidakpastian mengurangi salah paham.",
    "memory": false
  },
  {
    "en": "b1l14-q7",
    "type": "group",
    "prompt": "Group sharing actions.",
    "groups": ["Responsible", "Risks spreading the rumor"],
    "items": [
      { "text": "Wait for an official source before forwarding", "group": 0 },
      { "text": "Add the phrase “spread fast”", "group": 1 },
      { "text": "State that the evidence is not yet enough", "group": 0 },
      { "text": "Cut a quote until its meaning changes", "group": 1 }
    ],
    "explanation": "Being honest about sources and uncertainty reduces misunderstanding.",
    "memory": false
  },
  {
    "id": "b1l14-q8",
    "type": "choice",
    "prompt": "Ingat lagi: tujuan koreksi yang baik adalah...",
    "options": ["Memperbaiki informasi sambil menjaga percakapan tetap hormat", "Membuktikan orang lain tidak pintar"],
    "answer": 0,
    "explanation": "Fokus pada isi dan sumber lebih membantu daripada menyerang orang.",
    "memory": true,
    "example": false
  },
  {
    "en": "b1l14-q8",
    "type": "choice",
    "prompt": "Remember: the purpose of a good correction is...",
    "options": ["To fix information while keeping the conversation respectful", "To prove other people are not smart"],
    "answer": 0,
    "explanation": "Focusing on content and sources helps more than attacking people.",
    "memory": true,
    "example": false
  },
  {
    "id": "b1l14-q9",
    "type": "choice",
    "prompt": "Klaim belum diperiksa tetapi mungkin berdampak pada keselamatan. Pilih tindakan?",
    "options": ["Cari kanal resmi terkait dan jangan menyebar spekulasi", "Buat dugaan agar orang waspada", "Anggap pasti salah"],
    "answer": 0,
    "explanation": "Periksa sumber relevan dan hindari menambah klaim tak terverifikasi.",
    "memory": false,
    "example": false
  },
  {
    "en": "b1l14-q9",
    "type": "choice",
    "prompt": "A claim is unchecked but may affect safety. Choose an action.",
    "options": ["Look for the relevant official channel and do not spread speculation", "Make assumptions so people stay alert", "Assume it is definitely false"],
    "answer": 0,
    "explanation": "Check relevant sources and avoid adding unverified claims.",
    "memory": false,
    "example": false
  },
  {
    "id": "b1l14-q10",
    "type": "choice",
    "prompt": "Informasi yang sudah dikoreksi masih beredar. Apa yang paling berguna?",
    "options": ["Sampaikan koreksi dan tautan ke sumber pembaruan", "Ulangi judul lama tanpa konteks", "Hapus sumber koreksi"],
    "answer": 0,
    "explanation": "Koreksi dengan rujukan membantu pembaca menelusuri pembaruan.",
    "memory": false,
    "example": false
  },
  {
    "en": "b1l14-q10",
    "type": "choice",
    "prompt": "Corrected information is still circulating. What is most useful?",
    "options": ["Share the correction and a link to the updated source", "Repeat the old headline without context", "Delete the correction source"],
    "answer": 0,
    "explanation": "A correction with a reference helps readers trace the update.",
    "memory": false,
    "example": false
  }
];

const L15Q: BilingualDataSource<GameplayQuestion[]> = [
  {
    "id": "b1boss-q1",
    "type": "choice",
    "prompt": "Apa klaim utama dalam pesan yang diteruskan?",
    "options": ["Air seluruh kampung berbahaya", "Ada perbaikan pipa", "Foto tidak bertanggal"],
    "answer": 0,
    "explanation": "Pernyataan tentang bahaya bagi seluruh kampung adalah klaim utama.",
    "memory": false,
    "example": true,
    "chat": [
      { "speaker": "Nala", "text": "Contoh buatan: Senin pagi, grup warga membahas air keran yang tampak keruh." },
      { "speaker": "Dina", "text": "Pesan yang kuterima bilang air seluruh kampung berbahaya. Katanya ada warga sakit." }
    ]
  },
  {
    "en": "b1boss-q1",
    "type": "choice",
    "prompt": "What is the main claim in the forwarded message?",
    "options": ["Water in the whole village is dangerous", "There is a pipe repair", "The photo has no date"],
    "answer": 0,
    "explanation": "The statement about danger to the whole village is the main claim.",
    "memory": false,
    "example": true,
    "chat": [
      { "speaker": "Nala", "text": "Fictional example: Monday morning, a residents' group discusses tap water that looks murky." },
      { "speaker": "Dina", "text": "The message I received says water in the whole village is dangerous. It says some residents are sick." }
    ]
  },
  {
    "id": "b1boss-q2",
    "type": "choice",
    "prompt": "Foto air cokelat tanpa tanggal dan lokasi membuktikan apa?",
    "options": ["Hanya menunjukkan gambar; konteksnya belum diketahui", "Membuktikan semua air kampung berbahaya"],
    "answer": 0,
    "explanation": "Tanpa asal dan waktu, foto tidak menjawab kondisi seluruh kampung.",
    "memory": false,
    "example": true,
    "chat": [
      { "speaker": "Dina", "text": "Pesan yang kuterima bilang air seluruh kampung berbahaya. Katanya ada warga sakit." },
      { "speaker": "Rafi", "text": "Aku juga lihat foto air cokelat, tapi tidak ada tanggal atau nama tempat." }
    ]
  },
  {
    "en": "b1boss-q2",
    "type": "choice",
    "prompt": "What does a photo of brown water without a date and location prove?",
    "options": ["It only shows an image; its context is not yet known", "It proves all village water is dangerous"],
    "answer": 0,
    "explanation": "Without origin and time, the photo does not answer conditions across the whole village.",
    "memory": false,
    "example": true,
    "chat": [
      { "speaker": "Dina", "text": "The message I received says water in the whole village is dangerous. It says some residents are sick." },
      { "speaker": "Rafi", "text": "I also saw a photo of brown water, but there is no date or place name." }
    ]
  },
  {
    "id": "b1boss-q3",
    "type": "multi",
    "prompt": "Informasi mana yang perlu dicocokkan dengan pengumuman pengelola?",
    "options": ["Waktu perbaikan pipa", "Lokasi pekerjaan", "Kabar “katanya ada warga sakit” tanpa sumber", "Pembaruan hasil uji"],
    "answers": [0, 1, 3],
    "explanation": "Jadwal, lokasi, dan hasil uji dapat diperiksa melalui sumber terkait.",
    "memory": false
  },
  {
    "en": "b1boss-q3",
    "type": "multi",
    "prompt": "Which information needs to be matched with the utility's announcement?",
    "options": ["Pipe repair time", "Work location", "The unsourced report “they say some residents are sick”", "Test result update"],
    "answers": [0, 1, 3],
    "explanation": "Schedule, location, and test results can be checked through relevant sources.",
    "memory": false
  },
  {
    "id": "b1boss-q4",
    "type": "connect",
    "prompt": "Pasangkan informasi dengan statusnya.",
    "pairs": [
      { "left": "Pengumuman perbaikan pipa", "right": "Bisa dicocokkan dengan pengelola" },
      { "left": "Foto tanpa tanggal", "right": "Konteks belum diketahui" },
      { "left": "Hasil uji belum terbit", "right": "Belum cukup untuk menyimpulkan bahaya" }
    ],
    "explanation": "Pisahkan informasi yang diketahui dari yang belum tersedia.",
    "memory": true
  },
  {
    "en": "b1boss-q4",
    "type": "connect",
    "prompt": "Match each information item with its status.",
    "pairs": [
      { "left": "Pipe repair announcement", "right": "Can be matched with the utility" },
      { "left": "Photo without a date", "right": "Context not yet known" },
      { "left": "Test results not yet published", "right": "Not enough to conclude danger" }
    ],
    "explanation": "Separate known information from information not yet available.",
    "memory": true
  },
  {
    "id": "b1boss-q5",
    "type": "choice",
    "prompt": "Apakah kabar satu warga sakit membuktikan air kampung menjadi penyebabnya?",
    "options": ["Tidak, perlu keterangan dan pemeriksaan lain", "Ya, urutan waktu membuktikan sebab"],
    "answer": 0,
    "explanation": "Satu kabar tanpa rincian tidak memastikan sebab-akibat.",
    "memory": false,
    "example": true,
    "chat": [
      { "speaker": "Nala", "text": "Contoh buatan: Senin pagi, grup warga membahas air keran yang tampak keruh." },
      { "speaker": "Dina", "text": "Pesan yang kuterima bilang air seluruh kampung berbahaya. Katanya ada warga sakit." },
      { "speaker": "Rafi", "text": "Aku juga lihat foto air cokelat, tapi tidak ada tanggal atau nama tempat." },
      { "speaker": "Bu Sari", "text": "Pengelola air mengumumkan ada perbaikan pipa hari itu. Hasil uji sampel belum terbit." }
    ]
  },
  {
    "en": "b1boss-q5",
    "type": "choice",
    "prompt": "Does a report that one resident is sick prove the village water caused it?",
    "options": ["No, more information and checks are needed", "Yes, the time order proves cause"],
    "answer": 0,
    "explanation": "One report without details does not establish cause and effect.",
    "memory": false,
    "example": true,
    "chat": [
      { "speaker": "Nala", "text": "Fictional example: Monday morning, a residents' group discusses tap water that looks murky." },
      { "speaker": "Dina", "text": "The message I received says water in the whole village is dangerous. It says some residents are sick." },
      { "speaker": "Rafi", "text": "I also saw a photo of brown water, but there is no date or place name." },
      { "speaker": "Ms. Sari", "text": "The water utility announced pipe repairs that day. Sample test results have not been published." }
    ]
  },
  {
    "id": "b1boss-q6",
    "type": "order",
    "prompt": "Susun tindakan Dina sebelum membagikan kabar.",
    "items": ["Tahan pesan yang belum jelas", "Buka pengumuman pengelola air", "Tunggu atau cari hasil uji yang relevan"],
    "sequence": [0, 1, 2],
    "explanation": "Jangan meneruskan klaim sebelum sumber dan hasil yang relevan diperiksa."
  },
  {
    "en": "b1boss-q6",
    "type": "order",
    "prompt": "Arrange Dina's actions before sharing the news.",
    "items": ["Hold the unclear message", "Open the water utility's announcement", "Wait for or look for relevant test results"],
    "sequence": [0, 1, 2],
    "explanation": "Do not forward the claim before sources and relevant results are checked."
  },
  {
    "id": "b1boss-q7",
    "type": "group",
    "prompt": "Kelompokkan informasi kasus.",
    "groups": ["Diketahui dari cerita", "Belum terverifikasi"],
    "items": [
      { "text": "Ada pesan yang menyebut air berbahaya.", "group": 0 },
      { "text": "Air seluruh kampung terbukti berbahaya.", "group": 1 },
      { "text": "Pengumuman menyebut perbaikan pipa.", "group": 0 },
      { "text": "Foto itu pasti diambil hari Senin.", "group": 1 }
    ],
    "explanation": "Pesan dan pengumuman disebut dalam kasus; cakupan bahaya dan tanggal foto belum terbukti.",
    "memory": false
  },
  {
    "en": "b1boss-q7",
    "type": "group",
    "prompt": "Group the case information.",
    "groups": ["Known from the story", "Not yet verified"],
    "items": [
      { "text": "There is a message saying the water is dangerous.", "group": 0 },
      { "text": "Water in the whole village is proven dangerous.", "group": 1 },
      { "text": "The announcement mentions pipe repairs.", "group": 0 },
      { "text": "The photo was definitely taken on Monday.", "group": 1 }
    ],
    "explanation": "The message and announcement are stated in the case; danger scope and photo date are not yet proven.",
    "memory": false
  },
  {
    "id": "b1boss-q8",
    "type": "choice",
    "prompt": "Ingat lagi: apa kesimpulan yang tepat sebelum hasil uji tersedia?",
    "options": ["Belum cukup bukti untuk memastikan bahaya", "Air pasti aman", "Air pasti berbahaya"],
    "answer": 0,
    "explanation": "Hasil uji yang belum tersedia berarti kesimpulan perlu menunggu.",
    "memory": true,
    "example": false
  },
  {
    "en": "b1boss-q8",
    "type": "choice",
    "prompt": "Remember: what is the right conclusion before test results are available?",
    "options": ["Not enough evidence to confirm danger", "The water is definitely safe", "The water is definitely dangerous"],
    "answer": 0,
    "explanation": "Unavailable test results mean the conclusion needs to wait.",
    "memory": true,
    "example": false
  },
  {
    "id": "b1boss-q9",
    "type": "choice",
    "prompt": "Balasan paling bertanggung jawab di grup?",
    "options": ["“Ada pengumuman perbaikan; mari cek pembaruan resmi dan jangan sebar dugaan dulu.”", "“Pasti berbahaya, teruskan!”", "“Yang membagikan pasti sengaja berbohong.”"],
    "answer": 0,
    "explanation": "Balasan itu menyebut informasi yang dapat dicek tanpa menyalahkan orang.",
    "memory": false,
    "example": true,
    "chat": [
      { "speaker": "Rafi", "text": "Aku juga lihat foto air cokelat, tapi tidak ada tanggal atau nama tempat." },
      { "speaker": "Bu Sari", "text": "Pengelola air mengumumkan ada perbaikan pipa hari itu. Hasil uji sampel belum terbit." },
      { "speaker": "Dina", "text": "Jadi, kita belum tahu apakah airnya berbahaya. Sebaiknya tahan pesan itu dan cek pembaruan resmi." }
    ]
  },
  {
    "en": "b1boss-q9",
    "type": "choice",
    "prompt": "What is the most responsible reply in the group?",
    "options": ["“There is a repair announcement; let's check official updates and not spread assumptions yet.”", "“It must be dangerous, forward it!”", "“Whoever shared it is definitely lying on purpose.”"],
    "answer": 0,
    "explanation": "That reply mentions checkable information without blaming anyone.",
    "memory": false,
    "example": true,
    "chat": [
      { "speaker": "Rafi", "text": "I also saw a photo of brown water, but there is no date or place name." },
      { "speaker": "Ms. Sari", "text": "The water utility announced pipe repairs that day. Sample test results have not been published." },
      { "speaker": "Dina", "text": "So we do not yet know whether the water is dangerous. We should hold that message and check official updates." }
    ]
  },
  {
    "id": "b1boss-q10",
    "type": "choice",
    "prompt": "Jika kemudian hasil uji terbit, langkah berikut?",
    "options": ["Baca cakupan, tanggal, dan hasilnya sebelum memperbarui kesimpulan", "Anggap hasil apa pun berlaku untuk semua lokasi dan waktu", "Abaikan karena pesan awal sudah viral"],
    "answer": 0,
    "explanation": "Baca konteks hasil sebelum mengubah atau membagikan kesimpulan baru.",
    "memory": false,
    "example": false
  },
  {
    "en": "b1boss-q10",
    "type": "choice",
    "prompt": "If test results are later published, what is the next step?",
    "options": ["Read the scope, date, and results before updating the conclusion", "Assume any result applies to all locations and times", "Ignore it because the initial message already went viral"],
    "answer": 0,
    "explanation": "Read the result's context before changing or sharing a new conclusion.",
    "memory": false,
    "example": false
  }
];

const L15_STORY_ID = [
  { "speaker": "Nala", "text": "Contoh buatan: Senin pagi, grup warga membahas air keran yang tampak keruh." },
  { "speaker": "Dina", "text": "Pesan yang kuterima bilang air seluruh kampung berbahaya. Katanya ada warga sakit." },
  { "speaker": "Rafi", "text": "Aku juga lihat foto air cokelat, tapi tidak ada tanggal atau nama tempat." },
  { "speaker": "Bu Sari", "text": "Pengelola air mengumumkan ada perbaikan pipa hari itu. Hasil uji sampel belum terbit." },
  { "speaker": "Dina", "text": "Jadi, kita belum tahu apakah airnya berbahaya. Sebaiknya tahan pesan itu dan cek pembaruan resmi." }
];

const L15_STORY_EN = [
  { "speaker": "Nala", "text": "Fictional example: Monday morning, a residents' group discusses tap water that looks murky." },
  { "speaker": "Dina", "text": "The message I received says water in the whole village is dangerous. It says some residents are sick." },
  { "speaker": "Rafi", "text": "I also saw a photo of brown water, but there is no date or place name." },
  { "speaker": "Ms. Sari", "text": "The water utility announced pipe repairs that day. Sample test results have not been published." },
  { "speaker": "Dina", "text": "So we do not yet know whether the water is dangerous. We should hold that message and check official updates." }
];

export const BAB1_GAMEPLAY: BilingualDataSource<GameplayLevelData[]> = [
  {
    "id": "bab-1-level-1",
    "number": 1,
    "title": "Kenalan dengan klaim",
    "reading": "Klaim adalah pernyataan yang diajukan sebagai benar. Kita bisa memeriksa apakah klaim didukung bukti, tetapi bentuk kalimatnya saja belum membuktikan kebenaran. Pertanyaan meminta jawaban; perintah atau ajakan meminta tindakan. Pisahkan ketiganya sebelum menilai sebuah pesan.",
    "source": "UNESCO (2018), Journalism, 'Fake News' & Disinformation, Modul 5: Fact-checking 101",
    "questions": L1Q
  },
  {
    "en": "bab-1-level-1",
    "title": "Getting to know claims",
    "reading": "A claim is a statement presented as true. We can check whether a claim is supported by evidence, but the sentence form alone does not prove truth. A question asks for an answer; a command or invitation asks for action. Separate the three before judging a message.",
    "source": "UNESCO (2018), Journalism, 'Fake News' & Disinformation, Module 5: Fact-checking 101",
    "questions": L1Q
  },
  {
    "id": "bab-1-level-2",
    "number": 2,
    "title": "Fakta atau opini?",
    "reading": "Klaim faktual dapat diperiksa dengan pengamatan, dokumen, atau data yang sesuai. Opini menyampaikan selera dan penilaian seperti “bagus” atau “membosankan”; orang dapat berbeda pendapat tentangnya. Kalimat faktual tetap perlu dicek—bukan berarti otomatis benar. Perhatikan apakah ada ukuran yang jelas dan dapat dicocokkan.",
    "source": "UNESCO (2018), Journalism, 'Fake News' & Disinformation, Modul 5: Fact-checking 101",
    "questions": L2Q
  },
  {
    "en": "bab-1-level-2",
    "title": "Fact or opinion?",
    "reading": "Factual claims can be checked through observation, documents, or appropriate data. Opinions express tastes and judgments such as “good” or “boring”; people may disagree about them. Factual sentences still need checking—they are not automatically true. Pay attention to whether there is a clear measure that can be matched.",
    "source": "UNESCO (2018), Journalism, 'Fake News' & Disinformation, Module 5: Fact-checking 101",
    "questions": L2Q
  },
  {
    "id": "bab-1-level-3",
    "number": 3,
    "title": "Bagaimana cara mengeceknya?",
    "reading": "Mulailah dengan mengubah klaim menjadi pertanyaan yang bisa dijawab. Cari sumber yang dekat dengan peristiwa atau berwenang pada topiknya, lalu periksa apa bukti yang benar-benar ditunjukkan. Satu sumber dapat keliru atau punya keterbatasan; catat tanggal, metode, dan asal datanya sebelum menyimpulkan.",
    "source": "UNESCO (2018), Journalism, 'Fake News' & Disinformation, Modul 5: Fact-checking 101",
    "questions": L3Q
  },
  {
    "en": "bab-1-level-3",
    "title": "How do we check it?",
    "reading": "Start by turning the claim into a question that can be answered. Find a source close to the event or authoritative on the topic, then check what evidence it actually shows. One source may be wrong or limited; record the date, method, and origin of the data before concluding.",
    "source": "UNESCO (2018), Journalism, 'Fake News' & Disinformation, Module 5: Fact-checking 101",
    "questions": L3Q
  },
  {
    "id": "bab-1-level-4",
    "number": 4,
    "title": "Bisa dicek bukan berarti benar",
    "reading": "Suatu pernyataan dapat diuji tetapi hasil pemeriksaannya belum diketahui. Bukti yang relevan dapat mendukung atau membantah klaim; bukti yang kurang tidak memberi jawaban pasti. “Belum cukup bukti” adalah kesimpulan yang berguna ketika data belum tersedia, saling bertentangan, atau tidak menjawab pertanyaan.",
    "source": "UNESCO (2018), Journalism, 'Fake News' & Disinformation, Modul 5: Fact-checking 101",
    "questions": L4Q
  },
  {
    "en": "bab-1-level-4",
    "title": "Checkable does not mean true",
    "reading": "A statement can be tested but the result of the check is not yet known. Relevant evidence can support or refute a claim; insufficient evidence does not give a definite answer. “Not enough evidence” is a useful conclusion when data is unavailable, conflicting, or does not answer the question.",
    "source": "UNESCO (2018), Journalism, 'Fake News' & Disinformation, Module 5: Fact-checking 101",
    "questions": L4Q
  },
  {
    "id": "bab-1-level-5",
    "number": 5,
    "title": "Opini yang menyamar",
    "reading": "Ungkapan seperti “semua orang tahu”, “jelas terbukti”, atau “yang terbaik” dapat membuat penilaian terdengar seperti fakta. Kata-kata yang meyakinkan bukan pengganti data. Tanyakan siapa yang mengukur, apa ukuran yang dipakai, dan apakah sumbernya dapat diperiksa secara mandiri.",
    "source": "UNESCO (2018), Journalism, 'Fake News' & Disinformation, Modul 5: Fact-checking 101",
    "questions": L5Q
  },
  {
    "en": "bab-1-level-5",
    "title": "Disguised opinion",
    "reading": "Expressions such as “everyone knows,” “clearly proven,” or “the best” can make a judgment sound like a fact. Persuasive words are not a substitute for data. Ask who measured, what measure was used, and whether the source can be independently checked.",
    "source": "UNESCO (2018), Journalism, 'Fake News' & Disinformation, Module 5: Fact-checking 101",
    "questions": L5Q
  },
  {
    "id": "bab-1-level-6",
    "number": 6,
    "title": "Kalimat campuran dan alasan",
    "reading": "Satu kalimat dapat berisi fakta, tafsiran, dan opini sekaligus. Pisahkan tiap bagiannya, lalu cari alasan yang menghubungkan bukti dengan kesimpulan. Alasan yang baik relevan dan dapat diperiksa; suara paling keras atau kalimat paling emosional tidak otomatis membuat hubungan itu kuat.",
    "source": "UNESCO (2018), Journalism, 'Fake News' & Disinformation, Modul 5: Fact-checking 101",
    "questions": L6Q
  },
  {
    "en": "bab-1-level-6",
    "title": "Mixed sentences and reasons",
    "reading": "One sentence can contain fact, interpretation, and opinion at once. Separate each part, then find the reason linking evidence to conclusion. A good reason is relevant and checkable; the loudest voice or most emotional sentence does not automatically make that link strong.",
    "source": "UNESCO (2018), Journalism, 'Fake News' & Disinformation, Module 5: Fact-checking 101",
    "questions": L6Q
  },
  {
    "id": "bab-1-level-7",
    "number": 7,
    "title": "Bukti dan cerita",
    "reading": "Cerita pengalaman pribadi dapat menjadi petunjuk awal, tetapi satu kejadian biasanya belum cukup untuk menjelaskan sebab atau mewakili banyak orang. Kejadian dapat memiliki beberapa penjelasan. Catat apa yang diamati langsung, apa yang hanya didengar, lalu cari bukti tambahan yang relevan.",
    "source": "UNESCO (2018), Journalism, 'Fake News' & Disinformation, Modul 5: Fact-checking 101",
    "questions": L7Q
  },
  {
    "en": "bab-1-level-7",
    "title": "Evidence and stories",
    "reading": "Personal experience stories can be an initial clue, but one incident is usually not enough to explain causes or represent many people. An event can have several explanations. Record what was directly observed and what was only heard, then look for additional relevant evidence.",
    "source": "UNESCO (2018), Journalism, 'Fake News' & Disinformation, Module 5: Fact-checking 101",
    "questions": L7Q
  },
  {
    "id": "bab-1-level-8",
    "number": 8,
    "title": "Memilih sumber",
    "reading": "Sumber dapat dinilai dari kedekatannya dengan informasi, keahlian yang relevan, transparansi, tanggal, dan kepentingannya. Sumber resmi pun tetap perlu dibaca sesuai topiknya; logo atau banyak pengikut tidak menjamin semua unggahannya akurat. Periksa apa yang dijelaskan dan apakah pembaca dapat menelusurinya.",
    "source": "UNESCO (2018), Journalism, 'Fake News' & Disinformation, Modul 5: Fact-checking 101",
    "questions": L8Q
  },
  {
    "en": "bab-1-level-8",
    "title": "Choosing sources",
    "reading": "Sources can be assessed by their closeness to the information, relevant expertise, transparency, date, and interests. Official sources still need to be read according to their topic; a logo or many followers does not guarantee all their posts are accurate. Check what is explained and whether readers can trace it.",
    "source": "UNESCO (2018), Journalism, 'Fake News' & Disinformation, Module 5: Fact-checking 101",
    "questions": L8Q
  },
  {
    "id": "bab-1-level-9",
    "number": 9,
    "title": "Bukti yang relevan",
    "reading": "Bukti yang kuat bukan hanya bukti yang nyata; bukti itu juga harus berkaitan dengan klaim yang sedang dinilai. Sebuah foto dapat menunjukkan keadaan pada satu waktu, tetapi belum tentu menjelaskan penyebab atau mewakili wilayah yang lebih luas. Cocokkan jenis bukti dengan pertanyaan yang hendak dijawab.",
    "source": "UNESCO (2018), Journalism, 'Fake News' & Disinformation, Modul 5: Fact-checking 101",
    "questions": L9Q
  },
  {
    "en": "bab-1-level-9",
    "title": "Relevant evidence",
    "reading": "Strong evidence is not only real evidence; it must also be relevant to the claim being assessed. A photo can show conditions at one time, but it does not necessarily explain the cause or represent a wider area. Match the type of evidence to the question you want to answer.",
    "source": "UNESCO (2018), Journalism, 'Fake News' & Disinformation, Module 5: Fact-checking 101",
    "questions": L9Q
  },
  {
    "id": "bab-1-level-10",
    "number": 10,
    "title": "Angka perlu konteks",
    "reading": "Persentase dan angka ringkas perlu konteks: jumlah awal, jumlah orang yang dihitung, periode, serta cara pengukuran. “Naik 50%” dapat berarti jumlah kecil bila nilai awalnya kecil. Grafik pun dapat mengubah kesan jika sumbu atau rentang waktunya tidak jelas. Cari tabel atau laporan asal sebelum menafsirkan angka.",
    "source": "UNESCO (2018), Journalism, 'Fake News' & Disinformation, Modul 5: Fact-checking 101",
    "questions": L10Q
  },
  {
    "en": "bab-1-level-10",
    "title": "Numbers need context",
    "reading": "Percentages and summary numbers need context: the starting amount, the number of people counted, the period, and the measurement method. “Up 50%” can mean a small amount if the starting value is small. Graphs can also change impressions if the axis or time range is unclear. Find the original table or report before interpreting the number.",
    "source": "UNESCO (2018), Journalism, 'Fake News' & Disinformation, Module 5: Fact-checking 101",
    "questions": L10Q
  },
  {
    "id": "bab-1-level-11",
    "number": 11,
    "title": "Memilih klaim penting",
    "reading": "Saat banyak klaim beredar, pilih yang dapat diperiksa dan berpotensi berdampak pada keputusan orang. Pertimbangkan jangkauan, risiko, dan apakah ada bukti yang bisa dicari. Klaim yang mengejutkan tidak otomatis paling penting; jelaskan mengapa pemeriksaan diperlukan tanpa ikut menyebarkannya lebih luas.",
    "source": "UNESCO (2018), Journalism, 'Fake News' & Disinformation, Modul 5: Fact-checking 101",
    "questions": L11Q
  },
  {
    "en": "bab-1-level-11",
    "title": "Choosing important claims",
    "reading": "When many claims circulate, choose those that can be checked and are likely to affect people's decisions. Consider reach, risk, and whether evidence can be found. A surprising claim is not automatically the most important; explain why checking is needed without spreading it further.",
    "source": "UNESCO (2018), Journalism, 'Fake News' & Disinformation, Module 5: Fact-checking 101",
    "questions": L11Q
  },
  {
    "id": "bab-1-level-12",
    "number": 12,
    "title": "Mencari bukti independen",
    "reading": "Beberapa halaman yang menyalin satu unggahan tetap dapat berasal dari satu sumber saja. Cari dokumen asli, data primer, atau laporan independen yang menjelaskan cara memperoleh informasinya. Bandingkan rincian dan tanggalnya; jangan menghitung salinan sebagai konfirmasi terpisah.",
    "source": "UNESCO (2018), Journalism, 'Fake News' & Disinformation, Modul 5: Fact-checking 101",
    "questions": L12Q
  },
  {
    "en": "bab-1-level-12",
    "title": "Finding independent evidence",
    "reading": "Several pages copying one post may still come from only one source. Look for the original document, primary data, or an independent report that explains how it obtained its information. Compare details and dates; do not count copies as separate confirmation.",
    "source": "UNESCO (2018), Journalism, 'Fake News' & Disinformation, Module 5: Fact-checking 101",
    "questions": L12Q
  },
  {
    "id": "bab-1-level-13",
    "number": 13,
    "title": "Menimbang hasil",
    "reading": "Kesimpulan sebaiknya sekuat bukti, bukan sekuat keyakinan kita. Bukti yang mendukung, membantah, atau belum menjawab klaim perlu dipisahkan. Bila informasi berubah, perbarui kesimpulan dan jelaskan apa yang baru diketahui. Mengakui ketidakpastian bukan kegagalan; itu cara menjaga ketepatan.",
    "source": "UNESCO (2018), Journalism, 'Fake News' & Disinformation, Modul 5: Fact-checking 101",
    "questions": L13Q
  },
  {
    "en": "bab-1-level-13",
    "title": "Weighing results",
    "reading": "A conclusion should be as strong as the evidence, not as strong as our belief. Supporting, refuting, or unanswered evidence should be separated. If information changes, update the conclusion and explain what is newly known. Acknowledging uncertainty is not failure; it is how to maintain accuracy.",
    "source": "UNESCO (2018), Journalism, 'Fake News' & Disinformation, Module 5: Fact-checking 101",
    "questions": L13Q
  },
  {
    "id": "bab-1-level-14",
    "number": 14,
    "title": "Berbagi dengan bertanggung jawab",
    "reading": "Sebelum meneruskan informasi, jeda untuk memeriksa klaim, sumber, tanggal, dan konteks. Jika informasi salah atau belum jelas, jangan memperluas sebarannya. Jika pernah membagikan kekeliruan, sampaikan koreksi dengan sopan dan jelas, sertakan sumber, serta hindari mempermalukan orang yang meneruskannya.",
    "source": "UNESCO (2018), Journalism, 'Fake News' & Disinformation, Modul 5: Fact-checking 101",
    "questions": L14Q
  },
  {
    "en": "bab-1-level-14",
    "title": "Sharing responsibly",
    "reading": "Before forwarding information, pause to check the claim, source, date, and context. If information is wrong or unclear, do not expand its spread. If you have shared an error, give a correction politely and clearly, include a source, and avoid humiliating the person who forwarded it.",
    "source": "UNESCO (2018), Journalism, 'Fake News' & Disinformation, Module 5: Fact-checking 101",
    "questions": L14Q
  },
  {
    "id": "bab-1-level-15",
    "number": 15,
    "title": "Boss Bab 1 · Kabar air keruh",
    "reading": "",
    "source": "UNESCO (2018), Journalism, 'Fake News' & Disinformation, Modul 5: Fact-checking 101",
    "story": L15_STORY_ID,
    "questions": L15Q
  },
  {
    "en": "bab-1-level-15",
    "title": "Boss Chapter 1 · Murky water news",
    "reading": "",
    "source": "UNESCO (2018), Journalism, 'Fake News' & Disinformation, Module 5: Fact-checking 101",
    "story": L15_STORY_EN,
    "questions": L15Q
  }
];