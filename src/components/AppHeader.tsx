export default function AppHeader() {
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
          <span id="topProfileAvatarFallback">N</span>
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
        <span id="topStreakCount">0</span>
      </button>
      <button
        aria-label="Buka Energi Otak"
        className="top-status-stat nalar-app-header__stat"
        id="topEnergyButton"
        onClick={() => window.navigateTo('plus')}
        title="Buka Energi Otak"
        type="button"
      >
        <svg aria-hidden="true" viewBox="70 10 1160 1160">
          <use href="#nb-utuh" />
        </svg>
        <span id="topEnergyText">8</span>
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
