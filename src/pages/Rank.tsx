const sampleLeaders = [
  { place: 1, name: 'NalarMaster', xp: '12.580', color: 'gold' },
  { place: 2, name: 'ThinkerPro', xp: '11.970', color: 'silver' },
  { place: 3, name: 'AnalystID', xp: '10.840', color: 'bronze' },
  { place: 4, name: 'BuktiDulu', xp: '9.310', color: 'sky' },
  { place: 5, name: 'CekSumber', xp: '8.720', color: 'rose' },
  { place: 6, name: 'RizkyAdit', xp: '8.240', color: 'sky' },
  { place: 7, name: 'DindaPutri', xp: '7.950', color: 'rose' },
  { place: 8, name: 'ArgaWijaya', xp: '7.610', color: 'gold' },
  { place: 9, name: 'SalsaNabila', xp: '7.280', color: 'silver' },
  { place: 10, name: 'FajarIlham', xp: '6.940', color: 'bronze' },
  { place: 11, name: 'NadiraAyu', xp: '6.730', color: 'rose' },
  { place: 12, name: 'BagusSaputra', xp: '6.410', color: 'sky' },
  { place: 13, name: 'KeishaAmanda', xp: '6.180', color: 'gold' },
  { place: 14, name: 'RakaPratama', xp: '5.920', color: 'silver' },
  { place: 15, name: 'IntanPermata', xp: '5.670', color: 'bronze' },
  { place: 16, name: 'YogaMahendra', xp: '5.410', color: 'sky' },
  { place: 17, name: 'MayaSafira', xp: '4.980', color: 'rose' },
  { place: 18, name: 'AlifRamadhan', xp: '4.760', color: 'gold' },
  { place: 19, name: 'TaniaKusuma', xp: '4.520', color: 'silver' },
  { place: 20, name: 'Kamu', xp: '—', color: 'you' },
];

const xpActivities = [
  ['Level baru selesai', 50],
  ['Ulang level', 15],
  ['Bonus tanpa salah', 20],
  ['Jawaban benar di Lab', 30],
] as const;

export default function Rank() {
  return (
    <section className="view-section" id="view-liga">
      <div className="liga-page">
        <div aria-label="Progres rank dan divisi" className="liga-rank-slot" id="rankBox" />

        <div aria-label="Konten Liga" className="liga-tabs" role="tablist">
          <button
            aria-controls="liga-panel-leaderboard"
            aria-selected="true"
            className="liga-tab active"
            id="liga-tab-leaderboard"
            onClick={(event) => window.switchLigaTab('leaderboard', event.currentTarget)}
            role="tab"
            type="button"
          >
            Peringkat
          </button>
          <button
            aria-controls="liga-panel-ligasaya"
            aria-selected="false"
            className="liga-tab"
            id="liga-tab-ligasaya"
            onClick={(event) => window.switchLigaTab('ligasaya', event.currentTarget)}
            role="tab"
            type="button"
          >
            Liga Saya
          </button>
          <button
            aria-controls="liga-panel-hadiah"
            aria-selected="false"
            className="liga-tab"
            id="liga-tab-hadiah"
            onClick={(event) => window.switchLigaTab('hadiah', event.currentTarget)}
            role="tab"
            type="button"
          >
            Hadiah
          </button>
        </div>

        <section
          aria-labelledby="liga-tab-leaderboard"
          className="liga-panel"
          id="liga-panel-leaderboard"
          role="tabpanel"
        >
          <div aria-label="Tiga peringkat teratas simulasi" className="liga-podium">
            {[sampleLeaders[1], sampleLeaders[0], sampleLeaders[2]].map((leader) => (
              <div className={`liga-podium__place liga-podium__place--${leader.place}`} key={leader.place}>
                <span aria-hidden="true" className={`liga-avatar liga-avatar--${leader.color}`}>
                  {leader.name.charAt(0)}
                </span>
                <b>{leader.name}</b>
                <div className="liga-podium__block">
                  {leader.place}
                  <small>{leader.xp} XP</small>
                </div>
              </div>
            ))}
          </div>
          {sampleLeaders.slice(3).map((leader) => (
            <div className="liga-leader-row" key={leader.place}>
              <span className="liga-leader-row__place">{leader.place}</span>
              <span aria-hidden="true" className={`liga-avatar liga-avatar--${leader.color}`}>
                {leader.name.charAt(0)}
              </span>
              <b className="liga-leader-row__name">{leader.name}</b>
              <span className="liga-leader-row__xp">
                {leader.name === 'Kamu'
                  ? <><span id="ligaCurrentXp">—</span> XP</>
                  : <>{leader.xp} XP</>}
              </span>
            </div>
          ))}
        </section>

        <section
          aria-labelledby="liga-tab-ligasaya"
          className="liga-panel hidden"
          id="liga-panel-ligasaya"
          role="tabpanel"
        >
          <div className="liga-stat-grid">
            <article className="liga-card">
              <small>XP kamu</small>
              <b><span id="ligaMyXp">—</span></b>
            </article>
            <article className="liga-card">
              <small>Posisi simulasi</small>
              <b>#6</b>
            </article>
          </div>
          <article className="liga-card">
            <small>Contoh XP per aktivitas</small>
            {xpActivities.map(([activity, xp]) => (
              <div className="liga-card__line" key={activity}>
                <span>{activity}</span><b>+{xp} XP</b>
              </div>
            ))}
          </article>
        </section>

        <section
          aria-labelledby="liga-tab-hadiah"
          className="liga-panel hidden"
          id="liga-panel-hadiah"
          role="tabpanel"
        >
          <article className="liga-card liga-card--reward liga-card--gold">
            <small>Contoh hadiah juara 1 divisi</small>
            <b>+500 XP</b>
            <span>Bingkai emas</span>
          </article>
          <article className="liga-card liga-card--reward liga-card--silver">
            <small>Contoh hadiah juara 2–3</small>
            <b>+300 XP</b>
            <span>Energi penuh</span>
          </article>
          <article className="liga-card liga-card--weekly">
            <small>Tantangan mingguan · simulasi</small>
            <b>1.000 poin</b>
            <span>Capai target untuk melihat contoh hadiah eksklusif.</span>
            <div aria-label="Progres simulasi 12 persen" className="liga-weekly-progress" role="progressbar" aria-valuenow={12} aria-valuemin={0} aria-valuemax={100}>
              <i />
            </div>
            <button onClick={() => window.showToast('Tantangan mingguan ini hanya simulasi.')} type="button">
              Ikut Sekarang
              <svg aria-hidden="true" viewBox="0 0 24 24"><path d="m9 6 6 6-6 6" /></svg>
            </button>
          </article>
        </section>
      </div>
    </section>
  );
}
