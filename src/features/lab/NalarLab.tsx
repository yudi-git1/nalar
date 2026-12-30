import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import { createPortal } from 'react-dom';
import BottomSheet from '../../components/BottomSheet';
import VictoryMockup from '../../components/VictoryMockup';
import { playSfx } from '../../audio/sfx';
import { getLocalizedNalarDb } from '../../data/nalarDb';
import { useNalarData } from '../../data/useNalarData';
import type { LabMode as LabContentMode, LabStep } from '../../data/types';
import { t } from '../../i18n';

export type LabMode = LabContentMode & { soft: string; accent: string };

type Feedback = { kind: 'good' | 'try'; text: string };
type ResponseHandler = (correct: boolean, text: string) => void;

const PALETTES: Record<string, { soft: string; accent: string }> = {
  'lab-misi-detektif': { soft: '#FFF0D6', accent: '#D4860A' },
  'lab-bedah-informasi': { soft: '#DCEEFF', accent: '#1769E8' },
  'lab-periksa-sumber': { soft: '#E5E2FA', accent: '#7C69EF' },
  'lab-uji-bukti': { soft: '#FFF0D6', accent: '#E59B1C' },
  'lab-susun-argumen': { soft: '#D4F3E4', accent: '#14A06F' },
  'lab-simulasi-kasus': { soft: '#FCE5D2', accent: '#F97316' },
};

const LAB_MODE_ARTWORK: Record<string, string> = {
  'Misi Detektif': 'misi-detektif.svg',
  'Bedah Informasi': 'bedah-informasi.svg',
  'Periksa Sumber': 'periksa-sumber.svg',
  'Uji Bukti': 'uji-bukti.svg',
  'Susun Argumen': 'susun-argumen.svg',
  'Simulasi Kasus': 'simulasi-kasus.svg',
};
const LAB_MODE_ARTWORK_BY_ID: Record<string, string> = {
  'lab-misi-detektif': 'misi-detektif.svg',
  'lab-bedah-informasi': 'bedah-informasi.svg',
  'lab-periksa-sumber': 'periksa-sumber.svg',
  'lab-uji-bukti': 'uji-bukti.svg',
  'lab-susun-argumen': 'susun-argumen.svg',
  'lab-simulasi-kasus': 'simulasi-kasus.svg',
};
const LAB_CONTENT = getLocalizedNalarDb('id').labModes;

export const LAB_MODES: LabMode[] = LAB_CONTENT.map((mode) => {
  const palette = PALETTES[mode.id];
  if (!palette) throw new Error(`Lab mode "${mode.id}" has no color palette.`);
  return { ...mode, ...palette };
});

function getPlusState() {
  return window.nalarData.getSnapshot().energy.isPlus;
}

function IntroStep({ step, onContinue }: { step: Extract<LabStep, { type: 'r' }>; onContinue: () => void }) {
  return (
    <section className="lab-game-card lab-game-card--intro">
      <h2>{step.title}</h2>
      {step.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      <button className="lab-action lab-action--primary" onClick={onContinue} type="button">
        {t('lab.start', window.nalarData.getSnapshot().settings.language)}
      </button>
    </section>
  );
}

function ChoiceStep({
  step,
  onResponse,
  onContinue,
}: {
  step: Extract<LabStep, { type: 'o' }>;
  onResponse: ResponseHandler;
  onContinue: () => void;
}) {
  const [selected, setSelected] = useState<number | null>(null);
  const [status, setStatus] = useState<'wrong' | 'correct' | null>(null);
  const locale = window.nalarData.getSnapshot().settings.language;

  function choose(index: number) {
    if (status === 'correct') return;
    const choice = step.options[index];
    setSelected(index);
    setStatus(choice.correct ? 'correct' : 'wrong');
    onResponse(choice.correct, choice.feedback);
  }

  return (
    <section className="lab-game-card">
      <h2>{step.title}</h2>
      <div className="lab-option-list">
        {step.options.map((choice, index) => (
          <button
            aria-pressed={selected === index}
            className={`lab-option${selected === index ? status === 'correct' ? ' is-correct' : ' is-wrong' : ''}`}
            key={choice.id}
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
        {t('lab.continue', window.nalarData.getSnapshot().settings.language)}
        </button>
      )}
      {status === 'wrong' && (
        <button className="lab-action lab-action--secondary" onClick={() => { setSelected(null); setStatus(null); }} type="button">
          {t('lab.retry', locale)}
        </button>
      )}
    </section>
  );
}

function SelectEvidenceStep({
  step,
  onResponse,
  onContinue,
}: {
  step: Extract<LabStep, { type: 'm' }>;
  onResponse: ResponseHandler;
  onContinue: () => void;
}) {
  const [selected, setSelected] = useState<number[]>([]);
  const [status, setStatus] = useState<'wrong' | 'correct' | null>(null);
  const [notice, setNotice] = useState('');
  const locale = window.nalarData.getSnapshot().settings.language;

  function toggle(index: number) {
    if (status === 'correct') return;
    setNotice('');
    setSelected((current) =>
      current.includes(index) ? current.filter((value) => value !== index) : [...current, index],
    );
  }

  function checkSelection() {
    if (selected.length !== step.required) {
      setNotice(t('lab.selectEvidenceCount', locale, { count: step.required }));
      return;
    }
    const correct = selected.every((index) => step.items[index].correct);
    setStatus(correct ? 'correct' : 'wrong');
    setNotice(
      correct
        ? t('lab.correctEvidence', locale)
        : t('lab.incorrectEvidence', locale),
    );
    onResponse(
      correct,
      selected.map((index) => step.items[index].detail).join(' '),
    );
  }

  return (
    <section className="lab-game-card">
      <h2>{step.title}</h2>
      <p className="lab-game-card__hint">{t('lab.selectEvidenceCount', locale, { count: step.required })}</p>
      <div className="lab-evidence-grid">
        {step.items.map((item, index) => (
          <button
            aria-pressed={selected.includes(index)}
            className={`lab-evidence${selected.includes(index) ? ' is-selected' : ''}`}
            key={item.id}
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
        <button className="lab-action lab-action--primary" onClick={onContinue} type="button">{t('lab.continue', window.nalarData.getSnapshot().settings.language)}</button>
      ) : status === 'wrong' ? (
        <button className="lab-action lab-action--secondary" onClick={() => { setSelected([]); setStatus(null); setNotice(''); }} type="button">
          {t('lab.retry', locale)}
        </button>
      ) : (
        <button className="lab-action lab-action--primary" onClick={checkSelection} type="button">{t('lab.checkChoices', window.nalarData.getSnapshot().settings.language)}</button>
      )}
    </section>
  );
}

function ClassificationStep({
  step,
  onResponse,
  onContinue,
}: {
  step: Extract<LabStep, { type: 'g' | 'h' | 'd' }>;
  onResponse: ResponseHandler;
  onContinue: () => void;
}) {
  const [assignments, setAssignments] = useState<Record<number, number>>({});
  const [status, setStatus] = useState<'wrong' | 'correct' | null>(null);
  const locale = window.nalarData.getSnapshot().settings.language;

  function checkAnswers() {
    if (step.items.some((_, index) => assignments[index] === undefined)) return;
    const correct = step.items.every((item, index) => assignments[index] === item.target);
    setStatus(correct ? 'correct' : 'wrong');
    onResponse(
      correct,
      correct
        ? t('lab.correctClassification', locale)
        : t('lab.incorrectClassification', locale),
    );
  }

  return (
    <section className="lab-game-card">
      <h2>{step.title}</h2>
      <div className="lab-classification-list">
        {step.items.map((item, itemIndex) => (
          <article className="lab-classification-item" key={item.id}>
            <p>{item.label}</p>
            <div aria-label={t('lab.categoryFor', locale, { item: item.label })} className="lab-category-list" role="group">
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
                  ? `${t('lab.correctAnswer', locale, { answer: step.categories[item.target] })} `
                  : ''}
                {item.feedback}
              </small>
            )}
          </article>
        ))}
      </div>
      {status === 'correct' ? (
        <button className="lab-action lab-action--primary" onClick={onContinue} type="button">{t('lab.continue', window.nalarData.getSnapshot().settings.language)}</button>
      ) : status === 'wrong' ? (
        <button className="lab-action lab-action--secondary" onClick={() => setStatus(null)} type="button">{t('lab.fixAnswer', window.nalarData.getSnapshot().settings.language)}</button>
      ) : (
        <button
          className="lab-action lab-action--primary"
          disabled={step.items.some((_, index) => assignments[index] === undefined)}
          onClick={checkAnswers}
          type="button"
        >
          {t('lab.checkAnswers', locale)}
        </button>
      )}
    </section>
  );
}

function ArgumentStep({
  step,
  onResponse,
  onContinue,
}: {
  step: Extract<LabStep, { type: 's' }>;
  onResponse: ResponseHandler;
  onContinue: () => void;
}) {
  const [assignments, setAssignments] = useState<Record<number, number>>({});
  const [status, setStatus] = useState<'wrong' | 'correct' | null>(null);
  const locale = window.nalarData.getSnapshot().settings.language;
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
        ? t('lab.correctArgument', locale)
        : t('lab.incorrectArgument', locale),
    );
  }

  return (
    <section className="lab-game-card">
      <h2>{step.title}</h2>
      <p className="lab-game-card__hint">{t('lab.arrangementHint', window.nalarData.getSnapshot().settings.language)}</p>
      <div className="lab-tower">
        {step.slots.map((slot, slotIndex) => (
          <label className="lab-tower__slot" key={slot}>
            <b>{slotIndex + 1}. {slot}</b>
            <select
              aria-label={t('lab.cardFor', locale, { slot })}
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
              <option value="">{t('lab.chooseCard', window.nalarData.getSnapshot().settings.language)}</option>
              {step.items.map((item, itemIndex) => {
                const usedInOtherSlot = Object.entries(assignments).some(
                  ([index, assigned]) => Number(index) !== slotIndex && assigned === itemIndex,
                );
                return (
                  <option disabled={usedInOtherSlot} key={item.id} value={itemIndex}>
                    {item.label}
                  </option>
                );
              })}
            </select>
            {status && assignments[slotIndex] !== undefined && (
              <small className={step.items[assignments[slotIndex]].target === slotIndex ? 'is-good' : 'is-wrong'}>
                {status === 'wrong' && step.items[assignments[slotIndex]].target !== slotIndex
                  ? t('lab.checkCardPosition', locale)
                  : t('lab.correctArrangement', locale)}
              </small>
            )}
          </label>
        ))}
      </div>
      {status === 'correct' ? (
        <button className="lab-action lab-action--primary" onClick={onContinue} type="button">{t('lab.continue', window.nalarData.getSnapshot().settings.language)}</button>
      ) : status === 'wrong' ? (
        <button className="lab-action lab-action--secondary" onClick={() => setStatus(null)} type="button">{t('lab.fixArrangement', window.nalarData.getSnapshot().settings.language)}</button>
      ) : (
        <button className="lab-action lab-action--primary" disabled={!isComplete} onClick={checkTower} type="button">
          {t('lab.checkArrangement', locale)}
        </button>
      )}
    </section>
  );
}

function ConversationStep({
  step,
  onContinue,
}: {
  step: Extract<LabStep, { type: 'b' }>;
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
            key={choice.id}
            onClick={() => {
              setSelected(index);
            }}
            type="button"
          >
            <span>{choice.label}</span>
            {selected === index && <small>{choice.consequence}</small>}
          </button>
        ))}
      </div>
      {selected !== null && (
        <button className="lab-action lab-action--primary" onClick={onContinue} type="button">{t('lab.continue', window.nalarData.getSnapshot().settings.language)}</button>
      )}
    </section>
  );
}

// ===== NALAR · Jelajah — Berbagi simulasi Lab React =====
export function LabGame({ mode, onClose }: { mode: LabMode; onClose: () => void }) {
  const data = useNalarData();
  const locale = data.settings.language;
  const localizedMode = useMemo(() => {
    const localized = getLocalizedNalarDb(locale).labModes.find((item) => item.id === mode.id);
    if (!localized) throw new Error(`Lab mode "${mode.id}" is missing from the localized database.`);
    return { ...localized, soft: mode.soft, accent: mode.accent };
  }, [locale, mode]);
  const [stepIndex, setStepIndex] = useState(0);
  const [score, setScore] = useState({ right: 0, total: 0 });
  const [energy, setEnergy] = useState(() => window.nalarData.getEnergyStatus().energy);
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [finished, setFinished] = useState(false);
  const firstResponseRef = useRef(false);
  const victoryPlayedRef = useRef(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const step = localizedMode.steps[stepIndex];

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
    playSfx(correct ? 'correct' : 'wrong');
    if (!firstResponseRef.current) {
      firstResponseRef.current = true;
      setScore((current) => ({
        right: current.right + (correct ? 1 : 0),
        total: current.total + 1,
      }));
      if (!correct && !mode.plus) {
        try {
          setEnergy(window.nalarEnergy.spend());
        } catch (error) {
          console.error('Energi tidak dapat disimpan.', error);
          window.showToast('Energi belum dapat disimpan di perangkat ini.');
        }
      }
    }
    setFeedback({ kind: correct ? 'good' : 'try', text });
  }

  function nextStep() {
    firstResponseRef.current = false;
    setFeedback(null);
    if (stepIndex + 1 >= mode.steps.length) {
      try {
        window.nalarData.recordLabCompletion(mode.id);
      } catch (error) {
        console.error('Progres Lab belum dapat disimpan.', error);
        window.showToast('Progres Lab belum dapat disimpan di perangkat ini.');
        return;
      }
      if (!victoryPlayedRef.current) {
        victoryPlayedRef.current = true;
        playSfx('victory');
      }
      setFinished(true);
      return;
    }
    setStepIndex((current) => current + 1);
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
            step={currentStep}
          />
        );
      case 'o':
        return (
          <ChoiceStep
            key={stepIndex}
            onContinue={nextStep}
            onResponse={respond}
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
            step={currentStep}
          />
        );
      case 's':
        return (
          <ArgumentStep
            key={stepIndex}
            onContinue={nextStep}
            onResponse={respond}
            step={currentStep}
          />
        );
      case 'b':
        return <ConversationStep key={stepIndex} onContinue={nextStep} step={currentStep} />;
      default:
        return null;
    }
  };

  const energyLabel = getPlusState() ? '∞' : String(energy);
  const progressValue = finished ? mode.steps.length : stepIndex;

  return createPortal(
    <div aria-label={`${t('lab.gameplayLabel', locale)} ${localizedMode.title}`} aria-modal="true" className="lab-play" role="dialog">
      <div className="lab-play__column">
        <header className="lab-play__header">
          <button aria-label={t('lab.closeGameplay', locale)} onClick={onClose} ref={closeRef} type="button">
            <svg aria-hidden="true" viewBox="0 0 24 24"><path d="m6 6 12 12M18 6 6 18" /></svg>
          </button>
          <div
            aria-label={t('lab.stepProgress', locale, { current: Math.min(stepIndex + 1, mode.steps.length), total: mode.steps.length })}
            aria-valuemax={mode.steps.length}
            aria-valuemin={0}
            aria-valuenow={progressValue}
            className="lab-play__progress"
            role="progressbar"
          >
            <i style={{ width: `${(progressValue / mode.steps.length) * 100}%` }} />
          </div>
          <span aria-label={t('lab.energyLabel', locale, { energy: energyLabel })} className="lab-play__energy">
            <svg aria-hidden="true" viewBox="70 10 1160 1160"><use href="#nb-utuh" /></svg>
            <b>{energyLabel}</b>
          </span>
        </header>
        {!finished && step ? (
          <>
            <h1 className="lab-play__mode-title">{localizedMode.title}</h1>
            {completeStep(step)}
            {feedback && (
              <p aria-live="polite" className={`lab-feedback${feedback.kind === 'good' ? ' is-good' : ''}`}>
                {feedback.text}
              </p>
            )}
          </>
        ) : (
          <VictoryMockup
            metrics={[
              { label: t('lab.firstTryCorrect', locale), value: score.total ? score.right : '—', format: (count) => `${count}/${score.total}`, tone: 'blue' },
              { label: t('lab.steps', locale), value: mode.steps.length, tone: 'green' },
              { label: t('lab.energyRemaining', locale), value: getPlusState() ? '∞' : energy, tone: 'orange' },
            ]}
            subtitle={t('lab.trainingCompleteDetail', locale, { mode: localizedMode.title })}
            title={t('lab.trainingComplete', locale)}
          >
            <button className="lab-action lab-action--primary win-result__continue" onClick={onClose} type="button">
              {t('lab.finish', locale)}
            </button>
          </VictoryMockup>
        )}
      </div>
    </div>,
    document.body,
  );
}

export default function NalarLab() {
  const data = useNalarData();
  const locale = data.settings.language;
  const localizedModes = useMemo(
    () => getLocalizedNalarDb(locale).labModes.map((mode) => {
      const sourceMode = LAB_MODES.find((item) => item.id === mode.id);
      if (!sourceMode) throw new Error(`Lab mode "${mode.id}" is missing from the source database.`);
      return { ...mode, soft: sourceMode.soft, accent: sourceMode.accent };
    }),
    [locale],
  );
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
      const mode = localizedModes[modeIndex];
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
  }, [openMode, locale]);

  const materialPages = readerMode
    ? getLocalizedNalarDb(locale).labMaterials[readerMode.id] ?? []
    : undefined;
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
            <h2>{t('lab.trainingMode', locale)}</h2>
          </div>
        </div>
        <div className="lab-grid">
          {localizedModes.map((mode) => (
            <button
              className={`lab-tile${mode.plus && !plusActive ? ' is-locked' : ''}`}
              key={mode.id}
              onClick={() => openMode(mode)}
              style={{ '--lab-soft': mode.soft, '--lab-color': mode.accent } as CSSProperties}
              type="button"
            >
              <span className="lab-tile__top">
                <img alt="" loading="lazy" src={`${import.meta.env.BASE_URL}assets/lab/${LAB_MODE_ARTWORK_BY_ID[mode.id] ?? LAB_MODE_ARTWORK[mode.title]}`} />
                <em className={mode.plus ? 'is-plus' : 'is-free'}>
                  {mode.plus && !plusActive
                    ? t('lab.lockedPlus', locale)
                    : mode.plus
                      ? t('lab.plus', locale)
                      : t('lab.free', locale)}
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

      <BottomSheet onClose={closeReader} open={readerMode !== null} title={readerMode ? `${readerMode.title} · ${t('lab.materialSuffix', locale)}` : ''}>
        {readerMode && materialPage ? (
          <div className="lab-material">
            <article>
              <h3>{materialPage.title}</h3>
              <p>{materialPage.body}</p>
            </article>
            <div className="lab-sheet-actions">
              {readerIndex > 0 && (
                <button className="lab-action lab-action--secondary" onClick={() => setReaderIndex((index) => index - 1)} type="button">
                  {t('lab.previous', locale)}
                </button>
              )}
              {readerIndex + 1 < (materialPages?.length ?? 0) ? (
                <button className="lab-action lab-action--primary" onClick={() => setReaderIndex((index) => index + 1)} type="button">
                  {t('lab.continue', locale)}
                </button>
              ) : (
                <button className="lab-action lab-action--primary" onClick={beginGameplay} type="button">
                  {t('lab.startPlaying', locale)}
                </button>
              )}
            </div>
          </div>
        ) : readerMode ? (
          <p aria-live="assertive">{t('lab.materialUnavailable', locale)}</p>
        ) : null}
      </BottomSheet>

      <BottomSheet onClose={closePlusNotice} open={plusNotice !== null} title={t('lab.plusModeTitle', locale)}>
        {plusNotice && (
          <div className="lab-plus-content">
            <p>
              <strong>{localizedModes.find((mode) => mode.id === plusNotice.id)?.title ?? plusNotice.title}</strong>
              {` ${t('lab.plusLockedSuffix', locale)}`}
            </p>
            <p>{t('lab.plusUnlock', locale)}</p>
            <div className="lab-sheet-actions">
              <button className="lab-action lab-action--secondary" onClick={closePlusNotice} type="button">
                {t('lab.maybeLater', locale)}
              </button>
              <button
                className="lab-action lab-action--primary"
                onClick={() => {
                  closePlusNotice();
                  window.navigateTo('plus');
                }}
                type="button"
              >
                {t('lab.viewPlus', locale)}
              </button>
            </div>
          </div>
        )}
      </BottomSheet>

      {activeMode && <LabGame key={activeMode.id} mode={activeMode} onClose={() => setActiveMode(null)} />}
    </section>
  );
}
