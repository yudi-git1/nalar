/*
 * Fungsi: menampilkan sesi level, soal, umpan balik, energi, dan hasil penyelesaian.
 * Dipakai oleh: LearningApp.tsx; sesi dibuka lewat event nalar:open-gameplay.
 * Data: membaca soal/locale dan status energi; pilihan jawaban hanya state sesi, progres/XP dikirim saat level selesai dan energi dikelola layanan energi.
 */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import VictoryMockup from '../components/VictoryMockup';
import { playSfx } from '../audio/sfx';
import { getLocalizedNalarDb } from '../data/nalarDb';
import { useNalarData } from '../data/useNalarData';
import type { GameplayQuestion } from '../data/types';
import { t } from '../i18n';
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

const OWL_MASCOT = '/assets/blue-owl-mascot.svg';

// Input: tidak ada. Proses: ambil status energi dari layanan data.
// Hasil: salinan nilai energi untuk state UI; tidak mengubah saldo.
function readEnergyStatus(): EnergyStatus {
  const status = window.nalarData.getEnergyStatus();
  return { energy: status.energy, max: status.max, isPlus: status.isPlus };
}

// Input: jumlah indeks dan seed. Proses: buat permutasi deterministik tanpa memakai generator acak global.
// Hasil: urutan indeks yang stabil untuk susunan opsi/pasangan.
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

// Input: soal aktif. Proses: pilih key terjemahan dari aktivitas atau tipe soal.
// Hasil: nama aktivitas sesuai locale aktif; data soal tidak diubah.
function activityName(question: GameplayQuestion) {
  const locale = window.nalarData.getSnapshot().settings.language;
  if (question.activity === 'trust-check') return t('gameplay.activity.trustCheck', locale);
  if (question.activity === 'read-mark') return t('gameplay.activity.readMark', locale);
  if (question.chat) return t('gameplay.activity.conversation', locale);
  if (question.type === 'guess') return t('gameplay.activity.guess', locale);
  if (question.type === 'multi') return t('gameplay.activity.multi', locale);
  if (question.type === 'connect') return t('gameplay.activity.connect', locale);
  if (question.type === 'order') return t('gameplay.activity.order', locale);
  if (question.type === 'group') return t('gameplay.activity.group', locale);
  return t('gameplay.activity.choice', locale);
}

// Input: prefix ID dan class SVG. Proses: gambar otak dalam dua clip terpisah agar ID tidak bertabrakan.
// Hasil: ilustrasi dekoratif; tidak mengubah state atau data.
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

// Input: tidak menerima props; menerima detail sesi melalui event global.
// Proses: memvalidasi level, mengelola state soal/energi, lalu menyimpan hasil melalui layanan runtime.
// Hasil: dialog gameplay; efek sampingnya dapat mengurangi energi dan mencatat progres/XP.
export default function Gameplay() {
  const data = useNalarData();
  const locale = data.settings.language;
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
  const victoryPlayedRef = useRef(false);
  const wrongTimerRef = useRef<number | null>(null);
  const launchTriggerRef = useRef<HTMLElement | null>(null);

  const isBoss = launch?.boss ?? false;
  const level = useMemo(
    () => launch?.chapterId === 1
      ? (() => {
          const target = getLocalizedNalarDb(locale).gameplay.find((item) => item.number === launch.levelNumber);
          return target;
        })()
      : undefined,
    [launch, locale],
  );
  const question = phase === 'question' ? level?.questions[questionIndex] : undefined;
  const percent = energy.isPlus ? 100 : Math.max(0, Math.min(100, (energy.energy / energy.max) * 100));

  // Bersihkan pilihan dan umpan balik ketika sesi dimulai atau berpindah soal; hanya mengubah state UI.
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

  // Input: detail peluncuran. Proses: ambil level Bab 1, validasi jumlah soal, dan siapkan state awal.
  // Hasil: sesi siap pada materi atau soal boss; level yang tidak lengkap menghasilkan pesan error tanpa memulai sesi.
  const begin = useCallback((nextLaunch: NalarGameplayLaunch) => {
    if (nextLaunch.chapterId !== 1) return;
    const target = getLocalizedNalarDb(locale).gameplay.find((item) => item.number === nextLaunch.levelNumber);
    if (!target || target.questions.length !== 10) {
      setErrorMessage('Data level Bab 1 tidak lengkap. Muat ulang aplikasi untuk mencoba lagi.');
      return;
    }
    setErrorMessage('');
    victoryPlayedRef.current = false;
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
  }, [clearQuestionState, locale]);

  // Input: tidak ada. Proses: hentikan timer dan kosongkan overlay.
  // Hasil: gameplay tertutup; efek samping: fokus dikembalikan ke pemicu pembuka.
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

  // Sinkronkan pembukaan sesi dan perubahan energi dari runtime; lepaskan listener saat komponen dilepas.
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
    window.addEventListener('nalar:open-gameplay', onLaunch);
    window.addEventListener('nalar:energy-change', onEnergyChange);
    return () => {
      window.removeEventListener('nalar:open-gameplay', onLaunch);
      window.removeEventListener('nalar:energy-change', onEnergyChange);
    };
  }, [begin, closeGameplay]);

  // Saat dialog terbuka, perbarui energi berkala, tangani Escape, dan kunci scroll halaman.
  // Cleanup wajib melepas timer/listener serta memulihkan scroll.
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

  // Pastikan timer penanda jawaban salah tidak tertinggal setelah komponen dilepas.
  useEffect(() => () => {
    if (wrongTimerRef.current !== null) window.clearTimeout(wrongTimerRef.current);
  }, []);

  // Input: pesan keberhasilan. Proses: catat benar pada percobaan pertama dan kunci soal selesai.
  // Hasil: umpan balik positif; efek samping: bunyi benar dan perubahan state sesi.
  const succeedQuestion = useCallback((message: string) => {
    playSfx('correct');
    if (attemptsRef.current === 0) setFirstCorrect((count) => count + 1);
    setResolved(true);
    setBusy(false);
    setFeedback({ tone: 'good', text: message });
    setWrongMarks([]);
  }, []);

  // Input: penanda pilihan salah dan callback reset. Proses: tampilkan umpan balik, lalu kurangi energi dan pulihkan pilihan.
  // Hasil: percobaan dapat diulang; efek samping: energi tersimpan, bunyi, toast/error, dan timer animasi.
  const registerWrong = useCallback((marks: string[], reset: () => void) => {
    if (!question) return;
    playSfx('wrong');
    attemptsRef.current += 1;
    setBusy(true);
    setBrainHit(true);
    setWrongMarks(marks);
    setFeedback({ tone: 'bad', text: t('gameplay.feedback.wrong', locale) });
    if (!window.nalarEnergy) {
      setErrorMessage(t('gameplay.error.energyNotReady', locale));
    } else {
      try {
        const remaining = window.nalarEnergy.spend();
        const nextEnergy = readEnergyStatus();
        setEnergy(nextEnergy);
        if (!nextEnergy.isPlus && remaining === 0) setEnergyOut(true);
      } catch (error) {
        console.error('Energi tidak dapat disimpan.', error);
        window.showToast(t('gameplay.error.energySave', locale));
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
  }, [locale, question]);

  // Input: state sesi aktif. Proses: minta runtime menyelesaikan level dan mengembalikan XP/unlock.
  // Hasil: layar hasil atau pesan error; efek samping: runtime menyimpan progres level.
  const finishLevel = useCallback(() => {
    if (!launch) return;
    if (typeof window.completeGameplayLevel !== 'function') {
      setErrorMessage(t('gameplay.error.progressNotReady', locale));
      return;
    }
    try {
      const completion = window.completeGameplayLevel(
        launch.chapterId,
        launch.quizKey,
        launch.boss ? 50 : 20,
      );
      if (!victoryPlayedRef.current) {
        victoryPlayedRef.current = true;
        playSfx('victory');
      }
      setResultXP(completion.xpAwarded);
      setBossUnlockedNext(completion.nextChapterUnlocked);
      setPhase('result');
      setFeedback(null);
    } catch (error) {
      console.error('Gameplay Bab 1 gagal menyimpan progres.', error);
      setErrorMessage(t('gameplay.error.progressSave', locale));
    }
  }, [launch, locale]);

  // Input: state soal saat ini. Proses: lanjut ke soal berikut atau selesaikan level terakhir.
  // Hasil: soal berikut siap atau fase hasil dimulai; pilihan lama dibersihkan.
  const nextQuestion = useCallback(() => {
    if (!resolved || !level) return;
    if (questionIndex === level.questions.length - 1) {
      finishLevel();
      return;
    }
    setQuestionIndex((index) => index + 1);
    clearQuestionState();
  }, [clearQuestionState, finishLevel, level, questionIndex, resolved]);

  // Input: pilihan jawaban saat ini. Proses: cek pilihan tunggal/ganda terhadap kunci pada soal.
  // Hasil: soal ditandai benar atau salah; jawaban benar dan konten penjelasan tetap bersumber dari data.
  const checkSelectedAnswer = useCallback(() => {
    if (!question || busy || resolved) return;
    if (question.type === 'choice' || question.type === 'guess') {
      if (selectedAnswer === null) return;
      if (selectedAnswer === question.answer) {
        succeedQuestion(t('gameplay.feedback.correct', locale, { explanation: question.explanation }));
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
        succeedQuestion(t('gameplay.feedback.correct', locale, { explanation: question.explanation }));
      } else {
        registerWrong(selected.map((index) => `option-${index}`), () => setSelectedAnswers([]));
      }
    }
  }, [busy, locale, question, registerWrong, resolved, selectedAnswer, selectedAnswers, succeedQuestion]);

  // Input: sisi dan indeks pasangan yang dipilih. Proses: simpan sisi kiri, lalu cocokkan pilihan kanan.
  // Hasil: pasangan ditandai benar atau salah; energi hanya berkurang pada pasangan yang keliru.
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
        succeedQuestion(t('gameplay.feedback.right', locale, { explanation: question.explanation }));
      }
    } else {
      const left = selectedConnection;
      registerWrong(
        [`connect-left-${left}`, `connect-right-${index}`],
        () => setSelectedConnection(null),
      );
    }
  }, [busy, connected, locale, question, registerWrong, resolved, selectedConnection, succeedQuestion]);

  // Input: indeks item urutan. Proses: bandingkan dengan indeks berikut pada sequence.
  // Hasil: item diterima atau ditandai salah; soal selesai setelah seluruh urutan cocok.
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
      succeedQuestion(t('gameplay.feedback.orderComplete', locale, { explanation: question.explanation }));
    } else {
      setFeedback({ tone: 'good', text: t('gameplay.feedback.orderNext', locale) });
    }
  }, [busy, locale, ordered, question, registerWrong, resolved, succeedQuestion]);

  // Input: indeks kelompok tujuan. Proses: cocokkan kelompok dengan item terpilih.
  // Hasil: item masuk kelompok atau ditandai salah; seluruh item cocok menyelesaikan soal.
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
      succeedQuestion(t('gameplay.feedback.groupComplete', locale, { explanation: question.explanation }));
    } else {
      setFeedback({ tone: 'good', text: t('gameplay.feedback.groupNext', locale) });
    }
  }, [busy, grouped, locale, question, registerWrong, resolved, selectedGroupItem, succeedQuestion]);

  if (!launch || !level) return null;

  const choiceOptions = question && (question.type === 'choice' || question.type === 'guess' || question.type === 'multi')
    ? stableIndices(question.options.length, question.id)
    : [];
  const answerQuestionType = question?.type === 'choice' || question?.type === 'guess' || question?.type === 'multi';
  const questionCount = level.questions.length;

  const energyAmount = energy.isPlus
    ? t('gameplay.energy.unlimited', locale)
    : t('gameplay.energy.amount', locale, { current: energy.energy, max: energy.max });
  const header = (
    <header className="gameplay__header">
      <button
        aria-label={t('gameplay.exit', locale)}
        className="gameplay__exit"
        onClick={closeGameplay}
        type="button"
      >
        ×
      </button>
      <div aria-label={t('gameplay.progress', locale, { current: Math.min(questionIndex + (resolved ? 1 : 0), questionCount), total: questionCount })} className="gameplay__progress" role="progressbar" aria-valuemax={questionCount} aria-valuenow={phase === 'result' ? questionCount : questionIndex}>
        <i style={{ width: `${phase === 'result' ? 100 : phase === 'question' ? questionIndex / questionCount * 100 : 0}%` }} />
      </div>
      <button
        aria-label={t('gameplay.energy.aria', locale, { amount: energyAmount })}
        className={`gameplay__energy${energy.energy === 0 && !energy.isPlus ? ' is-empty' : ''}`}
        disabled
        title={t('gameplay.energy.title', locale)}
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
    <div className="gameplay-overlay" role="dialog" aria-modal="true" aria-label={t('gameplay.dialog.aria', locale, { chapter: 1, title: level.title })}>
      <div className="gameplay">
        <main className="gameplay__main">
          {header}
          {phase !== 'result' && <div className="gameplay__title-row">
            <div>
              <h1>{level.title}</h1>
            </div>
            {isBoss && (
              <button className="gameplay__story-button" onClick={() => setStoryOpen(true)} type="button">
                {t('gameplay.story.open', locale)}
              </button>
            )}
          </div>}

          {errorMessage && <p className="gameplay__error" role="alert">{errorMessage}</p>}

          {phase === 'reading' && (
            <section className="gameplay__reading" aria-label={t('gameplay.reading.aria', locale)}>
              <small>{t('gameplay.reading.label', locale, { source: level.source })}</small>
              <p>{level.reading}</p>
            </section>
          )}

          {phase === 'question' && question && (
            <section aria-live="polite" className="gameplay__question-area">
              {question.chat && (
                <div className="gameplay__chat" aria-label="Obrolan contoh">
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
              <div className="gameplay__prompt">
                <small>{activityName(question)}{question.memory ? ` · ${t('gameplay.memory', locale)}` : ''}</small>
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
                  <ol aria-label={t('gameplay.orderPrompt', locale)}>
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
                        aria-label={t('gameplay.group.aria', locale, { label })}
                        className="gameplay__group-target"
                        disabled={selectedGroupItem === null || resolved || busy}
                        key={`${question.id}-group-${index}`}
                        onClick={() => assignGroup(index)}
                        type="button"
                      >
                        {label}
                        <small>{t('gameplay.group.matched', locale, { count: Object.values(grouped).filter((value) => value === index).length })}</small>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </section>
          )}

          {phase === 'result' && (
            <VictoryMockup
              className="gameplay__result"
              metrics={[
                { label: 'XP', value: resultXP, format: (count) => `+${count}`, tone: 'blue' },
                { label: t('gameplay.result.accuracy', locale), value: Math.round(firstCorrect / questionCount * 100), format: (count) => `${count}%`, tone: 'green' },
                { label: t('gameplay.result.energy', locale), value: energy.isPlus ? '∞' : energy.energy, format: energy.isPlus ? undefined : (count) => `${count}/${energy.max}`, tone: 'orange' },
              ]}
              subtitle={isBoss && bossUnlockedNext
                ? t('gameplay.result.subtitle.boss', locale)
                : t('gameplay.result.subtitle.level', locale)}
              title={isBoss ? t('gameplay.result.title.boss', locale) : t('gameplay.result.title.level', locale)}
            />
          )}
        </main>

        <footer className={`gameplay__footer${feedback ? ` is-${feedback.tone}` : ''}`}>
          <div className="gameplay__footer-inner">
            {feedback && <p aria-live="polite">{feedback.text}</p>}
            {phase === 'reading' && (
              <button className="gameplay__primary" onClick={() => setPhase('question')} type="button">
                {t('gameplay.startQuestions', locale)}
              </button>
            )}
            {phase === 'question' && answerQuestionType && (
              <button
                className="gameplay__primary"
                disabled={resolved ? false : selectedAnswer === null && selectedAnswers.length === 0}
                onClick={resolved ? nextQuestion : checkSelectedAnswer}
                type="button"
              >
                {resolved ? questionIndex === questionCount - 1 ? t('gameplay.finishLevel', locale) : t('gameplay.continue', locale) : t('gameplay.check', locale)}
              </button>
            )}
            {phase === 'question' && !answerQuestionType && (
              <button
                className="gameplay__primary"
                disabled={!resolved}
                onClick={nextQuestion}
                type="button"
              >
                {resolved ? questionIndex === questionCount - 1 ? t('gameplay.finishLevel', locale) : t('gameplay.continue', locale) : question?.type === 'connect' ? t('gameplay.connectPrompt', locale) : question?.type === 'order' ? t('gameplay.orderPrompt', locale) : t('gameplay.groupPrompt', locale)}
              </button>
            )}
            {phase === 'result' && (
              <button className="gameplay__primary" onClick={closeGameplay} type="button">
                {t('gameplay.returnPath', locale)}
              </button>
            )}
          </div>
        </footer>

        {energyOut && (
          <div className="gameplay__energy-out-backdrop">
            <section aria-label={t('gameplay.energy.out.title', locale)} aria-modal="true" className="gameplay__energy-out" role="alertdialog">
              <span className="gameplay__broken-brain">
                <BrokenBrain className="gameplay__brain-break" idPrefix="gameplay-dialog" />
              </span>
              <h2>{t('gameplay.energy.out.title', locale)}</h2>
              <p>{t('gameplay.energy.out.body', locale)}</p>
              <button
                className="gameplay__primary"
                onClick={() => {
                  closeGameplay();
                  window.navigateTo('plus');
                }}
                type="button"
              >
                {t('gameplay.energy.continue', locale)}
              </button>
              <button className="gameplay__leave" onClick={closeGameplay} type="button">{t('gameplay.energy.leave', locale)}</button>
            </section>
          </div>
        )}

        {storyOpen && level.story && (
          <div className="gameplay__story-backdrop" onClick={(event) => {
            if (event.target === event.currentTarget) setStoryOpen(false);
          }}>
            <section aria-label={t('gameplay.story.aria', locale)} aria-modal="true" className="gameplay__story" role="dialog">
              <header>
                <div><h2>{t('gameplay.story.title', locale)}</h2></div>
                <button aria-label={t('gameplay.story.close', locale)} onClick={() => setStoryOpen(false)} type="button">×</button>
              </header>
              {level.story.map((line, index) => (
                <div className={`gameplay__chat-line${line.speaker === 'Nala' ? ' is-nala' : ''}`} key={`boss-story-${index}`}>
                  {line.speaker === 'Nala'
                    ? <img alt="" src={OWL_MASCOT} />
                    : <span aria-hidden="true" className="gameplay__avatar">{line.speaker.slice(0, 1)}</span>}
                  <p><b>{line.speaker}</b>{line.text}</p>
                </div>
              ))}
              <button className="gameplay__primary" onClick={() => setStoryOpen(false)} type="button">{t('gameplay.story.return', locale)}</button>
            </section>
          </div>
        )}
      </div>
    </div>,
    document.body,
  );
}
