/*
 * Fungsi: menampilkan rank, progres XP, papan peringkat, riwayat XP, dan roadmap Liga.
 * Dipakai oleh: LearningApp.tsx pada view Liga.
 * Data: membaca profile/XP/locale dan aturan rank; hanya state tampilan yang berubah, progres pengguna tidak ditulis.
 */
import { Fragment, useEffect, useRef, useState } from 'react';
import { getLeagueProgress, getLeagueThreshold, LEAGUE_TIERS, LEAGUE_TRACKS } from '../data/league';
import { useNalarData } from '../data/useNalarData';
import type { Locale } from '../data/types';
import { translateLeagueRankName, translateLeagueTrackName } from '../i18n';

type ModalType = 'roadmap' | 'help' | null;
const rankLevels = LEAGUE_TRACKS.flatMap((track) =>
  LEAGUE_TIERS.map((tier) => ({ track, tier })),
);

// Baris contoh statis; nama dan XP pengguna aktif ditambahkan terpisah dari profile dan data.xp.
const sampleLeaders = [
  { name: 'Raka Pratama', xp: 3150 },
  { name: 'Citra Azzahra', xp: 2960 },
  { name: 'Aditya Mahesa', xp: 2770 },
  { name: 'Bima Nugraha', xp: 2580 },
  { name: 'Cekyla Putri', xp: 2390 },
  { name: 'Rizky Aditya', xp: 2200 },
  { name: 'Dinda Putri', xp: 2010 },
  { name: 'Arga Wijaya', xp: 1630 },
  { name: 'Salsa Nabila', xp: 1440 },
  { name: 'Fajar Ilham', xp: 1250 },
  { name: 'Nadira Ayu', xp: 1060 },
];

const translations = {
  id: {
    board: 'Peringkat',
    info: 'Aktivitas XP',
    sampleBoard: 'Contoh peringkat',
    xpHistory: 'Riwayat XP',
    noXp: 'Belum ada XP tercatat. Selesaikan aktivitas belajar untuk melihat riwayatnya.',
    done: 'Sudah dilewati',
    locked: 'Belum terbuka',
    nextRank: 'lagi ke',
    allRanks: 'Semua rank',
    help: 'Cara kerja rank',
    dismiss: 'Mengerti',
    currentPosition: 'Rank saat ini',
    helpNote: 'Total XP menentukan rank yang terbuka dan progres menuju rank berikutnya.',
    yourRank: 'Rank tertinggi',
    recorded: 'Tercatat',
    close: 'Tutup',
    content: 'Konten Liga',
    seasonBoard: 'Peringkat minggu ini',
    seasonReset: 'Reset season',
    promotion: 'Naik ke zona promosi',
    demotion: 'Turun ke zona demosi',
  },
  en: {
    board: 'Ranking',
    info: 'XP Activity',
    sampleBoard: 'Sample rankings',
    xpHistory: 'XP history',
    noXp: 'No XP recorded yet. Complete a learning activity to see its history.',
    done: 'Completed',
    locked: 'Locked',
    nextRank: 'to',
    allRanks: 'All ranks',
    help: 'How ranks work',
    dismiss: 'Got it',
    currentPosition: 'Current rank',
    helpNote: 'Total XP determines which rank is unlocked and your progress toward the next rank.',
    yourRank: 'Highest rank',
    recorded: 'Recorded',
    close: 'Close',
    content: 'League content',
    seasonBoard: 'This week ranking',
    seasonReset: 'Season reset',
    promotion: 'Promotion zone',
    demotion: 'Demotion zone',
  },
} satisfies Record<Locale, Record<string, string>>;

// Input: jumlah XP dan locale. Hasil: angka berformat lokal untuk tampilan.
function formatXp(xp: number, locale: Locale) {
  return new Intl.NumberFormat(locale === 'en' ? 'en-US' : 'id-ID').format(xp);
}

// Input: tidak ada. Proses: cari Senin berikutnya pukul 00.00.
// Hasil: jumlah hari tersisa, minimal satu hari; tidak mengubah jadwal atau data.
function getDaysUntilSeasonReset() {
  const now = new Date();
  const reset = new Date(now);
  const daysUntilMonday = (8 - now.getDay()) % 7 || 7;
  reset.setDate(now.getDate() + daysUntilMonday);
  reset.setHours(0, 0, 0, 0);
  return Math.max(1, Math.ceil((reset.getTime() - now.getTime()) / 86400000));
}

// Input: indeks rank dan locale. Hasil: nama track/tier terlokalisasi dari helper i18n.
function getLocalizedRankName(index: number, locale: Locale) {
  return translateLeagueRankName(index, locale);
}

// Input: indeks rank, ukuran, dan status terkunci. Proses: ambil markup badge runtime dengan indeks yang dibatasi.
// Hasil: badge atau fallback tier; tidak mengubah progres.
function RankBadge({ index, size, locked = false }: { index: number; size: number; locked?: boolean }) {
  const safeIndex = Math.max(0, Math.min(index, rankLevels.length - 1));
  const rank = rankLevels[safeIndex];
  const markup = window.nalarBadges?.getRankBadgeMarkup(
    rank.track.id,
    LEAGUE_TIERS.indexOf(rank.tier) + 1,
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

// Input: tidak menerima props. Proses: gabungkan baris contoh dengan rank pengguna dan hitung progres dari XP aktual.
// Hasil: view Liga beserta modal roadmap/bantuan; efek samping sinkronisasi badge runtime dan state tampilan, bukan penyimpanan progres.
export default function Rank() {
  const data = useNalarData();
  const locale = data.settings.language;
  const userName = data.profile.displayName.trim();
  const hasUserName = userName !== '' && userName !== 'Pengguna NALAR';
  const leaderboard = [
    ...sampleLeaders.map((leader) => ({ ...leader, isUser: false })),
    ...(hasUserName ? [{ name: userName, xp: data.xp.total, isUser: true }] : []),
  ]
    .sort((left, right) => right.xp - left.xp || Number(right.isUser) - Number(left.isUser))
    .map((leader, index) => ({ ...leader, place: index + 1 }));
  const progress = getLeagueProgress(data.xp.total);
  const [activeTab, setActiveTab] = useState<'board' | 'info'>('board');
  const [selectedRank, setSelectedRank] = useState(progress.index);
  const [modal, setModal] = useState<ModalType>(null);
  const [badgeRevision, setBadgeRevision] = useState(0);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const currentStepRef = useRef<HTMLButtonElement>(null);
  const previousCurrentRank = useRef(progress.index);
  const text = translations[locale];
  const isCurrentRank = selectedRank === progress.index;
  const progressPercent = selectedRank < progress.index
    ? 100
    : isCurrentRank ? Math.min(100, (progress.have / progress.need) * 100) : 0;
  const nextRankXp = Math.max(0, progress.need - progress.have);
  const xpEvents = [...data.xp.events].reverse().slice(0, 10);

  // Ikuti rank terbaru kecuali pengguna sedang menelusuri rank lain secara manual.
  useEffect(() => {
    setSelectedRank((rank) => rank === previousCurrentRank.current ? progress.index : rank);
    previousCurrentRank.current = progress.index;
  }, [progress.index]);

  // Segarkan badge saat runtime mengumumkan perubahan rank dan bersihkan listener saat unmount.
  useEffect(() => {
    const updateBadges = () => setBadgeRevision((revision) => revision + 1);
    window.addEventListener('nalar:profile-rank-updated', updateBadges);
    window.renderLigaRank?.();
    return () => {
      window.removeEventListener('nalar:profile-rank-updated', updateBadges);
    };
  }, []);

  // Selaraskan elemen dialog native dengan state modal React.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (modal && !dialog.open) dialog.showModal();
    if (!modal && dialog.open) dialog.close();
  }, [modal]);

  // Saat roadmap dibuka, arahkan viewport ke rank pengguna.
  useEffect(() => {
    if (modal === 'roadmap') {
      requestAnimationFrame(() => currentStepRef.current?.scrollIntoView({ block: 'center' }));
    }
  }, [modal]);

  // Buka/tutup modal lokal tanpa mengubah data Liga.
  const openModal = (type: Exclude<ModalType, null>) => setModal(type);
  const closeModal = () => setModal(null);

  // Input: selisih indeks dari tombol kiri/kanan. Proses: batasi ke daftar rank yang tersedia.
  // Hasil: rank pratinjau berubah; progres pengguna tetap.
  function shiftRank(amount: number) {
    setSelectedRank((rank) => Math.max(0, Math.min(rankLevels.length - 1, rank + amount)));
  }

  // Input: indeks yang dipilih dari roadmap. Hasil: perbarui pratinjau dan tutup modal.
  function selectRank(index: number) {
    setSelectedRank(index);
    closeModal();
  }

  return (
    <section className="view-section" id="view-liga">
      <div className="liga-page">
        <section aria-label="Progres rank lokal" className="liga-preview-hero">
          <button
            aria-label={text.help}
            className="liga-help-button"
            onClick={() => openModal('help')}
            type="button"
          >
            ?
          </button>
          <div className="liga-rank-pick">
            <button aria-label="Rank sebelumnya" disabled={selectedRank === 0} onClick={() => shiftRank(-1)} type="button">‹</button>
            <div className="liga-rank-medal" key={`${selectedRank}-${badgeRevision}`}>
              <RankBadge index={selectedRank} size={140} locked={selectedRank > progress.index} />
            </div>
            <button aria-label="Rank berikutnya" disabled={selectedRank === rankLevels.length - 1} onClick={() => shiftRank(1)} type="button">›</button>
          </div>
          <h1 className="liga-rank-name">{getLocalizedRankName(selectedRank, locale)}</h1>
          <div
            aria-label={`Progres rank ${Math.round(progressPercent)}%`}
            aria-valuemax={100}
            aria-valuemin={0}
            aria-valuenow={Math.round(progressPercent)}
            className="liga-rank-progress"
            role="progressbar"
          >
            <i style={{ width: `${progressPercent}%` }} />
            {isCurrentRank && <span>{formatXp(progress.have, locale)} / {formatXp(progress.need, locale)} XP</span>}
          </div>
          <p className="liga-rank-note" id="ligaRankNote">
            {selectedRank < progress.index
              ? text.done
              : selectedRank > progress.index
                ? text.locked
                : selectedRank < 24
                  ? <><RankBadge index={selectedRank + 1} size={34} /><span><b>{formatXp(nextRankXp, locale)} XP</b> {text.nextRank} {getLocalizedRankName(selectedRank + 1, locale)}</span></>
                  : text.yourRank}
          </p>
          <div aria-hidden="true" className="liga-rank-marks">
            {LEAGUE_TIERS.map((tier, index) => {
              const tierIndex = Math.floor(selectedRank / LEAGUE_TIERS.length) * LEAGUE_TIERS.length + index;
              return (
                <span className={index <= selectedRank % LEAGUE_TIERS.length ? 'is-complete' : ''} key={tier}>
                  {tier}<small>{formatXp(getLeagueThreshold(tierIndex), locale)}</small>
                </span>
              );
            })}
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
          <b>{text.seasonBoard}</b>
          <span className="liga-season-reset">
            <svg aria-hidden="true" viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="9" />
              <path d="M12 7v5l3 2" />
            </svg>
            <span>{locale === 'en'
              ? `Resets in ${getDaysUntilSeasonReset()} days`
              : `Reset ${getDaysUntilSeasonReset()} hari lagi`}</span>
          </span>
        </div>

        <section aria-label={text.board} className="liga-ranking-panel" hidden={activeTab !== 'board'} id="ligaBoardPanel">
          <ol className="liga-ranking-list">
            {leaderboard.map((leader) => (
              <Fragment key={`board-${leader.place}`}>
                {leader.place === 4 && (
                  <li className="liga-ranking-divider liga-ranking-divider--promotion" key="promotion-divider">
                    <span aria-hidden="true">↑</span>
                    <strong>{text.promotion}</strong>
                  </li>
                )}
                {leader.place === 11 && (
                  <li className="liga-ranking-divider liga-ranking-divider--demotion" key="demotion-divider">
                    <span aria-hidden="true">↓</span>
                    <strong>{text.demotion}</strong>
                  </li>
                )}
                <li className={leader.isUser ? 'is-you' : ''} key={`${leader.name}-${leader.place}`}>
                  <span className="liga-ranking-place">{leader.place}</span>
                  <span aria-hidden="true" className="liga-ranking-avatar">
                    {leader.name.charAt(0).toUpperCase()}
                  </span>
                  <strong className="liga-ranking-name">
                    {leader.name}{leader.isUser ? ` · ${locale === 'en' ? 'You' : 'Kamu'}` : ''}
                  </strong>
                  <span className="liga-ranking-xp">{formatXp(leader.xp, locale)} XP</span>
                </li>
              </Fragment>
            ))}
          </ol>
        </section>

        <div aria-label={text.content} className="liga-preview-tabs" role="tablist">
          <button
            aria-controls="ligaBoardPanel"
            aria-selected={activeTab === 'board'}
            className={activeTab === 'board' ? 'is-active' : ''}
            onClick={() => setActiveTab('board')}
            role="tab"
            type="button"
          >
            {text.board}
          </button>
          <button
            aria-controls="ligaInfoPanel"
            aria-selected={activeTab === 'info'}
            className={activeTab === 'info' ? 'is-active' : ''}
            onClick={() => setActiveTab('info')}
            role="tab"
            type="button"
          >
            {text.info}
          </button>
        </div>

        <section className="liga-info-panel" hidden={activeTab !== 'info'} id="ligaInfoPanel" role="tabpanel">
          <p>{text.helpNote}</p>
          <h2>{text.xpHistory}</h2>
          {xpEvents.length ? xpEvents.map((event) => (
            <div className="liga-info-row" key={event.id}>
              <i aria-hidden="true">+</i>
              <span>{event.source}<small>{new Date(event.occurredAt).toLocaleDateString(locale === 'en' ? 'en-US' : 'id-ID')}</small></span>
              <em>+{formatXp(event.amount, locale)}</em>
            </div>
          )) : <p className="liga-empty-state" role="status">{text.noXp}</p>}
        </section>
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
              <button aria-label={text.close} onClick={closeModal} type="button">×</button>
              <b>{text.allRanks}</b>
            </header>
            <div className="liga-roadmap-list">
              {rankLevels.map((rank, index) => (
                <button
                  aria-current={index === progress.index ? 'step' : undefined}
                  className={`liga-roadmap-step ${index === progress.index ? 'is-current' : ''} ${index > progress.index ? 'is-locked' : ''}`}
                  key={`${rank.track.id}-${rank.tier}`}
                  onClick={() => selectRank(index)}
                  ref={index === progress.index ? currentStepRef : undefined}
                  style={{ left: [0, 60, 0, -60][index % 4] }}
                  type="button"
                >
                  <RankBadge index={index} size={index === progress.index ? 120 : 88} locked={index > progress.index} />
                  <span>{translateLeagueTrackName(rank.track.id, locale)} {rank.tier}</span>
                  <small>{index === progress.index ? text.currentPosition : `${formatXp(getLeagueThreshold(index), locale)} XP`}</small>
                </button>
              ))}
            </div>
          </>
        ) : (
          <div className="liga-help-sheet">
            <h2>{text.help}</h2>
            <p>{text.helpNote}</p>
            <p>{formatXp(data.xp.total, locale)} XP · {getLocalizedRankName(progress.index, locale)}</p>
            <button onClick={closeModal} type="button">{text.dismiss}</button>
          </div>
        )}
      </dialog>
    </section>
  );
}
