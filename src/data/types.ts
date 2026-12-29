// ===== NALAR · Data — Entitas lokal akun dan progres =====
export type Locale = 'id' | 'en';

export type BilingualDataSource<T> =
  T extends readonly (infer Item)[]
    ? BilingualDataSource<Item>[]
    : T extends { id: string; number: number }
      ? Omit<{ [Key in keyof T]: BilingualDataSource<T[Key]> }, 'id' | 'number'> & { id?: string; number?: number; en?: string }
      : T extends { id: string }
      ? Omit<{ [Key in keyof T]: BilingualDataSource<T[Key]> }, 'id'> & { id?: string; en?: string }
      : T extends { number: number }
        ? Omit<{ [Key in keyof T]: BilingualDataSource<T[Key]> }, 'number'> & { number?: number; en?: string }
        : T extends object
          ? { [Key in keyof T]: BilingualDataSource<T[Key]> }
          : T;

export interface User {
  id: string;
  email: string;
}

export interface Profile {
  displayName: string;
  bio: string;
  avatar: string;
  photoData: string;
}

export interface Progress {
  completedLevels: string[];
  passedExams: number[];
  completedLabModes: string[];
  completedArticles: string[];
}

export interface XpEvent {
  id: string;
  source: string;
  amount: number;
  occurredAt: string;
}

export interface Xp {
  total: number;
  events: XpEvent[];
}

export interface Streak {
  activityDates: string[];
}

export interface Energy {
  current: number;
  max: number;
  lastRefillAt: number;
  isPlus: boolean;
}

export interface Settings {
  language: Locale;
  notifications: boolean;
  learningMode: 'guided' | 'independent';
  audioEnabled: boolean;
  reminder: boolean;
  streakReminder: boolean;
  publicProfile: boolean;
}

export interface Onboarding {
  goal: string;
  interests: string[];
  completed: boolean;
  skipped: boolean;
  updatedAt: string;
}

export interface NalarData {
  schemaVersion: 1;
  user: User | null;
  profile: Profile;
  progress: Progress;
  xp: Xp;
  streak: Streak;
  energy: Energy;
  settings: Settings;
  onboarding: Onboarding | null;
}

export interface EnergyStatus {
  energy: number;
  max: number;
  isPlus: boolean;
  nextRefillInMs: number;
}

export interface LeagueProgress {
  index: number;
  track: number;
  tier: number;
  have: number;
  need: number;
  total: number;
}

export interface NalarDataBridge {
  getSnapshot: () => NalarData;
  subscribe: (listener: () => void) => () => void;
  setUser: (user: User | null) => void;
  setSessionUser: (email: string, name?: string) => void;
  updateProfile: (updates: Partial<Profile>) => void;
  updateSettings: (updates: Partial<Settings>) => void;
  updateLearningProgress: (progress: Pick<Progress, 'completedLevels' | 'passedExams'> & { activityDates: string[] }) => void;
  recordActivity: (dateKey?: string) => boolean;
  recordLabCompletion: (modeId: string) => boolean;
  completeArticleRead: (articleId: string, xpAmount?: number) => boolean;
  awardXp: (amount: number, source?: string) => void;
  getLeagueProgress: () => LeagueProgress;
  getEnergyStatus: (now?: number) => EnergyStatus;
  spendEnergy: (now?: number) => number;
  restoreEnergy: (amount: number) => number;
  setPlusActive: (active: boolean) => void;
  getOnboarding: () => Onboarding | null;
  saveOnboarding: (onboarding: Onboarding) => void;
}

export interface ChapterLevel {
  id: string;
  title: string;
  material: string;
  question: string;
  correctAnswer: string;
  incorrectAnswer: string;
  explanation: string;
}

export interface ChapterContent {
  id: string;
  source: string;
  levels: ChapterLevel[];
}

export interface LabItem {
  id: string;
  label: string;
  target: number;
  feedback: string;
}

export interface LabChoice {
  id: string;
  label: string;
  feedback: string;
  correct: boolean;
}

export interface LabSelectItem {
  id: string;
  label: string;
  detail: string;
  correct: boolean;
}

export interface LabChatChoice {
  id: string;
  label: string;
  consequence: string;
}

export type LabStep =
  | { id: string; type: 'r'; title: string; paragraphs: string[] }
  | { id: string; type: 'm'; title: string; required: number; items: LabSelectItem[] }
  | { id: string; type: 'g' | 'h' | 'd'; title: string; categories: string[]; items: LabItem[] }
  | { id: string; type: 'o'; title: string; options: LabChoice[] }
  | { id: string; type: 's'; title: string; slots: string[]; items: LabItem[] }
  | { id: string; type: 'b'; title: string; options: LabChatChoice[] };

export interface LabMode {
  id: string;
  title: string;
  building: string;
  description: string;
  plus: boolean;
  steps: LabStep[];
}

export interface LabMaterialPage {
  id: string;
  title: string;
  body: string;
}

export interface ArticlePage {
  id: string;
  title: string;
  body: string;
}

export interface Article {
  id: string;
  category: string;
  title: string;
  building: string;
  pages: ArticlePage[];
  reference: string;
}

// ===== NALAR · Konten — Skema konten belajar bertipe =====
export interface GameplayChatLine {
  speaker: string;
  text: string;
}

interface GameplayQuestionBase {
  id: string;
  prompt: string;
  explanation: string;
  activity?: 'trust-check' | 'read-mark';
  memory?: boolean;
  example?: boolean;
  chat?: GameplayChatLine[];
}

export type GameplayQuestion =
  | (GameplayQuestionBase & {
      type: 'choice' | 'guess';
      options: string[];
      answer: number;
    })
  | (GameplayQuestionBase & {
      type: 'multi';
      options: string[];
      answers: number[];
    })
  | (GameplayQuestionBase & {
      type: 'connect';
      pairs: Array<{ left: string; right: string }>;
    })
  | (GameplayQuestionBase & {
      type: 'order';
      items: string[];
      sequence: number[];
    })
  | (GameplayQuestionBase & {
      type: 'group';
      groups: string[];
      items: Array<{ text: string; group: number }>;
    });

export interface GameplayLevelData {
  id: string;
  number: number;
  title: string;
  reading: string;
  source: string;
  questions: GameplayQuestion[];
  story?: GameplayChatLine[];
}
