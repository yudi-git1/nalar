export {};
import type { NalarDataBridge } from '../data/types';
import type { Locale } from '../data/types';
import type { TranslationKey } from '../i18n';
declare global {
  type NalarLearningStepState = 'complete' | 'current' | 'locked';
  interface NalarLearningPathEntry {
    index: number;
    title: string;
    quizKey: string | null;
    state: NalarLearningStepState;
    simulated: boolean;
    exam: boolean;
  }
  interface NalarLearningPathChapter {
    id: number;
    title: string;
    focus: string;
    unlocked: boolean;
    passed: boolean;
    entries: NalarLearningPathEntry[];
    completedCount: number;
    progressPercent: number;
    availableLevelCount: number;
  }
  interface NalarLearningPathSnapshot {
    activeChapterId: number;
    chapters: NalarLearningPathChapter[];
    progressStorage: 'local';
  }
  interface NalarGameplayLaunch {
    chapterId: number;
    levelNumber: number;
    quizKey: string;
    title: string;
    boss: boolean;
  }
  interface NalarGameplayCompletion {
    xpAwarded: number;
    boss: boolean;
    nextChapterUnlocked: boolean;
  }

  interface NalarMascotRig {
    playExclusive: (name: string, options?: { delay?: number; speed?: number; direction?: number; onDone?: () => void }) => boolean;
    setMood: (name: string) => void;
    setPlacement: (name: string) => void;
    reset: () => void;
    setPlaying: (playing: boolean) => void;
  }

  interface Window {
    nalarData: NalarDataBridge;
    nalarI18n: {
      landingText: (key: string, fallback: string, locale: Locale) => string;
      t: (key: TranslationKey, locale: Locale, params?: Readonly<Record<string, string | number | Date>>) => string;
      legacyText: (value: string, locale: Locale) => string;
      setLocale: (locale: Locale) => void;
      translateLeagueRankName: (index: number, locale: Locale) => string;
    };
    nalarSfx?: {
      play: (name: 'correct' | 'wrong' | 'victory') => void;
    };
    nalarBrandTagline: string;
    nalarPageTitle: (pageName?: string) => string;
    nalarAsset: (path: string) => string;
    nalarCloud: {
      isSignedIn: () => boolean;
      getSession: () => any;
      setSessionUser: (email: string, name?: string) => void;
      initialize: () => Promise<any>;
      saveProfileBio: (bio: string) => Promise<void>;
    };
    applyAppLanguage?: () => void;
    openNalarAuth: (type: string, addHistory?: boolean) => void;
    showNalarLanding: (addHistory?: boolean) => void;
    showNalarOnboarding: (name?: string, addHistory?: boolean) => void;
    showNalarApp: (email?: string, name?: string, addHistory?: boolean) => Promise<void>;
    navigateTo: (view: string, addHistory?: boolean) => void;
    openStreakCalendar: () => void;
    openChapterPicker: () => void;
    closeChapterPicker: () => void;
    openSyllabusModal: () => void;
    selectLearningChapter: (chapterId: number) => void;
    getLearningPathSnapshot: () => NalarLearningPathSnapshot;
    openQuiz: (quizKey: string) => void;
    completeGameplayLevel: (
      chapterId: number,
      quizKey: string,
      xp: number,
    ) => NalarGameplayCompletion;
    openLabMode: (modeIndex: number) => void;
    nalarReactLabMode?: (modeIndex: number) => void;
    openAboutLabModal: () => void;
    showToast: (message: string) => void;
    goBackFromPlus: () => void;
    goBackFromProfile: () => void;
    tryMode: (modeIndex: number) => void;
    selectPlan: (name: string, price: string, element: HTMLElement) => void;
    activatePlus: () => void;
    openPlusInfoModal: () => void;
    openProfileAvatarDialog: () => void;
    copyHandle: () => void;
    shareProfile: () => void;
    openHelpModal: () => void;
    openAboutModal: () => void;
    openSettingsAbout: () => void;
    openAccountSettings: () => void;
    openLegalDocumentModal?: (document: 'privacy' | 'terms') => void;
    openModal: (title: string, htmlBody: string) => void;
    openLanguage: () => void;
    confirmLogoutAccount: () => void;
    setLearningMode: (mode: 'guided' | 'independent') => void;
    toggleAppSetting: (setting: 'notifications' | 'audio') => void;
    uploadProfilePhoto: (event: Event) => void;
    saveSettings: () => void;
    nalarPlusActive: () => boolean;
    renderLigaRank?: () => void;
    nalarBadges?: {
      getRankBadgeMarkup: (trackId: string, tier: number, size?: number, className?: string) => string;
      getAchievementBadgeMarkup: (iconId: string, size?: number, className?: string) => string;
      getStreakFlameMarkup?: (isActive: boolean) => string;
    };
    nalarEnergy: {
      get: () => number;
      spend: () => number;
      getStatus: () => {
        energy: number;
        max: number;
        isPlus: boolean;
        nextRefillInMs: number;
      };
      review: () => number;
    };
    nalarSetAppRoute: (viewName: string, addHistory?: boolean) => void;
    nalarInitializeMascot: (scene: HTMLElement, owl: SVGSVGElement, idPrefix?: string) => () => void;
    nalarCreateMascotRig: (root: HTMLElement, owl: SVGSVGElement, idPrefix?: string) => NalarMascotRig;
    applyCloudSettings?: (account: any) => void;
    updateAccountUI?: (a: any, b: any) => void;
  }
}
