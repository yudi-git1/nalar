import { Fragment, useEffect, useRef, useState } from 'react';

type Locale = 'id' | 'en';
type RankTrack = { id: string; name: string };
type ModalType = 'roadmap' | 'help' | null;

const rankTracks: RankTrack[] = [
  { id: 'perintis', name: 'Perintis' },
  { id: 'pengamat', name: 'Pengamat' },
  { id: 'analis', name: 'Analis' },
  { id: 'peneliti', name: 'Peneliti' },
  { id: 'pemikir', name: 'Pemikir' },
];
const rankTiers = ['I', 'II', 'III', 'IV', 'V'];
const rankLevels = rankTracks.flatMap((track) =>
  rankTiers.map((tier) => ({ track, tier })),
);
const currentXp = 1820;
const xpPerRank = 500;
const currentRankIndex = Math.min(rankLevels.length - 1, Math.floor(currentXp / xpPerRank));
const currentRankXp = currentXp - currentRankIndex * xpPerRank;

const translations = {
  id: {
    board: 'Peringkat',
    info: 'Info Liga',
    simulated: 'Data simulasi',
    daysLeft: 'Sisa 3 hari',
    weeklyReward: 'Lima teratas dapat hadiah',
    rewardZone: 'Zona hadiah',
    topFive: 'Lima teratas',
    you: 'Kamu',
    done: 'Sudah dilewati',
    locked: 'Belum terbuka',
    nextRank: 'lagi ke',
    allRanks: 'Semua rank',
    help: 'Cara naik rank',
    dismiss: 'Mengerti',
    addXp: 'Cara dapat XP',
    weeklyRules: 'Aturan mingguan',
    helpNote: 'Rank dihitung dari total XP dan tidak bisa turun. Lima teratas tiap minggu mendapat hadiah (contoh).',
    promotion: 'Peringkat mingguan dihitung dari XP minggu ini.',
    weeklyPrize: 'Lima teratas tiap minggu mendapat hadiah (contoh).',
    currentPosition: 'Posisi kamu',
  },
  en: {
    board: 'Ranking',
    info: 'League Info',
    simulated: 'Simulated data',
    daysLeft: '3 days left',
    weeklyReward: 'Top five get a reward',
    rewardZone: 'Reward zone',
    topFive: 'Top five',
    you: 'You',
    done: 'Completed',
    locked: 'Locked',
    nextRank: 'to',
    allRanks: 'All ranks',
    help: 'How to rank up',
    dismiss: 'Got it',
    addXp: 'How to earn XP',
    weeklyRules: 'Weekly rules',
    helpNote: 'Rank is based on total XP and never goes down. The top five each week receive a sample reward.',
    promotion: 'Weekly ranking counts XP earned this week.',
    weeklyPrize: 'The top five each week receive a sample reward.',
    currentPosition: 'Your rank',
  },
} satisfies Record<Locale, Record<string, string>>;

const leaders = [
  'NalarMaster',
  'ThinkerPro',
  'AnalystID',
  'BuktiDulu',
  'CekSumber',
  'RizkyAdit',
  'DindaPutri',
  'Kamu',
  'ArgaWijaya',
  'SalsaNabila',
  'FajarIlham',
  'NadiraAyu',
].map((name, index) => ({
  name,
  xp: index === 7 ? currentXp : 3150 - index * 190,
  place: index + 1,
}));

const xpActivities = [
  { icon: '★', name: 'Level baru', description: 'Selesaikan level di Jalur', xp: 50, tone: '' },
  { icon: '✓', name: 'Jawab benar di Lab', description: 'Latihan di Lab NALAR', xp: 30, tone: 'is-green' },
  { icon: '◎', name: 'Tanpa salah', description: 'Bonus satu level bersih', xp: 20, tone: 'is-orange' },
  { icon: '↻', name: 'Ulang level', description: 'Latihan lagi', xp: 15, tone: '' },
];

function formatXp(xp: number) {
  return xp.toLocaleString('id-ID');
}

function rankName(index: number) {
  const rank = rankLevels[Math.max(0, Math.min(index, rankLevels.length - 1))];
  return `${rank.track.name} ${rank.tier}`;
}

function RankBadge({ index, size, locked = false }: { index: number; size: number; locked?: boolean }) {
  const safeIndex = Math.max(0, Math.min(index, rankLevels.length - 1));
  const rank = rankLevels[safeIndex];
  const markup = window.nalarBadges?.getRankBadgeMarkup(
    rank.track.id,
    rankTiers.indexOf(rank.tier) + 1,
    size,
    locked ? 'rank-is-locked' : '',
  );

  if (markup) {
    return (
      <span
        aria-hidden="true"
        className="liga-rank-badge"
        dangerouslySetInnerHTML={{ __html: markup }}
        style={{ height: size, width: size }}
      />
    );
  }

  return (
    <span aria-hidden="true" className="liga-rank-badge liga-rank-badge--fallback" style={{ height: size, width: size }}>
      {rank.tier}
    </span>
  );
}

export default function Rank() {
  const [activeTab, setActiveTab] = useState<'board' | 'info'>('board');
  const [selectedRank, setSelectedRank] = useState(currentRankIndex);
  const [modal, setModal] = useState<ModalType>(null);
  const [locale, setLocale] = useState<Locale>(() => document.documentElement.lang === 'en' ? 'en' : 'id');
  const [badgeRevision, setBadgeRevision] = useState(0);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const currentStepRef = useRef<HTMLButtonElement>(null);
  const text = translations[locale];
  const isCurrentRank = selectedRank === currentRankIndex;
  const progressPercent = selectedRank < currentRankIndex ? 100 : selectedRank === currentRankIndex ? 64 : 0;
  const nextRankXp = xpPerRank - currentRankXp;

  useEffect(() => {
    const updateBadges = () => setBadgeRevision((revision) => revision + 1);
    const updateLocale = () => setLocale(document.documentElement.lang === 'en' ? 'en' : 'id');
    const languageObserver = new MutationObserver(updateLocale);
    languageObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    window.addEventListener('nalar:profile-rank-updated', updateBadges);
    window.renderLigaRank?.();
    return () => {
      languageObserver.disconnect();
      window.removeEventListener('nalar:profile-rank-updated', updateBadges);
    };
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (modal && !dialog.open) dialog.showModal();
    if (!modal && dialog.open) dialog.close();
  }, [modal]);

  useEffect(() => {
    if (modal === 'roadmap') {
      requestAnimationFrame(() => currentStepRef.current?.scrollIntoView({ block: 'center' }));
    }
  }, [modal]);

  const openModal = (type: Exclude<ModalType, null>) => setModal(type);
  const closeModal = () => setModal(null);

  function shiftRank(amount: number) {
    setSelectedRank((rank) => Math.max(0, Math.min(rankLevels.length - 1, rank + amount)));
  }

  function selectRank(index: number) {
    setSelectedRank(index);
    closeModal();
  }

  return (
    <section className="view-section" id="view-liga">
      <div className="liga-page">
        <section aria-label="Progres rank" className="liga-preview-hero">
          <button
            aria-label="Cara naik rank"
            className="liga-help-button"
            onClick={() => openModal('help')}
            type="button"
          >
            ?
          </button>
          <div className="liga-rank-pick">
            <button
              aria-label="Rank sebelumnya"
              disabled={selectedRank === 0}
              onClick={() => shiftRank(-1)}
              type="button"
            >
              ‹
            </button>
            <div className="liga-rank-medal" key={`${selectedRank}-${badgeRevision}`}>
              <RankBadge index={selectedRank} size={140} locked={selectedRank > currentRankIndex} />
            </div>
            <button
              aria-label="Rank berikutnya"
              disabled={selectedRank === rankLevels.length - 1}
              onClick={() => shiftRank(1)}
              type="button"
            >
              ›
            </button>
          </div>
          <h1 className="liga-rank-name">{rankName(selectedRank)}</h1>
          <div
            aria-label={`Progres rank ${progressPercent}%`}
            aria-valuemax={100}
            aria-valuemin={0}
            aria-valuenow={progressPercent}
            className="liga-rank-progress"
            role="progressbar"
          >
            <i style={{ width: `${progressPercent}%` }} />
            {isCurrentRank && <span>{currentRankXp} / {xpPerRank} XP</span>}
          </div>
          <p className="liga-rank-note" id="ligaRankNote">
            {selectedRank < currentRankIndex
              ? text.done
              : selectedRank > currentRankIndex
                ? text.locked
                : (
                  <>
                    <RankBadge index={selectedRank + 1} size={34} locked={false} />
                    <span><b>{formatXp(nextRankXp)} XP</b> {text.nextRank} {rankName(selectedRank + 1)}</span>
                  </>
                )}
          </p>
          <div aria-hidden="true" className="liga-rank-marks">
            {rankTiers.map((tier, index) => (
              <span className={index <= selectedRank % rankTiers.length ? 'is-complete' : ''} key={tier}>
                {tier}<small>{formatXp((Math.floor(selectedRank / 5) * 5 + index) * xpPerRank)}</small>
              </span>
            ))}
          </div>
          <button className="liga-all-ranks-button" onClick={() => openModal('roadmap')} type="button">
            <svg aria-hidden="true" viewBox="0 0 24 24">
              <path d="M6 20c8 0 0-8 8-8s0-8 4-8" />
              <circle cx="5" cy="20" r="2" />
              <circle cx="19" cy="4" r="2" />
            </svg>
            {text.allRanks}
          </button>
        </section>

        <div className="liga-ranking-meta">
          <b>{text.weeklyReward}</b>
          <span>
            <svg aria-hidden="true" viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="9" />
              <path d="M12 7v5l3 2" />
            </svg>
            {text.daysLeft}
          </span>
        </div>

        <section aria-label={text.board} className="liga-ranking-panel" hidden={activeTab !== 'board'} id="ligaBoardPanel">
          <ol className="liga-ranking-list">
            {leaders.map((leader, index) => (
              <Fragment key={leader.name}>
                <li className={`${leader.place <= 5 ? 'is-top ' : ''}${index === 7 ? 'is-you' : ''}`}>
                  <b className="liga-ranking-place">{leader.place}</b>
                  <span aria-hidden="true" className="liga-ranking-avatar">{leader.name[0]}</span>
                  <span className="liga-ranking-name">{leader.name === 'Kamu' ? text.you : leader.name}</span>
                  <span className="liga-ranking-xp">{formatXp(leader.xp)} XP</span>
                </li>
                {index === 4 && (
                  <li aria-label={text.rewardZone} className="liga-reward-divider" key="reward-zone">
                    <span>{text.rewardZone}</span>
                  </li>
                )}
              </Fragment>
            ))}
          </ol>
        </section>

        <div aria-label="Konten Liga" className="liga-preview-tabs" role="tablist">
          <button
            aria-controls="ligaBoardPanel"
            aria-selected={activeTab === 'board'}
            className="is-active"
            onClick={() => setActiveTab('board')}
            role="tab"
            type="button"
          >
            {text.board}
          </button>
          <button
            aria-controls="ligaInfoPanel"
            aria-selected={activeTab === 'info'}
            onClick={() => setActiveTab('info')}
            role="tab"
            type="button"
          >
            {text.info}
          </button>
        </div>

        <section className="liga-info-panel" hidden={activeTab !== 'info'} id="ligaInfoPanel" role="tabpanel">
          <p>{text.promotion}</p>
          <p>{text.weeklyPrize}</p>
          <h2>{text.addXp}</h2>
          {xpActivities.map((activity) => (
            <div className={`liga-info-row ${activity.tone}`} key={activity.name}>
              <i aria-hidden="true">{activity.icon}</i>
              <span>{activity.name}<small>{activity.description}</small></span>
              <em>+{activity.xp}</em>
            </div>
          ))}
          <h2>{text.weeklyRules}</h2>
          <div className="liga-info-row is-orange">
            <i aria-hidden="true">5</i><span>{text.topFive}<small>{text.weeklyPrize}</small></span>
          </div>
          <div className="liga-info-row is-green">
            <i aria-hidden="true">▲</i><span>{text.locked}<small>{text.promotion}</small></span>
          </div>
        </section>

        <div className="liga-user-xp-bar">
          <span>{locale === 'en' ? '8. You' : '8. Kamu'}</span>
          <span>{formatXp(currentXp)} XP</span>
        </div>
      </div>

      <dialog
        aria-label={modal === 'roadmap' ? text.allRanks : text.help}
        className={`liga-dialog ${modal === 'roadmap' ? 'liga-dialog--roadmap' : ''}`}
        onCancel={(event) => { event.preventDefault(); closeModal(); }}
        onClick={(event) => { if (event.target === event.currentTarget) closeModal(); }}
        ref={dialogRef}
      >
        {modal === 'roadmap' ? (
          <>
            <header className="liga-dialog-header">
              <button aria-label="Tutup" onClick={closeModal} type="button">×</button>
              <b>{text.allRanks}</b>
            </header>
            <div className="liga-roadmap-list">
              {rankLevels.map((rank, index) => (
                <button
                  aria-current={index === currentRankIndex ? 'step' : undefined}
                  className={`liga-roadmap-step ${index === currentRankIndex ? 'is-current' : ''} ${index > currentRankIndex ? 'is-locked' : ''}`}
                  key={`${rank.track.id}-${rank.tier}`}
                  onClick={() => selectRank(index)}
                  ref={index === currentRankIndex ? currentStepRef : undefined}
                  style={{ left: [0, 60, 0, -60][index % 4] }}
                  type="button"
                >
                  <RankBadge index={index} size={index === currentRankIndex ? 120 : 88} locked={index > currentRankIndex} />
                  <span>{rank.track.name} {rank.tier}</span>
                  <small>{index === currentRankIndex ? text.currentPosition : `${formatXp(index * xpPerRank)} XP`}</small>
                </button>
              ))}
            </div>
          </>
        ) : (
          <div className="liga-help-sheet">
            <h2>{text.help}</h2>
            {xpActivities.map((activity) => (
              <p key={activity.name}><span>{activity.name}</span><b>+{activity.xp} XP</b></p>
            ))}
            <small>{text.helpNote}</small>
            <button onClick={closeModal} type="button">{text.dismiss}</button>
          </div>
        )}
      </dialog>
    </section>
  );
}
