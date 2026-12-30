/*
 * Fungsi: menyiapkan dan memainkan tiga efek suara NALAR dengan Web Audio.
 * Dipakai oleh: komponen React dan runtime legacy melalui window.nalarSfx.play.
 * Data: membaca settings.audioEnabled dan file WAV; cache audio hanya berada di memori, tanpa menulis pengaturan.
 */
import { t } from '../i18n';

export type SfxName = 'correct' | 'wrong' | 'victory';

const sfxNames: SfxName[] = ['correct', 'wrong', 'victory'];
type WebkitAudioWindow = Window & { webkitAudioContext?: new () => AudioContext };
type DecodeAudioDataWithCallbacks = (
  data: ArrayBuffer,
  onSuccess: (buffer: AudioBuffer) => void,
  onError: (error: unknown) => void,
) => Promise<AudioBuffer> | void;
const playbackOffsets: Record<SfxName, number> = {
  correct: 0.01,
  wrong: 0.02,
  victory: 0.05,
};
const fallbackSounds: Record<SfxName, HTMLAudioElement> | null = typeof window === 'undefined'
  ? null
  : {
      correct: createFallbackSound('correct'),
      wrong: createFallbackSound('wrong'),
      victory: createFallbackSound('victory'),
    };
const decodedSounds = new Map<SfxName, AudioBuffer>();
const pendingFallbackUnlocks = new Map<SfxName, () => void>();
const debugEnabled = typeof window !== 'undefined'
  && new URLSearchParams(window.location.search).get('debugsfx') === '1';
let audioContext: AudioContext | null = null;
let resumeInProgress: Promise<void> | null = null;
let unlockRequested = false;
let retryUntilRunning = false;
let fallbackUnlockAttempted = false;
let silentContext: AudioContext | null = null;
let retryTimer: number | null = null;
let lastPlaybackPath = 'Belum diputar';
let lastAudioError = '';
let debugPanel: HTMLPreElement | null = null;
let resumeRetryAttempts = 0;
let lastInAppHintAt = 0;

audioContext = createAudioContext();

function setAudioError(error: unknown): void {
  lastAudioError = error instanceof Error ? error.message : String(error);
  updateDebugPanel();
}

function updateDebugPanel(): void {
  if (!debugPanel) return;
  const state = window.nalarData?.getSnapshot();
  const contextState = audioContext?.state || 'tidak tersedia';
  const buffers = sfxNames.map((name) =>
    `${name}: ${decodedSounds.has(name) ? 'siap' : 'belum siap'}`,
  ).join(' · ');
  debugPanel.textContent = [
    `browser: ${navigator.userAgent || 'tidak diketahui'}`,
    `audioEnabled: ${state ? state.settings.audioEnabled : 'belum tersedia'}`,
    `context: ${contextState}`,
    `buffer: ${buffers}`,
    `jalur: ${lastPlaybackPath}`,
    `error play: ${lastAudioError || 'tidak ada'}`,
  ].join('\n');
}

function mountDebugPanel(): void {
  if (!debugEnabled || typeof document === 'undefined') return;
  debugPanel = document.createElement('pre');
  debugPanel.setAttribute('role', 'status');
  debugPanel.setAttribute('aria-live', 'polite');
  debugPanel.style.cssText = [
    'position:fixed',
    'z-index:2147483647',
    'left:8px',
    'bottom:8px',
    'max-width:calc(100vw - 16px)',
    'margin:0',
    'padding:8px',
    'overflow-wrap:anywhere',
    'border:1px solid #8b94a3',
    'border-radius:6px',
    'background:#101820',
    'color:#fff',
    'font:12px/1.4 monospace',
    'white-space:pre-wrap',
  ].join(';');
  document.body.appendChild(debugPanel);
  updateDebugPanel();
}

// Satu context dipakai bersama seluruh efek; bila API gagal, caller tetap memakai elemen audio cadangan.
function createAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const ContextConstructor = window.AudioContext ?? (window as WebkitAudioWindow).webkitAudioContext;
  if (!ContextConstructor) return null;
  try {
    const context = window.AudioContext
      ? new window.AudioContext({ latencyHint: 'interactive' })
      : new ContextConstructor();
    context.addEventListener('statechange', () => handleAudioContextStateChange(context));
    return context;
  } catch (error) {
    setAudioError(error);
    console.warn('AudioContext NALAR tidak dapat dibuat; gunakan pemutaran cadangan.', error);
    return null;
  }
}

function recreateAudioContext(): AudioContext | null {
  const previous = audioContext;
  audioContext = null;
  decodedSounds.clear();
  silentContext = null;
  if (previous && previous.state !== 'closed') {
    void previous.close().catch((error: unknown) => {
      console.warn('AudioContext NALAR lama tidak dapat ditutup.', error);
    });
  }
  audioContext = createAudioContext();
  if (audioContext) preloadSounds(audioContext);
  updateDebugPanel();
  return audioContext;
}

// Siapkan elemen cadangan lebih awal agar tersedia sebelum buffer Web Audio selesai didekode.
function createFallbackSound(name: SfxName): HTMLAudioElement {
  const sound = new Audio(`${import.meta.env.BASE_URL}assets/sounds/${name}.wav`);
  sound.preload = 'auto';
  sound.load();
  return sound;
}

// Input: nama efek dan context aktif. Proses: fetch WAV lalu decode sekali ke cache memori.
// Hasil: buffer siap untuk playSfx; kegagalan dicatat dan pemutaran beralih ke elemen cadangan.
function preloadSound(name: SfxName, context: AudioContext): void {
  void fetch(`${import.meta.env.BASE_URL}assets/sounds/${name}.wav`)
    .then((response) => {
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return response.arrayBuffer();
    })
    .then((data) => decodeSound(context, data))
    .then((buffer) => {
      if (audioContext !== context) return;
      decodedSounds.set(name, buffer);
      updateDebugPanel();
    })
    .catch((error: unknown) => {
      setAudioError(error);
      console.warn(`Efek suara "${name}" tidak dapat didekode; gunakan pemutaran cadangan.`, error);
    });
}

function preloadSounds(context: AudioContext): void {
  sfxNames.forEach((name) => preloadSound(name, context));
}

if (audioContext) preloadSounds(audioContext);

function decodeSound(context: AudioContext, data: ArrayBuffer): Promise<AudioBuffer> {
  return new Promise((resolve, reject) => {
    let settled = false;
    const succeed = (buffer: AudioBuffer) => {
      if (settled) return;
      settled = true;
      resolve(buffer);
    };
    const fail = (error: unknown) => {
      if (settled) return;
      settled = true;
      reject(error);
    };
    const decode = context.decodeAudioData as DecodeAudioDataWithCallbacks;
    try {
      const result = decode.call(context, data, succeed, fail);
      if (result && typeof result.then === 'function') {
        void result.then(succeed, fail);
      }
    } catch (error) {
      fail(error);
    }
  });
}

function setPlaybackAudioSession(): void {
  if (typeof navigator === 'undefined') return;
  const audioSession = (navigator as Navigator & { audioSession?: { type: string } }).audioSession;
  if (!audioSession) return;
  try {
    audioSession.type = 'playback';
  } catch (error) {
    setAudioError(error);
    console.warn('Jenis sesi audio NALAR tidak dapat diatur.', error);
  }
}

// Putar buffer tanpa suara setelah context aktif agar browser membuka jalur audionya.
function playSilentBuffer(context: AudioContext): void {
  if (silentContext === context) return;
  try {
    const buffer = context.createBuffer(1, Math.max(1, Math.floor(context.sampleRate * 0.02)), context.sampleRate);
    const source = context.createBufferSource();
    source.buffer = buffer;
    source.connect(context.destination);
    source.onended = () => source.disconnect();
    source.start();
    silentContext = context;
    updateDebugPanel();
  } catch (error) {
    setAudioError(error);
    console.warn('Buffer pembuka audio NALAR tidak dapat diputar.', error);
  }
}

function unlockFallbackSounds(): void {
  if (!fallbackSounds || fallbackUnlockAttempted) return;
  fallbackUnlockAttempted = true;
  sfxNames.forEach((name) => {
    const sound = fallbackSounds[name];
    if (pendingFallbackUnlocks.has(name)) return;
    const wasMuted = sound.muted;
    const previousTime = sound.currentTime;
    const restore = () => {
      if (pendingFallbackUnlocks.get(name) !== restore) return;
      pendingFallbackUnlocks.delete(name);
      try {
        sound.pause();
        sound.currentTime = previousTime;
      } catch (error) {
        setAudioError(error);
        console.warn('Elemen audio cadangan NALAR tidak dapat dipulihkan.', error);
      } finally {
        sound.muted = wasMuted;
      }
    };
    pendingFallbackUnlocks.set(name, restore);
    sound.muted = true;
    try {
      const playback = sound.play();
      if (playback && typeof playback.then === 'function') {
        void playback.then(restore, (error: unknown) => {
          restore();
          if (error instanceof DOMException && error.name === 'AbortError') return;
          fallbackUnlockAttempted = false;
          setAudioError(error);
        });
      } else {
        restore();
      }
    } catch (error) {
      restore();
      fallbackUnlockAttempted = false;
      setAudioError(error);
    }
  });
}

function clearResumeRetry(): void {
  if (retryTimer === null) return;
  window.clearTimeout(retryTimer);
  retryTimer = null;
}

function scheduleResumeRetry(): void {
  if (
    !unlockRequested
    || !retryUntilRunning
    || !audioContext
    || retryTimer !== null
    || resumeRetryAttempts >= 4
    || document.visibilityState !== 'visible'
  ) return;
  retryTimer = window.setTimeout(() => {
    retryTimer = null;
    resumeRetryAttempts += 1;
    attemptResumeAudioContext();
  }, 250);
}

function handleAudioContextStateChange(context: AudioContext): void {
  if (audioContext !== context) return;
  if (context.state === 'running') {
    playSilentBuffer(context);
    unlockRequested = false;
    retryUntilRunning = false;
    resumeRetryAttempts = 0;
    clearResumeRetry();
  } else if (context.state === 'closed') {
    decodedSounds.clear();
    silentContext = null;
  }
  updateDebugPanel();
  scheduleResumeRetry();
}

function attemptResumeAudioContext(): void {
  if (!audioContext) {
    audioContext = createAudioContext();
    if (audioContext) preloadSounds(audioContext);
  }
  if (!audioContext) return;
  if (audioContext.state === 'closed') {
    if (!recreateAudioContext()) return;
  }
  const context = audioContext;
  if (context.state === 'running') {
    playSilentBuffer(context);
    unlockRequested = false;
    retryUntilRunning = false;
    resumeRetryAttempts = 0;
    clearResumeRetry();
    updateDebugPanel();
    return;
  }
  if (resumeInProgress) return;

  let resume: Promise<void>;
  try {
    resume = context.resume();
  } catch (error) {
    setAudioError(error);
    console.warn('AudioContext NALAR tidak dapat dilanjutkan; membuat context baru.', error);
    if (audioContext === context) recreateAudioContext();
    scheduleResumeRetry();
    return;
  }
  const attempt = resume
    .then(() => {
      if (audioContext !== context) return;
      if (context.state === 'running') {
        playSilentBuffer(context);
        unlockRequested = false;
        retryUntilRunning = false;
      }
    })
    .catch((error: unknown) => {
      setAudioError(error);
      console.warn('AudioContext NALAR tidak dapat dilanjutkan; membuat context baru.', error);
      if (audioContext === context) recreateAudioContext();
    })
    .finally(() => {
      if (resumeInProgress === attempt) resumeInProgress = null;
      updateDebugPanel();
      scheduleResumeRetry();
    });
  resumeInProgress = attempt;
}

function requestAudioUnlock(fromGesture = false): void {
  setPlaybackAudioSession();
  if (fromGesture) {
    unlockFallbackSounds();
    retryUntilRunning = true;
    resumeRetryAttempts = 0;
  }
  unlockRequested = true;
  attemptResumeAudioContext();
}

if (typeof window !== 'undefined') {
  mountDebugPanel();
  window.addEventListener('nalar:data-change', updateDebugPanel);
  ['pointerdown', 'touchstart'].forEach((eventName) => {
    window.addEventListener(eventName, () => requestAudioUnlock(true), { capture: true, passive: true });
  });
  window.addEventListener('keydown', () => requestAudioUnlock(true), true);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
      requestAudioUnlock();
    } else {
      retryUntilRunning = false;
      fallbackUnlockAttempted = false;
      pendingFallbackUnlocks.forEach((restore) => restore());
      clearResumeRetry();
    }
  });
  window.addEventListener('pageshow', () => requestAudioUnlock());
  window.addEventListener('pagehide', () => {
    retryUntilRunning = false;
    clearResumeRetry();
  });
  window.setTimeout(updateDebugPanel, 0);
}

// Input: nama efek. Proses: cek setting, lalu mulai buffer siap atau gunakan fallback.
// Hasil: pemutaran langsung tanpa menunggu fetch/decode dan jalur terakhir terlihat saat debug aktif.
export function playSfx(name: SfxName): void {
  if (typeof window === 'undefined' || !window.nalarData?.getSnapshot().settings.audioEnabled) {
    lastPlaybackPath = 'audio dinonaktifkan';
    updateDebugPanel();
    return;
  }
  const buffer = decodedSounds.get(name);
  if (!audioContext || audioContext.state !== 'running' || !buffer) {
    lastPlaybackPath = fallbackSounds ? 'HTMLAudioElement' : 'HTMLAudioElement tidak tersedia';
    requestAudioUnlock();
    playFallbackSfx(name);
    return;
  }
  playDecodedSfx(name, buffer);
}

// Buat node baru per pemanggilan agar efek berulang bisa tumpang tindih tanpa reset audio yang sedang berbunyi.
function playDecodedSfx(name: SfxName, buffer: AudioBuffer): void {
  if (!audioContext) return;
  try {
    const source = audioContext.createBufferSource();
    source.buffer = buffer;
    source.connect(audioContext.destination);
    source.onended = () => source.disconnect();
    source.start(0, playbackOffsets[name]);
    lastPlaybackPath = 'Web Audio';
    updateDebugPanel();
  } catch (error) {
    setAudioError(error);
    console.warn(`Efek suara "${name}" tidak dapat diputar lewat Web Audio.`, error);
    lastPlaybackPath = 'HTMLAudioElement';
    playFallbackSfx(name);
  }
}

// Input: nama efek. Proses: reset elemen HTMLAudioElement yang sudah disiapkan lalu mulai pemutaran.
// Hasil: bunyi cadangan langsung atau error tercatat; tidak mengubah setting audio.
function playFallbackSfx(name: SfxName): void {
  const sound = fallbackSounds?.[name];
  if (!sound) {
    lastPlaybackPath = 'HTMLAudioElement tidak tersedia';
    const error = new Error('Elemen audio cadangan NALAR tidak tersedia.');
    setAudioError(error);
    showInAppBrowserHint();
    return;
  }
  pendingFallbackUnlocks.get(name)?.();
  try {
    sound.currentTime = 0;
    const playback = sound.play();
    if (playback && typeof playback.then === 'function') {
      void playback.then(() => {
        lastPlaybackPath = 'HTMLAudioElement';
        updateDebugPanel();
      }, (error: unknown) => {
        lastPlaybackPath = 'HTMLAudioElement (gagal)';
        setAudioError(error);
        console.warn(`Efek suara "${name}" tidak dapat diputar.`, error);
        showInAppBrowserHint();
      });
    } else {
      lastPlaybackPath = 'HTMLAudioElement';
      updateDebugPanel();
    }
  } catch (error) {
    lastPlaybackPath = 'HTMLAudioElement (gagal)';
    setAudioError(error);
    console.warn(`Efek suara "${name}" tidak dapat diputar.`, error);
    showInAppBrowserHint();
  }
}

function showInAppBrowserHint(): void {
  if (!/(WhatsApp|Instagram|TikTok|musical_ly|FBAN|FBAV|FB_IAB|Messenger|Line\/|Snapchat|; wv\))/i.test(navigator.userAgent)) return;
  const now = Date.now();
  if (now - lastInAppHintAt < 5000) return;
  lastInAppHintAt = now;
  const locale = window.nalarData?.getSnapshot().settings.language
    ?? (document.documentElement.lang === 'en' ? 'en' : 'id');
  if (typeof window.showToast === 'function') {
    window.showToast(t('audio.inAppBrowserHint', locale));
  }
}

if (typeof window !== 'undefined') {
  window.nalarSfx = { play: playSfx };
  updateDebugPanel();
}
