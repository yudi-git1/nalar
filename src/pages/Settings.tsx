type SettingsIconName = 'back' | 'globe' | 'bell' | 'volume' | 'book' | 'shield' | 'file' | 'info' | 'logout' | 'chevron';

function SettingsIcon({ name, size = 22 }: { name: SettingsIconName; size?: number }) {
  const paths: Record<SettingsIconName, string> = {
    back: 'M15 6l-6 6 6 6',
    globe: 'M12 3a9 9 0 1 0 .1 0M3 12h18M12 3c-5 5-5 13 0 18 5-5 5-13 0-18',
    bell: 'M6 16V10a6 6 0 0 1 12 0v6l2 2H4zM10 21h4',
    volume: 'M4 10v4h4l5 4V6l-5 4zM17 9c2 2 2 4 0 6',
    book: 'M4 5h6a3 3 0 0 1 3 3v11a2 2 0 0 0-2-2H4zM20 5h-6a3 3 0 0 0-3 3v11a2 2 0 0 1 2-2h7z',
    shield: 'M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z',
    file: 'M6 3h8l4 4v14H6zM14 3v4h4',
    info: 'M12 21a9 9 0 1 0 .1 0M12 11v5M12 8v.01',
    logout: 'M9 21H5V3h4M16 17l5-5-5-5M21 12H9',
    chevron: 'M9 6l6 6-6 6',
  };

  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width={size} height={size}>
      <path d={paths[name]} />
    </svg>
  );
}

export default function Settings() {
  return (
    <section className="view-section" id="view-pengaturan">
      <div className="settings-page">
        <header className="settings-header">
          <button aria-label="Kembali ke Profil" onClick={() => window.navigateTo('profil')} type="button">
            <SettingsIcon name="back" size={24} />
          </button>
          <h1>Pengaturan</h1>
        </header>

        <h2>Preferensi</h2>
        <section className="settings-list">
          <button className="settings-row" onClick={() => window.openLanguage()} type="button">
            <span className="settings-row__icon"><SettingsIcon name="globe" /></span>
            <span className="settings-row__copy"><strong>Bahasa</strong><small>Label antarmuka tersedia dalam Bahasa Inggris; materi belajar tetap Bahasa Indonesia.</small></span>
            <span className="settings-row__value"><b id="settingLanguageLabel">Bahasa Indonesia</b><SettingsIcon name="chevron" /></span>
          </button>
          <select aria-label="Bahasa aplikasi" className="settings-hidden" id="settingLanguage" onChange={() => window.saveSettings?.()}><option value="id">Bahasa Indonesia</option><option value="en">English</option></select>
          <div className="settings-row">
            <span className="settings-row__icon"><SettingsIcon name="bell" /></span>
            <span className="settings-row__copy"><strong>Notifikasi</strong><small>Tampilkan pemberitahuan progres.</small></span>
            <button aria-label="Notifikasi aktivitas belajar" aria-pressed="true" className="settings-switch" id="settingNotifications" onClick={() => window.toggleAppSetting('notifications')} type="button" />
          </div>
          <div className="settings-row">
            <span className="settings-row__icon"><SettingsIcon name="volume" /></span>
            <span className="settings-row__copy"><strong>Audio &amp; Suara</strong><small>Bunyi saat jawaban benar atau salah.</small></span>
            <button aria-label="Efek suara" aria-pressed="false" className="settings-switch" id="settingAudio" onClick={() => window.toggleAppSetting('audio')} type="button" />
          </div>
        </section>

        <h2>Pembelajaran</h2>
        <section className="settings-list">
          <div className="settings-row settings-row--learning">
            <span className="settings-row__icon"><SettingsIcon name="book" /></span>
            <span className="settings-row__copy"><strong>Mode Belajar</strong><small id="learnDesc">Petunjuk ditampilkan sebelum menjawab.</small></span>
            <div className="settings-segment" role="group" aria-label="Mode belajar">
              <button aria-pressed="true" data-learning-mode="guided" onClick={() => window.setLearningMode('guided')} type="button">Terpandu</button>
              <button aria-pressed="false" data-learning-mode="independent" onClick={() => window.setLearningMode('independent')} type="button">Mandiri</button>
            </div>
            <select aria-label="Mode belajar" className="settings-hidden" id="settingLearningMode" onChange={() => window.saveSettings?.()}><option value="guided">Terpandu</option><option value="independent">Mandiri</option></select>
          </div>
        </section>

        <h2>Akun dan info</h2>
        <section className="settings-list">
          <button className="settings-row" onClick={() => window.openAccountSettings()} type="button">
            <span className="settings-row__icon"><SettingsIcon name="shield" /></span><span className="settings-row__copy"><strong>Keamanan Akun</strong><small id="accountSecurityDescription">Akun dan perlindungan data</small></span><span className="settings-row__chevron"><SettingsIcon name="chevron" /></span>
          </button>
          <button className="settings-row" onClick={() => window.openDoc('privacy')} type="button">
            <span className="settings-row__icon"><SettingsIcon name="file" /></span><span className="settings-row__copy"><strong>Kebijakan Privasi</strong><small>Data apa yang dipakai NALAR</small></span><span className="settings-row__chevron"><SettingsIcon name="chevron" /></span>
          </button>
          <button className="settings-row" onClick={() => window.openDoc('terms')} type="button">
            <span className="settings-row__icon"><SettingsIcon name="file" /></span><span className="settings-row__copy"><strong>Syarat &amp; Ketentuan</strong><small>Aturan pemakaian NALAR</small></span><span className="settings-row__chevron"><SettingsIcon name="chevron" /></span>
          </button>
          <button className="settings-row" onClick={() => window.openSettingsAbout()} type="button">
            <span className="settings-row__icon"><SettingsIcon name="info" /></span><span className="settings-row__copy"><strong>Tentang NALAR</strong><small>Versi dan informasi aplikasi</small></span><span className="settings-row__chevron"><SettingsIcon name="chevron" /></span>
          </button>
        </section>

        <section className="settings-list settings-list--logout">
          <button className="settings-row" data-account-logout onClick={() => window.confirmLogoutAccount()} type="button">
            <span className="settings-row__icon"><SettingsIcon name="logout" /></span><span className="settings-row__copy"><strong>Keluar dari Akun</strong><small>Keluar dari akun ini</small></span>
          </button>
        </section>
      </div>
    </section>
  );
}
