import type { Locale } from '../data/types';
import { LANDING_ENGLISH_COPY, type LandingMessageKey } from './landing';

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
} as const satisfies Record<string, Record<Locale, string>>;

export type TranslationKey = keyof typeof messages;

export function t(key: TranslationKey, locale: Locale): string {
  return messages[key][locale];
}

export function translateLanding(key: string, fallback: string, locale: Locale): string {
  if (locale === 'id') return fallback;
  return LANDING_ENGLISH_COPY[key as LandingMessageKey] ?? fallback;
}

export function setLocale(locale: Locale): void {
  if (window.nalarData.getSnapshot().settings.language === locale) return;
  window.nalarData.updateSettings({ language: locale });
}
