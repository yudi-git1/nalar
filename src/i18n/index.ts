/*
 * Fungsi: menyediakan katalog teks UI dan helper untuk bahasa Indonesia/Inggris.
 * Dipakai oleh: komponen/fitur React serta runtime legacy melalui jembatan i18n.
 * Data: membaca locale dan katalog; setLocale menulis settings.language, sedangkan updateDocumentLanguage menulis lang, judul, dan deskripsi dokumen.
 */
import type { Locale } from '../data/types';
import { LEAGUE_TIERS, LEAGUE_TRACKS } from '../data/league';
import { LANDING_ENGLISH_COPY, type LandingMessageKey } from './landing';
export { localizeContent } from './content';

const messages = {
  'settings.title': { id: 'Pengaturan', en: 'Settings' },
  'settings.done': { id: 'Selesai', en: 'Done' },
  'settings.account': { id: 'Akun', en: 'Account' },
  'audio.inAppBrowserHint': {
    id: 'Audio bermasalah. Buka di Chrome/Safari.',
    en: 'Audio failed. Open in Chrome/Safari.',
  },
  'settings.language': { id: 'Bahasa', en: 'Language' },
  'settings.indonesian': { id: 'Bahasa Indonesia', en: 'Indonesian' },
  'settings.english': { id: 'Inggris', en: 'English' },
  'settings.notifications': { id: 'Notifikasi', en: 'Notifications' },
  'settings.privacy': { id: 'Privasi', en: 'Privacy' },
  'settings.help': { id: 'Bantuan', en: 'Help' },
  'settings.helpCenter': { id: 'Pusat Bantuan', en: 'Help Center' },
  'settings.about': { id: 'Tentang NALAR', en: 'About NALAR' },
  'settings.helpTitle': { id: 'Ada yang bisa dibantu?', en: 'Can we help?' },
  'settings.helpIntro': { id: 'Butuh bantuan? Hubungi', en: 'Need help? Contact' },
  'settings.aboutDescription': {
    id: 'Platform latihan literasi informasi dan berpikir kritis.',
    en: 'A platform for practicing information literacy and critical thinking.',
  },
  'settings.version': { id: 'Versi {version}', en: 'Version {version}' },
  'common.close': { id: 'Tutup', en: 'Close' },
  'settings.terms': { id: 'Syarat dan Ketentuan', en: 'Terms of Use' },
  'settings.privacyPolicy': { id: 'Kebijakan Privasi', en: 'Privacy Policy' },
  'settings.signOut': { id: 'Keluar', en: 'Sign Out' },
  'settings.learningReminder': { id: 'Pengingat belajar', en: 'Learning reminders' },
  'settings.streakReminder': { id: 'Pengingat streak', en: 'Streak reminders' },
  'settings.publicProfile': { id: 'Tampilkan profil di Liga', en: 'Show profile in League' },
  'settings.back': { id: 'Kembali', en: 'Back' },
  'settings.saveError': {
    id: 'Pengaturan belum dapat disimpan di browser ini.',
    en: 'Settings could not be saved in this browser.',
  },
  'auth.title.login': { id: 'Log in', en: 'Log in' },
  'auth.title.register': { id: 'Create Account', en: 'Create Account' },
  'auth.title.forgot': { id: 'Forgot Password', en: 'Forgot Password' },
  'auth.heroLabel': { id: 'Tentang NALAR', en: 'About NALAR' },
  'auth.homeLabel': { id: 'NALAR, kembali ke beranda', en: 'NALAR, back to home' },
  'auth.mascotAlt': { id: 'Nala, maskot burung hantu NALAR', en: 'Nala, NALAR’s owl mascot' },
  'auth.form.loginTitle': { id: 'Selamat datang lagi', en: 'Welcome back' },
  'auth.form.loginDescription': { id: 'Masuk untuk lanjut jalur belajarmu.', en: 'Log in to continue your learning path.' },
  'auth.form.registerTitle': { id: 'Buat akun NALAR', en: 'Create your NALAR account' },
  'auth.form.registerDescription': { id: 'Mulai perjalanan belajarmu.', en: 'Start your learning journey.' },
  'auth.form.forgotTitle': { id: 'Lupa kata sandi?', en: 'Forgot your password?' },
  'auth.form.forgotDescription': { id: 'Pulihkan akses ke akun NALAR kamu.', en: 'Recover access to your NALAR account.' },
  'auth.formLabel.login': { id: 'Form masuk', en: 'Sign-in form' },
  'auth.formLabel.register': { id: 'Form pendaftaran', en: 'Sign-up form' },
  'auth.formLabel.forgot': { id: 'Form reset kata sandi', en: 'Password reset form' },
  'auth.fullName': { id: 'Nama lengkap', en: 'Full name' },
  'auth.email': { id: 'Email', en: 'Email' },
  'auth.recoveryEmail': { id: 'Email pemulihan', en: 'Recovery email' },
  'auth.emailPlaceholder': { id: 'nama@email.com', en: 'name@email.com' },
  'auth.password': { id: 'Kata sandi', en: 'Password' },
  'auth.passwordPlaceholder': { id: 'Kata sandimu', en: 'Your password' },
  'auth.passwordMinimum': { id: 'Minimal 8 karakter', en: 'At least 8 characters' },
  'auth.passwordShow': { id: 'Lihat', en: 'Show' },
  'auth.passwordHide': { id: 'Sembunyikan', en: 'Hide' },
  'auth.passwordShowAria': { id: 'Tampilkan kata sandi', en: 'Show password' },
  'auth.passwordHideAria': { id: 'Sembunyikan kata sandi', en: 'Hide password' },
  'auth.termsPrefix': { id: 'Aku setuju dengan', en: 'I agree to the' },
  'auth.termsLink': { id: 'Syarat Layanan', en: 'Terms of Service' },
  'auth.termsJoin': { id: 'dan', en: 'and' },
  'auth.privacyLink': { id: 'Kebijakan Privasi', en: 'Privacy Policy' },
  'auth.termsSuffix': { id: '.', en: '.' },
  'auth.rememberMe': { id: 'Ingat aku', en: 'Remember me' },
  'auth.forgotLink': { id: 'Lupa kata sandi?', en: 'Forgot password?' },
  'auth.resetButton': { id: 'Reset kata sandi', en: 'Reset password' },
  'auth.submitLogin': { id: 'Masuk', en: 'Log in' },
  'auth.submitRegister': { id: 'Daftar', en: 'Sign up' },
  'auth.divider': { id: 'ATAU', en: 'OR' },
  'auth.continueGoogle': { id: 'Lanjut dengan Google', en: 'Continue with Google' },
  'auth.continueFacebook': { id: 'Lanjut dengan Facebook', en: 'Continue with Facebook' },
  'auth.noAccount': { id: 'Belum punya akun?', en: 'Don’t have an account?' },
  'auth.haveAccount': { id: 'Sudah punya akun?', en: 'Already have an account?' },
  'auth.registerLink': { id: 'Daftar', en: 'Sign up' },
  'auth.loginLink': { id: 'Masuk', en: 'Log in' },
  'auth.backToLogin': { id: 'Kembali ke halaman masuk', en: 'Back to log in' },
  'auth.forgotUnavailable': {
    id: 'Reset kata sandi belum tersedia. Silakan hubungi pengelola NALAR.',
    en: 'Password reset is not available yet. Please contact the NALAR team.',
  },
  'explore.searchPlaceholder': {
    id: 'Cari topik, berita, atau fakta...',
    en: 'Search topics, news, or facts...',
  },
  'explore.all': { id: 'Semua', en: 'All' },
  'explore.readerClose': { id: 'Tutup bacaan', en: 'Close article' },
  'explore.readingProgress': { id: 'Progres membaca', en: 'Reading progress' },
  'explore.imageCredit': { id: 'Sumber gambar:', en: 'Image credit:' },
  'explore.empty': { id: 'Belum ada bacaan yang cocok.', en: 'No matching articles found.' },
  'explore.showAll': { id: 'Lihat Semua', en: 'Show All' },
  'explore.readingTime': { id: 'menit baca', en: 'min read' },
  'explore.alreadyRead': { id: 'Sudah dibaca', en: 'Read' },
  'explore.readLabel': { id: 'Baca', en: 'Read' },
  'explore.trainInLab': { id: 'Latih di Lab:', en: 'Practice in Lab:' },
  'explore.openSimulation': { id: 'Buka simulasi', en: 'Open simulation' },
  'explore.finishReading': { id: 'Selesai membaca · +10 XP', en: 'Finish reading · +10 XP' },
  'explore.readToEnd': { id: 'Baca sampai akhir', en: 'Read to the end' },
  'explore.readSaved': { id: 'Bacaan belum dapat disimpan di perangkat ini.', en: 'The article could not be saved on this device.' },
  'explore.labUnavailable': { id: 'Simulasi Lab belum dapat dibuka.', en: 'The Lab simulation could not be opened.' },
  'profile.back': { id: 'Kembali ke halaman sebelumnya', en: 'Go back to the previous page' },
  'profile.title': { id: 'Profil', en: 'Profile' },
  'profile.settings': { id: 'Pengaturan', en: 'Settings' },
  'profile.photoAlt': { id: 'Foto profil', en: 'Profile photo' },
  'profile.changePhoto': { id: 'Ganti foto profil', en: 'Change profile photo' },
  'profile.defaultName': { id: 'Pengguna NALAR', en: 'NALAR Learner' },
  'profile.emptyBio': { id: 'Belum ada bio.', en: 'No bio yet.' },
  'profile.editBio': { id: 'Edit bio', en: 'Edit Bio' },
  'profile.share': { id: 'Bagikan', en: 'Share' },
  'profile.summary': { id: 'Ringkasan', en: 'Summary' },
  'profile.daysStreak': { id: 'hari streak', en: 'day streak' },
  'profile.league': { id: 'Liga', en: 'League' },
  'profile.xpToNext': { id: 'XP lagi ke', en: 'XP to' },
  'profile.highestRank': { id: 'Rank tertinggi', en: 'Highest rank' },
  'profile.achievements': { id: 'Pencapaian', en: 'Achievements' },
  'profile.progressLabel': { id: 'Progres', en: 'Progress' },
  'profile.achieved': { id: 'tercapai', en: 'achieved' },
  'profile.locked': { id: 'terkunci', en: 'locked' },
  'profile.requirement': { id: 'Syarat:', en: 'Requirement:' },
  'profile.plusBenefit': {
    id: 'Energi Otak tanpa batas dan semua 6 mode Lab.',
    en: 'Unlimited Brain Energy and all 6 Lab modes.',
  },
  'profile.viewPlus': { id: 'Lihat NALAR Plus', en: 'Explore NALAR Plus' },
  'profile.bioLabel': { id: 'Bio', en: 'Bio' },
  'profile.bioPlaceholder': { id: 'Ceritakan sedikit tentang kamu', en: 'Tell us a little about yourself' },
  'profile.saving': { id: 'Menyimpan…', en: 'Saving…' },
  'profile.saveBio': { id: 'Simpan bio', en: 'Save bio' },
  'profile.bioSaveError': { id: 'Bio belum tersimpan. Coba lagi.', en: 'Bio was not saved. Try again.' },
  'profile.bioSaveFailure': { id: 'Bio profil gagal disimpan.', en: 'Profile bio could not be saved.' },
  'profile.avatarDialogTitle': { id: 'Ganti foto profil', en: 'Change profile photo' },
  'profile.avatarDialogDescription': { id: 'Pilih avatar yang mewakili kamu.', en: 'Choose an avatar that represents you.' },
  'profile.avatarPreview': { id: 'Pratinjau foto profil', en: 'Profile photo preview' },
  'profile.chooseAvatar': { id: 'Pilih avatar', en: 'Choose an avatar' },
  'profile.defaultAvatar': { id: 'Pilih avatar bawaan', en: 'Choose the default avatar' },
  'profile.avatarNumber': { id: 'Pilih avatar {number}', en: 'Choose avatar {number}' },
  'profile.uploadPhoto': { id: 'Unggah foto dari perangkat', en: 'Upload a photo from your device' },
  'profile.avatarCancel': { id: 'Batal', en: 'Cancel' },
  'profile.usePhoto': { id: 'Gunakan foto ini', en: 'Use this photo' },
  'nav.mainLabel': { id: 'Navigasi utama', en: 'Main navigation' },
  'nav.path': { id: 'Jalur', en: 'Path' },
  'nav.lab': { id: 'Lab', en: 'Lab' },
  'nav.explore': { id: 'Jelajah', en: 'Explore' },
  'nav.league': { id: 'Liga', en: 'League' },
  'appHeader.openProfile': { id: 'Buka Profil', en: 'Open Profile' },
  'appHeader.openStreak': { id: 'Buka kalender streak', en: 'Open streak calendar' },
  'appHeader.openStreakTitle': { id: 'Buka kalender aktivitas belajar', en: 'Open learning activity calendar' },
  'appHeader.openEnergy': { id: 'Buka Energi Otak', en: 'Open Brain Energy' },
  'appHeader.plusDescription': { id: 'Coba semua 6 mode Lab tanpa batas energi.', en: 'Try all 6 Lab modes with unlimited energy.' },
  'appHeader.explorePlus': { id: 'Jelajahi NALAR Plus', en: 'Explore NALAR Plus' },
  'app.toastLabel': { id: 'Notifikasi NALAR', en: 'NALAR notification' },
  'learningPath.chapterNumber': { id: 'Bab {number}', en: 'Chapter {number}' },
  'learningPath.chapterMapNumber': { id: 'Peta Bab {number}', en: 'Chapter {number} map' },
  'learningPath.chapterUpper': { id: 'BAB {number}', en: 'CHAPTER {number}' },
  'learningPath.chapterMap': { id: 'Peta Bab', en: 'Chapter map' },
  'learningPath.closeChapterMap': { id: 'Tutup Peta Bab', en: 'Close chapter map' },
  'learningPath.chapterLevelsCompleted': {
    id: '{count}/15 level selesai',
    en: '{count}/15 levels complete',
  },
  'learningPath.continue': { id: 'Lanjutkan', en: 'Continue' },
  'learningPath.viewChapter': { id: 'Lihat bab', en: 'View chapter' },
  'learningPath.chapterMapLabel': {
    id: 'Peta belajar Bab {number}',
    en: 'Learning map for Chapter {number}',
  },
  'learningPath.cityRouteLabel': {
    id: 'Jalur kota Bab {chapter}, {count} level',
    en: 'City route for Chapter {chapter}, {count} levels',
  },
  'learningPath.progressPercent': { id: '{percent}% selesai', en: '{percent}% complete' },
  'learningPath.bossLabel': { id: 'Boss Bab', en: 'Chapter Boss' },
  'learningPath.examLabel': { id: 'Ujian Bab', en: 'Chapter exam' },
  'learningPath.simulationLabel': { id: 'Simulasi', en: 'Simulation' },
  'learningPath.levelLabel': { id: 'Level {number}', en: 'Level {number}' },
  'learningPath.levelPosition': {
    id: 'Bab {chapter} · Level {level} dari {count}',
    en: 'Chapter {chapter} · Level {level} of {count}',
  },
  'learningPath.examPosition': {
    id: 'Bab {chapter} · Ujian',
    en: 'Chapter {chapter} · Exam',
  },
  'streak.subtitle': { id: 'Jejak aktivitas belajarmu', en: 'Your learning activity' },
  'energy.title': { id: 'Energi Otak', en: 'Brain Energy' },
  'energy.plusStatus': {
    id: 'Energi tanpa batas dengan NALAR Plus.',
    en: 'Unlimited energy with NALAR Plus.',
  },
  'energy.full': { id: 'Energi penuh.', en: 'Full energy.' },
  'energy.refillIn': { id: '+1 energi dalam {time}', en: '+1 energy in {time}' },
  'energy.unlimited': { id: 'Energi tanpa batas', en: 'Unlimited energy' },
  'energy.amount': { id: 'Energi {energy} dari {max}', en: 'Energy {energy} of {max}' },
  'energy.restoreError': { id: 'Energi belum dapat diperbarui.', en: 'Energy could not be restored.' },
  'energy.restoreUnavailable': {
    id: 'Energi belum dapat diperbarui di perangkat ini.',
    en: 'Energy could not be restored on this device.',
  },
  'energy.review': { id: 'Ulas materi, +1 energi', en: 'Review a lesson, +1 energy' },
  'energy.plusButton': { id: 'Energi ∞ dengan Plus', en: 'Unlimited energy with Plus' },
  'plus.back': { id: 'Kembali', en: 'Go back' },
  'plus.mascotAlt': {
    id: 'Nala, maskot bermahkota dan berjubah',
    en: 'Nala, a crowned mascot wearing a robe',
  },
  'plus.heroTitle': {
    id: 'Belajar tanpa menunggu energi pulih',
    en: 'Learn without waiting for your energy to recharge',
  },
  'plus.heroCopy': {
    id: 'Energi Otak jadi tidak terbatas.',
    en: 'Brain Energy never runs out.',
  },
  'plus.energyUnlimited': { id: 'Energi Otak tanpa batas', en: 'Unlimited Brain Energy' },
  'plus.energyCurrent': { id: 'Sekarang energi kamu', en: 'Your current energy' },
  'plus.choosePlan': { id: 'Pilih paket', en: 'Choose a plan' },
  'plus.planGroup': { id: 'Paket langganan', en: 'Subscription plans' },
  'plus.plan.oneMonth': { id: '1 bulan', en: '1 month' },
  'plus.plan.threeMonths': { id: '3 bulan', en: '3 months' },
  'plus.plan.twelveMonths': { id: '12 bulan', en: '12 months' },
  'plus.duration.oneMonth': { id: '1 Bulan', en: '1 Month' },
  'plus.duration.threeMonths': { id: '3 Bulan', en: '3 Months' },
  'plus.duration.twelveMonths': { id: '12 Bulan', en: '12 Months' },
  'plus.monthly': { id: '/bulan', en: '/month' },
  'plus.saving.ninePercent': { id: 'Hemat 9%', en: 'Save 9%' },
  'plus.saving.twentyEightPercent': { id: 'Hemat 28%', en: 'Save 28%' },
  'plus.activate': { id: 'Aktifkan Plus, {price}', en: 'Activate Plus, {price}' },
  'plus.active': { id: 'NALAR Plus ({duration}) Aktif', en: 'NALAR Plus ({duration}) active' },
  'plus.comparison': { id: 'Gratis atau Plus', en: 'Free vs. Plus' },
  'plus.free': { id: 'Gratis', en: 'Free' },
  'plus.features.energy': { id: 'Energi Otak', en: 'Brain Energy' },
  'plus.features.basicLab': { id: '3 mode Lab dasar', en: '3 basic Lab modes' },
  'plus.features.advancedLab': { id: '3 mode Lab lanjutan', en: '3 advanced Lab modes' },
  'plus.features.cases': { id: 'Koleksi kasus lanjutan', en: 'Advanced case collection' },
  'plus.features.explanations': { id: 'Penjelasan dan pembanding', en: 'Explanations and comparisons' },
  'plus.features.noAds': { id: 'Tanpa iklan', en: 'Ad-free' },
  'plus.features.analysis': { id: 'Analisis Nala mendalam', en: 'In-depth Nala analysis' },
  'plus.features.statistics': { id: 'Statistik dan riwayat rinci', en: 'Detailed stats and history' },
  'plus.features.profile': { id: 'Bingkai dan banner profil', en: 'Profile frames and banners' },
  'plus.tryTitle': { id: 'Coba dulu, tanpa pakai energi', en: 'Try it first, without using energy' },
  'plus.mode.evidence.title': { id: 'Uji Bukti', en: 'Test the Evidence' },
  'plus.mode.evidence.copy': { id: 'Cocokkan bukti dengan klaim', en: 'Match evidence to a claim' },
  'plus.mode.argument.title': { id: 'Susun Argumen', en: 'Build an Argument' },
  'plus.mode.argument.copy': { id: 'Rangkai alasan jadi kesimpulan', en: 'Connect reasons to a conclusion' },
  'plus.mode.case.title': { id: 'Simulasi Kasus', en: 'Case Simulation' },
  'plus.mode.case.copy': { id: 'Ambil keputusan, lihat akibatnya', en: 'Make a decision and see the outcome' },
  'plus.try': { id: 'Coba', en: 'Try' },
  'learningPath.state.complete': { id: 'Selesai', en: 'Complete' },
  'learningPath.state.startHere': { id: 'Mulai di sini', en: 'Start here' },
  'learningPath.closeNodeDetails': { id: 'Tutup detail level', en: 'Close level details' },
  'profile.unit.lesson': { id: 'pelajaran', en: 'lessons' },
  'profile.unit.exam': { id: 'ujian', en: 'exam' },
  'profile.unit.days': { id: 'hari', en: 'days' },
  'profile.unit.labModes': { id: 'mode Lab', en: 'Lab modes' },
  'profile.unit.reading': { id: 'bacaan', en: 'articles' },
  'profile.unit.xp': { id: 'XP', en: 'XP' },
  'profile.achievement.firstLesson.name': { id: 'Langkah Pertama', en: 'First Step' },
  'profile.achievement.firstLesson.requirement': { id: 'Selesaikan satu pelajaran.', en: 'Complete one lesson.' },
  'profile.achievement.tenLessons.name': { id: 'Pembelajar Tekun', en: 'Dedicated Learner' },
  'profile.achievement.tenLessons.requirement': { id: 'Selesaikan 10 pelajaran.', en: 'Complete 10 lessons.' },
  'profile.achievement.chapterOne.name': { id: 'Tamat Bab 1', en: 'Chapter 1 Complete' },
  'profile.achievement.chapterOne.requirement': { id: 'Lulus ujian Bab 1.', en: 'Pass the Chapter 1 exam.' },
  'profile.achievement.xp500.name': { id: 'Kolektor XP', en: 'XP Collector' },
  'profile.achievement.xp500.requirement': { id: 'Kumpulkan 500 XP.', en: 'Earn 500 XP.' },
  'profile.achievement.streakSeven.name': { id: 'Konsisten', en: 'Consistent' },
  'profile.achievement.streakSeven.requirement': { id: 'Belajar 7 hari berturut-turut.', en: 'Learn for 7 consecutive days.' },
  'profile.achievement.labThree.name': { id: 'Penjelajah Lab', en: 'Lab Explorer' },
  'profile.achievement.labThree.requirement': { id: 'Selesaikan 3 mode Lab.', en: 'Complete 3 Lab modes.' },
  'profile.achievement.readOne.name': { id: 'Pembaca Kritis', en: 'Critical Reader' },
  'profile.achievement.readOne.requirement': { id: 'Selesaikan satu bacaan Jelajah.', en: 'Finish one Explore article.' },
  'profile.achievement.readFive.name': { id: 'Pustakawan Kritis', en: 'Critical Librarian' },
  'profile.achievement.readFive.requirement': { id: 'Selesaikan 5 bacaan Jelajah.', en: 'Finish 5 Explore articles.' },
  'document.title': { id: 'NALAR — Think Before You Believe', en: 'NALAR — Think Before You Believe' },
  'document.description': {
    id: 'Latih literasi informasi dan berpikir kritis bersama NALAR melalui materi, latihan, dan studi kasus.',
    en: 'Build information literacy and critical-thinking skills with NALAR through lessons, practice, and case studies.',
  },
  'league.rank.pioneer': { id: 'Perintis', en: 'Pioneer' },
  'league.rank.observer': { id: 'Pengamat', en: 'Observer' },
  'league.rank.analyst': { id: 'Analis', en: 'Analyst' },
  'league.rank.researcher': { id: 'Peneliti', en: 'Researcher' },
  'league.rank.thinker': { id: 'Pemikir', en: 'Thinker' },
  'gameplay.activity.trustCheck': { id: 'Percaya atau cek?', en: 'Trust it or check it?' },
  'gameplay.activity.readMark': { id: 'Baca dan tandai', en: 'Read and mark' },
  'gameplay.activity.conversation': { id: 'Obrolan', en: 'Conversation' },
  'gameplay.activity.guess': { id: 'Tebak dulu', en: 'Make a guess' },
  'gameplay.activity.multi': { id: 'Pilih banyak', en: 'Select all that apply' },
  'gameplay.activity.connect': { id: 'Sambungkan', en: 'Match the pairs' },
  'gameplay.activity.order': { id: 'Susun urutan', en: 'Put in order' },
  'gameplay.activity.group': { id: 'Kelompokkan', en: 'Sort into groups' },
  'gameplay.activity.choice': { id: 'Pilih jawaban', en: 'Choose an answer' },
  'gameplay.exit': { id: 'Keluar dari level', en: 'Exit level' },
  'gameplay.progress': { id: 'Progres soal {current} dari {total}', en: 'Question {current} of {total}' },
  'gameplay.energy.unlimited': { id: 'tanpa batas', en: 'unlimited' },
  'gameplay.energy.amount': { id: '{current} dari {max}', en: '{current} of {max}' },
  'gameplay.energy.aria': {
    id: 'Energi Otak: {amount}. Tidak dapat dibuka selama level berlangsung.',
    en: 'Brain Energy: {amount}. Unavailable while a level is in progress.',
  },
  'gameplay.energy.title': {
    id: 'Energi Otak tidak dapat dibuka saat level berlangsung',
    en: 'Brain Energy is unavailable during a level.',
  },
  'gameplay.energy.out.title': { id: 'Energi Otak habis', en: 'Brain Energy is depleted' },
  'gameplay.energy.out.body': {
    id: 'Untuk melanjutkan level, buka NALAR Plus. Kamu juga bisa keluar dan kembali ke jalur.',
    en: 'To keep going, unlock NALAR Plus. You can also leave and return to the Learning Path.',
  },
  'gameplay.error.levelData': {
    id: 'Data level Bab 1 tidak lengkap. Muat ulang aplikasi untuk mencoba lagi.',
    en: 'Chapter 1 level data is incomplete. Reload the app and try again.',
  },
  'gameplay.error.energyNotReady': {
    id: 'Sistem Energi Otak belum siap. Muat ulang aplikasi untuk melanjutkan.',
    en: 'Brain Energy is not ready. Reload the app to continue.',
  },
  'gameplay.error.energySave': {
    id: 'Energi belum dapat disimpan di perangkat ini.',
    en: 'Energy could not be saved on this device.',
  },
  'gameplay.error.progressNotReady': {
    id: 'Penyimpanan progres belum siap. Muat ulang aplikasi sebelum menutup level.',
    en: 'Progress saving is not ready. Reload the app before closing this level.',
  },
  'gameplay.error.progressSave': { id: 'Progres level gagal disimpan.', en: 'Level progress could not be saved.' },
  'gameplay.dialog.aria': { id: 'Bab {chapter}, {title}', en: 'Chapter {chapter}, {title}' },
  'gameplay.story.open': { id: 'Lihat cerita', en: 'View story' },
  'gameplay.story.aria': { id: 'Cerita kasus Bab 1', en: 'Chapter 1 case story' },
  'gameplay.story.title': { id: 'Grup warga · air keruh', en: 'Neighborhood group · cloudy water' },
  'gameplay.story.close': { id: 'Tutup cerita', en: 'Close story' },
  'gameplay.story.return': { id: 'Kembali ke soal', en: 'Back to questions' },
  'gameplay.reading.aria': { id: 'Kartu baca', en: 'Reading card' },
  'gameplay.reading.label': { id: 'BACAAN · {source}', en: 'READING · {source}' },
  'gameplay.memory': { id: 'Ingat lagi', en: 'Recall' },
  'gameplay.group.aria': { id: 'Kelompokkan pernyataan ke {label}', en: 'Sort statements into {label}' },
  'gameplay.group.matched': { id: '{count} dipasangkan', en: '{count} matched' },
  'gameplay.result.accuracy': { id: 'Akurasi', en: 'Accuracy' },
  'gameplay.result.energy': { id: 'Energi', en: 'Energy' },
  'gameplay.result.subtitle.boss': {
    id: 'Bab 2 terbuka! Kamu berhasil menyelesaikan tantangan pertamamu.',
    en: 'Chapter 2 is unlocked! You completed your first challenge.',
  },
  'gameplay.result.subtitle.level': {
    id: 'Keren! Satu langkah lagi untuk mengasah cara berpikirmu.',
    en: 'Great work! You are one step closer to sharpening your thinking.',
  },
  'gameplay.result.title.boss': { id: 'Kasus terpecahkan!', en: 'Case solved!' },
  'gameplay.result.title.level': { id: 'Level selesai!', en: 'Level complete!' },
  'gameplay.feedback.correct': { id: 'Benar! {explanation}', en: 'Correct! {explanation}' },
  'gameplay.feedback.right': { id: 'Tepat! {explanation}', en: 'That is right! {explanation}' },
  'gameplay.feedback.orderComplete': { id: 'Urutannya tepat. {explanation}', en: 'That is the right order. {explanation}' },
  'gameplay.feedback.orderNext': { id: 'Tepat, lanjutkan urutannya.', en: 'Correct. Keep going in order.' },
  'gameplay.feedback.groupComplete': { id: 'Semua kelompok tepat. {explanation}', en: 'All the groups are correct. {explanation}' },
  'gameplay.feedback.groupNext': { id: 'Tepat, pilih pernyataan berikutnya.', en: 'Correct. Choose the next statement.' },
  'gameplay.feedback.wrong': { id: 'Belum tepat. Coba lagi.', en: 'Not quite. Try again.' },
  'gameplay.startQuestions': { id: 'Mulai soal', en: 'Start questions' },
  'gameplay.finishLevel': { id: 'Selesaikan level', en: 'Finish level' },
  'gameplay.continue': { id: 'Lanjut', en: 'Continue' },
  'gameplay.check': { id: 'Periksa', en: 'Check' },
  'gameplay.connectPrompt': { id: 'Sambungkan pasangan', en: 'Match the pairs' },
  'gameplay.orderPrompt': { id: 'Susun urutan', en: 'Arrange the order' },
  'gameplay.groupPrompt': { id: 'Kelompokkan semua', en: 'Sort all items' },
  'gameplay.returnPath': { id: 'Kembali ke jalur', en: 'Back to the Learning Path' },
  'gameplay.energy.continue': { id: 'Lanjutkan', en: 'Continue' },
  'gameplay.energy.leave': { id: 'Keluar level', en: 'Exit level' },
  'learningPath.state.simulationUnavailable': { id: 'Konten simulasi belum tersedia', en: 'Simulation content is not available yet' },
  'learningPath.state.simulationSlot': { id: 'Slot simulasi; materi pelajaran belum tersedia.', en: 'This is a simulation slot. Lesson content is not available yet.' },
  'learningPath.state.challengeUnavailable': { id: 'Tantangan ini belum memiliki materi pelajaran aktif.', en: 'This challenge does not have any active lesson content yet.' },
  'learningPath.state.locked': { id: 'Terkunci', en: 'Locked' },
  'learningPath.state.unavailable': { id: 'Belum tersedia', en: 'Not available yet' },
  'learningPath.state.replay': { id: 'Ulangi', en: 'Replay' },
  'learningPath.state.start': { id: 'Mulai', en: 'Start' },
  'onboarding.title': { id: 'Start Learning', en: 'Start Learning' },
  'onboarding.step.welcome': { id: 'Selamat Datang', en: 'Welcome' },
  'onboarding.step.goal': { id: 'Pertanyaan', en: 'Your Goal' },
  'onboarding.step.interests': { id: 'Minat', en: 'Interests' },
  'onboarding.step.summary': { id: 'Selesai', en: 'Summary' },
  'onboarding.progressLabel': { id: 'Progres pengenalan', en: 'Onboarding progress' },
  'onboarding.progressValue': { id: 'Langkah {step} dari 4: {label}', en: 'Step {step} of 4: {label}' },
  'onboarding.welcomeTitle': { id: 'Selamat Datang', en: 'Welcome' },
  'onboarding.welcomeDescription': {
    id: 'Belajar menilai informasi, menguji bukti, dan menyusun alasan.',
    en: 'Learn to assess information, examine evidence, and build sound reasoning.',
  },
  'onboarding.start': { id: 'Mulai', en: 'Get started' },
  'onboarding.goalHeading': { id: 'Apa yang ingin kamu capai?', en: 'What would you like to achieve?' },
  'onboarding.chooseOne': { id: 'Pilih satu.', en: 'Choose one.' },
  'onboarding.interestsHeading': { id: 'Topik apa yang kamu sukai?', en: 'Which topics interest you?' },
  'onboarding.chooseMultiple': { id: 'Pilih satu atau lebih.', en: 'Choose one or more.' },
  'onboarding.continue': { id: 'Lanjut', en: 'Continue' },
  'onboarding.notSelected': { id: 'Belum dipilih', en: 'Not selected' },
  'onboarding.summaryHeading': { id: 'Siap mulai belajar?', en: 'Ready to start learning?' },
  'onboarding.summary': {
    id: 'Fokus: {goal} · {topics}. Bisa kamu ubah kapan saja.',
    en: 'Focus: {goal} · {topics}. You can change these anytime.',
  },
  'onboarding.finish': { id: 'Mulai Belajar', en: 'Start Learning' },
  'onboarding.goalRequired': { id: 'Pilih satu tujuan belajar untuk melanjutkan.', en: 'Choose a learning goal to continue.' },
  'onboarding.interestRequired': { id: 'Pilih setidaknya satu minat belajar untuk melanjutkan.', en: 'Choose at least one interest to continue.' },
  'onboarding.saveError': {
    id: 'Pilihan belum dapat disimpan. Periksa penyimpanan browser, lalu coba lagi.',
    en: 'Your choices could not be saved. Check your browser storage and try again.',
  },
  'onboarding.goal.critical.name': { id: 'Meningkatkan berpikir kritis', en: 'Improve critical thinking' },
  'onboarding.goal.critical.description': { id: 'Lebih mudah menganalisis informasi dan membuat keputusan.', en: 'Analyze information and make decisions more confidently.' },
  'onboarding.goal.insight.name': { id: 'Menambah wawasan & pengetahuan', en: 'Broaden my knowledge' },
  'onboarding.goal.insight.description': { id: 'Memahami berbagai topik dengan lebih mendalam.', en: 'Understand a wide range of topics in greater depth.' },
  'onboarding.goal.literacy.name': { id: 'Melatih literasi informasi', en: 'Build information literacy' },
  'onboarding.goal.literacy.description': { id: 'Membedakan fakta, opini, dan informasi yang menyesatkan.', en: 'Distinguish facts, opinions, and misleading information.' },
  'onboarding.goal.academic.name': { id: 'Meningkatkan keterampilan akademik', en: 'Strengthen academic skills' },
  'onboarding.goal.academic.description': { id: 'Mendukung tugas, riset, dan pembelajaran di sekolah/kuliah.', en: 'Support schoolwork, research, and learning.' },
  'onboarding.goal.perspectives.name': { id: 'Menjelajahi perspektif baru', en: 'Explore new perspectives' },
  'onboarding.goal.perspectives.description': { id: 'Melihat suatu isu dari berbagai sudut pandang.', en: 'Consider issues from different points of view.' },
  'onboarding.goal.other.name': { id: 'Lainnya', en: 'Something else' },
  'onboarding.goal.other.description': { id: 'Sesuai dengan kebutuhan saya sendiri.', en: 'I have a different learning goal.' },
  'onboarding.topic.critical.name': { id: 'Berpikir Kritis', en: 'Critical Thinking' },
  'onboarding.topic.critical.description': { id: 'Melatih analisis, logika, dan evaluasi informasi.', en: 'Practice analysis, logic, and information evaluation.' },
  'onboarding.topic.literacy.name': { id: 'Literasi Informasi', en: 'Information Literacy' },
  'onboarding.topic.literacy.description': { id: 'Mencari, menilai, dan menggunakan informasi dengan bijak.', en: 'Find, evaluate, and use information responsibly.' },
  'onboarding.topic.science.name': { id: 'Sains & Teknologi', en: 'Science & Technology' },
  'onboarding.topic.science.description': { id: 'Memahami perkembangan teknologi dan dampaknya bagi masyarakat.', en: 'Understand technological developments and their impact on society.' },
  'onboarding.topic.social.name': { id: 'Sosial & Budaya', en: 'Society & Culture' },
  'onboarding.topic.social.description': { id: 'Mengenal isu sosial, keberagaman, dan dinamika masyarakat.', en: 'Explore social issues, diversity, and how societies change.' },
  'onboarding.topic.environment.name': { id: 'Lingkungan', en: 'Environment' },
  'onboarding.topic.environment.description': { id: 'Memahami isu lingkungan dan keberlanjutan.', en: 'Learn about environmental issues and sustainability.' },
  'onboarding.topic.economics.name': { id: 'Ekonomi & Keuangan', en: 'Economics & Finance' },
  'onboarding.topic.economics.description': { id: 'Mengenal dasar ekonomi, keuangan, dan pengambilan keputusan.', en: 'Learn the basics of economics, finance, and decision-making.' },
  'onboarding.topic.arts.name': { id: 'Seni & Kreativitas', en: 'Arts & Creativity' },
  'onboarding.topic.arts.description': { id: 'Mengembangkan imajinasi dan ekspresi diri.', en: 'Develop imagination and self-expression.' },
  'onboarding.topic.health.name': { id: 'Kesehatan & Gaya Hidup', en: 'Health & Lifestyle' },
  'onboarding.topic.health.description': { id: 'Menjaga kesehatan fisik, mental, dan keseimbangan hidup.', en: 'Explore physical and mental health and a balanced lifestyle.' },
  'onboarding.topic.other.name': { id: 'Lainnya', en: 'Other topics' },
  'onboarding.topic.other.description': { id: 'Topik lain yang ingin kamu pelajari.', en: 'Other subjects you would like to learn about.' },
  'onboarding.mascotAlt': { id: 'Nala, maskot burung hantu NALAR', en: 'Nala, NALAR’s owl mascot' },
  'lab.start': { id: 'Mulai', en: 'Start' },
  'lab.continue': { id: 'Lanjut', en: 'Continue' },
  'lab.checkChoices': { id: 'Periksa pilihan', en: 'Check your choices' },
  'lab.fixAnswer': { id: 'Perbaiki jawaban', en: 'Review your answer' },
  'lab.arrangementHint': { id: 'Pilih satu kartu yang paling sesuai untuk tiap tingkat.', en: 'Choose the best card for each level.' },
  'lab.chooseCard': { id: 'Pilih kartu', en: 'Choose a card' },
  'lab.fixArrangement': { id: 'Perbaiki susunan', en: 'Adjust the order' },
  'lab.retry': { id: 'Coba lagi', en: 'Try again' },
  'lab.selectEvidenceCount': { id: 'Pilih {count} petunjuk.', en: 'Select {count} clues.' },
  'lab.checkAnswers': { id: 'Periksa jawaban', en: 'Check answers' },
  'lab.categoryFor': { id: 'Kategori untuk {item}', en: 'Category for {item}' },
  'lab.correctAnswer': { id: 'Jawaban yang sesuai: {answer}.', en: 'Best answer: {answer}.' },
  'lab.correctEvidence': { id: 'Pilihanmu paling layak diperiksa.', en: 'Your selections are the strongest leads to investigate.' },
  'lab.incorrectEvidence': { id: 'Ada petunjuk yang belum cukup kuat. Periksa kembali sumber dan konteksnya.', en: 'Some clues are not strong enough yet. Recheck the sources and context.' },
  'lab.correctClassification': { id: 'Tepat. Tiap temuan sudah ditempatkan pada kategori yang sesuai.', en: 'Correct. Each finding is in the appropriate category.' },
  'lab.incorrectClassification': { id: 'Periksa kembali kalimat dan kategori yang kamu pilih.', en: 'Review the statements and categories you selected.' },
  'lab.correctArrangement': { id: 'Tingkat tersusun.', en: 'The levels are in order.' },
  'lab.checkCardPosition': { id: 'Periksa posisi kartu ini.', en: 'Check this card’s position.' },
  'lab.checkArrangement': { id: 'Periksa susunan', en: 'Check arrangement' },
  'lab.correctArgument': { id: 'Argumen tersusun dari alasan, bukti, hubungan, lalu kesimpulan.', en: 'The argument is arranged as reason, evidence, connection, then conclusion.' },
  'lab.incorrectArgument': { id: 'Susun kembali alasan dan bukti sebelum menempatkan kesimpulan.', en: 'Rearrange the reasons and evidence before placing the conclusion.' },
  'lab.cardFor': { id: 'Kartu untuk {slot}', en: 'Card for {slot}' },
  'lab.closeGameplay': { id: 'Tutup gameplay', en: 'Close gameplay' },
  'lab.stepProgress': { id: 'Langkah {current} dari {total}', en: 'Step {current} of {total}' },
  'lab.energyLabel': { id: 'Energi {energy}', en: 'Energy {energy}' },
  'lab.firstTryCorrect': { id: 'Benar pertama', en: 'Correct on first try' },
  'lab.steps': { id: 'Langkah', en: 'Steps' },
  'lab.energyRemaining': { id: 'Energi tersisa', en: 'Energy remaining' },
  'lab.finish': { id: 'Selesai', en: 'Finish' },
  'lab.previous': { id: 'Sebelumnya', en: 'Previous' },
  'lab.startPlaying': { id: 'Mulai bermain', en: 'Start playing' },
  'lab.materialSuffix': { id: 'Materi', en: 'Material' },
  'lab.materialUnavailable': { id: 'Materi untuk mode ini tidak dapat dimuat.', en: 'Material for this mode could not be loaded.' },
  'lab.trainingMode': { id: 'Pilih Mode Latihan', en: 'Choose a practice mode' },
  'lab.free': { id: 'GRATIS', en: 'FREE' },
  'lab.plus': { id: 'PLUS', en: 'PLUS' },
  'lab.lockedPlus': { id: 'TERKUNCI · PLUS', en: 'LOCKED · PLUS' },
  'lab.plusModeTitle': { id: 'Mode NALAR Plus', en: 'NALAR Plus Mode' },
  'lab.plusLockedSuffix': {
    id: 'terkunci untuk pengguna gratis.',
    en: 'is locked for free users.',
  },
  'lab.plusUnlock': {
    id: 'Aktifkan NALAR Plus untuk membuka mode ini.',
    en: 'Activate NALAR Plus to unlock this mode.',
  },
  'lab.maybeLater': { id: 'Nanti saja', en: 'Maybe later' },
  'lab.viewPlus': { id: 'Lihat NALAR Plus', en: 'View NALAR Plus' },
  'lab.gameplayLabel': { id: 'Gameplay', en: 'Gameplay' },
  'lab.trainingComplete': { id: 'Latihan selesai!', en: 'Practice complete!' },
  'lab.trainingCompleteDetail': {
    id: 'Keren! Kamu berhasil menyelesaikan {mode}.',
    en: 'Great work! You completed {mode}.',
  },
} as const satisfies Record<string, Record<Locale, string>>;

export type TranslationKey = keyof typeof messages;

export type TranslationParams = Readonly<Record<string, string | number | Date>>;
const leagueTrackTranslationKeys = {
  perintis: 'league.rank.pioneer',
  pengamat: 'league.rank.observer',
  analis: 'league.rank.analyst',
  peneliti: 'league.rank.researcher',
  pemikir: 'league.rank.thinker',
} as const satisfies Record<(typeof LEAGUE_TRACKS)[number]['id'], TranslationKey>;

// Input: tidak ada. Proses: baca locale dari snapshot bila layanan tersedia.
// Hasil: locale aktif atau Indonesia sebagai fallback di luar aplikasi; tidak menulis data.
function getCurrentLocale(): Locale {
  if (typeof window !== 'undefined' && window.nalarData) {
    return window.nalarData.getSnapshot().settings.language;
  }
  return 'id';
}

// Input: nilai parameter dan locale. Proses: format tanggal/angka sesuai locale.
// Hasil: string siap disisipkan ke pesan; tidak mengubah nilai sumber.
function formatParameter(value: string | number | Date, locale: Locale): string {
  if (value instanceof Date) {
    return new Intl.DateTimeFormat(locale === 'en' ? 'en-US' : 'id-ID').format(value);
  }
  if (typeof value === 'number') {
    return new Intl.NumberFormat(locale === 'en' ? 'en-US' : 'id-ID').format(value);
  }
  return value;
}

// Input: template, parameter, dan locale. Proses: pilih bentuk jamak lalu ganti placeholder.
// Hasil: teks terisi; parameter yang wajib tetapi tidak tersedia menghasilkan error.
function interpolate(template: string, params: TranslationParams, locale: Locale): string {
  const withPlurals = template.replace(
    /\{(\w+),\s*plural,\s*one\{([^{}]*)\}\s*other\{([^{}]*)\}\}/g,
    (_match, name: string, one: string, other: string) => {
      const count = params[name];
      if (typeof count !== 'number') throw new Error(`Missing numeric plural parameter "${name}".`);
      const category = new Intl.PluralRules(locale === 'en' ? 'en-US' : 'id-ID').select(count);
      return (category === 'one' ? one : other).replace(/#/g, formatParameter(count, locale));
    },
  );
  return withPlurals.replace(/\{(\w+)\}/g, (_match, name: string) => {
    const value = params[name];
    if (value === undefined) throw new Error(`Missing translation parameter "${name}".`);
    return formatParameter(value, locale);
  });
}

// Input: key dan locale atau parameter opsional. Proses: ambil pesan katalog dan interpolasikan.
// Hasil: teks pada locale yang diminta; key yang tidak ada menghasilkan error.
export function t(
  key: TranslationKey,
  localeOrParams?: Locale | TranslationParams,
  suppliedParams: TranslationParams = {},
): string {
  const locale = typeof localeOrParams === 'string' ? localeOrParams : getCurrentLocale();
  const params = typeof localeOrParams === 'string' ? suppliedParams : localeOrParams ?? {};
  const message = messages[key];
  if (!message) throw new Error(`Missing translation key "${key}".`);
  return interpolate(message[locale], params, locale);
}

// Input: ID track liga dan locale. Proses: cari key terjemahan track lalu gunakan t.
// Hasil: nama track terlokalisasi; tidak menulis progres liga.
export function translateLeagueTrackName(
  trackId: (typeof LEAGUE_TRACKS)[number]['id'],
  locale: Locale,
): string {
  return t(leagueTrackTranslationKeys[trackId], locale);
}

// Input: indeks rank dan locale. Proses: batasi indeks ke rentang track/tier yang tersedia.
// Hasil: gabungan nama track dan tier; tidak mengubah rank pengguna.
export function translateLeagueRankName(index: number, locale: Locale): string {
  const boundedIndex = Math.max(0, Math.min(24, Math.floor(index)));
  const track = LEAGUE_TRACKS[Math.floor(boundedIndex / LEAGUE_TIERS.length)];
  const tier = LEAGUE_TIERS[boundedIndex % LEAGUE_TIERS.length];
  return `${translateLeagueTrackName(track.id, locale)} ${tier}`;
}

// Input: key landing, teks fallback, dan locale. Proses: gunakan katalog Inggris atau fallback ID.
// Hasil: teks untuk elemen landing; tidak mengubah bahasa tersimpan.
export function translateLanding(key: string, fallback: string, locale: Locale): string {
  if (locale === 'id') return fallback;
  return LANDING_ENGLISH_COPY[key as LandingMessageKey] ?? fallback;
}

// Input: locale pilihan pengguna. Proses: simpan hanya jika berubah, lalu sinkronkan metadata dokumen.
// Hasil: tidak mengembalikan nilai; efek samping: memperbarui settings.language dan elemen dokumen.
export function setLocale(locale: Locale): void {
  if (window.nalarData.getSnapshot().settings.language !== locale) {
    window.nalarData.updateSettings({ language: locale });
  }
  updateDocumentLanguage(locale);
}

// Input: locale atau locale aktif. Proses: set lang, judul brand, dan deskripsi meta.
// Hasil: metadata dokumen sesuai locale; tidak mengubah isi halaman.
export function updateDocumentLanguage(locale = getCurrentLocale()): void {
  document.documentElement.lang = locale;
  document.title = t('document.title', locale);
  const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
  if (description) description.content = t('document.description', locale);
}
