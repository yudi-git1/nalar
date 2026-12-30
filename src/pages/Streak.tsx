/*
 * Fungsi: menyediakan view ringkasan streak dari markup legacy dengan subtitle sesuai locale.
 * Dipakai oleh: LearningApp.tsx pada view Learning Streak.
 * Data: membaca settings.language; tidak menulis progres streak, dan menyerahkan markup ke LegacyElement.
 */
import markup from '../legacy/views/Streak.html?raw';
import LegacyElement from '../components/LegacyElement';
import { useNalarData } from '../data/useNalarData';
import { t } from '../i18n';

// Input: tidak menerima props. Proses: terjemahkan satu subtitle pada markup tetap lalu render sebagai section.
// Hasil: view streak terpasang; progres dan kalender tetap dikelola runtime legacy.
export default function Streak() {
  const locale = useNalarData().settings.language;
  const localizedMarkup = markup.replace('Jejak aktivitas belajarmu', t('streak.subtitle', locale));
  return <LegacyElement tag="section" attributes={{"id": "view-streak", "className": "view-section"}} html={localizedMarkup} />;
}
