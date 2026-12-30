/*
 * Fungsi: mengatur bahasa, pengingat, privasi profil, dan tautan bantuan/legal.
 * Dipakai oleh: LearningApp.tsx pada view Pengaturan.
 * Data: membaca settings.language dan tiga preferensi; bahasa diubah lewat nalarI18n.setLocale, preferensi lewat nalarData.updateSettings.
 */
import { useEffect, useState } from 'react';
import { getLegalDocumentModalContent } from './LegalPage';
import { useNalarData } from '../data/useNalarData';
import { t } from '../i18n';

type SettingsPanel = 'home' | 'notifications' | 'privacy';
type PreferenceKey = 'reminder' | 'streakReminder' | 'publicProfile';
type SettingsPreferences = Pick<import('../data/types').Settings, PreferenceKey>;

// Input: pesan log, error penyimpanan, dan locale. Proses: catat error lalu tampilkan toast bila tersedia.
// Hasil: tidak mengubah preferensi; kegagalan tetap terlihat pengguna.
function reportPreferenceError(message: string, error: unknown, locale: 'id' | 'en') {
  console.error(message, error);
  if (typeof window.showToast === 'function') window.showToast(t('settings.saveError', locale));
}

// Input: jenis dokumen legal. Proses: ambil copy sesuai locale dan teruskan ke modal global.
// Hasil: modal legal terbuka; isi dokumen tidak disimpan.
function openLegalDocument(document: 'privacy' | 'terms') {
  const content = getLegalDocumentModalContent(document);
  window.openModal(content.title, content.body);
}

// Input: status, label, dan callback. Hasil: kontrol switch yang hanya memanggil callback saat ditekan.
function SettingsSwitch({
  checked,
  label,
  onChange,
}: {
  checked: boolean;
  label: string;
  onChange: () => void;
}) {
  return (
    <button
      aria-checked={checked}
      className="set-row set-row--switch"
      onClick={onChange}
      role="switch"
      type="button"
    >
      <span>{label}</span>
      <span aria-hidden="true" className="set-switch"><i /></span>
    </button>
  );
}

// Input: tidak menerima props. Proses: render panel sesuai state dan hubungkan kontrol ke data/settings global.
// Hasil: view pengaturan; efek samping: locale/preferensi tersimpan melalui layanan data dan global modal dipasang sementara.
export default function Settings() {
  const [panel, setPanel] = useState<SettingsPanel>('home');
  const [languageOpen, setLanguageOpen] = useState(false);
  const data = useNalarData();
  const locale = data.settings.language;
  const preferences: SettingsPreferences = {
    reminder: data.settings.reminder,
    streakReminder: data.settings.streakReminder,
    publicProfile: data.settings.publicProfile,
  };

  // Daftarkan pembuka modal legal untuk runtime lama dan hapus saat view dilepas.
  useEffect(() => {
    window.openLegalDocumentModal = openLegalDocument;
    return () => { delete window.openLegalDocumentModal; };
  }, []);

  // Terapkan ulang terjemahan markup legacy ketika panel atau preferensi berubah.
  useEffect(() => {
    window.applyAppLanguage?.();
  }, [panel, data.settings]);

  // Input: key preferensi yang diizinkan. Proses: toggle nilainya dan laporkan kegagalan penyimpanan.
  // Hasil: data settings berubah bila berhasil; error dicatat dan diberi toast bila gagal.
  function updatePreference(key: PreferenceKey) {
    try {
      window.nalarData.updateSettings({ [key]: !preferences[key] });
    } catch (error) {
      reportPreferenceError('Preferensi profil gagal disimpan.', error, locale);
    }
  }

  // Kembali ke profil dan reset panel agar kunjungan berikutnya dimulai dari halaman utama pengaturan.
  function closeSettings() {
    setPanel('home');
    window.navigateTo('profil');
  }

  return (
    <section className="view-section" id="view-pengaturan">
      <div aria-modal="true" className="settings-mockup-panel" role="dialog">
        <header className="settings-mockup-header">
          <h1>{panel === 'home' ? t('settings.title', locale) : panel === 'notifications' ? t('settings.notifications', locale) : t('settings.privacy', locale)}</h1>
          <button aria-label={t('settings.done', locale)} onClick={closeSettings} type="button">{t('settings.done', locale)}</button>
        </header>

        <div className="settings-content" key={panel}>
        {panel === 'home' ? (
          <>
            <h2 className="set-title">{t('settings.account', locale)}</h2>
            <div className="set-group">
              <div className="set-row set-language-select">
                <span>{t('settings.language', locale)}</span>
                <div className="set-language-picker">
                  <button
                    aria-expanded={languageOpen}
                    aria-haspopup="listbox"
                    className="set-language-button"
                    id="settings-language"
                    onClick={() => setLanguageOpen((open) => !open)}
                    type="button"
                  >
                    <span>{locale === 'en' ? t('settings.english', locale) : t('settings.indonesian', locale)}</span>
                    <i aria-hidden="true" />
                  </button>
                  {languageOpen && (
                    <div aria-label={t('settings.language', locale)} className="set-language-menu" role="listbox">
                      {(['id', 'en'] as const).map((optionLocale) => (
                        <button
                          aria-selected={locale === optionLocale}
                          className={locale === optionLocale ? 'is-selected' : ''}
                          key={optionLocale}
                          onClick={() => {
                            window.nalarI18n.setLocale(optionLocale);
                            setLanguageOpen(false);
                          }}
                          role="option"
                          type="button"
                        >
                          <span>{optionLocale === 'id' ? t('settings.indonesian', locale) : t('settings.english', locale)}</span>
                          {locale === optionLocale && <b aria-hidden="true">✓</b>}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
              <button className="set-row" onClick={() => setPanel('notifications')} type="button">
                <span>{t('settings.notifications', locale)}</span><b aria-hidden="true">›</b>
              </button>
              <button className="set-row" onClick={() => setPanel('privacy')} type="button">
                <span>{t('settings.privacy', locale)}</span><b aria-hidden="true">›</b>
              </button>
            </div>

            <h2 className="set-title">{t('settings.help', locale)}</h2>
            <div className="set-group">
              <button className="set-row" onClick={() => window.openHelpModal()} type="button">
                <span>{t('settings.helpCenter', locale)}</span><b aria-hidden="true">›</b>
              </button>
              <button className="set-row" onClick={() => window.openSettingsAbout()} type="button">
                <span>{t('settings.about', locale)}</span><b aria-hidden="true">›</b>
              </button>
              <button className="set-row" onClick={() => openLegalDocument('terms')} type="button">
                <span>{t('settings.terms', locale)}</span><b aria-hidden="true">›</b>
              </button>
              <button className="set-row" onClick={() => openLegalDocument('privacy')} type="button">
                <span>{t('settings.privacyPolicy', locale)}</span><b aria-hidden="true">›</b>
              </button>
            </div>
            <button className="set-out" data-account-logout onClick={() => window.confirmLogoutAccount()} type="button">
              {t('settings.signOut', locale)}
            </button>
          </>
        ) : (
          <>
            <div className="set-group">
              {panel === 'notifications' ? (
                <>
                  <SettingsSwitch checked={preferences.reminder} label={t('settings.learningReminder', locale)} onChange={() => updatePreference('reminder')} />
                  <SettingsSwitch checked={preferences.streakReminder} label={t('settings.streakReminder', locale)} onChange={() => updatePreference('streakReminder')} />
                </>
              ) : (
                <SettingsSwitch checked={preferences.publicProfile} label={t('settings.publicProfile', locale)} onChange={() => updatePreference('publicProfile')} />
              )}
            </div>
            <button className="set-out" onClick={() => setPanel('home')} type="button">{t('settings.back', locale)}</button>
          </>
        )}
        </div>
      </div>
    </section>
  );
}
