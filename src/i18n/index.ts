import type { Locale } from '../data/types';
import { LANDING_ENGLISH_COPY, type LandingMessageKey } from './landing';
import { translateLegacyText } from './legacy';

// ===== NALAR · i18n — Teks halaman Pengaturan =====
const messages = {
  'settings.title': { id: 'Pengaturan', en: 'Settings' },
  'settings.done': { id: 'Selesai', en: 'Done' },
  'settings.account': { id: 'Akun', en: 'Account' },
  'settings.language': { id: 'Bahasa', en: 'Language' },
  'settings.indonesian': { id: 'Bahasa Indonesia', en: 'Indonesian' },
  'settings.english': { id: 'Inggris', en: 'English' },
  'settings.notifications': { id: 'Notifikasi', en: 'Notifications' },
  'settings.privacy': { id: 'Privasi', en: 'Privacy' },
  'settings.help': { id: 'Bantuan', en: 'Help' },
  'settings.helpCenter': { id: 'Pusat Bantuan', en: 'Help Center' },
  'settings.about': { id: 'Tentang NALAR', en: 'About NALAR' },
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
  'profile.emptyBio': { id: 'Belum ada bio.', en: 'No bio yet.' },
  'profile.editBio': { id: 'Edit bio', en: 'Edit bio' },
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
} as const satisfies Record<string, Record<Locale, string>>;

export type TranslationKey = keyof typeof messages;

export function t(key: TranslationKey, locale: Locale): string {
  return messages[key][locale];
}

export function translateLanding(key: string, fallback: string, locale: Locale): string {
  if (locale === 'id') return fallback;
  return LANDING_ENGLISH_COPY[key as LandingMessageKey] ?? fallback;
}

export { translateLegacyText };

export function setLocale(locale: Locale): void {
  if (window.nalarData.getSnapshot().settings.language === locale) return;
  window.nalarData.updateSettings({ language: locale });
}
