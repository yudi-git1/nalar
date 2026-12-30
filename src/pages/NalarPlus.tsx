/*
 * Fungsi: menampilkan paket, perbandingan, dan mode latihan NALAR Plus.
 * Dipakai oleh: LearningApp.tsx pada view Plus.
 * Data: membaca locale dan status Plus; meneruskan pilihan paket/aktivasi ke runtime tanpa menyimpan data paket di halaman ini.
 */
import { useEffect, useState } from 'react';
import { useNalarData } from '../data/useNalarData';
import { t, type TranslationKey } from '../i18n';

type PlusPlan = {
  id: string;
  nameKey: TranslationKey;
  durationKey: TranslationKey;
  monthly: string;
  total: string;
  savingKey: TranslationKey | null;
};

// Harga dan ID paket menjadi data pilihan; teks yang terlihat tetap berasal dari key i18n.
const plans: PlusPlan[] = [
  {
    id: 'one-month',
    nameKey: 'plus.plan.oneMonth',
    durationKey: 'plus.duration.oneMonth',
    monthly: 'Rp29.000',
    total: 'Rp29.000',
    savingKey: null,
  },
  {
    id: 'three-months',
    nameKey: 'plus.plan.threeMonths',
    durationKey: 'plus.duration.threeMonths',
    monthly: 'Rp26.333',
    total: 'Rp79.000',
    savingKey: 'plus.saving.ninePercent',
  },
  {
    id: 'twelve-months',
    nameKey: 'plus.plan.twelveMonths',
    durationKey: 'plus.duration.twelveMonths',
    monthly: 'Rp20.750',
    total: 'Rp249.000',
    savingKey: 'plus.saving.twentyEightPercent',
  },
];

const modes = [
  {
    titleKey: 'plus.mode.evidence.title',
    copyKey: 'plus.mode.evidence.copy',
    image: '/assets/nalar-plus-mode-uji-bukti.svg',
  },
  {
    titleKey: 'plus.mode.argument.title',
    copyKey: 'plus.mode.argument.copy',
    image: '/assets/nalar-plus-mode-susun-argumen.svg',
  },
  {
    titleKey: 'plus.mode.case.title',
    copyKey: 'plus.mode.case.copy',
    image: '/assets/nalar-plus-mode-simulasi-kasus.svg',
  },
] as const satisfies readonly { titleKey: TranslationKey; copyKey: TranslationKey; image: string }[];

const features: { labelKey: TranslationKey; free: string; plus: string; energy?: boolean }[] = [
  { labelKey: 'plus.features.energy', free: '10', plus: '∞', energy: true },
  { labelKey: 'plus.features.basicLab', free: '✓', plus: '✓' },
  { labelKey: 'plus.features.advancedLab', free: '–', plus: '✓' },
  { labelKey: 'plus.features.cases', free: '–', plus: '✓' },
  { labelKey: 'plus.features.explanations', free: '–', plus: '✓' },
  { labelKey: 'plus.features.noAds', free: '–', plus: '✓' },
  { labelKey: 'plus.features.analysis', free: '–', plus: '✓' },
  { labelKey: 'plus.features.statistics', free: '–', plus: '✓' },
  { labelKey: 'plus.features.profile', free: '–', plus: '✓' },
];

// Input: tidak menerima props. Proses: baca locale/status Plus dan render pilihan paket serta mode.
// Hasil: halaman Plus; efek samping: handler runtime memilih/aktivasi paket dan percobaan mode.
export default function NalarPlus() {
  const locale = useNalarData().settings.language;
  const [selectedPlan, setSelectedPlan] = useState(plans[2]);
  const [plusActive, setPlusActive] = useState(false);

  // Ambil status Plus awal dari runtime hanya saat halaman dipasang.
  useEffect(() => {
    if (typeof window.nalarPlusActive === 'function') {
      setPlusActive(window.nalarPlusActive());
    }
  }, []);

  // Input: paket dan tombolnya. Proses: perbarui pilihan UI lalu sinkronkan detail paket ke runtime.
  // Hasil: paket terpilih; efek samping: pilihan dan harga diteruskan ke runtime untuk sinkronisasi tampilan.
  function choosePlan(plan: PlusPlan, element: HTMLButtonElement) {
    setSelectedPlan(plan);
    window.selectPlan(t(plan.durationKey, locale), plan.total, element);
  }

  // Input: pilihan paket pada state. Proses: sinkronkan kartu aktif lalu minta runtime mengaktifkan Plus.
  // Hasil: status lokal berubah aktif; efek samping: operasi aktivasi dijalankan oleh runtime.
  function activate() {
    const selectedCard = document.querySelector<HTMLButtonElement>('.plus-plan[aria-pressed="true"]');
    if (selectedCard) window.selectPlan(t(selectedPlan.durationKey, locale), selectedPlan.total, selectedCard);
    window.activatePlus();
    setPlusActive(true);
  }

  return (
    <section className="view-section" id="view-plus">
      <div className="plus-page">
        <section className="plus-sky">
          <div className="plus-top">
            <button aria-label={t('plus.back', locale)} onClick={() => window.goBackFromPlus()} type="button">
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
            <img alt={t('plus.mascotAlt', locale)} src="/assets/mascot-champion.svg" />
          </div>
          <h1>{t('plus.heroTitle', locale)}</h1>
          <p>{t('plus.heroCopy', locale)}</p>
        </section>

        <div aria-label={t('plus.energyUnlimited', locale)} className="plus-energy">
          <div className="plus-track" />
          <b aria-hidden="true">∞</b>
        </div>
        <p className="plus-energy-caption">
          {t('plus.energyCurrent', locale)} <b id="myE">{plusActive ? '∞' : '10/10'}</b>
        </p>

        <h2>{t('plus.choosePlan', locale)}</h2>
        <div aria-label={t('plus.planGroup', locale)} className="plus-plans" role="group">
          {plans.map((plan) => (
            <button
              aria-label={`${t(plan.nameKey, locale)} · ${plan.monthly}${t('plus.monthly', locale)}`}
              aria-pressed={selectedPlan.id === plan.id}
              className="plus-plan"
              key={plan.id}
              onClick={(event) => choosePlan(plan, event.currentTarget)}
              type="button"
            >
              <em>{plan.savingKey ? t(plan.savingKey, locale) : ''}</em>
              <b>{t(plan.nameKey, locale)}</b>
              <span>{plan.monthly}<small>{t('plus.monthly', locale)}</small></span>
            </button>
          ))}
        </div>
        <button className="plus-activate" id="go" onClick={activate} type="button">
          <span id="btnActivatePlusLabel">
            {plusActive
              ? t('plus.active', locale, { duration: t(selectedPlan.durationKey, locale) })
              : t('plus.activate', locale, { price: selectedPlan.total })}
          </span>
        </button>

        <h2>{t('plus.comparison', locale)}</h2>
        <table className="plus-comparison">
          <thead>
            <tr><th /><th>{t('plus.free', locale)}</th><th>Plus</th></tr>
          </thead>
          <tbody>
            {features.map((feature, index) => (
              <tr key={feature.labelKey} style={{ animationDelay: `${index * 60}ms` }}>
                <th scope="row">{t(feature.labelKey, locale)}</th>
                <td>{feature.energy ? <strong>{feature.free}</strong> : <i className={feature.free === '✓' ? 'is-yes' : 'is-no'}>{feature.free}</i>}</td>
                <td>{feature.energy ? <strong>{feature.plus}</strong> : <i className="is-yes">{feature.plus}</i>}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <h2>{t('plus.tryTitle', locale)}</h2>
        <ul className="plus-modes">
          {modes.map((mode, index) => (
            <li key={mode.titleKey}>
              <img alt="" src={mode.image} />
              <div><b>{t(mode.titleKey, locale)}</b><small>{t(mode.copyKey, locale)}</small></div>
              <button className="plus-try" onClick={() => window.tryMode(index)} type="button">{t('plus.try', locale)}</button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
