import { getCurrentStreak } from '../data/storage';
import { useNalarData } from '../data/useNalarData';
import { t } from '../i18n';

export default function AppHeader() {
  const data = useNalarData();
  const locale = data.settings.language;
  const displayName = data.profile.displayName === 'Pengguna NALAR'
    ? t('profile.defaultName', locale)
    : data.profile.displayName || t('profile.defaultName', locale);
  const currentStreak = getCurrentStreak(data.streak.activityDates);
  return (
    <header id="topStatusBar" className="nalar-app-header">
      <button
        aria-label="Buka Profil"
        className="top-status-stat nalar-app-header__profile"
        id="topProfileButton"
        onClick={() => window.navigateTo('profil')}
        title="Buka Profil"
        type="button"
      >
        <span className="nalar-app-header__avatar">
          <span id="topProfileAvatarFallback">{displayName.charAt(0).toUpperCase() || 'N'}</span>
          <img alt="" id="topProfileAvatarImage" />
        </span>
      </button>
      <button
        aria-label="Buka kalender streak"
        className="top-status-stat nalar-app-header__stat"
        id="topStreakButton"
        onClick={() => window.openStreakCalendar()}
        title="Buka kalender aktivitas belajar"
        type="button"
      >
        <span aria-hidden="true" className="nalar-app-header__flame" id="topStreakFlame" />
        <span id="topStreakCount">{currentStreak}</span>
      </button>
      <button
        aria-label="Buka Energi Otak"
        aria-controls="energyPopup"
        aria-haspopup="dialog"
        className="top-status-stat nalar-app-header__stat"
        id="topEnergyButton"
        onClick={() => window.dispatchEvent(new Event('nalar:open-energy'))}
        title="Buka Energi Otak"
        type="button"
      >
        <span aria-hidden="true" className="nalar-app-header__energy-icon">
          <svg className="nalar-app-header__energy-base" viewBox="70 10 1160 1160">
            <use href="#nb-utuh" />
          </svg>
          <span
            className="nalar-app-header__energy-fill"
            id="topEnergyFill"
            style={{ height: `${data.energy.isPlus ? 100 : (data.energy.current / data.energy.max) * 100}%` }}
          >
            <svg viewBox="70 10 1160 1160">
              <use href="#nb-utuh" />
            </svg>
          </span>
        </span>
        <span id="topEnergyText">{data.energy.isPlus ? '∞' : data.energy.current}</span>
      </button>
      <button
        aria-label="Jelajahi NALAR Plus"
        className="nalar-app-header__promo"
        onClick={() => window.navigateTo('plus')}
        type="button"
      >
        <b>NALAR Plus</b>
        <small>Coba semua 6 mode Lab tanpa batas energi.</small>
        <span>Jelajahi NALAR Plus</span>
      </button>
    </header>
  );
}
