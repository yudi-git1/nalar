import type { BilingualDataSource, ChapterContent } from '../types';

export const CHAPTERS: BilingualDataSource<ChapterContent[]> = [
  {
    "id": "bab-1",
    "source": "UNESCO (2018), Journalism, 'Fake News' & Disinformation, Modul 5: Fact-checking 101",
    "levels": [
      {
        "id": "bab-1-level-1",
        "title": "Kenalan dengan klaim",
        "material": "Klaim adalah pernyataan bahwa sesuatu benar.",
        "question": "Mana yang berupa klaim?",
        "correctAnswer": "\"Kantin buka pukul 07.00.\"",
        "incorrectAnswer": "\"Tolong buka jendela.\"",
        "explanation": "Klaim menyatakan sesuatu yang bisa dinilai benar atau salah."
      },
      {
        "en": "bab-1-level-1",
        "title": "Getting to know claims",
        "material": "A claim is a statement that something is true.",
        "question": "Which is a claim?",
        "correctAnswer": "\"The canteen opens at 7:00 a.m.\"",
        "incorrectAnswer": "\"Please open the window.\"",
        "explanation": "A claim states something that can be judged true or false."
      },
      {
        "id": "bab-1-level-2",
        "title": "Fakta atau opini?",
        "material": "Klaim faktual bisa diperiksa; opini berisi penilaian.",
        "question": "\"Sekolah kami punya 12 kelas.\"",
        "correctAnswer": "Klaim faktual",
        "incorrectAnswer": "Opini",
        "explanation": "Jumlah kelas bisa dihitung."
      },
      {
        "en": "bab-1-level-2",
        "title": "Fact or opinion?",
        "material": "Factual claims can be checked; opinions express judgments.",
        "question": "\"Our school has 12 classrooms.\"",
        "correctAnswer": "Factual claim",
        "incorrectAnswer": "Opinion",
        "explanation": "The number of classrooms can be counted."
      },
      {
        "id": "bab-1-level-3",
        "title": "Bagaimana mengeceknya?",
        "material": "Cari bukti dari pihak yang tahu langsung.",
        "question": "Cara mengecek jadwal ujian?",
        "correctAnswer": "Lihat pengumuman sekolah",
        "incorrectAnswer": "Tanya akun anonim",
        "explanation": "Sekolah adalah sumber langsungnya."
      },
      {
        "en": "bab-1-level-3",
        "title": "How can you check?",
        "material": "Look for evidence from someone with firsthand knowledge.",
        "question": "How can you check the exam schedule?",
        "correctAnswer": "Check the school announcement",
        "incorrectAnswer": "Ask an anonymous account",
        "explanation": "The school is the direct source."
      },
      {
        "id": "bab-1-level-4",
        "title": "Bisa dicek belum tentu benar",
        "material": "Klaim yang bisa diperiksa masih mungkin salah.",
        "question": "\"Ada 500 siswa.\" Ini pasti benar?",
        "correctAnswer": "Belum, perlu dicek",
        "incorrectAnswer": "Pasti, karena ada angka",
        "explanation": "Angka tidak menjamin kebenaran."
      },
      {
        "en": "bab-1-level-4",
        "title": "Verifiable doesn't mean true",
        "material": "A claim that can be checked may still be false.",
        "question": "\"There are 500 students.\" Is this definitely true?",
        "correctAnswer": "Not yet; it needs to be checked",
        "incorrectAnswer": "Yes, because it includes a number",
        "explanation": "Numbers do not guarantee that something is true."
      },
      {
        "id": "bab-1-level-5",
        "title": "Opini yang menyamar",
        "material": "Kata seperti \"jelas\" tidak menambah bukti.",
        "question": "\"Jelas sekali guru baru paling hebat.\"",
        "correctAnswer": "Opini",
        "incorrectAnswer": "Klaim faktual",
        "explanation": "\"Paling hebat\" adalah penilaian."
      },
      {
        "en": "bab-1-level-5",
        "title": "Opinion in disguise",
        "material": "Words like \"obviously\" do not add evidence.",
        "question": "\"The new teacher is obviously the best.\"",
        "correctAnswer": "Opinion",
        "incorrectAnswer": "Factual claim",
        "explanation": "\"The best\" is a judgment."
      },
      {
        "id": "bab-1-level-6",
        "title": "Kalimat campuran",
        "material": "Satu kalimat bisa memuat fakta dan opini.",
        "question": "\"Kelas mulai 07.00, terlalu pagi.\" Bagian opininya?",
        "correctAnswer": "\"terlalu pagi\"",
        "incorrectAnswer": "\"Kelas mulai 07.00\"",
        "explanation": "Terlalu atau tidak tergantung penilaian."
      },
      {
        "en": "bab-1-level-6",
        "title": "Mixed statements",
        "material": "One sentence can contain both fact and opinion.",
        "question": "\"Class starts at 7:00 a.m., which is too early.\" Which part is the opinion?",
        "correctAnswer": "\"Too early\"",
        "incorrectAnswer": "\"Class starts at 7:00 a.m.\"",
        "explanation": "Whether it is too early depends on personal judgment."
      },
      {
        "id": "bab-1-level-7",
        "title": "Alasan di balik klaim",
        "material": "Alasan menjelaskan kenapa klaim patut dipercaya.",
        "question": "Alasan paling berguna untuk \"taman perlu lampu\"?",
        "correctAnswer": "Jalur gelap dan sering dipakai malam",
        "incorrectAnswer": "Lampu itu keren",
        "explanation": "Alasan harus berkaitan dengan klaim."
      },
      {
        "en": "bab-1-level-7",
        "title": "The reasoning behind a claim",
        "material": "A reason explains why a claim may be worth believing.",
        "question": "Which reason best supports the claim \"the park needs lights\"?",
        "correctAnswer": "The path is dark and often used at night",
        "incorrectAnswer": "The lights look cool",
        "explanation": "A reason should be relevant to the claim."
      },
      {
        "id": "bab-1-level-8",
        "title": "Bukti dan cerita",
        "material": "Satu pengalaman belum tentu mewakili semua.",
        "question": "\"Temanku sakit setelah makan di sana, jadi kantinnya kotor.\"",
        "correctAnswer": "Buktinya belum cukup",
        "incorrectAnswer": "Sudah terbukti",
        "explanation": "Satu kejadian bisa punya banyak sebab."
      },
      {
        "en": "bab-1-level-8",
        "title": "Evidence and stories",
        "material": "One person's experience does not necessarily represent everyone.",
        "question": "\"My friend got sick after eating there, so the canteen is dirty.\"",
        "correctAnswer": "There is not enough evidence yet",
        "incorrectAnswer": "It has been proven",
        "explanation": "A single event can have many causes."
      },
      {
        "id": "bab-1-level-9",
        "title": "Angka perlu konteks",
        "material": "Tanyakan angka dari siapa, kapan, dan dibanding apa.",
        "question": "\"Penjualan naik 50%.\" Tanyakan apa?",
        "correctAnswer": "Naik dari berapa dan sejak kapan",
        "incorrectAnswer": "Warna grafiknya",
        "explanation": "Tanpa pembanding, persen bisa menipu."
      },
      {
        "en": "bab-1-level-9",
        "title": "Numbers need context",
        "material": "Ask who the number came from, when it was collected, and what it is compared with.",
        "question": "\"Sales increased by 50%.\" What should you ask?",
        "correctAnswer": "From what amount, and since when?",
        "incorrectAnswer": "What color is the chart?",
        "explanation": "Without a comparison, a percentage can be misleading."
      },
      {
        "id": "bab-1-level-10",
        "title": "Memilih klaim penting",
        "material": "Pemeriksa fakta mendahulukan klaim yang bisa dicek dan berdampak.",
        "question": "Mana yang lebih perlu diperiksa?",
        "correctAnswer": "\"Air keran kota beracun.\"",
        "incorrectAnswer": "\"Biru warna terbaik.\"",
        "explanation": "Berdampak besar dan bisa diuji."
      },
      {
        "en": "bab-1-level-10",
        "title": "Choosing important claims",
        "material": "Fact-checkers prioritize claims that can be checked and have an impact.",
        "question": "Which claim should be checked first?",
        "correctAnswer": "\"The city's tap water is poisonous.\"",
        "incorrectAnswer": "\"Blue is the best color.\"",
        "explanation": "It has a major impact and can be tested."
      },
      {
        "id": "bab-1-level-11",
        "title": "Mencari bukti",
        "material": "Bandingkan lebih dari satu sumber yang independen.",
        "question": "Dua situs menyalin satu unggahan. Itu berarti?",
        "correctAnswer": "Masih satu sumber",
        "incorrectAnswer": "Dua bukti kuat",
        "explanation": "Salinan bukan konfirmasi."
      },
      {
        "en": "bab-1-level-11",
        "title": "Finding evidence",
        "material": "Compare more than one independent source.",
        "question": "Two websites copied the same post. What does that mean?",
        "correctAnswer": "It is still just one source",
        "incorrectAnswer": "There are two strong pieces of evidence",
        "explanation": "A copy is not confirmation."
      },
      {
        "id": "bab-1-level-12",
        "title": "Menimbang hasil",
        "material": "Kesimpulan boleh: benar, salah, menyesatkan, atau belum cukup bukti.",
        "question": "Data belum tersedia. Kesimpulanmu?",
        "correctAnswer": "Belum cukup bukti",
        "incorrectAnswer": "Pasti salah",
        "explanation": "Tidak ada bukti bukan bukti salah."
      },
      {
        "en": "bab-1-level-12",
        "title": "Weighing the results",
        "material": "A conclusion can be true, false, misleading, or not yet supported by enough evidence.",
        "question": "The data is not available. What is your conclusion?",
        "correctAnswer": "Not enough evidence",
        "incorrectAnswer": "Definitely false",
        "explanation": "No evidence is not proof that a claim is false."
      },
      {
        "id": "bab-1-level-13",
        "title": "Meralat dengan jujur",
        "material": "Kalau keliru, akui dan perbaiki secara terbuka.",
        "question": "Kamu menyebarkan info salah. Lakukan?",
        "correctAnswer": "Kirim ralat yang jelas",
        "incorrectAnswer": "Diam saja",
        "explanation": "Ralat mengurangi penyebaran lanjutan."
      },
      {
        "en": "bab-1-level-13",
        "title": "Correcting a mistake honestly",
        "material": "If you were wrong, acknowledge and correct it openly.",
        "question": "You shared false information. What should you do?",
        "correctAnswer": "Post a clear correction",
        "incorrectAnswer": "Stay silent",
        "explanation": "A correction helps prevent the claim from spreading further."
      },
      {
        "id": "bab-1-level-14",
        "title": "Berhenti sebelum berbagi",
        "material": "Jeda sebentar memberi ruang untuk memeriksa.",
        "question": "Pesan membuatmu kaget. Pertama?",
        "correctAnswer": "Berhenti lalu cek",
        "incorrectAnswer": "Teruskan cepat",
        "explanation": "Emosi kuat membuat orang terburu-buru."
      },
      {
        "en": "bab-1-level-14",
        "title": "Pause before sharing",
        "material": "Taking a moment gives you time to check.",
        "question": "A message shocks you. What should you do first?",
        "correctAnswer": "Stop and check",
        "incorrectAnswer": "Forward it quickly",
        "explanation": "Strong emotions can make people act in a hurry."
      }
    ]
  },
  {
    "en": "bab-1",
    "source": "UNESCO (2018), Journalism, 'Fake News' & Disinformation, Module 5: Fact-checking 101",
    "levels": [
      {
        "id": "bab-1-level-1",
        "title": "Kenalan dengan klaim",
        "material": "Klaim adalah pernyataan bahwa sesuatu benar.",
        "question": "Mana yang berupa klaim?",
        "correctAnswer": "\"Kantin buka pukul 07.00.\"",
        "incorrectAnswer": "\"Tolong buka jendela.\"",
        "explanation": "Klaim menyatakan sesuatu yang bisa dinilai benar atau salah."
      },
      {
        "en": "bab-1-level-1",
        "title": "Getting to know claims",
        "material": "A claim is a statement that something is true.",
        "question": "Which is a claim?",
        "correctAnswer": "\"The canteen opens at 7:00 a.m.\"",
        "incorrectAnswer": "\"Please open the window.\"",
        "explanation": "A claim states something that can be judged true or false."
      },
      {
        "id": "bab-1-level-2",
        "title": "Fakta atau opini?",
        "material": "Klaim faktual bisa diperiksa; opini berisi penilaian.",
        "question": "\"Sekolah kami punya 12 kelas.\"",
        "correctAnswer": "Klaim faktual",
        "incorrectAnswer": "Opini",
        "explanation": "Jumlah kelas bisa dihitung."
      },
      {
        "en": "bab-1-level-2",
        "title": "Fact or opinion?",
        "material": "Factual claims can be checked; opinions express judgments.",
        "question": "\"Our school has 12 classrooms.\"",
        "correctAnswer": "Factual claim",
        "incorrectAnswer": "Opinion",
        "explanation": "The number of classrooms can be counted."
      },
      {
        "id": "bab-1-level-3",
        "title": "Bagaimana mengeceknya?",
        "material": "Cari bukti dari pihak yang tahu langsung.",
        "question": "Cara mengecek jadwal ujian?",
        "correctAnswer": "Lihat pengumuman sekolah",
        "incorrectAnswer": "Tanya akun anonim",
        "explanation": "Sekolah adalah sumber langsungnya."
      },
      {
        "en": "bab-1-level-3",
        "title": "How can you check?",
        "material": "Look for evidence from someone with firsthand knowledge.",
        "question": "How can you check the exam schedule?",
        "correctAnswer": "Check the school announcement",
        "incorrectAnswer": "Ask an anonymous account",
        "explanation": "The school is the direct source."
      },
      {
        "id": "bab-1-level-4",
        "title": "Bisa dicek belum tentu benar",
        "material": "Klaim yang bisa diperiksa masih mungkin salah.",
        "question": "\"Ada 500 siswa.\" Ini pasti benar?",
        "correctAnswer": "Belum, perlu dicek",
        "incorrectAnswer": "Pasti, karena ada angka",
        "explanation": "Angka tidak menjamin kebenaran."
      },
      {
        "en": "bab-1-level-4",
        "title": "Verifiable doesn't mean true",
        "material": "A claim that can be checked may still be false.",
        "question": "\"There are 500 students.\" Is this definitely true?",
        "correctAnswer": "Not yet; it needs to be checked",
        "incorrectAnswer": "Yes, because it includes a number",
        "explanation": "Numbers do not guarantee that something is true."
      },
      {
        "id": "bab-1-level-5",
        "title": "Opini yang menyamar",
        "material": "Kata seperti \"jelas\" tidak menambah bukti.",
        "question": "\"Jelas sekali guru baru paling hebat.\"",
        "correctAnswer": "Opini",
        "incorrectAnswer": "Klaim faktual",
        "explanation": "\"Paling hebat\" adalah penilaian."
      },
      {
        "en": "bab-1-level-5",
        "title": "Opinion in disguise",
        "material": "Words like \"obviously\" do not add evidence.",
        "question": "\"The new teacher is obviously the best.\"",
        "correctAnswer": "Opinion",
        "incorrectAnswer": "Factual claim",
        "explanation": "\"The best\" is a judgment."
      },
      {
        "id": "bab-1-level-6",
        "title": "Kalimat campuran",
        "material": "Satu kalimat bisa memuat fakta dan opini.",
        "question": "\"Kelas mulai 07.00, terlalu pagi.\" Bagian opininya?",
        "correctAnswer": "\"terlalu pagi\"",
        "incorrectAnswer": "\"Kelas mulai 07.00\"",
        "explanation": "Terlalu atau tidak tergantung penilaian."
      },
      {
        "en": "bab-1-level-6",
        "title": "Mixed statements",
        "material": "One sentence can contain both fact and opinion.",
        "question": "\"Class starts at 7:00 a.m., which is too early.\" Which part is the opinion?",
        "correctAnswer": "\"Too early\"",
        "incorrectAnswer": "\"Class starts at 7:00 a.m.\"",
        "explanation": "Whether it is too early depends on personal judgment."
      },
      {
        "id": "bab-1-level-7",
        "title": "Alasan di balik klaim",
        "material": "Alasan menjelaskan kenapa klaim patut dipercaya.",
        "question": "Alasan paling berguna untuk \"taman perlu lampu\"?",
        "correctAnswer": "Jalur gelap dan sering dipakai malam",
        "incorrectAnswer": "Lampu itu keren",
        "explanation": "Alasan harus berkaitan dengan klaim."
      },
      {
        "en": "bab-1-level-7",
        "title": "The reasoning behind a claim",
        "material": "A reason explains why a claim may be worth believing.",
        "question": "Which reason best supports the claim \"the park needs lights\"?",
        "correctAnswer": "The path is dark and often used at night",
        "incorrectAnswer": "The lights look cool",
        "explanation": "A reason should be relevant to the claim."
      },
      {
        "id": "bab-1-level-8",
        "title": "Bukti dan cerita",
        "material": "Satu pengalaman belum tentu mewakili semua.",
        "question": "\"Temanku sakit setelah makan di sana, jadi kantinnya kotor.\"",
        "correctAnswer": "Buktinya belum cukup",
        "incorrectAnswer": "Sudah terbukti",
        "explanation": "Satu kejadian bisa punya banyak sebab."
      },
      {
        "en": "bab-1-level-8",
        "title": "Evidence and stories",
        "material": "One person's experience does not necessarily represent everyone.",
        "question": "\"My friend got sick after eating there, so the canteen is dirty.\"",
        "correctAnswer": "There is not enough evidence yet",
        "incorrectAnswer": "It has been proven",
        "explanation": "A single event can have many causes."
      },
      {
        "id": "bab-1-level-9",
        "title": "Angka perlu konteks",
        "material": "Tanyakan angka dari siapa, kapan, dan dibanding apa.",
        "question": "\"Penjualan naik 50%.\" Tanyakan apa?",
        "correctAnswer": "Naik dari berapa dan sejak kapan",
        "incorrectAnswer": "Warna grafiknya",
        "explanation": "Tanpa pembanding, persen bisa menipu."
      },
      {
        "en": "bab-1-level-9",
        "title": "Numbers need context",
        "material": "Ask who the number came from, when it was collected, and what it is compared with.",
        "question": "\"Sales increased by 50%.\" What should you ask?",
        "correctAnswer": "From what amount, and since when?",
        "incorrectAnswer": "What color is the chart?",
        "explanation": "Without a comparison, a percentage can be misleading."
      },
      {
        "id": "bab-1-level-10",
        "title": "Memilih klaim penting",
        "material": "Pemeriksa fakta mendahulukan klaim yang bisa dicek dan berdampak.",
        "question": "Mana yang lebih perlu diperiksa?",
        "correctAnswer": "\"Air keran kota beracun.\"",
        "incorrectAnswer": "\"Biru warna terbaik.\"",
        "explanation": "Berdampak besar dan bisa diuji."
      },
      {
        "en": "bab-1-level-10",
        "title": "Choosing important claims",
        "material": "Fact-checkers prioritize claims that can be checked and have an impact.",
        "question": "Which claim should be checked first?",
        "correctAnswer": "\"The city's tap water is poisonous.\"",
        "incorrectAnswer": "\"Blue is the best color.\"",
        "explanation": "It has a major impact and can be tested."
      },
      {
        "id": "bab-1-level-11",
        "title": "Mencari bukti",
        "material": "Bandingkan lebih dari satu sumber yang independen.",
        "question": "Dua situs menyalin satu unggahan. Itu berarti?",
        "correctAnswer": "Masih satu sumber",
        "incorrectAnswer": "Dua bukti kuat",
        "explanation": "Salinan bukan konfirmasi."
      },
      {
        "en": "bab-1-level-11",
        "title": "Finding evidence",
        "material": "Compare more than one independent source.",
        "question": "Two websites copied the same post. What does that mean?",
        "correctAnswer": "It is still just one source",
        "incorrectAnswer": "There are two strong pieces of evidence",
        "explanation": "A copy is not confirmation."
      },
      {
        "id": "bab-1-level-12",
        "title": "Menimbang hasil",
        "material": "Kesimpulan boleh: benar, salah, menyesatkan, atau belum cukup bukti.",
        "question": "Data belum tersedia. Kesimpulanmu?",
        "correctAnswer": "Belum cukup bukti",
        "incorrectAnswer": "Pasti salah",
        "explanation": "Tidak ada bukti bukan bukti salah."
      },
      {
        "en": "bab-1-level-12",
        "title": "Weighing the results",
        "material": "A conclusion can be true, false, misleading, or not yet supported by enough evidence.",
        "question": "The data is not available. What is your conclusion?",
        "correctAnswer": "Not enough evidence",
        "incorrectAnswer": "Definitely false",
        "explanation": "No evidence is not proof that a claim is false."
      },
      {
        "id": "bab-1-level-13",
        "title": "Meralat dengan jujur",
        "material": "Kalau keliru, akui dan perbaiki secara terbuka.",
        "question": "Kamu menyebarkan info salah. Lakukan?",
        "correctAnswer": "Kirim ralat yang jelas",
        "incorrectAnswer": "Diam saja",
        "explanation": "Ralat mengurangi penyebaran lanjutan."
      },
      {
        "en": "bab-1-level-13",
        "title": "Correcting a mistake honestly",
        "material": "If you were wrong, acknowledge and correct it openly.",
        "question": "You shared false information. What should you do?",
        "correctAnswer": "Post a clear correction",
        "incorrectAnswer": "Stay silent",
        "explanation": "A correction helps prevent the claim from spreading further."
      },
      {
        "id": "bab-1-level-14",
        "title": "Berhenti sebelum berbagi",
        "material": "Jeda sebentar memberi ruang untuk memeriksa.",
        "question": "Pesan membuatmu kaget. Pertama?",
        "correctAnswer": "Berhenti lalu cek",
        "incorrectAnswer": "Teruskan cepat",
        "explanation": "Emosi kuat membuat orang terburu-buru."
      },
      {
        "en": "bab-1-level-14",
        "title": "Pause before sharing",
        "material": "Taking a moment gives you time to check.",
        "question": "A message shocks you. What should you do first?",
        "correctAnswer": "Stop and check",
        "incorrectAnswer": "Forward it quickly",
        "explanation": "Strong emotions can make people act in a hurry."
      }
    ]
  },
  {
    "id": "bab-2",
    "source": "UNESCO (2018), Journalism, 'Fake News' & Disinformation, Modul 5: Fact-checking 101",
    "levels": [
      {
        "id": "bab-2-level-1",
        "title": "Tiga lapis",
        "material": "Pisahkan fakta, tafsiran, dan opini.",
        "question": "\"Jalan basah.\" Ini",
        "correctAnswer": "Pengamatan",
        "incorrectAnswer": "Opini",
        "explanation": "Bisa dilihat langsung."
      },
      {
        "en": "bab-2-level-1",
        "title": "Three layers",
        "material": "Separate facts, interpretations, and opinions.",
        "question": "\"The road is wet.\" This is a",
        "correctAnswer": "Observation",
        "incorrectAnswer": "Opinion",
        "explanation": "It can be seen directly."
      },
      {
        "id": "bab-2-level-2",
        "title": "Tafsiran atau fakta?",
        "material": "Tafsiran adalah arti yang diberikan pada fakta.",
        "question": "\"Jalan basah, pasti habis hujan.\"",
        "correctAnswer": "Tafsiran",
        "incorrectAnswer": "Fakta",
        "explanation": "Bisa juga karena disiram."
      },
      {
        "en": "bab-2-level-2",
        "title": "Interpretation or fact?",
        "material": "An interpretation is meaning assigned to a fact.",
        "question": "\"The road is wet, so it must have rained.\"",
        "correctAnswer": "Interpretation",
        "incorrectAnswer": "Fact",
        "explanation": "It could also be wet because someone watered it."
      },
      {
        "id": "bab-2-level-3",
        "title": "Data sama, tafsiran beda",
        "material": "Satu data bisa punya beberapa penjelasan.",
        "question": "Nilai naik. Pasti karena metode baru?",
        "correctAnswer": "Belum tentu",
        "incorrectAnswer": "Pasti",
        "explanation": "Soal bisa saja lebih mudah."
      },
      {
        "en": "bab-2-level-3",
        "title": "Same data, different interpretations",
        "material": "One piece of data can have several explanations.",
        "question": "Scores went up. Was it definitely because of the new method?",
        "correctAnswer": "Not necessarily",
        "incorrectAnswer": "Definitely",
        "explanation": "The test may have been easier."
      },
      {
        "id": "bab-2-level-4",
        "title": "Kalimat berlapis",
        "material": "Pecah kalimat panjang menjadi bagian kecil.",
        "question": "\"Antrean panjang, makanannya pasti enak.\" Faktanya?",
        "correctAnswer": "Antrean panjang",
        "incorrectAnswer": "Makanannya enak",
        "explanation": "Antrean bisa diamati."
      },
      {
        "en": "bab-2-level-4",
        "title": "Layered sentences",
        "material": "Break a long sentence into smaller parts.",
        "question": "\"The line is long, so the food must be good.\" What is the fact?",
        "correctAnswer": "The line is long",
        "incorrectAnswer": "The food is good",
        "explanation": "A line can be observed."
      },
      {
        "id": "bab-2-level-5",
        "title": "Memisahkan paragraf",
        "material": "Periksa tiap kalimat, bukan hanya kesan akhirnya.",
        "question": "Paragraf berisi satu fakta benar. Semua isinya benar?",
        "correctAnswer": "Belum tentu",
        "incorrectAnswer": "Ya",
        "explanation": "Fakta benar bisa dipakai menopang klaim lemah."
      },
      {
        "en": "bab-2-level-5",
        "title": "Separating a paragraph",
        "material": "Check each sentence, not just the overall impression.",
        "question": "A paragraph contains one true fact. Is everything in it true?",
        "correctAnswer": "Not necessarily",
        "incorrectAnswer": "Yes",
        "explanation": "A true fact can be used to support a weak claim."
      },
      {
        "id": "bab-2-level-6",
        "title": "Korelasi dan sebab",
        "material": "Dua hal terjadi bersamaan belum tentu saling menyebabkan.",
        "question": "Es krim laris saat banyak orang berenang. Es krim menyebabkannya?",
        "correctAnswer": "Belum tentu, bisa karena cuaca panas",
        "incorrectAnswer": "Ya, pasti",
        "explanation": "Ada faktor ketiga."
      },
      {
        "en": "bab-2-level-6",
        "title": "Correlation and causation",
        "material": "Two things happening at the same time does not necessarily mean one caused the other.",
        "question": "Ice cream sells well when many people go swimming. Does ice cream cause it?",
        "correctAnswer": "Not necessarily; it could be because of the hot weather",
        "incorrectAnswer": "Yes, definitely",
        "explanation": "There may be a third factor."
      },
      {
        "id": "bab-2-level-7",
        "title": "Kata bermuatan",
        "material": "Pilihan kata bisa menggiring perasaan.",
        "question": "Mana yang lebih netral?",
        "correctAnswer": "\"Warga berunjuk rasa.\"",
        "incorrectAnswer": "\"Gerombolan mengamuk.\"",
        "explanation": "Kata netral tidak menghakimi."
      },
      {
        "en": "bab-2-level-7",
        "title": "Loaded words",
        "material": "Word choice can steer how people feel.",
        "question": "Which wording is more neutral?",
        "correctAnswer": "\"Residents are protesting.\"",
        "incorrectAnswer": "\"A mob is going on a rampage.\"",
        "explanation": "Neutral wording does not pass judgment."
      },
      {
        "id": "bab-2-level-8",
        "title": "Judul dan isi",
        "material": "Judul bisa melebih-lebihkan isi.",
        "question": "Sebelum menilai berita, sebaiknya",
        "correctAnswer": "Baca isinya sampai selesai",
        "incorrectAnswer": "Cukup baca judul",
        "explanation": "Judul sering tidak memuat konteks."
      },
      {
        "en": "bab-2-level-8",
        "title": "Headline and article",
        "material": "A headline can exaggerate what the article says.",
        "question": "Before judging a news story, you should",
        "correctAnswer": "Read the whole article",
        "incorrectAnswer": "Read only the headline",
        "explanation": "Headlines often leave out context."
      },
      {
        "id": "bab-2-level-9",
        "title": "Fakta yang dipilih",
        "material": "Menonjolkan sebagian fakta bisa mengubah kesan.",
        "question": "Hanya testimoni puas yang ditampilkan. Artinya?",
        "correctAnswer": "Gambaran belum lengkap",
        "incorrectAnswer": "Semua pasti puas",
        "explanation": "Yang tidak puas tidak terlihat."
      },
      {
        "en": "bab-2-level-9",
        "title": "Selected facts",
        "material": "Highlighting only some facts can change the impression.",
        "question": "Only positive testimonials are shown. What does that mean?",
        "correctAnswer": "The picture is incomplete",
        "incorrectAnswer": "Everyone must be satisfied",
        "explanation": "People who were dissatisfied are not shown."
      },
      {
        "id": "bab-2-level-10",
        "title": "Satire",
        "material": "Satire memakai humor atau berlebihan, bukan laporan fakta.",
        "question": "Artikel lucu dari situs satire. Perlakukan sebagai",
        "correctAnswer": "Satire, bukan berita",
        "incorrectAnswer": "Berita resmi",
        "explanation": "Tujuannya mengkritik lewat humor."
      },
      {
        "en": "bab-2-level-10",
        "title": "Satire",
        "material": "Satire uses humor or exaggeration; it is not factual reporting.",
        "question": "A humorous article from a satire site should be treated as",
        "correctAnswer": "Satire, not news",
        "incorrectAnswer": "Official news",
        "explanation": "Its purpose is to criticize through humor."
      },
      {
        "id": "bab-2-level-11",
        "title": "Iklan terselubung",
        "material": "Konten berbayar bisa tampak seperti berita.",
        "question": "Ada label \"konten bersponsor\". Artinya?",
        "correctAnswer": "Ada pihak yang membayar",
        "incorrectAnswer": "Pasti netral",
        "explanation": "Kepentingan sponsor perlu diingat."
      },
      {
        "en": "bab-2-level-11",
        "title": "Hidden advertising",
        "material": "Paid content can look like a news article.",
        "question": "There is a \"sponsored content\" label. What does that mean?",
        "correctAnswer": "Someone paid for it",
        "incorrectAnswer": "It must be neutral",
        "explanation": "Keep the sponsor's interests in mind."
      },
      {
        "id": "bab-2-level-12",
        "title": "Sudut pandang",
        "material": "Cari pihak yang belum didengar.",
        "question": "Konflik diceritakan satu pihak saja. Lakukan?",
        "correctAnswer": "Cari versi pihak lain",
        "incorrectAnswer": "Langsung percaya",
        "explanation": "Satu sisi belum lengkap."
      },
      {
        "en": "bab-2-level-12",
        "title": "Perspectives",
        "material": "Look for people whose views have not been heard.",
        "question": "A conflict is described from only one side. What should you do?",
        "correctAnswer": "Look for the other side's account",
        "incorrectAnswer": "Believe it right away",
        "explanation": "One side does not give the full picture."
      },
      {
        "id": "bab-2-level-13",
        "title": "Kesimpulan sepadan",
        "material": "Jangan menyimpulkan melebihi bukti.",
        "question": "Survei satu kelas. Boleh disebut \"semua siswa\"?",
        "correctAnswer": "Tidak",
        "incorrectAnswer": "Boleh",
        "explanation": "Sampelnya terlalu sempit."
      },
      {
        "en": "bab-2-level-13",
        "title": "Proportionate conclusions",
        "material": "Do not draw a conclusion that goes beyond the evidence.",
        "question": "A survey of one class — can you call it \"all students\"?",
        "correctAnswer": "No",
        "incorrectAnswer": "Yes",
        "explanation": "The sample is too narrow."
      },
      {
        "id": "bab-2-level-14",
        "title": "Menyusun alasan",
        "material": "Alasan yang baik bisa ditunjukkan dan diperiksa.",
        "question": "Penopang tafsiran yang kuat?",
        "correctAnswer": "Data yang relevan",
        "incorrectAnswer": "Suara paling keras",
        "explanation": "Data bisa diperiksa orang lain."
      },
      {
        "en": "bab-2-level-14",
        "title": "Building an argument",
        "material": "A strong reason can be explained and checked.",
        "question": "What makes an interpretation well-supported?",
        "correctAnswer": "Relevant data",
        "incorrectAnswer": "The loudest voice",
        "explanation": "Other people can verify the data."
      }
    ]
  },
  {
    "en": "bab-2",
    "source": "UNESCO (2018), Journalism, 'Fake News' & Disinformation, Module 5: Fact-checking 101",
    "levels": [
      {
        "id": "bab-2-level-1",
        "title": "Tiga lapis",
        "material": "Pisahkan fakta, tafsiran, dan opini.",
        "question": "\"Jalan basah.\" Ini",
        "correctAnswer": "Pengamatan",
        "incorrectAnswer": "Opini",
        "explanation": "Bisa dilihat langsung."
      },
      {
        "en": "bab-2-level-1",
        "title": "Three layers",
        "material": "Separate facts, interpretations, and opinions.",
        "question": "\"The road is wet.\" This is a",
        "correctAnswer": "Observation",
        "incorrectAnswer": "Opinion",
        "explanation": "It can be seen directly."
      },
      {
        "id": "bab-2-level-2",
        "title": "Tafsiran atau fakta?",
        "material": "Tafsiran adalah arti yang diberikan pada fakta.",
        "question": "\"Jalan basah, pasti habis hujan.\"",
        "correctAnswer": "Tafsiran",
        "incorrectAnswer": "Fakta",
        "explanation": "Bisa juga karena disiram."
      },
      {
        "en": "bab-2-level-2",
        "title": "Interpretation or fact?",
        "material": "An interpretation is meaning assigned to a fact.",
        "question": "\"The road is wet, so it must have rained.\"",
        "correctAnswer": "Interpretation",
        "incorrectAnswer": "Fact",
        "explanation": "It could also be wet because someone watered it."
      },
      {
        "id": "bab-2-level-3",
        "title": "Data sama, tafsiran beda",
        "material": "Satu data bisa punya beberapa penjelasan.",
        "question": "Nilai naik. Pasti karena metode baru?",
        "correctAnswer": "Belum tentu",
        "incorrectAnswer": "Pasti",
        "explanation": "Soal bisa saja lebih mudah."
      },
      {
        "en": "bab-2-level-3",
        "title": "Same data, different interpretations",
        "material": "One piece of data can have several explanations.",
        "question": "Scores went up. Was it definitely because of the new method?",
        "correctAnswer": "Not necessarily",
        "incorrectAnswer": "Definitely",
        "explanation": "The test may have been easier."
      },
      {
        "id": "bab-2-level-4",
        "title": "Kalimat berlapis",
        "material": "Pecah kalimat panjang menjadi bagian kecil.",
        "question": "\"Antrean panjang, makanannya pasti enak.\" Faktanya?",
        "correctAnswer": "Antrean panjang",
        "incorrectAnswer": "Makanannya enak",
        "explanation": "Antrean bisa diamati."
      },
      {
        "en": "bab-2-level-4",
        "title": "Layered sentences",
        "material": "Break a long sentence into smaller parts.",
        "question": "\"The line is long, so the food must be good.\" What is the fact?",
        "correctAnswer": "The line is long",
        "incorrectAnswer": "The food is good",
        "explanation": "A line can be observed."
      },
      {
        "id": "bab-2-level-5",
        "title": "Memisahkan paragraf",
        "material": "Periksa tiap kalimat, bukan hanya kesan akhirnya.",
        "question": "Paragraf berisi satu fakta benar. Semua isinya benar?",
        "correctAnswer": "Belum tentu",
        "incorrectAnswer": "Ya",
        "explanation": "Fakta benar bisa dipakai menopang klaim lemah."
      },
      {
        "en": "bab-2-level-5",
        "title": "Separating a paragraph",
        "material": "Check each sentence, not just the overall impression.",
        "question": "A paragraph contains one true fact. Is everything in it true?",
        "correctAnswer": "Not necessarily",
        "incorrectAnswer": "Yes",
        "explanation": "A true fact can be used to support a weak claim."
      },
      {
        "id": "bab-2-level-6",
        "title": "Korelasi dan sebab",
        "material": "Dua hal terjadi bersamaan belum tentu saling menyebabkan.",
        "question": "Es krim laris saat banyak orang berenang. Es krim menyebabkannya?",
        "correctAnswer": "Belum tentu, bisa karena cuaca panas",
        "incorrectAnswer": "Ya, pasti",
        "explanation": "Ada faktor ketiga."
      },
      {
        "en": "bab-2-level-6",
        "title": "Correlation and causation",
        "material": "Two things happening at the same time does not necessarily mean one caused the other.",
        "question": "Ice cream sells well when many people go swimming. Does ice cream cause it?",
        "correctAnswer": "Not necessarily; it could be because of the hot weather",
        "incorrectAnswer": "Yes, definitely",
        "explanation": "There may be a third factor."
      },
      {
        "id": "bab-2-level-7",
        "title": "Kata bermuatan",
        "material": "Pilihan kata bisa menggiring perasaan.",
        "question": "Mana yang lebih netral?",
        "correctAnswer": "\"Warga berunjuk rasa.\"",
        "incorrectAnswer": "\"Gerombolan mengamuk.\"",
        "explanation": "Kata netral tidak menghakimi."
      },
      {
        "en": "bab-2-level-7",
        "title": "Loaded words",
        "material": "Word choice can steer how people feel.",
        "question": "Which wording is more neutral?",
        "correctAnswer": "\"Residents are protesting.\"",
        "incorrectAnswer": "\"A mob is going on a rampage.\"",
        "explanation": "Neutral wording does not pass judgment."
      },
      {
        "id": "bab-2-level-8",
        "title": "Judul dan isi",
        "material": "Judul bisa melebih-lebihkan isi.",
        "question": "Sebelum menilai berita, sebaiknya",
        "correctAnswer": "Baca isinya sampai selesai",
        "incorrectAnswer": "Cukup baca judul",
        "explanation": "Judul sering tidak memuat konteks."
      },
      {
        "en": "bab-2-level-8",
        "title": "Headline and article",
        "material": "A headline can exaggerate what the article says.",
        "question": "Before judging a news story, you should",
        "correctAnswer": "Read the whole article",
        "incorrectAnswer": "Read only the headline",
        "explanation": "Headlines often leave out context."
      },
      {
        "id": "bab-2-level-9",
        "title": "Fakta yang dipilih",
        "material": "Menonjolkan sebagian fakta bisa mengubah kesan.",
        "question": "Hanya testimoni puas yang ditampilkan. Artinya?",
        "correctAnswer": "Gambaran belum lengkap",
        "incorrectAnswer": "Semua pasti puas",
        "explanation": "Yang tidak puas tidak terlihat."
      },
      {
        "en": "bab-2-level-9",
        "title": "Selected facts",
        "material": "Highlighting only some facts can change the impression.",
        "question": "Only positive testimonials are shown. What does that mean?",
        "correctAnswer": "The picture is incomplete",
        "incorrectAnswer": "Everyone must be satisfied",
        "explanation": "People who were dissatisfied are not shown."
      },
      {
        "id": "bab-2-level-10",
        "title": "Satire",
        "material": "Satire memakai humor atau berlebihan, bukan laporan fakta.",
        "question": "Artikel lucu dari situs satire. Perlakukan sebagai",
        "correctAnswer": "Satire, bukan berita",
        "incorrectAnswer": "Berita resmi",
        "explanation": "Tujuannya mengkritik lewat humor."
      },
      {
        "en": "bab-2-level-10",
        "title": "Satire",
        "material": "Satire uses humor or exaggeration; it is not factual reporting.",
        "question": "A humorous article from a satire site should be treated as",
        "correctAnswer": "Satire, not news",
        "incorrectAnswer": "Official news",
        "explanation": "Its purpose is to criticize through humor."
      },
      {
        "id": "bab-2-level-11",
        "title": "Iklan terselubung",
        "material": "Konten berbayar bisa tampak seperti berita.",
        "question": "Ada label \"konten bersponsor\". Artinya?",
        "correctAnswer": "Ada pihak yang membayar",
        "incorrectAnswer": "Pasti netral",
        "explanation": "Kepentingan sponsor perlu diingat."
      },
      {
        "en": "bab-2-level-11",
        "title": "Hidden advertising",
        "material": "Paid content can look like a news article.",
        "question": "There is a \"sponsored content\" label. What does that mean?",
        "correctAnswer": "Someone paid for it",
        "incorrectAnswer": "It must be neutral",
        "explanation": "Keep the sponsor's interests in mind."
      },
      {
        "id": "bab-2-level-12",
        "title": "Sudut pandang",
        "material": "Cari pihak yang belum didengar.",
        "question": "Konflik diceritakan satu pihak saja. Lakukan?",
        "correctAnswer": "Cari versi pihak lain",
        "incorrectAnswer": "Langsung percaya",
        "explanation": "Satu sisi belum lengkap."
      },
      {
        "en": "bab-2-level-12",
        "title": "Perspectives",
        "material": "Look for people whose views have not been heard.",
        "question": "A conflict is described from only one side. What should you do?",
        "correctAnswer": "Look for the other side's account",
        "incorrectAnswer": "Believe it right away",
        "explanation": "One side does not give the full picture."
      },
      {
        "id": "bab-2-level-13",
        "title": "Kesimpulan sepadan",
        "material": "Jangan menyimpulkan melebihi bukti.",
        "question": "Survei satu kelas. Boleh disebut \"semua siswa\"?",
        "correctAnswer": "Tidak",
        "incorrectAnswer": "Boleh",
        "explanation": "Sampelnya terlalu sempit."
      },
      {
        "en": "bab-2-level-13",
        "title": "Proportionate conclusions",
        "material": "Do not draw a conclusion that goes beyond the evidence.",
        "question": "A survey of one class — can you call it \"all students\"?",
        "correctAnswer": "No",
        "incorrectAnswer": "Yes",
        "explanation": "The sample is too narrow."
      },
      {
        "id": "bab-2-level-14",
        "title": "Menyusun alasan",
        "material": "Alasan yang baik bisa ditunjukkan dan diperiksa.",
        "question": "Penopang tafsiran yang kuat?",
        "correctAnswer": "Data yang relevan",
        "incorrectAnswer": "Suara paling keras",
        "explanation": "Data bisa diperiksa orang lain."
      },
      {
        "en": "bab-2-level-14",
        "title": "Building an argument",
        "material": "A strong reason can be explained and checked.",
        "question": "What makes an interpretation well-supported?",
        "correctAnswer": "Relevant data",
        "incorrectAnswer": "The loudest voice",
        "explanation": "Other people can verify the data."
      }
    ]
  },
  {
    "id": "bab-3",
    "source": "UNESCO (2018), Journalism, 'Fake News' & Disinformation, Modul 2: kekacauan informasi",
    "levels": [
      {
        "id": "bab-3-level-1",
        "title": "Kekacauan informasi",
        "material": "UNESCO memakai istilah misinformasi, disinformasi, dan malinformasi.",
        "question": "Kenapa istilah \"hoaks\" saja kurang?",
        "correctAnswer": "Niat dan bahayanya berbeda-beda",
        "incorrectAnswer": "Karena terlalu pendek",
        "explanation": "Jenisnya perlu dibedakan."
      },
      {
        "en": "bab-3-level-1",
        "title": "Information disorder",
        "material": "UNESCO uses the terms misinformation, disinformation, and malinformation.",
        "question": "Why isn't \"hoax\" enough?",
        "correctAnswer": "Intent and potential harm vary",
        "incorrectAnswer": "Because it's too short",
        "explanation": "We need to distinguish between the types."
      },
      {
        "id": "bab-3-level-2",
        "title": "Misinformasi",
        "material": "Informasi salah yang disebar tanpa niat merugikan.",
        "question": "Nenek meneruskan kabar palsu yang ia percaya.",
        "correctAnswer": "Misinformasi",
        "incorrectAnswer": "Disinformasi",
        "explanation": "Tidak ada niat menipu."
      },
      {
        "en": "bab-3-level-2",
        "title": "Misinformation",
        "material": "False information shared without intent to cause harm.",
        "question": "A grandmother forwards a false story she believes.",
        "correctAnswer": "Misinformation",
        "incorrectAnswer": "Disinformation",
        "explanation": "There is no intent to deceive."
      },
      {
        "id": "bab-3-level-3",
        "title": "Disinformasi",
        "material": "Informasi salah yang sengaja dibuat atau disebar untuk merugikan.",
        "question": "Akun sengaja membuat surat palsu.",
        "correctAnswer": "Disinformasi",
        "incorrectAnswer": "Misinformasi",
        "explanation": "Ada kesengajaan."
      },
      {
        "en": "bab-3-level-3",
        "title": "Disinformation",
        "material": "False information deliberately created or shared to cause harm.",
        "question": "An account deliberately creates a fake letter.",
        "correctAnswer": "Disinformation",
        "incorrectAnswer": "Misinformation",
        "explanation": "It was deliberate."
      },
      {
        "id": "bab-3-level-4",
        "title": "Malinformasi",
        "material": "Informasi benar yang dipakai untuk merugikan.",
        "question": "Alamat asli disebar untuk meneror.",
        "correctAnswer": "Malinformasi",
        "incorrectAnswer": "Misinformasi",
        "explanation": "Benar tetapi dipakai menyakiti."
      },
      {
        "en": "bab-3-level-4",
        "title": "Malinformation",
        "material": "True information used to cause harm.",
        "question": "A real address is shared to intimidate someone.",
        "correctAnswer": "Malinformation",
        "incorrectAnswer": "Misinformation",
        "explanation": "True, but used to hurt someone."
      },
      {
        "id": "bab-3-level-5",
        "title": "Konten palsu",
        "material": "Sebagian konten sepenuhnya dikarang.",
        "question": "Kejadian yang tidak pernah ada ditulis sebagai berita.",
        "correctAnswer": "Konten rekaan",
        "incorrectAnswer": "Salah ketik",
        "explanation": "Seluruh isinya dibuat-buat."
      },
      {
        "en": "bab-3-level-5",
        "title": "False content",
        "material": "Some content is entirely fabricated.",
        "question": "An event that never happened is reported as news.",
        "correctAnswer": "Fabricated content",
        "incorrectAnswer": "A typo",
        "explanation": "The entire thing is made up."
      },
      {
        "id": "bab-3-level-6",
        "title": "Konteks keliru",
        "material": "Konten asli bisa diberi keterangan waktu atau tempat yang salah.",
        "question": "Foto banjir lama disebut hari ini.",
        "correctAnswer": "Konteks keliru",
        "incorrectAnswer": "Foto rekaan",
        "explanation": "Fotonya asli, waktunya salah."
      },
      {
        "en": "bab-3-level-6",
        "title": "False context",
        "material": "Real content can be given the wrong time or place.",
        "question": "An old flood photo is presented as if it were taken today.",
        "correctAnswer": "False context",
        "incorrectAnswer": "A fabricated photo",
        "explanation": "The photo is real, but the date is wrong."
      },
      {
        "id": "bab-3-level-7",
        "title": "Manipulasi",
        "material": "Gambar atau kutipan asli bisa diubah.",
        "question": "Angka di tangkapan layar diedit.",
        "correctAnswer": "Konten dimanipulasi",
        "incorrectAnswer": "Satire",
        "explanation": "Isi asli diubah."
      },
      {
        "en": "bab-3-level-7",
        "title": "Manipulation",
        "material": "An authentic image or quote can be altered.",
        "question": "The numbers in the screenshot were edited.",
        "correctAnswer": "Manipulated content",
        "incorrectAnswer": "Satire",
        "explanation": "The original content was altered."
      },
      {
        "id": "bab-3-level-8",
        "title": "Peniruan sumber",
        "material": "Penipu meniru nama atau logo lembaga.",
        "question": "Akun memakai logo resmi tetapi alamatnya aneh.",
        "correctAnswer": "Cek akun resmi aslinya",
        "incorrectAnswer": "Percaya karena logonya",
        "explanation": "Logo mudah disalin."
      },
      {
        "en": "bab-3-level-8",
        "title": "Source impersonation",
        "material": "A scammer imitates an organization's name or logo.",
        "question": "An account uses an official logo but has a suspicious address.",
        "correctAnswer": "Check the organization's real official account",
        "incorrectAnswer": "Trust it because of the logo",
        "explanation": "Logos are easy to copy."
      },
      {
        "id": "bab-3-level-9",
        "title": "Sambungan menyesatkan",
        "material": "Judul atau gambar tidak cocok dengan isinya.",
        "question": "Judul heboh, isinya biasa saja.",
        "correctAnswer": "Sambungan menyesatkan",
        "incorrectAnswer": "Laporan akurat",
        "explanation": "Judul menjanjikan yang tidak ada."
      },
      {
        "en": "bab-3-level-9",
        "title": "Misleading connection",
        "material": "The headline or image doesn't match the content.",
        "question": "A sensational headline, but ordinary content.",
        "correctAnswer": "Misleading connection",
        "incorrectAnswer": "An accurate report",
        "explanation": "The headline promises something the article doesn't contain."
      },
      {
        "id": "bab-3-level-10",
        "title": "Siapa dan untuk apa",
        "material": "Tanyakan pembuat, pesan, dan penerimanya.",
        "question": "Pertanyaan paling membantu?",
        "correctAnswer": "Siapa membuat dan apa untungnya?",
        "incorrectAnswer": "Berapa emojinya?",
        "explanation": "Motif membantu menilai."
      },
      {
        "en": "bab-3-level-10",
        "title": "Who and why",
        "material": "Ask who created it, what the message is, and who it's for.",
        "question": "Which question is most helpful?",
        "correctAnswer": "Who made it, and what do they gain?",
        "incorrectAnswer": "How many emojis are there?",
        "explanation": "Motive helps us evaluate it."
      },
      {
        "id": "bab-3-level-11",
        "title": "Peran penyebar",
        "material": "Orang biasa bisa memperluas jangkauan tanpa sadar.",
        "question": "Membagikan tanpa cek berarti",
        "correctAnswer": "Ikut memperluas",
        "incorrectAnswer": "Tidak berpengaruh",
        "explanation": "Tiap bagikan menambah jangkauan."
      },
      {
        "en": "bab-3-level-11",
        "title": "The sharer's role",
        "material": "Ordinary people can amplify a message without realizing it.",
        "question": "Sharing without checking means",
        "correctAnswer": "Help spread it further",
        "incorrectAnswer": "It has no effect",
        "explanation": "Every share increases its reach."
      },
      {
        "id": "bab-3-level-12",
        "title": "Emosi",
        "material": "Konten yang memancing marah atau takut cepat menyebar.",
        "question": "Pesan \"sebarkan sebelum dihapus!\"",
        "correctAnswer": "Waspadai desakannya",
        "incorrectAnswer": "Segera turuti",
        "explanation": "Desakan menghalangi pemeriksaan."
      },
      {
        "en": "bab-3-level-12",
        "title": "Emotion",
        "material": "Content that provokes anger or fear spreads quickly.",
        "question": "A message says, \"Share this before it gets deleted!\"",
        "correctAnswer": "Be wary of the pressure",
        "incorrectAnswer": "Do it right away",
        "explanation": "Pressure gets in the way of checking."
      },
      {
        "id": "bab-3-level-13",
        "title": "Ruang gema",
        "material": "Kita cenderung melihat yang sejalan dengan pendapat kita.",
        "question": "Cara mengurangi ruang gema?",
        "correctAnswer": "Baca sumber dengan sudut berbeda",
        "incorrectAnswer": "Blokir semua yang beda",
        "explanation": "Perbandingan memperluas pandangan."
      },
      {
        "en": "bab-3-level-13",
        "title": "Echo chamber",
        "material": "We tend to see things that align with our views.",
        "question": "How can we reduce an echo chamber?",
        "correctAnswer": "Read sources with different viewpoints",
        "incorrectAnswer": "Block everything that disagrees",
        "explanation": "Comparing perspectives broadens our view."
      },
      {
        "id": "bab-3-level-14",
        "title": "Merespons dengan baik",
        "material": "Koreksi fakta tanpa mempermalukan orang.",
        "question": "Teman salah sebar. Balasanmu?",
        "correctAnswer": "Beri sumber dengan sopan",
        "incorrectAnswer": "Ejek di grup",
        "explanation": "Orang lebih mau menerima koreksi sopan."
      },
      {
        "en": "bab-3-level-14",
        "title": "Respond constructively",
        "material": "Correct the facts without humiliating anyone.",
        "question": "A friend shared something false. How would you reply?",
        "correctAnswer": "Share a source politely",
        "incorrectAnswer": "Make fun of them in the group chat",
        "explanation": "People are more receptive to polite corrections."
      }
    ]
  },
  {
    "en": "bab-3",
    "source": "UNESCO (2018), Journalism, 'Fake News' & Disinformation, Module 2: Information disorder",
    "levels": [
      {
        "id": "bab-3-level-1",
        "title": "Kekacauan informasi",
        "material": "UNESCO memakai istilah misinformasi, disinformasi, dan malinformasi.",
        "question": "Kenapa istilah \"hoaks\" saja kurang?",
        "correctAnswer": "Niat dan bahayanya berbeda-beda",
        "incorrectAnswer": "Karena terlalu pendek",
        "explanation": "Jenisnya perlu dibedakan."
      },
      {
        "en": "bab-3-level-1",
        "title": "Information disorder",
        "material": "UNESCO uses the terms misinformation, disinformation, and malinformation.",
        "question": "Why isn't \"hoax\" enough?",
        "correctAnswer": "Intent and potential harm vary",
        "incorrectAnswer": "Because it's too short",
        "explanation": "We need to distinguish between the types."
      },
      {
        "id": "bab-3-level-2",
        "title": "Misinformasi",
        "material": "Informasi salah yang disebar tanpa niat merugikan.",
        "question": "Nenek meneruskan kabar palsu yang ia percaya.",
        "correctAnswer": "Misinformasi",
        "incorrectAnswer": "Disinformasi",
        "explanation": "Tidak ada niat menipu."
      },
      {
        "en": "bab-3-level-2",
        "title": "Misinformation",
        "material": "False information shared without intent to cause harm.",
        "question": "A grandmother forwards a false story she believes.",
        "correctAnswer": "Misinformation",
        "incorrectAnswer": "Disinformation",
        "explanation": "There is no intent to deceive."
      },
      {
        "id": "bab-3-level-3",
        "title": "Disinformasi",
        "material": "Informasi salah yang sengaja dibuat atau disebar untuk merugikan.",
        "question": "Akun sengaja membuat surat palsu.",
        "correctAnswer": "Disinformasi",
        "incorrectAnswer": "Misinformasi",
        "explanation": "Ada kesengajaan."
      },
      {
        "en": "bab-3-level-3",
        "title": "Disinformation",
        "material": "False information deliberately created or shared to cause harm.",
        "question": "An account deliberately creates a fake letter.",
        "correctAnswer": "Disinformation",
        "incorrectAnswer": "Misinformation",
        "explanation": "It was deliberate."
      },
      {
        "id": "bab-3-level-4",
        "title": "Malinformasi",
        "material": "Informasi benar yang dipakai untuk merugikan.",
        "question": "Alamat asli disebar untuk meneror.",
        "correctAnswer": "Malinformasi",
        "incorrectAnswer": "Misinformasi",
        "explanation": "Benar tetapi dipakai menyakiti."
      },
      {
        "en": "bab-3-level-4",
        "title": "Malinformation",
        "material": "True information used to cause harm.",
        "question": "A real address is shared to intimidate someone.",
        "correctAnswer": "Malinformation",
        "incorrectAnswer": "Misinformation",
        "explanation": "True, but used to hurt someone."
      },
      {
        "id": "bab-3-level-5",
        "title": "Konten palsu",
        "material": "Sebagian konten sepenuhnya dikarang.",
        "question": "Kejadian yang tidak pernah ada ditulis sebagai berita.",
        "correctAnswer": "Konten rekaan",
        "incorrectAnswer": "Salah ketik",
        "explanation": "Seluruh isinya dibuat-buat."
      },
      {
        "en": "bab-3-level-5",
        "title": "False content",
        "material": "Some content is entirely fabricated.",
        "question": "An event that never happened is reported as news.",
        "correctAnswer": "Fabricated content",
        "incorrectAnswer": "A typo",
        "explanation": "The entire thing is made up."
      },
      {
        "id": "bab-3-level-6",
        "title": "Konteks keliru",
        "material": "Konten asli bisa diberi keterangan waktu atau tempat yang salah.",
        "question": "Foto banjir lama disebut hari ini.",
        "correctAnswer": "Konteks keliru",
        "incorrectAnswer": "Foto rekaan",
        "explanation": "Fotonya asli, waktunya salah."
      },
      {
        "en": "bab-3-level-6",
        "title": "False context",
        "material": "Real content can be given the wrong time or place.",
        "question": "An old flood photo is presented as if it were taken today.",
        "correctAnswer": "False context",
        "incorrectAnswer": "A fabricated photo",
        "explanation": "The photo is real, but the date is wrong."
      },
      {
        "id": "bab-3-level-7",
        "title": "Manipulasi",
        "material": "Gambar atau kutipan asli bisa diubah.",
        "question": "Angka di tangkapan layar diedit.",
        "correctAnswer": "Konten dimanipulasi",
        "incorrectAnswer": "Satire",
        "explanation": "Isi asli diubah."
      },
      {
        "en": "bab-3-level-7",
        "title": "Manipulation",
        "material": "An authentic image or quote can be altered.",
        "question": "The numbers in the screenshot were edited.",
        "correctAnswer": "Manipulated content",
        "incorrectAnswer": "Satire",
        "explanation": "The original content was altered."
      },
      {
        "id": "bab-3-level-8",
        "title": "Peniruan sumber",
        "material": "Penipu meniru nama atau logo lembaga.",
        "question": "Akun memakai logo resmi tetapi alamatnya aneh.",
        "correctAnswer": "Cek akun resmi aslinya",
        "incorrectAnswer": "Percaya karena logonya",
        "explanation": "Logo mudah disalin."
      },
      {
        "en": "bab-3-level-8",
        "title": "Source impersonation",
        "material": "A scammer imitates an organization's name or logo.",
        "question": "An account uses an official logo but has a suspicious address.",
        "correctAnswer": "Check the organization's real official account",
        "incorrectAnswer": "Trust it because of the logo",
        "explanation": "Logos are easy to copy."
      },
      {
        "id": "bab-3-level-9",
        "title": "Sambungan menyesatkan",
        "material": "Judul atau gambar tidak cocok dengan isinya.",
        "question": "Judul heboh, isinya biasa saja.",
        "correctAnswer": "Sambungan menyesatkan",
        "incorrectAnswer": "Laporan akurat",
        "explanation": "Judul menjanjikan yang tidak ada."
      },
      {
        "en": "bab-3-level-9",
        "title": "Misleading connection",
        "material": "The headline or image doesn't match the content.",
        "question": "A sensational headline, but ordinary content.",
        "correctAnswer": "Misleading connection",
        "incorrectAnswer": "An accurate report",
        "explanation": "The headline promises something the article doesn't contain."
      },
      {
        "id": "bab-3-level-10",
        "title": "Siapa dan untuk apa",
        "material": "Tanyakan pembuat, pesan, dan penerimanya.",
        "question": "Pertanyaan paling membantu?",
        "correctAnswer": "Siapa membuat dan apa untungnya?",
        "incorrectAnswer": "Berapa emojinya?",
        "explanation": "Motif membantu menilai."
      },
      {
        "en": "bab-3-level-10",
        "title": "Who and why",
        "material": "Ask who created it, what the message is, and who it's for.",
        "question": "Which question is most helpful?",
        "correctAnswer": "Who made it, and what do they gain?",
        "incorrectAnswer": "How many emojis are there?",
        "explanation": "Motive helps us evaluate it."
      },
      {
        "id": "bab-3-level-11",
        "title": "Peran penyebar",
        "material": "Orang biasa bisa memperluas jangkauan tanpa sadar.",
        "question": "Membagikan tanpa cek berarti",
        "correctAnswer": "Ikut memperluas",
        "incorrectAnswer": "Tidak berpengaruh",
        "explanation": "Tiap bagikan menambah jangkauan."
      },
      {
        "en": "bab-3-level-11",
        "title": "The sharer's role",
        "material": "Ordinary people can amplify a message without realizing it.",
        "question": "Sharing without checking means",
        "correctAnswer": "Help spread it further",
        "incorrectAnswer": "It has no effect",
        "explanation": "Every share increases its reach."
      },
      {
        "id": "bab-3-level-12",
        "title": "Emosi",
        "material": "Konten yang memancing marah atau takut cepat menyebar.",
        "question": "Pesan \"sebarkan sebelum dihapus!\"",
        "correctAnswer": "Waspadai desakannya",
        "incorrectAnswer": "Segera turuti",
        "explanation": "Desakan menghalangi pemeriksaan."
      },
      {
        "en": "bab-3-level-12",
        "title": "Emotion",
        "material": "Content that provokes anger or fear spreads quickly.",
        "question": "A message says, \"Share this before it gets deleted!\"",
        "correctAnswer": "Be wary of the pressure",
        "incorrectAnswer": "Do it right away",
        "explanation": "Pressure gets in the way of checking."
      },
      {
        "id": "bab-3-level-13",
        "title": "Ruang gema",
        "material": "Kita cenderung melihat yang sejalan dengan pendapat kita.",
        "question": "Cara mengurangi ruang gema?",
        "correctAnswer": "Baca sumber dengan sudut berbeda",
        "incorrectAnswer": "Blokir semua yang beda",
        "explanation": "Perbandingan memperluas pandangan."
      },
      {
        "en": "bab-3-level-13",
        "title": "Echo chamber",
        "material": "We tend to see things that align with our views.",
        "question": "How can we reduce an echo chamber?",
        "correctAnswer": "Read sources with different viewpoints",
        "incorrectAnswer": "Block everything that disagrees",
        "explanation": "Comparing perspectives broadens our view."
      },
      {
        "id": "bab-3-level-14",
        "title": "Merespons dengan baik",
        "material": "Koreksi fakta tanpa mempermalukan orang.",
        "question": "Teman salah sebar. Balasanmu?",
        "correctAnswer": "Beri sumber dengan sopan",
        "incorrectAnswer": "Ejek di grup",
        "explanation": "Orang lebih mau menerima koreksi sopan."
      },
      {
        "en": "bab-3-level-14",
        "title": "Respond constructively",
        "material": "Correct the facts without humiliating anyone.",
        "question": "A friend shared something false. How would you reply?",
        "correctAnswer": "Share a source politely",
        "incorrectAnswer": "Make fun of them in the group chat",
        "explanation": "People are more receptive to polite corrections."
      }
    ]
  },
  {
    "id": "bab-4",
    "source": "UNESCO (2018), Journalism, 'Fake News' & Disinformation, Modul 6: verifikasi sumber dan konten visual",
    "levels": [
      {
        "id": "bab-4-level-1",
        "title": "Siapa sumbernya",
        "material": "Cek nama dan identitas pembuat informasi.",
        "question": "Sumber tanpa nama sebaiknya",
        "correctAnswer": "Dicari dulu asalnya",
        "incorrectAnswer": "Langsung dipercaya",
        "explanation": "Tanpa identitas sulit diperiksa."
      },
      {
        "en": "bab-4-level-1",
        "title": "Who is the source?",
        "material": "Check the name and identity of the information's author.",
        "question": "An anonymous source should be",
        "correctAnswer": "Traced to its original source first",
        "incorrectAnswer": "Trusted immediately",
        "explanation": "Without an identity, it's hard to verify."
      },
      {
        "id": "bab-4-level-2",
        "title": "Keahlian yang relevan",
        "material": "Keahlian harus sesuai topiknya.",
        "question": "Dokter gigi memprediksi gempa.",
        "correctAnswer": "Keahliannya tidak sesuai",
        "incorrectAnswer": "Pasti benar",
        "explanation": "Gelar tidak berlaku untuk semua topik."
      },
      {
        "en": "bab-4-level-2",
        "title": "Relevant expertise",
        "material": "Expertise should match the topic.",
        "question": "A dentist predicts an earthquake.",
        "correctAnswer": "Their expertise doesn't match the topic",
        "incorrectAnswer": "Definitely true",
        "explanation": "A degree doesn't apply to every topic."
      },
      {
        "id": "bab-4-level-3",
        "title": "Kepentingan",
        "material": "Tanyakan apa yang didapat sumber.",
        "question": "Penjual memuji produknya sendiri.",
        "correctAnswer": "Ada kepentingan",
        "incorrectAnswer": "Netral sepenuhnya",
        "explanation": "Ia untung bila kamu percaya."
      },
      {
        "en": "bab-4-level-3",
        "title": "Interests",
        "material": "Ask what the source stands to gain.",
        "question": "A seller praises their own product.",
        "correctAnswer": "They have a vested interest",
        "incorrectAnswer": "Completely neutral",
        "explanation": "They benefit if you believe them."
      },
      {
        "id": "bab-4-level-4",
        "title": "Kedekatan",
        "material": "Saksi langsung lebih dekat daripada cerita berantai.",
        "question": "Mana yang lebih dekat dengan kejadian?",
        "correctAnswer": "Orang yang melihat sendiri",
        "incorrectAnswer": "Teman dari teman",
        "explanation": "Tiap perantara bisa mengubah cerita."
      },
      {
        "en": "bab-4-level-4",
        "title": "Proximity",
        "material": "A direct witness is closer to the event than a story passed along.",
        "question": "Which source is closer to the event?",
        "correctAnswer": "Someone who saw it firsthand",
        "incorrectAnswer": "A friend of a friend",
        "explanation": "Each person in the chain can change the story."
      },
      {
        "id": "bab-4-level-5",
        "title": "Riwayat akun",
        "material": "Akun baru atau sering ganti nama perlu dicermati.",
        "question": "Akun dibuat kemarin, isinya heboh.",
        "correctAnswer": "Perlu ekstra hati-hati",
        "incorrectAnswer": "Pasti tepercaya",
        "explanation": "Riwayatnya belum bisa dinilai."
      },
      {
        "en": "bab-4-level-5",
        "title": "Account history",
        "material": "A new account or one that often changes its name deserves scrutiny.",
        "question": "An account created yesterday posts a sensational claim.",
        "correctAnswer": "Be extra cautious",
        "incorrectAnswer": "Definitely trustworthy",
        "explanation": "Its track record cannot be assessed yet."
      },
      {
        "id": "bab-4-level-6",
        "title": "Jejak di tempat lain",
        "material": "Cari apa kata pihak lain tentang sumber itu.",
        "question": "Cara menilai situs asing?",
        "correctAnswer": "Cari ulasan di luar situs itu",
        "incorrectAnswer": "Percaya halaman \"Tentang\"",
        "explanation": "Penilaian luar lebih independen."
      },
      {
        "en": "bab-4-level-6",
        "title": "Reputation elsewhere",
        "material": "Search for what others say about the source.",
        "question": "How should you assess a foreign website?",
        "correctAnswer": "Look for reviews outside the site",
        "incorrectAnswer": "Trust the \"About\" page",
        "explanation": "Outside reviews are more independent."
      },
      {
        "id": "bab-4-level-7",
        "title": "Alamat situs",
        "material": "Perhatikan ejaan domain.",
        "question": "Domain mirip resmi tetapi beda satu huruf.",
        "correctAnswer": "Kemungkinan tiruan",
        "incorrectAnswer": "Sama saja",
        "explanation": "Peniru memanfaatkan kemiripan."
      },
      {
        "en": "bab-4-level-7",
        "title": "Website address",
        "material": "Check the domain spelling.",
        "question": "The domain looks official but differs by one letter.",
        "correctAnswer": "It may be an imitation",
        "incorrectAnswer": "It's all the same",
        "explanation": "Impersonators take advantage of look-alike names."
      },
      {
        "id": "bab-4-level-8",
        "title": "Transparansi",
        "material": "Sumber baik menjelaskan data dan caranya.",
        "question": "Laporan mana lebih baik?",
        "correctAnswer": "Yang menjelaskan metode",
        "incorrectAnswer": "Yang hanya memberi angka",
        "explanation": "Metode bisa diperiksa."
      },
      {
        "en": "bab-4-level-8",
        "title": "Transparency",
        "material": "Reliable sources explain their data and methods.",
        "question": "Which report is better?",
        "correctAnswer": "The one that explains its method",
        "incorrectAnswer": "The one that only gives numbers",
        "explanation": "A method can be checked."
      },
      {
        "id": "bab-4-level-9",
        "title": "Kebijakan ralat",
        "material": "Media yang bertanggung jawab mengumumkan ralat.",
        "question": "Media memasang ralat terbuka. Itu",
        "correctAnswer": "Tanda akuntabilitas",
        "incorrectAnswer": "Bukti selalu bohong",
        "explanation": "Mengakui salah menunjukkan tanggung jawab."
      },
      {
        "en": "bab-4-level-9",
        "title": "Corrections policy",
        "material": "Responsible media outlets publish corrections.",
        "question": "A media outlet publishes a visible correction. That is",
        "correctAnswer": "A sign of accountability",
        "incorrectAnswer": "Evidence is always a lie",
        "explanation": "Admitting a mistake shows accountability."
      },
      {
        "id": "bab-4-level-10",
        "title": "Anonim",
        "material": "Anonim bisa sah, tetapi klaimnya butuh penguat.",
        "question": "Klaim dari akun anonim.",
        "correctAnswer": "Cari bukti pendukung",
        "incorrectAnswer": "Sebarkan saja",
        "explanation": "Nilai buktinya."
      },
      {
        "en": "bab-4-level-10",
        "title": "Anonymous",
        "material": "Anonymity can be legitimate, but the claim needs supporting evidence.",
        "question": "A claim from an anonymous account.",
        "correctAnswer": "Look for supporting evidence",
        "incorrectAnswer": "Just share it",
        "explanation": "Assess the evidence."
      },
      {
        "id": "bab-4-level-11",
        "title": "Pengikut banyak",
        "material": "Popularitas bukan ukuran akurasi.",
        "question": "Akun sejuta pengikut pasti benar?",
        "correctAnswer": "Tidak",
        "incorrectAnswer": "Ya",
        "explanation": "Pengikut tidak memeriksa fakta."
      },
      {
        "en": "bab-4-level-11",
        "title": "A large following",
        "material": "Popularity is not a measure of accuracy.",
        "question": "Is an account with a million followers always right?",
        "correctAnswer": "No",
        "incorrectAnswer": "Yes",
        "explanation": "Followers don't fact-check."
      },
      {
        "id": "bab-4-level-12",
        "title": "Verifikasi akun",
        "material": "Centang tidak menjamin isi unggahan benar.",
        "question": "Akun bercentang mengunggah angka.",
        "correctAnswer": "Tetap cek angkanya",
        "incorrectAnswer": "Tidak perlu dicek",
        "explanation": "Identitas dan isi itu berbeda."
      },
      {
        "en": "bab-4-level-12",
        "title": "Account verification",
        "material": "A verification badge doesn't prove that a post is accurate.",
        "question": "A verified account posts a number.",
        "correctAnswer": "Still check the number",
        "incorrectAnswer": "No need to check",
        "explanation": "Identity and content are different."
      },
      {
        "id": "bab-4-level-13",
        "title": "Membandingkan sumber",
        "material": "Bandingkan sumber yang tidak saling menyalin.",
        "question": "Perbandingan yang baik?",
        "correctAnswer": "Lembaga dan liputan independen",
        "incorrectAnswer": "Tiga salinan pesan sama",
        "explanation": "Independen berarti asalnya beda."
      },
      {
        "en": "bab-4-level-13",
        "title": "Comparing sources",
        "material": "Compare sources that do not copy each other.",
        "question": "What is a good comparison?",
        "correctAnswer": "An institution and independent coverage",
        "incorrectAnswer": "Three copies of the same message",
        "explanation": "Independent means their origins are different."
      },
      {
        "id": "bab-4-level-14",
        "title": "Menentukan pilihan",
        "material": "Pilih sumber yang relevan, baru, dan terbuka.",
        "question": "Data penduduk terbaik?",
        "correctAnswer": "Publikasi statistik terbaru",
        "incorrectAnswer": "Status tahun lalu",
        "explanation": "Relevan, resmi, dan mutakhir."
      },
      {
        "en": "bab-4-level-14",
        "title": "Making a choice",
        "material": "Choose sources that are relevant, recent, and transparent.",
        "question": "What is the best population data?",
        "correctAnswer": "The latest statistical publication",
        "incorrectAnswer": "Last year's status",
        "explanation": "Relevant, official, and up to date."
      }
    ]
  },
  {
    "en": "bab-4",
    "source": "UNESCO (2018), Journalism, 'Fake News' & Disinformation, Module 6: Source and visual content verification",
    "levels": [
      {
        "id": "bab-4-level-1",
        "title": "Siapa sumbernya",
        "material": "Cek nama dan identitas pembuat informasi.",
        "question": "Sumber tanpa nama sebaiknya",
        "correctAnswer": "Dicari dulu asalnya",
        "incorrectAnswer": "Langsung dipercaya",
        "explanation": "Tanpa identitas sulit diperiksa."
      },
      {
        "en": "bab-4-level-1",
        "title": "Who is the source?",
        "material": "Check the name and identity of the information's author.",
        "question": "An anonymous source should be",
        "correctAnswer": "Traced to its original source first",
        "incorrectAnswer": "Trusted immediately",
        "explanation": "Without an identity, it's hard to verify."
      },
      {
        "id": "bab-4-level-2",
        "title": "Keahlian yang relevan",
        "material": "Keahlian harus sesuai topiknya.",
        "question": "Dokter gigi memprediksi gempa.",
        "correctAnswer": "Keahliannya tidak sesuai",
        "incorrectAnswer": "Pasti benar",
        "explanation": "Gelar tidak berlaku untuk semua topik."
      },
      {
        "en": "bab-4-level-2",
        "title": "Relevant expertise",
        "material": "Expertise should match the topic.",
        "question": "A dentist predicts an earthquake.",
        "correctAnswer": "Their expertise doesn't match the topic",
        "incorrectAnswer": "Definitely true",
        "explanation": "A degree doesn't apply to every topic."
      },
      {
        "id": "bab-4-level-3",
        "title": "Kepentingan",
        "material": "Tanyakan apa yang didapat sumber.",
        "question": "Penjual memuji produknya sendiri.",
        "correctAnswer": "Ada kepentingan",
        "incorrectAnswer": "Netral sepenuhnya",
        "explanation": "Ia untung bila kamu percaya."
      },
      {
        "en": "bab-4-level-3",
        "title": "Interests",
        "material": "Ask what the source stands to gain.",
        "question": "A seller praises their own product.",
        "correctAnswer": "They have a vested interest",
        "incorrectAnswer": "Completely neutral",
        "explanation": "They benefit if you believe them."
      },
      {
        "id": "bab-4-level-4",
        "title": "Kedekatan",
        "material": "Saksi langsung lebih dekat daripada cerita berantai.",
        "question": "Mana yang lebih dekat dengan kejadian?",
        "correctAnswer": "Orang yang melihat sendiri",
        "incorrectAnswer": "Teman dari teman",
        "explanation": "Tiap perantara bisa mengubah cerita."
      },
      {
        "en": "bab-4-level-4",
        "title": "Proximity",
        "material": "A direct witness is closer to the event than a story passed along.",
        "question": "Which source is closer to the event?",
        "correctAnswer": "Someone who saw it firsthand",
        "incorrectAnswer": "A friend of a friend",
        "explanation": "Each person in the chain can change the story."
      },
      {
        "id": "bab-4-level-5",
        "title": "Riwayat akun",
        "material": "Akun baru atau sering ganti nama perlu dicermati.",
        "question": "Akun dibuat kemarin, isinya heboh.",
        "correctAnswer": "Perlu ekstra hati-hati",
        "incorrectAnswer": "Pasti tepercaya",
        "explanation": "Riwayatnya belum bisa dinilai."
      },
      {
        "en": "bab-4-level-5",
        "title": "Account history",
        "material": "A new account or one that often changes its name deserves scrutiny.",
        "question": "An account created yesterday posts a sensational claim.",
        "correctAnswer": "Be extra cautious",
        "incorrectAnswer": "Definitely trustworthy",
        "explanation": "Its track record cannot be assessed yet."
      },
      {
        "id": "bab-4-level-6",
        "title": "Jejak di tempat lain",
        "material": "Cari apa kata pihak lain tentang sumber itu.",
        "question": "Cara menilai situs asing?",
        "correctAnswer": "Cari ulasan di luar situs itu",
        "incorrectAnswer": "Percaya halaman \"Tentang\"",
        "explanation": "Penilaian luar lebih independen."
      },
      {
        "en": "bab-4-level-6",
        "title": "Reputation elsewhere",
        "material": "Search for what others say about the source.",
        "question": "How should you assess a foreign website?",
        "correctAnswer": "Look for reviews outside the site",
        "incorrectAnswer": "Trust the \"About\" page",
        "explanation": "Outside reviews are more independent."
      },
      {
        "id": "bab-4-level-7",
        "title": "Alamat situs",
        "material": "Perhatikan ejaan domain.",
        "question": "Domain mirip resmi tetapi beda satu huruf.",
        "correctAnswer": "Kemungkinan tiruan",
        "incorrectAnswer": "Sama saja",
        "explanation": "Peniru memanfaatkan kemiripan."
      },
      {
        "en": "bab-4-level-7",
        "title": "Website address",
        "material": "Check the domain spelling.",
        "question": "The domain looks official but differs by one letter.",
        "correctAnswer": "It may be an imitation",
        "incorrectAnswer": "It's all the same",
        "explanation": "Impersonators take advantage of look-alike names."
      },
      {
        "id": "bab-4-level-8",
        "title": "Transparansi",
        "material": "Sumber baik menjelaskan data dan caranya.",
        "question": "Laporan mana lebih baik?",
        "correctAnswer": "Yang menjelaskan metode",
        "incorrectAnswer": "Yang hanya memberi angka",
        "explanation": "Metode bisa diperiksa."
      },
      {
        "en": "bab-4-level-8",
        "title": "Transparency",
        "material": "Reliable sources explain their data and methods.",
        "question": "Which report is better?",
        "correctAnswer": "The one that explains its method",
        "incorrectAnswer": "The one that only gives numbers",
        "explanation": "A method can be checked."
      },
      {
        "id": "bab-4-level-9",
        "title": "Kebijakan ralat",
        "material": "Media yang bertanggung jawab mengumumkan ralat.",
        "question": "Media memasang ralat terbuka. Itu",
        "correctAnswer": "Tanda akuntabilitas",
        "incorrectAnswer": "Bukti selalu bohong",
        "explanation": "Mengakui salah menunjukkan tanggung jawab."
      },
      {
        "en": "bab-4-level-9",
        "title": "Corrections policy",
        "material": "Responsible media outlets publish corrections.",
        "question": "A media outlet publishes a visible correction. That is",
        "correctAnswer": "A sign of accountability",
        "incorrectAnswer": "Evidence is always a lie",
        "explanation": "Admitting a mistake shows accountability."
      },
      {
        "id": "bab-4-level-10",
        "title": "Anonim",
        "material": "Anonim bisa sah, tetapi klaimnya butuh penguat.",
        "question": "Klaim dari akun anonim.",
        "correctAnswer": "Cari bukti pendukung",
        "incorrectAnswer": "Sebarkan saja",
        "explanation": "Nilai buktinya."
      },
      {
        "en": "bab-4-level-10",
        "title": "Anonymous",
        "material": "Anonymity can be legitimate, but the claim needs supporting evidence.",
        "question": "A claim from an anonymous account.",
        "correctAnswer": "Look for supporting evidence",
        "incorrectAnswer": "Just share it",
        "explanation": "Assess the evidence."
      },
      {
        "id": "bab-4-level-11",
        "title": "Pengikut banyak",
        "material": "Popularitas bukan ukuran akurasi.",
        "question": "Akun sejuta pengikut pasti benar?",
        "correctAnswer": "Tidak",
        "incorrectAnswer": "Ya",
        "explanation": "Pengikut tidak memeriksa fakta."
      },
      {
        "en": "bab-4-level-11",
        "title": "A large following",
        "material": "Popularity is not a measure of accuracy.",
        "question": "Is an account with a million followers always right?",
        "correctAnswer": "No",
        "incorrectAnswer": "Yes",
        "explanation": "Followers don't fact-check."
      },
      {
        "id": "bab-4-level-12",
        "title": "Verifikasi akun",
        "material": "Centang tidak menjamin isi unggahan benar.",
        "question": "Akun bercentang mengunggah angka.",
        "correctAnswer": "Tetap cek angkanya",
        "incorrectAnswer": "Tidak perlu dicek",
        "explanation": "Identitas dan isi itu berbeda."
      },
      {
        "en": "bab-4-level-12",
        "title": "Account verification",
        "material": "A verification badge doesn't prove that a post is accurate.",
        "question": "A verified account posts a number.",
        "correctAnswer": "Still check the number",
        "incorrectAnswer": "No need to check",
        "explanation": "Identity and content are different."
      },
      {
        "id": "bab-4-level-13",
        "title": "Membandingkan sumber",
        "material": "Bandingkan sumber yang tidak saling menyalin.",
        "question": "Perbandingan yang baik?",
        "correctAnswer": "Lembaga dan liputan independen",
        "incorrectAnswer": "Tiga salinan pesan sama",
        "explanation": "Independen berarti asalnya beda."
      },
      {
        "en": "bab-4-level-13",
        "title": "Comparing sources",
        "material": "Compare sources that do not copy each other.",
        "question": "What is a good comparison?",
        "correctAnswer": "An institution and independent coverage",
        "incorrectAnswer": "Three copies of the same message",
        "explanation": "Independent means their origins are different."
      },
      {
        "id": "bab-4-level-14",
        "title": "Menentukan pilihan",
        "material": "Pilih sumber yang relevan, baru, dan terbuka.",
        "question": "Data penduduk terbaik?",
        "correctAnswer": "Publikasi statistik terbaru",
        "incorrectAnswer": "Status tahun lalu",
        "explanation": "Relevan, resmi, dan mutakhir."
      },
      {
        "en": "bab-4-level-14",
        "title": "Making a choice",
        "material": "Choose sources that are relevant, recent, and transparent.",
        "question": "What is the best population data?",
        "correctAnswer": "The latest statistical publication",
        "incorrectAnswer": "Last year's status",
        "explanation": "Relevant, official, and up to date."
      }
    ]
  },
  {
    "id": "bab-5",
    "source": "UNESCO (2018), Journalism, 'Fake News' & Disinformation, Modul 6: verifikasi sumber dan konten visual",
    "levels": [
      {
        "id": "bab-5-level-1",
        "title": "Sumber asli",
        "material": "Cari tempat informasi pertama muncul.",
        "question": "Sumber asli hasil riset?",
        "correctAnswer": "Laporan penelitinya",
        "incorrectAnswer": "Tangkapan layar grup",
        "explanation": "Di sana ada data lengkap."
      },
      {
        "en": "bab-5-level-1",
        "title": "Original source",
        "material": "Find where the information first appeared.",
        "question": "What is the original source of research results?",
        "correctAnswer": "The research report",
        "incorrectAnswer": "A group chat screenshot",
        "explanation": "The full data is there."
      },
      {
        "id": "bab-5-level-2",
        "title": "Ikuti tautan",
        "material": "Buka tautan dan pastikan isinya mendukung klaim.",
        "question": "Berita mencantumkan tautan. Lakukan?",
        "correctAnswer": "Buka dan cocokkan",
        "incorrectAnswer": "Anggap sudah benar",
        "explanation": "Tautan belum tentu mendukung."
      },
      {
        "en": "bab-5-level-2",
        "title": "Follow the link",
        "material": "Open the link and make sure its content supports the claim.",
        "question": "A news story includes a link. What should you do?",
        "correctAnswer": "Open it and check whether it matches",
        "incorrectAnswer": "Assume it is already correct",
        "explanation": "A link does not necessarily support the claim."
      },
      {
        "id": "bab-5-level-3",
        "title": "Tanggal",
        "material": "Periksa kapan pertama terbit.",
        "question": "Artikel lama dibagikan lagi.",
        "correctAnswer": "Cek tanggalnya",
        "incorrectAnswer": "Anggap baru",
        "explanation": "Waktu mengubah arti."
      },
      {
        "en": "bab-5-level-3",
        "title": "Date",
        "material": "Check when it was first published.",
        "question": "An old article is being shared again.",
        "correctAnswer": "Check its date",
        "incorrectAnswer": "Assume it is new",
        "explanation": "Time changes the meaning."
      },
      {
        "id": "bab-5-level-4",
        "title": "Kutipan utuh",
        "material": "Potongan kutipan bisa mengubah makna.",
        "question": "Video 5 detik seorang pejabat.",
        "correctAnswer": "Cari rekaman utuh",
        "incorrectAnswer": "Langsung nilai",
        "explanation": "Konteks ada di sekitarnya."
      },
      {
        "en": "bab-5-level-4",
        "title": "Full quote",
        "material": "A partial quote can change the meaning.",
        "question": "A 5-second video of an official.",
        "correctAnswer": "Look for the full recording",
        "incorrectAnswer": "Judge it immediately",
        "explanation": "The context is around it."
      },
      {
        "id": "bab-5-level-5",
        "title": "Pencarian gambar",
        "material": "Pencarian gambar terbalik menemukan unggahan lebih awal.",
        "question": "Mencari asal foto?",
        "correctAnswer": "Pencarian gambar terbalik",
        "incorrectAnswer": "Menambah kecerahan",
        "explanation": "Bisa menunjukkan pemakaian lama."
      },
      {
        "en": "bab-5-level-5",
        "title": "Image search",
        "material": "Reverse image search finds earlier posts.",
        "question": "How do you find a photo's origin?",
        "correctAnswer": "Reverse image search",
        "incorrectAnswer": "Increase brightness",
        "explanation": "It can show earlier use."
      },
      {
        "id": "bab-5-level-6",
        "title": "Lokasi",
        "material": "Cocokkan bangunan, papan nama, dan lanskap.",
        "question": "Foto diklaim di kotamu. Cek?",
        "correctAnswer": "Ciri tempat yang terlihat",
        "incorrectAnswer": "Jumlah suka",
        "explanation": "Ciri fisik bisa dibandingkan."
      },
      {
        "en": "bab-5-level-6",
        "title": "Location",
        "material": "Match buildings, signs, and landscape.",
        "question": "A photo is claimed to be from your city. What should you check?",
        "correctAnswer": "Visible features of the place",
        "incorrectAnswer": "Number of likes",
        "explanation": "Physical features can be compared."
      },
      {
        "id": "bab-5-level-7",
        "title": "Waktu dalam gambar",
        "material": "Cuaca dan bayangan bisa jadi petunjuk.",
        "question": "Foto cerah, diklaim saat badai.",
        "correctAnswer": "Ada ketidakcocokan",
        "incorrectAnswer": "Cocok",
        "explanation": "Petunjuk ini perlu ditelusuri."
      },
      {
        "en": "bab-5-level-7",
        "title": "Time in the image",
        "material": "Weather and shadows can be clues.",
        "question": "A sunny photo is claimed to be from a storm.",
        "correctAnswer": "There is a mismatch",
        "incorrectAnswer": "It matches",
        "explanation": "This clue needs to be investigated."
      },
      {
        "id": "bab-5-level-8",
        "title": "Pengunggah pertama",
        "material": "Akun yang mengunggah belum tentu pembuatnya.",
        "question": "Cara memastikan pemilik video?",
        "correctAnswer": "Tanya dan cari unggahan awal",
        "incorrectAnswer": "Anggap penyebar terbanyak",
        "explanation": "Banyak akun mengunggah ulang."
      },
      {
        "en": "bab-5-level-8",
        "title": "First uploader",
        "material": "The account that uploaded it is not necessarily the creator.",
        "question": "How can you confirm the video's owner?",
        "correctAnswer": "Ask and look for the earliest upload",
        "incorrectAnswer": "Assume the most frequent sharer is the owner",
        "explanation": "Many accounts re-upload it."
      },
      {
        "id": "bab-5-level-9",
        "title": "Data tambahan berkas",
        "material": "Metadata bisa membantu, tetapi bisa hilang atau diubah.",
        "question": "Metadata foto itu",
        "correctAnswer": "Petunjuk, bukan bukti mutlak",
        "incorrectAnswer": "Pasti akurat",
        "explanation": "Bisa dimodifikasi."
      },
      {
        "en": "bab-5-level-9",
        "title": "File metadata",
        "material": "Metadata can help, but it can be missing or altered.",
        "question": "The photo's metadata",
        "correctAnswer": "A clue, not absolute proof",
        "incorrectAnswer": "It is definitely accurate",
        "explanation": "It can be modified."
      },
      {
        "id": "bab-5-level-10",
        "title": "Arsip web",
        "material": "Arsip membantu melihat versi lama halaman.",
        "question": "Halaman sudah berubah. Cari di",
        "correctAnswer": "Arsip web",
        "incorrectAnswer": "Komentar acak",
        "explanation": "Arsip menyimpan versi lama."
      },
      {
        "en": "bab-5-level-10",
        "title": "Web archive",
        "material": "Archives help you see older versions of a page.",
        "question": "The page has changed. Look in",
        "correctAnswer": "Web archive",
        "incorrectAnswer": "Random comments",
        "explanation": "The archive stores the old version."
      },
      {
        "id": "bab-5-level-11",
        "title": "Angka ke asalnya",
        "material": "Cari tabel atau laporan asal angka.",
        "question": "\"90% warga setuju.\" Cari apa?",
        "correctAnswer": "Laporan surveinya",
        "incorrectAnswer": "Poster kampanye",
        "explanation": "Perlu tahu sampel dan pertanyaan."
      },
      {
        "en": "bab-5-level-11",
        "title": "Trace numbers to their origin",
        "material": "Look for the table or report where the number originated.",
        "question": "\"90% of residents agree.\" What should you look for?",
        "correctAnswer": "The survey report",
        "incorrectAnswer": "A campaign poster",
        "explanation": "You need to know the sample and the questions."
      },
      {
        "id": "bab-5-level-12",
        "title": "Terjemahan",
        "material": "Bandingkan terjemahan dengan teks asli.",
        "question": "Kutipan berbahasa asing terdengar ekstrem.",
        "correctAnswer": "Cek teks aslinya",
        "incorrectAnswer": "Percaya terjemahannya",
        "explanation": "Terjemahan bisa keliru."
      },
      {
        "en": "bab-5-level-12",
        "title": "Translation",
        "material": "Compare the translation with the original text.",
        "question": "A foreign-language quote sounds extreme.",
        "correctAnswer": "Check the original text",
        "incorrectAnswer": "Trust the translation",
        "explanation": "Translations can be wrong."
      },
      {
        "id": "bab-5-level-13",
        "title": "Mencatat langkah",
        "material": "Catat sumber agar orang lain bisa mengulang.",
        "question": "Hasil cek yang baik menyertakan",
        "correctAnswer": "Sumber dan langkahnya",
        "incorrectAnswer": "Kesimpulan saja",
        "explanation": "Terbuka berarti bisa diperiksa."
      },
      {
        "en": "bab-5-level-13",
        "title": "Recording the steps",
        "material": "Record the sources so others can repeat the check.",
        "question": "A good check result includes",
        "correctAnswer": "The sources and the steps",
        "incorrectAnswer": "Only the conclusion",
        "explanation": "Transparent means it can be checked."
      },
      {
        "id": "bab-5-level-14",
        "title": "Belum terverifikasi",
        "material": "Jujur bila asalnya tidak ditemukan.",
        "question": "Sumber asli tidak ketemu.",
        "correctAnswer": "Tandai belum terverifikasi",
        "incorrectAnswer": "Nyatakan benar",
        "explanation": "Ketidakpastian harus disebut."
      },
      {
        "en": "bab-5-level-14",
        "title": "Not yet verified",
        "material": "Be honest when the origin cannot be found.",
        "question": "The original source cannot be found.",
        "correctAnswer": "Mark it as not yet verified",
        "incorrectAnswer": "Declare it true",
        "explanation": "Uncertainty must be stated."
      }
    ]
  },
  {
    "en": "bab-5",
    "source": "UNESCO (2018), Journalism, 'Fake News' & Disinformation, Module 6: Source and visual content verification",
    "levels": [
      {
        "id": "bab-5-level-1",
        "title": "Sumber asli",
        "material": "Cari tempat informasi pertama muncul.",
        "question": "Sumber asli hasil riset?",
        "correctAnswer": "Laporan penelitinya",
        "incorrectAnswer": "Tangkapan layar grup",
        "explanation": "Di sana ada data lengkap."
      },
      {
        "en": "bab-5-level-1",
        "title": "Original source",
        "material": "Find where the information first appeared.",
        "question": "What is the original source of research results?",
        "correctAnswer": "The research report",
        "incorrectAnswer": "A group chat screenshot",
        "explanation": "The full data is there."
      },
      {
        "id": "bab-5-level-2",
        "title": "Ikuti tautan",
        "material": "Buka tautan dan pastikan isinya mendukung klaim.",
        "question": "Berita mencantumkan tautan. Lakukan?",
        "correctAnswer": "Buka dan cocokkan",
        "incorrectAnswer": "Anggap sudah benar",
        "explanation": "Tautan belum tentu mendukung."
      },
      {
        "en": "bab-5-level-2",
        "title": "Follow the link",
        "material": "Open the link and make sure its content supports the claim.",
        "question": "A news story includes a link. What should you do?",
        "correctAnswer": "Open it and check whether it matches",
        "incorrectAnswer": "Assume it is already correct",
        "explanation": "A link does not necessarily support the claim."
      },
      {
        "id": "bab-5-level-3",
        "title": "Tanggal",
        "material": "Periksa kapan pertama terbit.",
        "question": "Artikel lama dibagikan lagi.",
        "correctAnswer": "Cek tanggalnya",
        "incorrectAnswer": "Anggap baru",
        "explanation": "Waktu mengubah arti."
      },
      {
        "en": "bab-5-level-3",
        "title": "Date",
        "material": "Check when it was first published.",
        "question": "An old article is being shared again.",
        "correctAnswer": "Check its date",
        "incorrectAnswer": "Assume it is new",
        "explanation": "Time changes the meaning."
      },
      {
        "id": "bab-5-level-4",
        "title": "Kutipan utuh",
        "material": "Potongan kutipan bisa mengubah makna.",
        "question": "Video 5 detik seorang pejabat.",
        "correctAnswer": "Cari rekaman utuh",
        "incorrectAnswer": "Langsung nilai",
        "explanation": "Konteks ada di sekitarnya."
      },
      {
        "en": "bab-5-level-4",
        "title": "Full quote",
        "material": "A partial quote can change the meaning.",
        "question": "A 5-second video of an official.",
        "correctAnswer": "Look for the full recording",
        "incorrectAnswer": "Judge it immediately",
        "explanation": "The context is around it."
      },
      {
        "id": "bab-5-level-5",
        "title": "Pencarian gambar",
        "material": "Pencarian gambar terbalik menemukan unggahan lebih awal.",
        "question": "Mencari asal foto?",
        "correctAnswer": "Pencarian gambar terbalik",
        "incorrectAnswer": "Menambah kecerahan",
        "explanation": "Bisa menunjukkan pemakaian lama."
      },
      {
        "en": "bab-5-level-5",
        "title": "Image search",
        "material": "Reverse image search finds earlier posts.",
        "question": "How do you find a photo's origin?",
        "correctAnswer": "Reverse image search",
        "incorrectAnswer": "Increase brightness",
        "explanation": "It can show earlier use."
      },
      {
        "id": "bab-5-level-6",
        "title": "Lokasi",
        "material": "Cocokkan bangunan, papan nama, dan lanskap.",
        "question": "Foto diklaim di kotamu. Cek?",
        "correctAnswer": "Ciri tempat yang terlihat",
        "incorrectAnswer": "Jumlah suka",
        "explanation": "Ciri fisik bisa dibandingkan."
      },
      {
        "en": "bab-5-level-6",
        "title": "Location",
        "material": "Match buildings, signs, and landscape.",
        "question": "A photo is claimed to be from your city. What should you check?",
        "correctAnswer": "Visible features of the place",
        "incorrectAnswer": "Number of likes",
        "explanation": "Physical features can be compared."
      },
      {
        "id": "bab-5-level-7",
        "title": "Waktu dalam gambar",
        "material": "Cuaca dan bayangan bisa jadi petunjuk.",
        "question": "Foto cerah, diklaim saat badai.",
        "correctAnswer": "Ada ketidakcocokan",
        "incorrectAnswer": "Cocok",
        "explanation": "Petunjuk ini perlu ditelusuri."
      },
      {
        "en": "bab-5-level-7",
        "title": "Time in the image",
        "material": "Weather and shadows can be clues.",
        "question": "A sunny photo is claimed to be from a storm.",
        "correctAnswer": "There is a mismatch",
        "incorrectAnswer": "It matches",
        "explanation": "This clue needs to be investigated."
      },
      {
        "id": "bab-5-level-8",
        "title": "Pengunggah pertama",
        "material": "Akun yang mengunggah belum tentu pembuatnya.",
        "question": "Cara memastikan pemilik video?",
        "correctAnswer": "Tanya dan cari unggahan awal",
        "incorrectAnswer": "Anggap penyebar terbanyak",
        "explanation": "Banyak akun mengunggah ulang."
      },
      {
        "en": "bab-5-level-8",
        "title": "First uploader",
        "material": "The account that uploaded it is not necessarily the creator.",
        "question": "How can you confirm the video's owner?",
        "correctAnswer": "Ask and look for the earliest upload",
        "incorrectAnswer": "Assume the most frequent sharer is the owner",
        "explanation": "Many accounts re-upload it."
      },
      {
        "id": "bab-5-level-9",
        "title": "Data tambahan berkas",
        "material": "Metadata bisa membantu, tetapi bisa hilang atau diubah.",
        "question": "Metadata foto itu",
        "correctAnswer": "Petunjuk, bukan bukti mutlak",
        "incorrectAnswer": "Pasti akurat",
        "explanation": "Bisa dimodifikasi."
      },
      {
        "en": "bab-5-level-9",
        "title": "File metadata",
        "material": "Metadata can help, but it can be missing or altered.",
        "question": "The photo's metadata",
        "correctAnswer": "A clue, not absolute proof",
        "incorrectAnswer": "It is definitely accurate",
        "explanation": "It can be modified."
      },
      {
        "id": "bab-5-level-10",
        "title": "Arsip web",
        "material": "Arsip membantu melihat versi lama halaman.",
        "question": "Halaman sudah berubah. Cari di",
        "correctAnswer": "Arsip web",
        "incorrectAnswer": "Komentar acak",
        "explanation": "Arsip menyimpan versi lama."
      },
      {
        "en": "bab-5-level-10",
        "title": "Web archive",
        "material": "Archives help you see older versions of a page.",
        "question": "The page has changed. Look in",
        "correctAnswer": "Web archive",
        "incorrectAnswer": "Random comments",
        "explanation": "The archive stores the old version."
      },
      {
        "id": "bab-5-level-11",
        "title": "Angka ke asalnya",
        "material": "Cari tabel atau laporan asal angka.",
        "question": "\"90% warga setuju.\" Cari apa?",
        "correctAnswer": "Laporan surveinya",
        "incorrectAnswer": "Poster kampanye",
        "explanation": "Perlu tahu sampel dan pertanyaan."
      },
      {
        "en": "bab-5-level-11",
        "title": "Trace numbers to their origin",
        "material": "Look for the table or report where the number originated.",
        "question": "\"90% of residents agree.\" What should you look for?",
        "correctAnswer": "The survey report",
        "incorrectAnswer": "A campaign poster",
        "explanation": "You need to know the sample and the questions."
      },
      {
        "id": "bab-5-level-12",
        "title": "Terjemahan",
        "material": "Bandingkan terjemahan dengan teks asli.",
        "question": "Kutipan berbahasa asing terdengar ekstrem.",
        "correctAnswer": "Cek teks aslinya",
        "incorrectAnswer": "Percaya terjemahannya",
        "explanation": "Terjemahan bisa keliru."
      },
      {
        "en": "bab-5-level-12",
        "title": "Translation",
        "material": "Compare the translation with the original text.",
        "question": "A foreign-language quote sounds extreme.",
        "correctAnswer": "Check the original text",
        "incorrectAnswer": "Trust the translation",
        "explanation": "Translations can be wrong."
      },
      {
        "id": "bab-5-level-13",
        "title": "Mencatat langkah",
        "material": "Catat sumber agar orang lain bisa mengulang.",
        "question": "Hasil cek yang baik menyertakan",
        "correctAnswer": "Sumber dan langkahnya",
        "incorrectAnswer": "Kesimpulan saja",
        "explanation": "Terbuka berarti bisa diperiksa."
      },
      {
        "en": "bab-5-level-13",
        "title": "Recording the steps",
        "material": "Record the sources so others can repeat the check.",
        "question": "A good check result includes",
        "correctAnswer": "The sources and the steps",
        "incorrectAnswer": "Only the conclusion",
        "explanation": "Transparent means it can be checked."
      },
      {
        "id": "bab-5-level-14",
        "title": "Belum terverifikasi",
        "material": "Jujur bila asalnya tidak ditemukan.",
        "question": "Sumber asli tidak ketemu.",
        "correctAnswer": "Tandai belum terverifikasi",
        "incorrectAnswer": "Nyatakan benar",
        "explanation": "Ketidakpastian harus disebut."
      },
      {
        "en": "bab-5-level-14",
        "title": "Not yet verified",
        "material": "Be honest when the origin cannot be found.",
        "question": "The original source cannot be found.",
        "correctAnswer": "Mark it as not yet verified",
        "incorrectAnswer": "Declare it true",
        "explanation": "Uncertainty must be stated."
      }
    ]
  }
];