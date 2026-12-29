export type SfxName = 'correct' | 'wrong' | 'victory';

const sounds: Record<SfxName, HTMLAudioElement> | null = typeof window === 'undefined'
  ? null
  : {
      correct: new Audio(`${import.meta.env.BASE_URL}assets/sounds/correct.wav`),
      wrong: new Audio(`${import.meta.env.BASE_URL}assets/sounds/wrong.wav`),
      victory: new Audio(`${import.meta.env.BASE_URL}assets/sounds/victory.wav`),
    };

if (sounds) {
  Object.values(sounds).forEach((sound) => {
    sound.preload = 'auto';
    sound.load();
  });
}

export function playSfx(name: SfxName): void {
  if (!sounds || !window.nalarData?.getSnapshot().settings.audioEnabled) return;
  const sound = sounds[name];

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
