import { useNalarData } from '../data/useNalarData';
import { t } from '../i18n';

const PRIMARY_VIEWS = ['jalur', 'lab', 'jelajah', 'liga'] as const;

// ===== NALAR · Animasi navigasi — Menentukan arah perpindahan tab =====
function navigatePrimaryView(view: (typeof PRIMARY_VIEWS)[number]) {
  const activeIndex = Array.from(document.querySelectorAll('.bottom-nav .nav-btn'))
    .findIndex((tab) => tab.classList.contains('active'));
  const nextIndex = PRIMARY_VIEWS.indexOf(view);
  if (activeIndex >= 0 && nextIndex !== activeIndex) {
    document.documentElement.style.setProperty(
      '--nalar-view-offset',
      nextIndex > activeIndex ? '16px' : '-16px',
    );
  }
  window.navigateTo(view);
}

export default function AppNav() {
  const locale = useNalarData().settings.language;
  return (
    <nav aria-label={t('nav.mainLabel', locale)} className="bottom-nav nalar-app-nav">
      <div className="bottom-nav-brand">
        <span aria-label="NALAR" className="nl" role="img">
          <svg aria-hidden="true" focusable="false" viewBox="0 0 466 371">
            <use href="#nl-owl" />
          </svg>
          <span aria-hidden="true">NALAR</span>
        </span>
      </div>
      <div aria-hidden="true" className="nav-selector" id="navSelector" />
      <button
        aria-current="page"
        className="nav-btn active"
        data-color="#DCE9FC"
        data-nav="jalur"
        onClick={() => navigatePrimaryView('jalur')}
        type="button"
      >
        <svg aria-hidden="true" viewBox="0 0 32 32">
          <path className="b" d="M4 7l8-3 8 3 8-3v21l-8 3-8-3-8 3z" />
          <path className="a" d="M16 5a7 7 0 0 1 7 7c0 5-7 12-7 12S9 17 9 12a7 7 0 0 1 7-7z" />
          <circle cx="16" cy="12" r="2.6" fill="#fff" />
        </svg>
        <span className="nav-text">{t('nav.path', locale)}</span>
      </button>
      <button
        className="nav-btn"
        data-color="#DCE9FC"
        data-nav="lab"
        onClick={() => navigatePrimaryView('lab')}
        type="button"
      >
        <svg aria-hidden="true" viewBox="0 0 32 32">
          <path className="b" d="M12 5h8v8l7 12a3 3 0 0 1-2.600 4.500H7.600A3 3 0 0 1 5 25l7-12z" />
          <path className="a" d="M9 19h14l4 6a3 3 0 0 1-2.600 4.500H7.600A3 3 0 0 1 5 25z" />
          <rect className="a" x="10" y="2" width="12" height="5" rx="2.500" />
          <circle cx="14" cy="24" r="2" fill="#fff" />
        </svg>
        <span className="nav-text">{t('nav.lab', locale)}</span>
      </button>
      <button
        className="nav-btn"
        data-color="#DCE9FC"
        data-nav="jelajah"
        onClick={() => navigatePrimaryView('jelajah')}
        type="button"
      >
        <svg aria-hidden="true" viewBox="0 0 32 32">
          <circle className="b" cx="16" cy="16" r="13.500" />
          <path className="a" d="M23 9l-4.500 10.500L9 23l4.500-10.500z" />
          <circle cx="16" cy="16" r="2.200" fill="#fff" />
        </svg>
        <span className="nav-text">{t('nav.explore', locale)}</span>
      </button>
      <button
        className="nav-btn"
        data-color="#DCE9FC"
        data-nav="liga"
        onClick={() => navigatePrimaryView('liga')}
        type="button"
      >
        <svg aria-hidden="true" viewBox="0 0 32 32">
          <path className="b" d="M4 7h24v3c0 5-3 8-7 8H11c-4 0-7-3-7-8z" />
          <path className="a" d="M9 4h14v11a7 7 0 0 1-14 0zM14 21h4v4h5v4H9v-4h5z" />
        </svg>
        <span className="nav-text">{t('nav.league', locale)}</span>
      </button>
    </nav>
  );
}
