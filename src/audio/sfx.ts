/*
 * Fungsi: menyiapkan dan memainkan tiga efek suara NALAR dengan Web Audio.
 * Dipakai oleh: komponen React dan runtime legacy melalui window.nalarSfx.play.
 * Data: membaca settings.audioEnabled dan file WAV; cache audio hanya berada di memori, tanpa menulis pengaturan.
 */
export type SfxName = 'correct' | 'wrong' | 'victory';

const sfxNames: SfxName[] = ['correct', 'wrong', 'victory'];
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
const audioContext = createAudioContext();
let resumeInProgress: Promise<void> | null = null;

// Satu context dipakai bersama seluruh efek; bila API gagal, caller tetap memakai elemen audio cadangan.
function createAudioContext(): AudioContext | null {
  if (typeof window === 'undefined' || !window.AudioContext) return null;
  try {
    return new window.AudioContext({ latencyHint: 'interactive' });
  } catch (error) {
    console.warn('AudioContext NALAR tidak dapat dibuat; gunakan pemutaran cadangan.', error);
    return null;
  }
}

// Siapkan elemen cadangan lebih awal agar tersedia sebelum buffer Web Audio selesai didekode.
function createFallbackSound(name: SfxName): HTMLAudioElement {
  const sound = new Audio(`${import.meta.env.BASE_URL}assets/sounds/${name}.wav`);
  sound.preload = 'auto';
  sound.load();
  return sound;
}

// Input: nama efek dan context tunggal. Proses: fetch WAV lalu decode sekali ke cache memori.
// Hasil: buffer siap untuk playSfx; kegagalan dicatat dan pemutaran beralih ke elemen cadangan.
function preloadSound(name: SfxName, context: AudioContext): void {
  void fetch(`${import.meta.env.BASE_URL}assets/sounds/${name}.wav`)
    .then((response) => {
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return response.arrayBuffer();
    })
    .then((data) => context.decodeAudioData(data))
    .then((buffer) => {
      decodedSounds.set(name, buffer);
    })
    .catch((error: unknown) => {
      console.warn(`Efek suara "${name}" tidak dapat didekode; gunakan pemutaran cadangan.`, error);
    });
}

if (audioContext) {
  sfxNames.forEach((name) => preloadSound(name, audioContext));
}

// Jalankan resume dari gesture capture dan saat tab kembali terlihat; interrupted diperlakukan seperti suspended.
function resumeAudioContext(): void {
  if (!audioContext) return;
  const state: string = audioContext.state;
  if (state === 'running' || state === 'closed' || resumeInProgress) return;
  resumeInProgress = audioContext.resume()
    .catch((error: unknown) => {
      console.warn('AudioContext NALAR tidak dapat dilanjutkan.', error);
    })
    .finally(() => {
      resumeInProgress = null;
    });
}

if (typeof window !== 'undefined') {
  window.addEventListener('pointerdown', resumeAudioContext, { capture: true, passive: true });
  window.addEventListener('touchstart', resumeAudioContext, { capture: true, passive: true });
  window.addEventListener('keydown', resumeAudioContext, true);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') resumeAudioContext();
  });
  window.addEventListener('pageshow', resumeAudioContext);
}

// Input: nama efek. Proses: cek setting, lalu mulai buffer siap secara sinkron atau gunakan fallback.
// Hasil: tidak menunggu fetch/decode; buffer yang belum siap tidak menunda bunyi setelah jawaban dinilai.
export function playSfx(name: SfxName): void {
  if (!fallbackSounds || !window.nalarData?.getSnapshot().settings.audioEnabled) return;
  const buffer = decodedSounds.get(name);
  if (!audioContext || !buffer) {
    playFallbackSfx(name);
    return;
  }
  if (audioContext.state !== 'running') {
    resumeAudioContext();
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
  } catch (error) {
    console.warn(`Efek suara "${name}" tidak dapat diputar lewat Web Audio.`, error);
    playFallbackSfx(name);
  }
}

// Input: nama efek. Proses: reset elemen HTMLAudioElement yang sudah disiapkan lalu mulai pemutaran.
// Hasil: bunyi cadangan langsung atau error tercatat; tidak mengubah setting audio.
function playFallbackSfx(name: SfxName): void {
  const sound = fallbackSounds?.[name];
  if (!sound) return;
  try {
    sound.currentTime = 0;
    void sound.play().catch((error: unknown) => {
      console.warn(`Efek suara "${name}" tidak dapat diputar.`, error);
    });
  } catch (error) {
    console.warn(`Efek suara "${name}" tidak dapat diputar.`, error);
  }
}

if (typeof window !== 'undefined') {
  window.nalarSfx = { play: playSfx };
}
