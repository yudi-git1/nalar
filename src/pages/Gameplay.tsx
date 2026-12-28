import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { BAB1_GAMEPLAY, type GameplayQuestion } from '../data/nalarDb';
import '../styles/gameplay.css';

type EnergyStatus = {
  energy: number;
  max: number;
  isPlus: boolean;
};

type Feedback = {
  tone: 'good' | 'bad';
  text: string;
};

const EMPTY_ENERGY: EnergyStatus = { energy: 10, max: 10, isPlus: false };
const WIN_MASCOT = '/assets/mascot-win.svg';
const OWL_MASCOT = '/assets/blue-owl-mascot.svg';

function readEnergyStatus(): EnergyStatus {
  const status = window.nalarEnergy?.getStatus();
  return status
    ? { energy: status.energy, max: status.max, isPlus: status.isPlus }
    : EMPTY_ENERGY;
}

function stableIndices(length: number, seed: string) {
  let value = 2166136261;
  for (const character of seed) {
    value = Math.imul(value ^ character.charCodeAt(0), 16777619);
  }
  const result = Array.from({ length }, (_, index) => index);
  for (let index = result.length - 1; index > 0; index -= 1) {
    value = (Math.imul(value, 1664525) + 1013904223) | 0;
    const swap = (value >>> 0) % (index + 1);
    [result[index], result[swap]] = [result[swap], result[index]];
  }
  return result;
}

function activityName(question: GameplayQuestion) {
  if (question.activity === 'trust-check') return 'Percaya atau cek?';
  if (question.activity === 'read-mark') return 'Baca dan tandai';
  if (question.chat) return 'Obrolan';
  if (question.type === 'guess') return 'Tebak dulu';
  if (question.type === 'multi') return 'Pilih banyak';
  if (question.type === 'connect') return 'Sambungkan';
  if (question.type === 'order') return 'Susun urutan';
  if (question.type === 'group') return 'Kelompokkan';
  return 'Pilih jawaban';
}

function BrokenBrain({ idPrefix, className }: { idPrefix: string; className: string }) {
  const leftClip = `${idPrefix}-brain-left`;
  const rightClip = `${idPrefix}-brain-right`;
  return (
    <svg aria-hidden="true" className={className} viewBox="70 10 1160 1160">
      <defs>
        <clipPath id={leftClip}><rect height="1160" width="580" x="70" y="10" /></clipPath>
        <clipPath id={rightClip}><rect height="1160" width="580" x="650" y="10" /></clipPath>
      </defs>
      <g className="gameplay__brain-fragment is-left" clipPath={`url(#${leftClip})`}>
        <use href="#nb-utuh" />
      </g>
      <g className="gameplay__brain-fragment is-right" clipPath={`url(#${rightClip})`}>
        <use href="#nb-utuh" />
      </g>
    </svg>
  );
}

export default function Gameplay() {
  const [launch, setLaunch] = useState<NalarGameplayLaunch | null>(null);
  const [phase, setPhase] = useState<'reading' | 'question' | 'result'>('reading');
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>([]);
  const [connected, setConnected] = useState<number[]>([]);
  const [selectedConnection, setSelectedConnection] = useState<number | null>(null);
  const [ordered, setOrdered] = useState<number[]>([]);
  const [grouped, setGrouped] = useState<Record<number, number>>({});
  const [selectedGroupItem, setSelectedGroupItem] = useState<number | null>(null);
  const [wrongMarks, setWrongMarks] = useState<string[]>([]);
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [resolved, setResolved] = useState(false);
  const [busy, setBusy] = useState(false);
  const [firstCorrect, setFirstCorrect] = useState(0);
  const [energy, setEnergy] = useState(readEnergyStatus);
  const [brainHit, setBrainHit] = useState(false);
  const [energyOut, setEnergyOut] = useState(false);
  const [storyOpen, setStoryOpen] = useState(false);
  const [resultXP, setResultXP] = useState(0);
  const [bossUnlockedNext, setBossUnlockedNext] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const attemptsRef = useRef(0);
  const wrongTimerRef = useRef<number | null>(null);
  const launchTriggerRef = useRef<HTMLElement | null>(null);

  const isBoss = launch?.boss ?? false;
  const level = useMemo(
    () => launch?.chapterId === 1
      ? BAB1_GAMEPLAY.find((item) => item.number === launch.levelNumber)
      : undefined,
    [launch],
  );
  const question = phase === 'question' ? level?.questions[questionIndex] : undefined;
  const percent = energy.isPlus ? 100 : Math.max(0, Math.min(100, (energy.energy / energy.max) * 100));

  const clearQuestionState = useCallback(() => {
    setSelectedAnswer(null);
    setSelectedAnswers([]);
    setConnected([]);
    setSelectedConnection(null);
    setOrdered([]);
    setGrouped({});
    setSelectedGroupItem(null);
    setWrongMarks([]);
    setFeedback(null);
    setResolved(false);
    setBusy(false);
    setBrainHit(false);
    attemptsRef.current = 0;
  }, []);

  const begin = useCallback((nextLaunch: NalarGameplayLaunch) => {
    if (nextLaunch.chapterId !== 1) return;
    const target = BAB1_GAMEPLAY.find((item) => item.number === nextLaunch.levelNumber);
    if (!target || target.questions.length !== 10) {
      setErrorMessage('Data level Bab 1 tidak lengkap. Muat ulang aplikasi untuk mencoba lagi.');
      return;
    }
    setErrorMessage('');
    setLaunch(nextLaunch);
    setPhase(nextLaunch.boss ? 'question' : 'reading');
    setQuestionIndex(0);
    setFirstCorrect(0);
    setResultXP(0);
    setBossUnlockedNext(false);
    setStoryOpen(false);
    clearQuestionState();
    const currentEnergy = readEnergyStatus();
    setEnergy(currentEnergy);
    setEnergyOut(!currentEnergy.isPlus && currentEnergy.energy === 0);
  }, [clearQuestionState]);

  const closeGameplay = useCallback(() => {
    if (wrongTimerRef.current !== null) {
      window.clearTimeout(wrongTimerRef.current);
      wrongTimerRef.current = null;
    }
    setBrainHit(false);
    setLaunch(null);
    setStoryOpen(false);
    setEnergyOut(false);
    window.setTimeout(() => launchTriggerRef.current?.focus(), 0);
  }, []);

  useEffect(() => {
    const onLaunch = (event: Event) => {
      const detail = (event as CustomEvent<NalarGameplayLaunch>).detail;
      if (!detail) return;
      launchTriggerRef.current = document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
      begin(detail);
    };
    const onEnergyChange = () => {
      const next = readEnergyStatus();
      setEnergy(next);
      if (next.isPlus || next.energy > 0) setEnergyOut(false);
    };
    const onClose = () => closeGameplay();
    window.addEventListener('nalar:open-gameplay', onLaunch);
    window.addEventListener('nalar:energy-change', onEnergyChange);
    window.addEventListener('nalar:close-gameplay', onClose);
    return () => {
      window.removeEventListener('nalar:open-gameplay', onLaunch);
      window.removeEventListener('nalar:energy-change', onEnergyChange);
      window.removeEventListener('nalar:close-gameplay', onClose);
    };
  }, [begin, closeGameplay]);

  useEffect(() => {
    if (!launch) return undefined;
    const timer = window.setInterval(() => setEnergy(readEnergyStatus()), 1000);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (storyOpen) setStoryOpen(false);
        else if (document.querySelector('.energy-popup-backdrop:not([hidden])')) return;
        else closeGameplay();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.documentElement.style.overflow = 'hidden';
    return () => {
      window.clearInterval(timer);
      window.removeEventListener('keydown', onKeyDown);
      document.documentElement.style.overflow = '';
    };
  }, [closeGameplay, launch, storyOpen]);

  useEffect(() => () => {
    if (wrongTimerRef.current !== null) window.clearTimeout(wrongTimerRef.current);
  }, []);

  const succeedQuestion = useCallback((message: string) => {
    if (attemptsRef.current === 0) setFirstCorrect((count) => count + 1);
    setResolved(true);
    setBusy(false);
    setFeedback({ tone: 'good', text: message });
    setWrongMarks([]);
  }, []);

  const registerWrong = useCallback((marks: string[], reset: () => void) => {
    if (!question) return;
    attemptsRef.current += 1;
    setBusy(true);
    setBrainHit(true);
    setWrongMarks(marks);
    setFeedback({ tone: 'bad', text: 'Belum tepat. Coba lagi.' });
    if (question.type !== 'guess') {
      if (!window.nalarEnergy) {
        setErrorMessage('Sistem Energi Otak belum siap. Muat ulang aplikasi untuk melanjutkan.');
      } else {
        const remaining = window.nalarEnergy.spend();
        const nextEnergy = readEnergyStatus();
        setEnergy(nextEnergy);
        if (!nextEnergy.isPlus && remaining === 0) setEnergyOut(true);
      }
    }
    if (wrongTimerRef.current !== null) window.clearTimeout(wrongTimerRef.current);
    wrongTimerRef.current = window.setTimeout(() => {
      reset();
      setWrongMarks([]);
      setBusy(false);
      setBrainHit(false);
      wrongTimerRef.current = null;
    }, 650);
  }, [question]);

  const finishLevel = useCallback(() => {
    if (!launch) return;
    if (typeof window.completeGameplayLevel !== 'function') {
      setErrorMessage('Penyimpanan progres belum siap. Muat ulang aplikasi sebelum menutup level.');
      return;
    }
    try {
      const completion = window.completeGameplayLevel(
        launch.chapterId,
        launch.quizKey,
        launch.boss ? 50 : 20,
      );
      setResultXP(completion.xpAwarded);
      setBossUnlockedNext(completion.nextChapterUnlocked);
      setPhase('result');
      setFeedback(null);
    } catch (error) {
      console.error('Gameplay Bab 1 gagal menyimpan progres.', error);
      setErrorMessage(error instanceof Error ? error.message : 'Progres level gagal disimpan.');
    }
  }, [launch]);

  const nextQuestion = useCallback(() => {
    if (!resolved || !level) return;
    if (questionIndex === level.questions.length - 1) {
      finishLevel();
      return;
    }
    setQuestionIndex((index) => index + 1);
    clearQuestionState();
  }, [clearQuestionState, finishLevel, level, questionIndex, resolved]);

  const checkSelectedAnswer = useCallback(() => {
    if (!question || busy || resolved) return;
    if (question.type === 'choice' || question.type === 'guess') {
      if (selectedAnswer === null) return;
      if (selectedAnswer === question.answer) {
        succeedQuestion(`Benar! ${question.explanation}`);
      } else {
        registerWrong([`option-${selectedAnswer}`], () => setSelectedAnswer(null));
      }
      return;
    }
    if (question.type === 'multi') {
      if (!selectedAnswers.length) return;
      const selected = [...selectedAnswers].sort((a, b) => a - b);
      const answers = [...question.answers].sort((a, b) => a - b);
      if (selected.length === answers.length && selected.every((item, index) => item === answers[index])) {
        succeedQuestion(`Benar! ${question.explanation}`);
      } else {
        registerWrong(selected.map((index) => `option-${index}`), () => setSelectedAnswers([]));
      }
    }
  }, [busy, question, registerWrong, resolved, selectedAnswer, selectedAnswers, succeedQuestion]);

  const chooseConnection = useCallback((side: 'left' | 'right', index: number) => {
    if (!question || question.type !== 'connect' || busy || resolved) return;
    if (side === 'left') {
      if (connected.includes(index)) return;
      setSelectedConnection(index);
      return;
    }
    if (selectedConnection === null || connected.includes(index)) return;
    if (selectedConnection === index) {
      const nextConnected = [...connected, index];
      setConnected(nextConnected);
      setSelectedConnection(null);
      if (nextConnected.length === question.pairs.length) {
        succeedQuestion(`Tepat! ${question.explanation}`);
      }
    } else {
      const left = selectedConnection;
      registerWrong(
        [`connect-left-${left}`, `connect-right-${index}`],
        () => setSelectedConnection(null),
      );
    }
  }, [busy, connected, question, registerWrong, resolved, selectedConnection, succeedQuestion]);

  const chooseOrderItem = useCallback((index: number) => {
    if (!question || question.type !== 'order' || busy || resolved || ordered.includes(index)) return;
    const expected = question.sequence[ordered.length];
    if (index !== expected) {
      registerWrong([`order-${index}`], () => undefined);
      return;
    }
    const nextOrder = [...ordered, index];
    setOrdered(nextOrder);
    if (nextOrder.length === question.sequence.length) {
      succeedQuestion(`Urutannya tepat. ${question.explanation}`);
    } else {
      setFeedback({ tone: 'good', text: 'Tepat, lanjutkan urutannya.' });
    }
  }, [busy, ordered, question, registerWrong, resolved, succeedQuestion]);

  const assignGroup = useCallback((groupIndex: number) => {
    if (!question || question.type !== 'group' || busy || resolved || selectedGroupItem === null) return;
    const itemIndex = selectedGroupItem;
    if (question.items[itemIndex].group !== groupIndex) {
      registerWrong([`group-item-${itemIndex}`], () => setSelectedGroupItem(null));
      return;
    }
    const nextGrouped = { ...grouped, [itemIndex]: groupIndex };
    setGrouped(nextGrouped);
    setSelectedGroupItem(null);
    if (Object.keys(nextGrouped).length === question.items.length) {
      succeedQuestion(`Semua kelompok tepat. ${question.explanation}`);
    } else {
      setFeedback({ tone: 'good', text: 'Tepat, pilih pernyataan berikutnya.' });
    }
  }, [busy, grouped, question, registerWrong, resolved, selectedGroupItem, succeedQuestion]);

  const startNextLevel = useCallback(() => {
    if (!launch || launch.levelNumber >= 15) {
      closeGameplay();
      return;
    }
    const nextNumber = launch.levelNumber + 1;
    const nextEntry = window.getLearningPathSnapshot()
      .chapters.find((chapter) => chapter.id === 1)?.entries[nextNumber - 1];
    if (!nextEntry?.quizKey) {
      setErrorMessage('Level berikutnya belum tersedia di jalur belajar.');
      return;
    }
    begin({
      chapterId: 1,
      levelNumber: nextNumber,
      quizKey: nextEntry.quizKey,
      title: nextEntry.title,
      boss: nextEntry.exam,
    });
  }, [begin, closeGameplay, launch]);

  if (!launch || !level) return null;

  const choiceOptions = question && (question.type === 'choice' || question.type === 'guess' || question.type === 'multi')
    ? stableIndices(question.options.length, question.id)
    : [];
  const answerQuestionType = question?.type === 'choice' || question?.type === 'guess' || question?.type === 'multi';
  const questionCount = level.questions.length;

  const header = (
    <header className="gameplay__header">
      <button
        aria-label="Keluar dari level"
        className="gameplay__exit"
        onClick={closeGameplay}
        type="button"
      >
        ×
      </button>
      <div aria-label={`Progres soal ${Math.min(questionIndex + (resolved ? 1 : 0), questionCount)} dari ${questionCount}`} className="gameplay__progress" role="progressbar" aria-valuemax={questionCount} aria-valuenow={phase === 'result' ? questionCount : questionIndex}>
        <i style={{ width: `${phase === 'result' ? 100 : phase === 'question' ? questionIndex / questionCount * 100 : 0}%` }} />
      </div>
      <button
        aria-label={`Energi Otak: ${energy.isPlus ? 'tanpa batas' : `${energy.energy} dari ${energy.max}`}. Tidak dapat dibuka selama level berlangsung.`}
        className={`gameplay__energy${energy.energy === 0 && !energy.isPlus ? ' is-empty' : ''}`}
        disabled
        title="Energi Otak tidak dapat dibuka saat level berlangsung"
        type="button"
      >
        <span className={`gameplay__brain${energy.energy === 0 && !energy.isPlus ? ' is-broken' : ''}${brainHit ? ' is-hit' : ''}`} aria-hidden="true">
          {energy.energy === 0 && !energy.isPlus ? (
            <BrokenBrain className="gameplay__brain-break" idPrefix="gameplay-hud" />
          ) : (
            <>
              <svg className="gameplay__brain-base" viewBox="70 10 1160 1160">
              <use href="#nb-utuh" />
              </svg>
              <span className="gameplay__brain-fill" style={{ height: `${percent}%` }}>
              <svg viewBox="70 10 1160 1160">
                <use href="#nb-utuh" />
              </svg>
              </span>
            </>
          )}
          {brainHit && <span className="gameplay__brain-percent">{Math.round(percent)}%</span>}
        </span>
        <span>{energy.isPlus ? '∞' : energy.energy}</span>
      </button>
    </header>
  );

  return createPortal(
    <div className="gameplay-overlay" role="dialog" aria-modal="true" aria-label={`Bab 1, ${level.title}`}>
      <div className="gameplay">
        <main className="gameplay__main">
          {header}
          <div className="gameplay__title-row">
            <div>
              <h1>{phase === 'result' ? (isBoss ? 'Kasus terpecahkan!' : 'Level selesai!') : level.title}</h1>
            </div>
            {isBoss && (
              <button className="gameplay__story-button" onClick={() => setStoryOpen(true)} type="button">
                Lihat cerita
              </button>
            )}
          </div>

          {errorMessage && <p className="gameplay__error" role="alert">{errorMessage}</p>}

          {phase === 'reading' && (
            <section className="gameplay__reading" aria-label="Kartu baca">
              <small>BACAAN · {level.source}</small>
              <p>{level.reading}</p>
            </section>
          )}

          {phase === 'question' && question && (
            <section aria-live="polite" className="gameplay__question-area">
              {question.chat && (
                <div className="gameplay__chat" aria-label="Obrolan contoh">
                  {question.example && <small className="gameplay__fiction-label">Contoh buatan</small>}
                  {question.chat.map((line, index) => (
                    <div className={`gameplay__chat-line${line.speaker === 'Nala' ? ' is-nala' : ''}`} key={`${question.id}-chat-${index}`}>
                      {line.speaker === 'Nala'
                        ? <img alt="" src={OWL_MASCOT} />
                        : <span aria-hidden="true" className="gameplay__avatar">{line.speaker.slice(0, 1)}</span>}
                      <p><b>{line.speaker}</b>{line.text}</p>
                    </div>
                  ))}
                </div>
              )}
              {question.example && !question.chat && (
                <span className="gameplay__fiction-label">Contoh buatan</span>
              )}
              <div className="gameplay__prompt">
                <small>{activityName(question)}{question.memory ? ' · Ingat lagi' : ''}</small>
                <h2>{question.prompt}</h2>
              </div>

              {(question.type === 'choice' || question.type === 'guess' || question.type === 'multi') && (
                <div className="gameplay__options">
                  {choiceOptions.map((optionIndex, orderIndex) => {
                    const selected = question.type === 'multi'
                      ? selectedAnswers.includes(optionIndex)
                      : selectedAnswer === optionIndex;
                    const wrong = wrongMarks.includes(`option-${optionIndex}`);
                    return (
                      <button
                        aria-pressed={selected}
                        className={`gameplay__option${selected ? ' is-selected' : ''}${wrong ? ' is-wrong' : ''}${resolved && selected ? ' is-correct' : ''}`}
                        disabled={resolved || busy}
                        key={`${question.id}-${optionIndex}`}
                        onClick={() => {
                          if (question.type === 'multi') {
                            setSelectedAnswers((current) => current.includes(optionIndex)
                              ? current.filter((value) => value !== optionIndex)
                              : [...current, optionIndex]);
                          } else {
                            setSelectedAnswer(optionIndex);
                          }
                        }}
                        type="button"
                      >
                        <span className="gameplay__option-number">{orderIndex + 1}</span>
                        {question.options[optionIndex]}
                      </button>
                    );
                  })}
                </div>
              )}

              {question.type === 'connect' && (
                <div className="gameplay__connect">
                  <div className="gameplay__connect-column">
                    {question.pairs.map((pair, index) => (
                      <button
                        aria-pressed={selectedConnection === index}
                        className={`gameplay__option${selectedConnection === index ? ' is-selected' : ''}${connected.includes(index) ? ' is-correct' : ''}${wrongMarks.includes(`connect-left-${index}`) ? ' is-wrong' : ''}`}
                        disabled={connected.includes(index) || resolved || busy}
                        key={`${question.id}-left-${index}`}
                        onClick={() => chooseConnection('left', index)}
                        type="button"
                      >
                        {pair.left}
                      </button>
                    ))}
                  </div>
                  <div className="gameplay__connect-column">
                    {stableIndices(question.pairs.length, `${question.id}-right`).map((index) => (
                      <button
                        className={`gameplay__option${connected.includes(index) ? ' is-correct' : ''}${wrongMarks.includes(`connect-right-${index}`) ? ' is-wrong' : ''}`}
                        disabled={connected.includes(index) || resolved || busy}
                        key={`${question.id}-right-${index}`}
                        onClick={() => chooseConnection('right', index)}
                        type="button"
                      >
                        {question.pairs[index].right}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {question.type === 'order' && (
                <div className="gameplay__order">
                  <ol aria-label="Urutan yang sudah disusun">
                    {ordered.map((index) => <li key={`${question.id}-ordered-${index}`}>{question.items[index]}</li>)}
                  </ol>
                  <div className="gameplay__options">
                    {stableIndices(question.items.length, question.id).map((index) => (
                      <button
                        className={`gameplay__option${ordered.includes(index) ? ' is-correct' : ''}${wrongMarks.includes(`order-${index}`) ? ' is-wrong' : ''}`}
                        disabled={ordered.includes(index) || resolved || busy}
                        key={`${question.id}-order-${index}`}
                        onClick={() => chooseOrderItem(index)}
                        type="button"
                      >
                        {question.items[index]}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {question.type === 'group' && (
                <div className="gameplay__grouping">
                  <div className="gameplay__group-items">
                    {question.items.map((item, index) => (
                      <button
                        aria-pressed={selectedGroupItem === index}
                        className={`gameplay__option${selectedGroupItem === index ? ' is-selected' : ''}${grouped[index] !== undefined ? ' is-correct' : ''}${wrongMarks.includes(`group-item-${index}`) ? ' is-wrong' : ''}`}
                        disabled={grouped[index] !== undefined || resolved || busy}
                        key={`${question.id}-group-item-${index}`}
                        onClick={() => setSelectedGroupItem(index)}
                        type="button"
                      >
                        {item.text}
                      </button>
                    ))}
                  </div>
                  <div className="gameplay__group-targets">
                    {question.groups.map((label, index) => (
                      <button
                        aria-label={`Kelompokkan pernyataan ke ${label}`}
                        className="gameplay__group-target"
                        disabled={selectedGroupItem === null || resolved || busy}
                        key={`${question.id}-group-${index}`}
                        onClick={() => assignGroup(index)}
                        type="button"
                      >
                        {label}
                        <small>{Object.values(grouped).filter((value) => value === index).length} dipasangkan</small>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </section>
          )}

          {phase === 'result' && (
            <section className="gameplay__result">
              <img alt="Maskot NALAR merayakan kemenangan" src={WIN_MASCOT} />
              <p>{isBoss && bossUnlockedNext ? 'Bab 2 terbuka. Keren, kamu sudah menuntaskan tantangan pertama!' : 'Bagus! Progres belajarmu sudah tersimpan.'}</p>
              <div className="gameplay__stats">
                <span>XP<strong>+{resultXP}</strong></span>
                <span>Akurasi<strong>{Math.round(firstCorrect / questionCount * 100)}%</strong></span>
                <span>Energi<strong>{energy.isPlus ? '∞' : `${energy.energy}/${energy.max}`}</strong></span>
              </div>
            </section>
          )}
        </main>

        <footer className={`gameplay__footer${feedback ? ` is-${feedback.tone}` : ''}`}>
          <div className="gameplay__footer-inner">
            {feedback && <p aria-live="polite">{feedback.text}</p>}
            {phase === 'reading' && (
              <button className="gameplay__primary" onClick={() => setPhase('question')} type="button">
                Mulai soal
              </button>
            )}
            {phase === 'question' && answerQuestionType && (
              <button
                className="gameplay__primary"
                disabled={resolved ? false : selectedAnswer === null && selectedAnswers.length === 0}
                onClick={resolved ? nextQuestion : checkSelectedAnswer}
                type="button"
              >
                {resolved ? questionIndex === questionCount - 1 ? 'Selesaikan level' : 'Lanjut' : 'Periksa'}
              </button>
            )}
            {phase === 'question' && !answerQuestionType && (
              <button
                className="gameplay__primary"
                disabled={!resolved}
                onClick={nextQuestion}
                type="button"
              >
                {resolved ? questionIndex === questionCount - 1 ? 'Selesaikan level' : 'Lanjut' : question?.type === 'connect' ? 'Sambungkan pasangan' : question?.type === 'order' ? 'Susun urutan' : 'Kelompokkan semua'}
              </button>
            )}
            {phase === 'result' && (
              <button className="gameplay__primary" onClick={isBoss ? closeGameplay : startNextLevel} type="button">
                {isBoss ? 'Kembali ke jalur' : 'Level berikutnya'}
              </button>
            )}
          </div>
        </footer>

        {energyOut && (
          <div className="gameplay__energy-out-backdrop">
            <section aria-label="Energi Otak habis" aria-modal="true" className="gameplay__energy-out" role="alertdialog">
              <span className="gameplay__broken-brain">
                <BrokenBrain className="gameplay__brain-break" idPrefix="gameplay-dialog" />
              </span>
              <h2>Energi Otak habis</h2>
              <p>Untuk melanjutkan level, buka NALAR Plus. Kamu juga bisa keluar dan kembali ke jalur.</p>
              <button
                className="gameplay__primary"
                onClick={() => {
                  closeGameplay();
                  window.navigateTo('plus');
                }}
                type="button"
              >
                Lanjutkan
              </button>
              <button className="gameplay__leave" onClick={closeGameplay} type="button">Keluar level</button>
            </section>
          </div>
        )}

        {storyOpen && level.story && (
          <div className="gameplay__story-backdrop" onClick={(event) => {
            if (event.target === event.currentTarget) setStoryOpen(false);
          }}>
            <section aria-label="Cerita kasus Bab 1" aria-modal="true" className="gameplay__story" role="dialog">
              <header>
                <div><small>Contoh buatan</small><h2>Grup warga · air keruh</h2></div>
                <button aria-label="Tutup cerita" onClick={() => setStoryOpen(false)} type="button">×</button>
              </header>
              {level.story.map((line, index) => (
                <div className={`gameplay__chat-line${line.speaker === 'Nala' ? ' is-nala' : ''}`} key={`boss-story-${index}`}>
                  {line.speaker === 'Nala'
                    ? <img alt="" src={OWL_MASCOT} />
                    : <span aria-hidden="true" className="gameplay__avatar">{line.speaker.slice(0, 1)}</span>}
                  <p><b>{line.speaker}</b>{line.text}</p>
                </div>
              ))}
              <button className="gameplay__primary" onClick={() => setStoryOpen(false)} type="button">Kembali ke soal</button>
            </section>
          </div>
        )}
      </div>
    </div>,
    document.body,
  );
}
