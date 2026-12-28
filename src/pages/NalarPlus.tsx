import { useEffect, useState } from 'react';

const plans = [
  { name: '1 bulan', duration: '1 Bulan', monthly: 'Rp29.000', total: 'Rp29.000', saving: '' },
  { name: '3 bulan', duration: '3 Bulan', monthly: 'Rp26.333', total: 'Rp79.000', saving: 'Hemat 9%' },
  { name: '12 bulan', duration: '12 Bulan', monthly: 'Rp20.750', total: 'Rp249.000', saving: 'Hemat 28%' },
];

const modes = [
  { title: 'Uji Bukti', copy: 'Cocokkan bukti dengan klaim', image: '/assets/nalar-plus-mode-uji-bukti.svg' },
  { title: 'Susun Argumen', copy: 'Rangkai alasan jadi kesimpulan', image: '/assets/nalar-plus-mode-susun-argumen.svg' },
  { title: 'Simulasi Kasus', copy: 'Ambil keputusan, lihat akibatnya', image: '/assets/nalar-plus-mode-simulasi-kasus.svg' },
];

const features = [
  ['Energi Otak', '10', '∞'],
  ['3 mode Lab dasar', '✓', '✓'],
  ['3 mode Lab lanjutan', '–', '✓'],
  ['Koleksi kasus lanjutan', '–', '✓'],
  ['Penjelasan dan pembanding', '–', '✓'],
  ['Tanpa iklan', '–', '✓'],
  ['Analisis Nala mendalam', '–', '✓'],
  ['Statistik dan riwayat rinci', '–', '✓'],
  ['Bingkai dan banner profil', '–', '✓'],
];

export default function NalarPlus() {
  const [selectedPlan, setSelectedPlan] = useState(plans[2]);
  const [plusActive, setPlusActive] = useState(false);

  useEffect(() => {
    if (typeof window.nalarPlusActive === 'function') {
      setPlusActive(window.nalarPlusActive());
    }
  }, []);

  function choosePlan(plan: typeof plans[number], element: HTMLButtonElement) {
    setSelectedPlan(plan);
    window.selectPlan(plan.duration, plan.total, element);
  }

  function activate() {
    window.activatePlus();
    setPlusActive(true);
  }

  return (
    <section className="view-section" id="view-plus">
      <div className="plus-page">
        <section className="plus-sky">
          <div className="plus-top">
            <button aria-label="Kembali" onClick={() => window.goBackFromPlus()} type="button">
              <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6" /></svg>
            </button>
            <b>NALAR Plus</b>
            <i aria-hidden="true" />
          </div>
          <div className="plus-stage">
            <div aria-hidden="true" className="plus-orbit">
              <i />
              <i />
              <i />
              <i />
            </div>
            <img alt="Nala, maskot bermahkota dan berjubah" src="/assets/mascot-champion.svg" />
          </div>
          <h1>Belajar tanpa menunggu energi pulih</h1>
          <p>Energi Otak jadi tidak terbatas.</p>
        </section>

        <div aria-label="Energi Otak tanpa batas" className="plus-energy">
          <div className="plus-track" />
          <b aria-hidden="true">∞</b>
        </div>
        <p className="plus-energy-caption">Sekarang energi kamu <b id="myE">{plusActive ? '∞' : '10/10'}</b></p>

        <h2>Pilih paket</h2>
        <div aria-label="Paket langganan" className="plus-plans" role="group">
          {plans.map((plan) => (
            <button
              aria-pressed={selectedPlan.name === plan.name}
              className="plus-plan"
              key={plan.name}
              onClick={(event) => choosePlan(plan, event.currentTarget)}
              type="button"
            >
              <em>{plan.saving}</em>
              <b>{plan.name}</b>
              <span>{plan.monthly}<small>/bulan</small></span>
            </button>
          ))}
        </div>
        <button className="plus-activate" id="go" onClick={activate} type="button">
          <span id="btnActivatePlusLabel">
            {plusActive ? `NALAR Plus (${selectedPlan.duration}) Aktif` : `Aktifkan Plus, ${selectedPlan.total}`}
          </span>
        </button>

        <h2>Gratis atau Plus</h2>
        <table className="plus-comparison">
          <thead>
            <tr><th /><th>Gratis</th><th>Plus</th></tr>
          </thead>
          <tbody>
            {features.map(([title, free, plus], index) => (
              <tr key={title} style={{ animationDelay: `${index * 60}ms` }}>
                <th scope="row">{title}</th>
                <td>{index === 0 ? <strong>{free}</strong> : <i className={free === '✓' ? 'is-yes' : 'is-no'}>{free}</i>}</td>
                <td>{index === 0 ? <strong>{plus}</strong> : <i className="is-yes">{plus}</i>}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <h2>Coba dulu, tanpa pakai energi</h2>
        <ul className="plus-modes">
          {modes.map((mode, index) => (
            <li key={mode.title}>
              <img alt="" src={mode.image} />
              <div><b>{mode.title}</b><small>{mode.copy}</small></div>
              <button className="plus-try" onClick={() => window.tryMode(index)} type="button">Coba</button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
