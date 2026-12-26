import { useEffect, useState } from 'react';

const plans = [
  { name: '1 Bulan', monthly: 'Rp 29.000 / bulan', total: 'Rp 29.000', saving: '' },
  { name: '3 Bulan', monthly: 'Rp 26.333 / bulan', total: 'Rp 79.000', saving: 'Hemat 9%' },
  { name: '12 Bulan', monthly: 'Rp 20.750 / bulan', total: 'Rp 249.000', saving: 'Hemat 28%' },
];

export default function NalarPlus() {
  const [selectedPlan, setSelectedPlan] = useState(plans[0]);
  const [plusActive, setPlusActive] = useState(false);

  useEffect(() => {
    setPlusActive(typeof window.nalarPlusActive === 'function' ? window.nalarPlusActive() : false);
  }, []);

  function choosePlan(plan: typeof plans[number], element: HTMLElement) {
    setSelectedPlan(plan);
    window.selectPlan(plan.name, plan.total, element);
  }

  function activate() {
    window.activatePlus();
    setPlusActive(true);
  }

  return (
    <section className="view-section" id="view-plus">
      <div className="plus-page">
        <header className="plus-header">
          <button aria-label="Kembali" onClick={() => window.goBackFromPlus()} type="button">
            <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6" /></svg>
          </button>
          <h1>NALAR Plus</h1>
        </header>

        <div className="plus-hero">
          <div className="plus-hero__scene" aria-hidden="true">
            <svg viewBox="0 0 360 250">
              <g fill="#FFC233">
                <path d="M30 31l2.7 6.3 6.3 2.7-6.3 2.7-2.7 6.3-2.7-6.3-6.3-2.7 6.3-2.7z" />
                <path d="M330 23l2.1 4.9 4.9 2.1-4.9 2.1-2.1 4.9-2.1-4.9-4.9-2.1 4.9-2.1z" />
                <path d="M62 100l1.5 3.5 3.5 1.5-3.5 1.5-1.5 3.5-1.5-3.5-3.5-1.5 3.5-1.5z" />
                <path d="M308 108l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" />
              </g>
              <path d="M30 190q150 70 300 0l-45 38q-105 40-210 0z" fill="#0A3A86" />
              <ellipse cx="180" cy="190" rx="150" ry="36" fill="#3D86F0" />
              <use href="#b-lab_cek_fakta" x="30" y="82" width="120" height="137" />
              <use href="#b-rumah" x="212" y="84" width="118" height="134" />
              <use href="#b-sekolah" x="103" y="70" width="154" height="175" />
            </svg>
            <svg className="plus-hero__coin" viewBox="-40 -34 80 72">
              <path d="M-34 0v9a34 27 0 0 0 68 0V0z" fill="#CC7600" />
              <ellipse rx="34" ry="27" fill="#FF9600" />
              <path d="M0 0C-4-10-18-10-18 0S-4 10 0 0 4-10 18-10 18 10 0 0z" fill="none" stroke="#fff" strokeLinecap="round" strokeLinejoin="round" strokeWidth="5.5" />
            </svg>
          </div>
          <div className="plus-hero__title">
            <h2>{plusActive ? 'NALAR Plus aktif' : 'Belajar tanpa menunggu energi pulih'}</h2>
            <p>Plus menghapus batas Energi Otak, jadi kamu bisa terus berlatih.</p>
            <div className="plus-chip">Energi Otak kamu sekarang <b>{plusActive ? '∞' : '10/10'}</b></div>
          </div>
        </div>

        <section className="plus-section">
          <h2>Coba dulu mode Plus</h2>
          <p>Satu soal per mode. Tidak memakai energi.</p>
          <div className="plus-modes">
            {[
              ['Uji Bukti', 'Cocokkan bukti dengan klaim', 'lab_cek_fakta', 0],
              ['Susun Argumen', 'Rangkai alasan jadi kesimpulan', 'sekolah', 1],
              ['Simulasi Kasus', 'Ambil keputusan, lihat akibatnya', 'rumah', 2],
            ].map(([title, copy, building, index]) => (
              <button className="plus-mode" key={String(title)} onClick={() => window.tryMode(Number(index))} type="button">
                <svg aria-hidden="true" viewBox="-90 -165 180 205"><use href={`#b-${building}`} x="-90" y="-165" width="180" height="205" /></svg>
                <span><b>{String(title)}</b><small>{String(copy)}</small></span>
                <em>Coba</em>
              </button>
            ))}
          </div>
        </section>

        <section className="plus-section">
          <h2>Gratis atau Plus</h2>
          <div className="plus-compare">
            <div className="plus-compare__row plus-compare__head"><span /><span>Gratis</span><span>Plus</span></div>
            {[
              ['Energi Otak', '10', '∞'],
              ['3 mode Lab dasar', '✓', '✓'],
              ['3 mode Lab lanjutan', '–', '✓'],
              ['Koleksi kasus lanjutan', '–', '✓'],
              ['Penjelasan dan pembanding', '–', '✓'],
              ['Tanpa iklan', '–', '✓'],
              ['Analisis Nala mendalam', '–', '✓'],
              ['Statistik dan riwayat rinci', '–', '✓'],
              ['Bingkai dan banner profil', '–', '✓'],
            ].map((row) => (
              <div className="plus-compare__row" key={row[0]}><span>{row[0]}</span><span>{row[1]}</span><span>{row[2]}</span></div>
            ))}
          </div>
        </section>

        <section className="plus-section">
          <h2>Pilih paket</h2>
          <p>Harga contoh, belum final.</p>
          <div className="plus-plans" role="radiogroup" aria-label="Paket langganan">
            {plans.map((plan, index) => (
              <button
                aria-checked={selectedPlan.name === plan.name}
                className={`plus-plan${selectedPlan.name === plan.name ? ' is-selected' : ''}`}
                key={plan.name}
                onClick={(event) => choosePlan(plan, event.currentTarget)}
                role="radio"
                type="button"
              >
                {index === 2 && <span className="plus-plan__ribbon">Paling hemat</span>}
                <b>{plan.name}{plan.saving && <em>{plan.saving}</em>}</b>
                <small>{plan.monthly}</small>
                <span className="plus-plan__price">{plan.total}</span>
              </button>
            ))}
          </div>
        </section>

        <div className="plus-bar">
          <p>{plusActive ? `NALAR Plus (${selectedPlan.name}) Aktif` : `Ditagih ${selectedPlan.total} untuk ${selectedPlan.name.toLowerCase()}`}</p>
          <button onClick={activate} type="button">{plusActive ? `NALAR Plus (${selectedPlan.name}) Aktif` : 'Mulai NALAR Plus'}</button>
          <button className="plus-bar__link" onClick={() => window.openPlusInfoModal()} type="button">Lihat isi lengkap NALAR Plus</button>
        </div>
      </div>
    </section>
  );
}
