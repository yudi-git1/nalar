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
