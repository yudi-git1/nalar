import { useEffect, useState } from 'react';
import { getLegalDocumentModalContent } from './LegalPage';
import { useNalarData } from '../data/useNalarData';

type SettingsPanel = 'home' | 'notifications' | 'privacy';
type PreferenceKey = 'reminder' | 'streakReminder' | 'publicProfile';
type SettingsPreferences = Pick<import('../data/types').Settings, PreferenceKey>;

function reportPreferenceError(message: string, error: unknown) {
  console.error(message, error);
  if (typeof window.showToast === 'function') window.showToast('Pengaturan belum dapat disimpan di browser ini.');
}

function openLegalDocument(document: 'privacy' | 'terms') {
  const content = getLegalDocumentModalContent(document);
  window.openModal(content.title, content.body);
}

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

export default function Settings() {
  const [panel, setPanel] = useState<SettingsPanel>('home');
  const data = useNalarData();
  const preferences: SettingsPreferences = {
    reminder: data.settings.reminder,
    streakReminder: data.settings.streakReminder,
    publicProfile: data.settings.publicProfile,
  };

  useEffect(() => {
    window.openLegalDocumentModal = openLegalDocument;
    return () => { delete window.openLegalDocumentModal; };
  }, []);

  useEffect(() => {
    window.applyAppLanguage?.();
  }, [panel, data.settings]);

  function updatePreference(key: PreferenceKey) {
    try {
      window.nalarData.updateSettings({ [key]: !preferences[key] });
    } catch (error) {
      reportPreferenceError('Preferensi profil gagal disimpan.', error);
    }
  }

  function closeSettings() {
    setPanel('home');
    window.navigateTo('profil');
  }

  return (
    <section className="view-section" id="view-pengaturan">
      <div aria-modal="true" className="settings-mockup-panel" role="dialog">
        <header className="settings-mockup-header">
          <h1>{panel === 'home' ? 'Pengaturan' : panel === 'notifications' ? 'Notifikasi' : 'Privasi'}</h1>
          <button aria-label="Selesai" onClick={closeSettings} type="button">Selesai</button>
        </header>

        <div className="settings-content" key={panel}>
        {panel === 'home' ? (
          <>
            <h2 className="set-title">Akun</h2>
            <div className="set-group">
              <button className="set-row" onClick={() => setPanel('notifications')} type="button">
                <span>Notifikasi</span><b aria-hidden="true">›</b>
              </button>
              <button className="set-row" onClick={() => setPanel('privacy')} type="button">
                <span>Privasi</span><b aria-hidden="true">›</b>
              </button>
            </div>

            <h2 className="set-title">Bantuan</h2>
            <div className="set-group">
              <button className="set-row" onClick={() => window.openHelpModal()} type="button">
                <span>Pusat Bantuan</span><b aria-hidden="true">›</b>
              </button>
              <button className="set-row" onClick={() => window.openSettingsAbout()} type="button">
                <span>Tentang NALAR</span><b aria-hidden="true">›</b>
              </button>
              <button className="set-row" onClick={() => openLegalDocument('terms')} type="button">
                <span>Syarat dan Ketentuan</span><b aria-hidden="true">›</b>
              </button>
              <button className="set-row" onClick={() => openLegalDocument('privacy')} type="button">
                <span>Kebijakan Privasi</span><b aria-hidden="true">›</b>
              </button>
            </div>
            <button className="set-out" data-account-logout onClick={() => window.confirmLogoutAccount()} type="button">
              Keluar
            </button>
          </>
        ) : (
          <>
            <div className="set-group">
              {panel === 'notifications' ? (
                <>
                  <SettingsSwitch checked={preferences.reminder} label="Pengingat belajar" onChange={() => updatePreference('reminder')} />
                  <SettingsSwitch checked={preferences.streakReminder} label="Pengingat streak" onChange={() => updatePreference('streakReminder')} />
                </>
              ) : (
                <SettingsSwitch checked={preferences.publicProfile} label="Tampilkan profil di Liga" onChange={() => updatePreference('publicProfile')} />
              )}
            </div>
            <button className="set-out" onClick={() => setPanel('home')} type="button">Kembali</button>
          </>
        )}
        </div>
      </div>
    </section>
  );
}
