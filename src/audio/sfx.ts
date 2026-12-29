export type SfxName = 'correct' | 'wrong' | 'victory';

const sfxNames: SfxName[] = ['correct', 'wrong', 'victory'];
const sounds: Record<SfxName, HTMLAudioElement> | null = typeof window === 'undefined'
  ? null
  : {
      correct: createFallbackSound('correct'),
      wrong: createFallbackSound('wrong'),
      victory: createFallbackSound('victory'),
    };
let audioContext: AudioContext | null = null;
const decodedSounds = new Map<SfxName, AudioBuffer>();
const pendingSounds = new Map<SfxName, Promise<AudioBuffer | null>>();

if (sounds) {
  if ('AudioContext' in window) {
    const context = new AudioContext();
    audioContext = context;
    sfxNames.forEach((name) => {
      const pending = fetch(`${import.meta.env.BASE_URL}assets/sounds/${name}.wav`)
        .then((response) => {
          if (!response.ok) throw new Error(`HTTP ${response.status}`);
          return response.arrayBuffer();
        })
        .then((data) => context.decodeAudioData(data))
        .then((buffer) => {
          decodedSounds.set(name, buffer);
          return buffer;
        })
        .catch((error: unknown) => {
          console.warn(`Efek suara "${name}" tidak dapat disiapkan untuk pemutaran cepat.`, error);
          return null;
        });
      pendingSounds.set(name, pending);
    });
  } else {
    Object.values(sounds).forEach((sound) => {
      sound.preload = 'auto';
      sound.load();
    });
  }
}

function createFallbackSound(name: SfxName): HTMLAudioElement {
  const sound = new Audio(`${import.meta.env.BASE_URL}assets/sounds/${name}.wav`);
  sound.preload = 'none';
  return sound;
}

export function playSfx(name: SfxName): void {
  if (!sounds || !window.nalarData?.getSnapshot().settings.audioEnabled) return;
  const buffer = decodedSounds.get(name);

  if (audioContext && buffer) {
    playDecodedSfx(name, buffer);
    return;
  }

  const pending = pendingSounds.get(name);
  if (audioContext && pending) {
    void pending.then((loadedBuffer) => {
      if (loadedBuffer) playDecodedSfx(name, loadedBuffer);
      else playFallbackSfx(name);
    });
    return;
  }

  playFallbackSfx(name);
}

function playDecodedSfx(name: SfxName, buffer: AudioBuffer): void {
  if (!audioContext) return;
  try {
    const source = audioContext.createBufferSource();
    source.buffer = buffer;
    source.connect(audioContext.destination);
    source.start();
    if (audioContext.state === 'suspended') {
      void audioContext.resume().catch((error: unknown) => {
        console.warn(`AudioContext untuk efek suara "${name}" tidak dapat dijalankan.`, error);
        playFallbackSfx(name);
      });
    }
  } catch (error) {
    console.warn(`Efek suara "${name}" tidak dapat diputar lewat Web Audio.`, error);
    playFallbackSfx(name);
  }
}

function playFallbackSfx(name: SfxName): void {
  if (!sounds) return;
  const sound = sounds[name];

  try {
    if (sound.networkState === HTMLMediaElement.NETWORK_EMPTY) {
      sound.preload = 'auto';
      sound.load();
    }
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
