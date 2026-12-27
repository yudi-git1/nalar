import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import { createPortal } from 'react-dom';
import BottomSheet from '../components/BottomSheet';
import NALAR_DB from '../data/nalarDb';

type LabItem = { label: string; target: number; feedback: string };
type Choice = { label: string; feedback: string; correct: boolean };
type SelectItem = { label: string; detail: string; correct: boolean };
type ChatChoice = { label: string; consequence: string };
type MaterialPage = { title: string; body: string };

type LabStep =
  | { type: 'r'; title: string; paragraphs: string[] }
  | { type: 'm'; title: string; required: number; items: SelectItem[] }
  | { type: 'g' | 'h' | 'd'; title: string; categories: string[]; items: LabItem[] }
  | { type: 'o'; title: string; options: Choice[] }
  | { type: 's'; title: string; slots: string[]; items: LabItem[] }
  | { type: 'b'; title: string; options: ChatChoice[] };

type LabMode = {
  title: string;
  building: string;
  description: string;
  plus: boolean;
  steps: LabStep[];
  soft: string;
  accent: string;
};

type ReviewEntry = {
  question: string;
  answer: string;
  correct?: boolean;
};

type Feedback = { kind: 'good' | 'try'; text: string };
type ResponseHandler = (correct: boolean, text: string) => void;

const PALETTES: Record<string, { soft: string; accent: string }> = {
  'Misi Detektif': { soft: '#FFF0D6', accent: '#D4860A' },
  'Bedah Informasi': { soft: '#DCEEFF', accent: '#1769E8' },
  'Periksa Sumber': { soft: '#E5E2FA', accent: '#7C69EF' },
  'Uji Bukti': { soft: '#FFF0D6', accent: '#E59B1C' },
  'Susun Argumen': { soft: '#D4F3E4', accent: '#14A06F' },
  'Simulasi Kasus': { soft: '#FCE5D2', accent: '#F97316' },
};

const RESULT_LABELS: Record<string, string> = {
  'Misi Detektif': 'Laporan investigasi',
  'Bedah Informasi': 'Peta anotasi',
  'Periksa Sumber': 'Penilaian sumber',
  'Uji Bukti': 'Peta klaim dan bukti',
  'Susun Argumen': 'Peta argumen',
  'Simulasi Kasus': 'Riwayat keputusan',
};

function requireArray(value: unknown, context: string): unknown[] {
  if (!Array.isArray(value)) throw new Error(`Data Lab tidak valid: ${context}.`);
  return value;
}

function requireString(value: unknown, context: string): string {
  if (typeof value !== 'string') throw new Error(`Data Lab tidak valid: ${context}.`);
  return value;
}

function requireNumber(value: unknown, context: string): number {
  if (typeof value !== 'number' || !Number.isFinite(value)) {
    throw new Error(`Data Lab tidak valid: ${context}.`);
  }
  return value;
}

function parseStringList(value: unknown, context: string): string[] {
  return requireArray(value, context).map((item, index) =>
    requireString(item, `${context} ${index + 1}`),
  );
}

function parseLabItems(value: unknown, context: string): LabItem[] {
  return requireArray(value, context).map((rawItem, index) => {
    const item = requireArray(rawItem, `${context} ${index + 1}`);
    return {
      label: requireString(item[0], `${context} ${index + 1} label`),
      target: requireNumber(item[1], `${context} ${index + 1} target`),
      feedback: typeof item[2] === 'string' ? item[2] : '',
    };
  });
}

function parseChoices(value: unknown, context: string): Choice[] {
  return requireArray(value, context).map((rawChoice, index) => {
    const choice = requireArray(rawChoice, `${context} ${index + 1}`);
    return {
      label: requireString(choice[0], `${context} ${index + 1} label`),
      feedback: requireString(choice[1], `${context} ${index + 1} feedback`),
      correct: requireNumber(choice[2], `${context} ${index + 1} correctness`) === 1,
    };
  });
}

function parseLabStep(value: unknown, modeTitle: string): LabStep {
  const row = requireArray(value, `${modeTitle} step`);
  const type = requireString(row[0], `${modeTitle} step type`);
  const title = requireString(row[1], `${modeTitle} step title`);

  if (type === 'r') {
    return { type, title, paragraphs: parseStringList(row[2], `${title} paragraphs`) };
  }
  if (type === 'm') {
    const items = requireArray(row[3], `${title} evidence`).map((rawItem, index) => {
      const item = requireArray(rawItem, `${title} evidence ${index + 1}`);
      return {
        label: requireString(item[0], `${title} evidence label`),
        detail: requireString(item[1], `${title} evidence detail`),
        correct: requireNumber(item[2], `${title} evidence correctness`) === 1,
      };
    });
    return {
      type,
      title,
      required: requireNumber(row[2], `${title} selection count`),
      items,
    };
  }
  if (type === 'o') {
    return { type, title, options: parseChoices(row[2], `${title} choices`) };
  }
  if (type === 'g' || type === 'h' || type === 'd') {
    return {
      type,
      title,
      categories: parseStringList(row[2], `${title} categories`),
      items: parseLabItems(row[3], `${title} items`),
    };
  }
  if (type === 's') {
    return {
      type,
      title,
      slots: parseStringList(row[2], `${title} argument slots`),
      items: parseLabItems(row[3], `${title} argument cards`),
    };
  }
  if (type === 'b') {
    const options = requireArray(row[2], `${title} choices`).map((rawChoice, index) => {
      const choice = requireArray(rawChoice, `${title} choice ${index + 1}`);
      return {
        label: requireString(choice[0], `${title} choice label`),
        consequence: requireString(choice[1], `${title} choice consequence`),
      };
    });
    return { type, title, options };
  }
  throw new Error(`Jenis langkah Lab tidak dikenal: ${type}.`);
}

function parseLabMode(value: unknown): LabMode {
  const row = requireArray(value, 'mode');
  const title = requireString(row[0], 'mode title');
  const tier = requireString(row[3], `${title} access`);
  const palette = PALETTES[title];
  if (!palette) throw new Error(`Gaya mode Lab tidak tersedia: ${title}.`);
  if (tier !== 'Gratis' && tier !== 'Plus') throw new Error(`Akses mode Lab tidak valid: ${title}.`);
  return {
    title,
    building: requireString(row[1], `${title} building`),
    description: requireString(row[2], `${title} description`),
    plus: tier === 'Plus',
    steps: requireArray(row[4], `${title} steps`).map((step) => parseLabStep(step, title)),
    ...palette,
  };
}

function parseMaterialPages(value: unknown, modeTitle: string): MaterialPage[] {
  return requireArray(value, `${modeTitle} material`).map((rawPage, index) => {
    const page = requireArray(rawPage, `${modeTitle} material ${index + 1}`);
    return {
      title: requireString(page[0], `${modeTitle} material title`),
      body: requireString(page[1], `${modeTitle} material body`),
    };
  });
}

const LAB_MODES = NALAR_DB.lab.map(parseLabMode);
const LAB_MODE_ARTWORK: Record<string, string> = {
  'Misi Detektif': 'misi-detektif.svg',
  'Bedah Informasi': 'bedah-informasi.svg',
  'Periksa Sumber': 'periksa-sumber.svg',
  'Uji Bukti': 'uji-bukti.svg',
  'Susun Argumen': 'susun-argumen.svg',
  'Simulasi Kasus': 'simulasi-kasus.svg',
};
const MATERIALS: Record<string, MaterialPage[]> = Object.fromEntries(
  Object.entries(NALAR_DB.materiLab).map(([title, pages]) => [
    title,
    parseMaterialPages(pages, title),
  ]),
);

function getPlusState() {
  return typeof window.nalarPlusActive === 'function' && window.nalarPlusActive();
}

function IntroStep({ step, onContinue }: { step: Extract<LabStep, { type: 'r' }>; onContinue: () => void }) {
  return (
    <section className="lab-game-card lab-game-card--intro">
      <h2>{step.title}</h2>
      {step.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      <button className="lab-action lab-action--primary" onClick={onContinue} type="button">
        Mulai
      </button>
    </section>
  );
}

function ChoiceStep({
  step,
  onResponse,
  onReview,
  onContinue,
}: {
  step: Extract<LabStep, { type: 'o' }>;
  onResponse: ResponseHandler;
  onReview: (entry: ReviewEntry) => void;
  onContinue: () => void;
}) {
  const [selected, setSelected] = useState<number | null>(null);
  const [status, setStatus] = useState<'wrong' | 'correct' | null>(null);

  function choose(index: number) {
    if (status === 'correct') return;
    const choice = step.options[index];
    setSelected(index);
    setStatus(choice.correct ? 'correct' : 'wrong');
    onResponse(choice.correct, choice.feedback);
    onReview({ question: step.title, answer: choice.label, correct: choice.correct });
  }

  return (
    <section className="lab-game-card">
      <h2>{step.title}</h2>
      <div className="lab-option-list">
        {step.options.map((choice, index) => (
          <button
            aria-pressed={selected === index}
            className={`lab-option${selected === index ? status === 'correct' ? ' is-correct' : ' is-wrong' : ''}`}
            key={choice.label}
            onClick={() => choose(index)}
            type="button"
          >
            <span>{choice.label}</span>
            {selected === index && <small>{choice.feedback}</small>}
          </button>
        ))}
      </div>
      {status === 'correct' && (
        <button className="lab-action lab-action--primary" onClick={onContinue} type="button">
          Lanjut
        </button>
      )}
      {status === 'wrong' && (
        <button className="lab-action lab-action--secondary" onClick={() => { setSelected(null); setStatus(null); }} type="button">
          Coba lagi
        </button>
      )}
    </section>
  );
}

function SelectEvidenceStep({
  step,
  onResponse,
  onReview,
  onContinue,
}: {
  step: Extract<LabStep, { type: 'm' }>;
  onResponse: ResponseHandler;
  onReview: (entry: ReviewEntry) => void;
  onContinue: () => void;
}) {
  const [selected, setSelected] = useState<number[]>([]);
  const [status, setStatus] = useState<'wrong' | 'correct' | null>(null);
  const [notice, setNotice] = useState('');

  function toggle(index: number) {
    if (status === 'correct') return;
    setNotice('');
    setSelected((current) =>
      current.includes(index) ? current.filter((value) => value !== index) : [...current, index],
    );
  }

  function checkSelection() {
    if (selected.length !== step.required) {
      setNotice(`Pilih tepat ${step.required} petunjuk untuk melanjutkan.`);
      return;
    }
    const correct = selected.every((index) => step.items[index].correct);
    const answer = selected.map((index) => step.items[index].label).join('; ');
    setStatus(correct ? 'correct' : 'wrong');
    setNotice(
      correct
        ? 'Pilihanmu paling layak diperiksa.'
        : 'Ada petunjuk yang belum cukup kuat. Periksa kembali sumber dan konteksnya.',
    );
    onResponse(
      correct,
      selected.map((index) => step.items[index].detail).join(' '),
    );
    onReview({ question: step.title, answer, correct });
  }

  return (
    <section className="lab-game-card">
      <h2>{step.title}</h2>
      <p className="lab-game-card__hint">Pilih {step.required} petunjuk.</p>
      <div className="lab-evidence-grid">
        {step.items.map((item, index) => (
          <button
            aria-pressed={selected.includes(index)}
            className={`lab-evidence${selected.includes(index) ? ' is-selected' : ''}`}
            key={item.label}
            onClick={() => toggle(index)}
            type="button"
          >
            <b>{item.label}</b>
            <span>{item.detail}</span>
          </button>
        ))}
      </div>
      {notice && <p aria-live="polite" className={`lab-feedback${status === 'correct' ? ' is-good' : ''}`}>{notice}</p>}
      {status === 'correct' ? (
        <button className="lab-action lab-action--primary" onClick={onContinue} type="button">Lanjut</button>
      ) : status === 'wrong' ? (
        <button className="lab-action lab-action--secondary" onClick={() => { setSelected([]); setStatus(null); setNotice(''); }} type="button">
          Coba lagi
        </button>
      ) : (
        <button className="lab-action lab-action--primary" onClick={checkSelection} type="button">Periksa pilihan</button>
      )}
    </section>
  );
}

function ClassificationStep({
  step,
  onResponse,
  onReview,
  onContinue,
}: {
  step: Extract<LabStep, { type: 'g' | 'h' | 'd' }>;
  onResponse: ResponseHandler;
  onReview: (entry: ReviewEntry) => void;
  onContinue: () => void;
}) {
  const [assignments, setAssignments] = useState<Record<number, number>>({});
  const [status, setStatus] = useState<'wrong' | 'correct' | null>(null);

  function checkAnswers() {
    if (step.items.some((_, index) => assignments[index] === undefined)) return;
    const correct = step.items.every((item, index) => assignments[index] === item.target);
    setStatus(correct ? 'correct' : 'wrong');
    onResponse(
      correct,
      correct
        ? 'Tepat. Tiap temuan sudah ditempatkan pada kategori yang sesuai.'
        : 'Periksa kembali kalimat dan kategori yang kamu pilih.',
    );
    step.items.forEach((item, index) => {
      onReview({
        question: item.label,
        answer: step.categories[assignments[index]],
        correct: assignments[index] === item.target,
      });
    });
  }

  return (
    <section className="lab-game-card">
      <h2>{step.title}</h2>
      <div className="lab-classification-list">
        {step.items.map((item, itemIndex) => (
          <article className="lab-classification-item" key={item.label}>
            <p>{item.label}</p>
            <div aria-label={`Kategori untuk ${item.label}`} className="lab-category-list" role="group">
              {step.categories.map((category, categoryIndex) => (
                <button
                  aria-pressed={assignments[itemIndex] === categoryIndex}
                  className={assignments[itemIndex] === categoryIndex ? 'is-selected' : ''}
                  key={category}
                  onClick={() => {
                    if (status === 'correct') return;
                    setAssignments((current) => ({ ...current, [itemIndex]: categoryIndex }));
                    if (status === 'wrong') setStatus(null);
                  }}
                  type="button"
                >
                  {category}
                </button>
              ))}
            </div>
            {status && (
              <small className={assignments[itemIndex] === item.target ? 'is-good' : 'is-wrong'}>
                {status === 'wrong' && assignments[itemIndex] !== item.target
                  ? `Jawaban yang sesuai: ${step.categories[item.target]}. `
                  : ''}
                {item.feedback}
              </small>
            )}
          </article>
        ))}
      </div>
      {status === 'correct' ? (
        <button className="lab-action lab-action--primary" onClick={onContinue} type="button">Lanjut</button>
      ) : status === 'wrong' ? (
        <button className="lab-action lab-action--secondary" onClick={() => setStatus(null)} type="button">Perbaiki jawaban</button>
      ) : (
        <button
          className="lab-action lab-action--primary"
          disabled={step.items.some((_, index) => assignments[index] === undefined)}
          onClick={checkAnswers}
          type="button"
        >
          Periksa jawaban
        </button>
      )}
    </section>
  );
}

function ArgumentStep({
  step,
  onResponse,
  onReview,
  onContinue,
}: {
  step: Extract<LabStep, { type: 's' }>;
  onResponse: ResponseHandler;
  onReview: (entry: ReviewEntry) => void;
  onContinue: () => void;
}) {
  const [assignments, setAssignments] = useState<Record<number, number>>({});
  const [status, setStatus] = useState<'wrong' | 'correct' | null>(null);
  const isComplete = step.slots.every((_, index) => assignments[index] !== undefined);

  function assign(slotIndex: number, itemIndex: number) {
    setAssignments((current) => {
      const next = { ...current };
      Object.keys(next).forEach((key) => {
        if (next[Number(key)] === itemIndex) delete next[Number(key)];
      });
      next[slotIndex] = itemIndex;
      return next;
    });
    if (status === 'wrong') setStatus(null);
  }

  function checkTower() {
    if (!isComplete) return;
    const correct = step.slots.every((_, slotIndex) => step.items[assignments[slotIndex]]?.target === slotIndex);
    setStatus(correct ? 'correct' : 'wrong');
    onResponse(
      correct,
      correct
        ? 'Argumen tersusun dari alasan, bukti, hubungan, lalu kesimpulan.'
        : 'Susun kembali alasan dan bukti sebelum menempatkan kesimpulan.',
    );
    step.slots.forEach((slot, slotIndex) => {
      const selectedItem = step.items[assignments[slotIndex]];
      onReview({
        question: slot,
        answer: selectedItem?.label ?? 'Belum dipilih',
        correct: selectedItem?.target === slotIndex,
      });
    });
  }

  return (
    <section className="lab-game-card">
      <h2>{step.title}</h2>
      <p className="lab-game-card__hint">Pilih satu kartu yang paling sesuai untuk tiap tingkat.</p>
      <div className="lab-tower">
        {step.slots.map((slot, slotIndex) => (
          <label className="lab-tower__slot" key={slot}>
            <b>{slotIndex + 1}. {slot}</b>
            <select
              aria-label={`Kartu untuk ${slot}`}
              onChange={(event) => {
                if (event.target.value === '') {
                  setAssignments((current) => {
                    const next = { ...current };
                    delete next[slotIndex];
                    return next;
                  });
                  if (status === 'wrong') setStatus(null);
                  return;
                }
                assign(slotIndex, Number(event.target.value));
              }}
              value={assignments[slotIndex] ?? ''}
            >
              <option value="">Pilih kartu</option>
              {step.items.map((item, itemIndex) => {
                const usedInOtherSlot = Object.entries(assignments).some(
                  ([index, assigned]) => Number(index) !== slotIndex && assigned === itemIndex,
                );
                return (
                  <option disabled={usedInOtherSlot} key={`${item.label}-${itemIndex}`} value={itemIndex}>
                    {item.label}
                  </option>
                );
              })}
            </select>
            {status && assignments[slotIndex] !== undefined && (
              <small className={step.items[assignments[slotIndex]].target === slotIndex ? 'is-good' : 'is-wrong'}>
                {status === 'wrong' && step.items[assignments[slotIndex]].target !== slotIndex
                  ? 'Periksa posisi kartu ini.'
                  : 'Tingkat tersusun.'}
              </small>
            )}
          </label>
        ))}
      </div>
      {status === 'correct' ? (
        <button className="lab-action lab-action--primary" onClick={onContinue} type="button">Lanjut</button>
      ) : status === 'wrong' ? (
        <button className="lab-action lab-action--secondary" onClick={() => setStatus(null)} type="button">Perbaiki susunan</button>
      ) : (
        <button className="lab-action lab-action--primary" disabled={!isComplete} onClick={checkTower} type="button">
          Periksa susunan
        </button>
      )}
    </section>
  );
}

function ConversationStep({
  step,
  onReview,
  onContinue,
}: {
  step: Extract<LabStep, { type: 'b' }>;
  onReview: (entry: ReviewEntry) => void;
  onContinue: () => void;
}) {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <section className="lab-game-card">
      <div className="lab-chat">
        <span className="lab-chat__avatar" aria-hidden="true">•••</span>
        <p>{step.title}</p>
      </div>
      <div className="lab-option-list">
        {step.options.map((choice, index) => (
          <button
            aria-pressed={selected === index}
            className={`lab-option${selected === index ? ' is-selected' : ''}`}
            disabled={selected !== null}
            key={choice.label}
            onClick={() => {
              setSelected(index);
              onReview({ question: step.title, answer: choice.label });
            }}
            type="button"
          >
            <span>{choice.label}</span>
            {selected === index && <small>{choice.consequence}</small>}
          </button>
        ))}
      </div>
      {selected !== null && (
        <button className="lab-action lab-action--primary" onClick={onContinue} type="button">Lanjut</button>
      )}
    </section>
  );
}

function LabGame({ mode, onClose }: { mode: LabMode; onClose: () => void }) {
  const [stepIndex, setStepIndex] = useState(0);
  const [score, setScore] = useState({ right: 0, total: 0 });
  const [energy, setEnergy] = useState(() => window.nalarEnergy.get());
  const [review, setReview] = useState<ReviewEntry[]>([]);
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [finished, setFinished] = useState(false);
  const firstResponseRef = useRef(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const step = mode.steps[stepIndex];

  useEffect(() => {
    previousFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      previousFocusRef.current?.focus();
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  function respond(correct: boolean, text: string) {
    if (!firstResponseRef.current) {
      firstResponseRef.current = true;
      setScore((current) => ({
        right: current.right + (correct ? 1 : 0),
        total: current.total + 1,
      }));
      if (!correct && !mode.plus) setEnergy(window.nalarEnergy.spend());
    }
    setFeedback({ kind: correct ? 'good' : 'try', text });
  }

  function nextStep() {
    firstResponseRef.current = false;
    setFeedback(null);
    if (stepIndex + 1 >= mode.steps.length) {
      setFinished(true);
      return;
    }
    setStepIndex((current) => current + 1);
  }

  function addReview(entry: ReviewEntry) {
    setReview((current) => [...current, entry]);
  }

  const completeStep = (currentStep: LabStep) => {
    if (!currentStep) return null;
    switch (currentStep.type) {
      case 'r':
        return <IntroStep key={stepIndex} onContinue={nextStep} step={currentStep} />;
      case 'm':
        return (
          <SelectEvidenceStep
            key={stepIndex}
            onContinue={nextStep}
            onResponse={respond}
            onReview={addReview}
            step={currentStep}
          />
        );
      case 'o':
        return (
          <ChoiceStep
            key={stepIndex}
            onContinue={nextStep}
            onResponse={respond}
            onReview={addReview}
            step={currentStep}
          />
        );
      case 'g':
      case 'h':
      case 'd':
        return (
          <ClassificationStep
            key={stepIndex}
            onContinue={nextStep}
            onResponse={respond}
            onReview={addReview}
            step={currentStep}
          />
        );
      case 's':
        return (
          <ArgumentStep
            key={stepIndex}
            onContinue={nextStep}
            onResponse={respond}
            onReview={addReview}
            step={currentStep}
          />
        );
      case 'b':
        return <ConversationStep key={stepIndex} onContinue={nextStep} onReview={addReview} step={currentStep} />;
      default:
        return null;
    }
  };

  const energyLabel = getPlusState() ? '∞' : String(energy);
  const progressValue = finished ? mode.steps.length : stepIndex;

  return createPortal(
    <div aria-label={`Gameplay ${mode.title}`} aria-modal="true" className="lab-play" role="dialog">
      <div className="lab-play__column">
        <header className="lab-play__header">
          <button aria-label="Tutup gameplay" onClick={onClose} ref={closeRef} type="button">
            <svg aria-hidden="true" viewBox="0 0 24 24"><path d="m6 6 12 12M18 6 6 18" /></svg>
          </button>
          <div
            aria-label={`Langkah ${Math.min(stepIndex + 1, mode.steps.length)} dari ${mode.steps.length}`}
            aria-valuemax={mode.steps.length}
            aria-valuemin={0}
            aria-valuenow={progressValue}
            className="lab-play__progress"
            role="progressbar"
          >
            <i style={{ width: `${(progressValue / mode.steps.length) * 100}%` }} />
          </div>
          <span aria-label={`Energi ${energyLabel}`} className="lab-play__energy">
            <svg aria-hidden="true" viewBox="70 10 1160 1160"><use href="#nb-utuh" /></svg>
            <b>{energyLabel}</b>
          </span>
        </header>
        <span className="lab-play__tag">Contoh simulasi, bukan berita nyata</span>
        {!finished && step ? (
          <>
            <h1 className="lab-play__mode-title">{mode.title}</h1>
            {completeStep(step)}
            {feedback && (
              <p aria-live="polite" className={`lab-feedback${feedback.kind === 'good' ? ' is-good' : ''}`}>
                {feedback.text}
              </p>
            )}
          </>
        ) : (
          <section aria-labelledby="lab-result-title" className="lab-play__result lab-result">
            <img alt="" className="lab-result__mascot" height="120" src={window.nalarAsset('/assets/blue-owl-mascot.svg')} width="120" />
            <span className="lab-result__eyebrow">HASIL LAB</span>
            <div aria-label={`${score.right} dari ${score.total} benar pada percobaan pertama`} className="lab-play__stars">
              {[0, 1, 2].map((star) => (
                <span className={score.total > 0 && star < Math.ceil((score.right / score.total) * 3) ? 'is-on' : ''} key={star}>★</span>
              ))}
            </div>
            <h1 id="lab-result-title">{mode.title}</h1>
            <p className="lab-result__subtitle">{RESULT_LABELS[mode.title]}</p>
            <div className="lab-result__metrics">
              <div className="lab-result__metric is-blue"><small>Benar pertama</small><b>{score.total ? `${score.right}/${score.total}` : '—'}</b></div>
              <div className="lab-result__metric is-green"><small>Langkah</small><b>{mode.steps.length}</b></div>
              <div className="lab-result__metric is-orange"><small>Energi tersisa</small><b>{getPlusState() ? '∞' : energy}</b></div>
            </div>
            <p>{score.total ? 'Hasil ini mencatat pilihan pertamamu; kamu boleh mengulang mode kapan saja.' : 'Pilihanmu tersimpan sebagai simulasi keputusan.'}</p>
            {review.length > 0 && (
              <details className="lab-result__review">
                <summary>Lihat catatan jawaban</summary>
                <ul>
                  {review.map((entry, index) => (
                    <li key={`${entry.question}-${index}`}>
                      <b>{entry.question}</b>
                      <span>{entry.answer}</span>
                      {entry.correct !== undefined && (
                        <small className={entry.correct ? 'is-good' : 'is-wrong'}>
                          {entry.correct ? 'Tepat' : 'Perlu diperiksa'}
                        </small>
                      )}
                    </li>
                  ))}
                </ul>
              </details>
            )}
            <button className="lab-action lab-action--primary" onClick={onClose} type="button">Selesai</button>
          </section>
        )}
      </div>
    </div>,
    document.body,
  );
}

export default function LabNalar() {
  const [activeMode, setActiveMode] = useState<LabMode | null>(null);
  const [readerMode, setReaderMode] = useState<LabMode | null>(null);
  const [readerIndex, setReaderIndex] = useState(0);
  const [plusNotice, setPlusNotice] = useState<LabMode | null>(null);
  const [plusActive, setPlusActive] = useState(getPlusState);

  const closeReader = useCallback(() => setReaderMode(null), []);
  const closePlusNotice = useCallback(() => setPlusNotice(null), []);

  const openMode = useCallback((mode: LabMode) => {
    const currentPlusState = getPlusState();
    setPlusActive(currentPlusState);
    if (mode.plus && !currentPlusState) {
      setPlusNotice(mode);
      return;
    }
    setReaderIndex(0);
    setReaderMode(mode);
  }, []);

  useEffect(() => {
    const openReactLabMode = (modeIndex: number) => {
      const mode = LAB_MODES[modeIndex];
      if (mode) openMode(mode);
    };
    window.nalarReactLabMode = openReactLabMode;
    const refreshPlus = () => setPlusActive(getPlusState());
    window.addEventListener('focus', refreshPlus);
    window.addEventListener('nalar:plus-updated', refreshPlus);
    return () => {
      if (window.nalarReactLabMode === openReactLabMode) delete window.nalarReactLabMode;
      window.removeEventListener('focus', refreshPlus);
      window.removeEventListener('nalar:plus-updated', refreshPlus);
    };
  }, [openMode]);

  const materialPages = readerMode ? MATERIALS[readerMode.title] : undefined;
  const materialPage = materialPages?.[readerIndex];

  function beginGameplay() {
    if (!readerMode) return;
    setActiveMode(readerMode);
    setReaderMode(null);
  }

  return (
    <section className="view-section" id="view-lab">
      <div className="lab-page">
        <div className="lab-heading">
          <div>
            <h2>Pilih Mode Latihan</h2>
          </div>
        </div>
        <div className="lab-grid">
          {LAB_MODES.map((mode) => (
            <button
              className={`lab-tile${mode.plus && !plusActive ? ' is-locked' : ''}`}
              key={mode.title}
              onClick={() => openMode(mode)}
              style={{ '--lab-soft': mode.soft, '--lab-color': mode.accent } as CSSProperties}
              type="button"
            >
              <span className="lab-tile__top">
                <img alt="" loading="lazy" src={`${import.meta.env.BASE_URL}assets/lab/${LAB_MODE_ARTWORK[mode.title]}`} />
                <em className={mode.plus ? 'is-plus' : 'is-free'}>
                  {mode.plus && !plusActive ? 'TERKUNCI · PLUS' : mode.plus ? 'PLUS' : 'GRATIS'}
                </em>
              </span>
              <b>{mode.title}</b>
              <small>{mode.description}</small>
              <span className="lab-tile__arrow" aria-hidden="true">
                <svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6" /></svg>
              </span>
            </button>
          ))}
        </div>
      </div>

      <BottomSheet onClose={closeReader} open={readerMode !== null} title={readerMode ? `${readerMode.title} · Materi` : ''}>
        {readerMode && materialPage ? (
          <div className="lab-material">
            <p className="lab-material__progress">Materi {readerIndex + 1} dari {materialPages?.length ?? 0}</p>
            <article>
              <h3>{materialPage.title}</h3>
              <p>{materialPage.body}</p>
            </article>
            <div className="lab-sheet-actions">
              {readerIndex > 0 && (
                <button className="lab-action lab-action--secondary" onClick={() => setReaderIndex((index) => index - 1)} type="button">
                  Sebelumnya
                </button>
              )}
              {readerIndex + 1 < (materialPages?.length ?? 0) ? (
                <button className="lab-action lab-action--primary" onClick={() => setReaderIndex((index) => index + 1)} type="button">
                  Lanjut
                </button>
              ) : (
                <button className="lab-action lab-action--primary" onClick={beginGameplay} type="button">
                  Mulai bermain
                </button>
              )}
            </div>
          </div>
        ) : readerMode ? (
          <p aria-live="assertive">Materi untuk mode ini tidak dapat dimuat.</p>
        ) : null}
      </BottomSheet>

      <BottomSheet onClose={closePlusNotice} open={plusNotice !== null} title="Mode NALAR Plus">
        {plusNotice && (
          <div className="lab-plus-content">
            <p><strong>{plusNotice.title}</strong> terkunci untuk pengguna gratis.</p>
            <p>Aktifkan NALAR Plus untuk membuka mode ini.</p>
            <div className="lab-sheet-actions">
              <button className="lab-action lab-action--secondary" onClick={closePlusNotice} type="button">Nanti saja</button>
              <button
                className="lab-action lab-action--primary"
                onClick={() => {
                  closePlusNotice();
                  window.navigateTo('plus');
                }}
                type="button"
              >
                Lihat NALAR Plus
              </button>
            </div>
          </div>
        )}
      </BottomSheet>

      {activeMode && <LabGame key={activeMode.title} mode={activeMode} onClose={() => setActiveMode(null)} />}
    </section>
  );
}
