import type {
  EnergyStatus,
  NalarData,
  NalarDataBridge,
  Onboarding,
  Profile,
  Progress,
  Settings,
  User,
  XpEvent,
} from './types';
import { getLeagueProgress } from './league';

// ===== NALAR · Penyimpanan — Kunci versi dan nilai bawaan =====
const STORAGE_KEY = 'nalar.data.v1';
const ACCOUNT_STORAGE_PREFIX = `${STORAGE_KEY}.account.`;
const DEVICE_SETTINGS_KEY = `${STORAGE_KEY}.device-settings`;
const ACTIVE_USER_KEY = `${STORAGE_KEY}.active-user`;
const LEGACY_KEYS = [
  'nalar-demo-session.v1',
  'nalar-demo-profile.v1',
  'nalar-demo-preferences.v1',
  'nalar-session.v1',
  'nalar-profile.v1',
  'nalar-preferences.v1',
  'nalar.learning.progress.v1',
  'nalar.energy.v1',
  'nalar.app-settings.v1',
  'nalar.profile-preferences.v1',
  'nalar-language',
  'nalar-legal-lang',
  'nalar-profile',
];
const MAX_XP_EVENTS = 100;
const ENERGY_MAX = 10;
const ENERGY_REFILL_MS = 30 * 60 * 1000;

const DEFAULT_SETTINGS: Settings = {
  language: 'id',
  notifications: true,
  learningMode: 'guided',
  audioEnabled: true,
  reminder: true,
  streakReminder: true,
  publicProfile: true,
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

function asLocale(value: unknown, fallback: 'id' | 'en'): 'id' | 'en' {
  return value === 'en' ? 'en' : value === 'id' ? 'id' : fallback;
}

function parseSettings(value: Record<string, unknown>): Settings;
function parseSettings(value: unknown): Settings | null;
function parseSettings(value: unknown): Settings | null {
  if (!isRecord(value)) return null;
  const saved = value;
  return {
    language: asLocale(saved.language, DEFAULT_SETTINGS.language),
    notifications: typeof saved.notifications === 'boolean' ? saved.notifications : DEFAULT_SETTINGS.notifications,
    learningMode: saved.learningMode === 'independent' ? 'independent' : 'guided',
    audioEnabled: typeof saved.audioEnabled === 'boolean' ? saved.audioEnabled : DEFAULT_SETTINGS.audioEnabled,
    reminder: typeof saved.reminder === 'boolean' ? saved.reminder : DEFAULT_SETTINGS.reminder,
    streakReminder: typeof saved.streakReminder === 'boolean' ? saved.streakReminder : DEFAULT_SETTINGS.streakReminder,
    publicProfile: typeof saved.publicProfile === 'boolean' ? saved.publicProfile : DEFAULT_SETTINGS.publicProfile,
  };
}

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === 'string');
}

function isValidDateKey(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  return date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day;
}

function getLocalDateKey(date = new Date()): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

function parseXpEvents(value: unknown): XpEvent[] {
  if (!Array.isArray(value)) return [];
  return value.filter((item): item is XpEvent =>
    isRecord(item)
    && typeof item.id === 'string'
    && typeof item.source === 'string'
    && typeof item.amount === 'number'
    && Number.isFinite(item.amount)
    && typeof item.occurredAt === 'string',
  ).slice(-MAX_XP_EVENTS);
}

function isOnboarding(value: unknown): value is Onboarding {
  return isRecord(value)
    && typeof value.goal === 'string'
    && isStringArray(value.interests)
    && typeof value.completed === 'boolean'
    && typeof value.skipped === 'boolean'
    && typeof value.updatedAt === 'string';
}

const LEGACY_ONBOARDING_GOALS: Record<string, string> = {
  'Meningkatkan berpikir kritis': 'critical-thinking',
  'Menambah wawasan & pengetahuan': 'broaden-knowledge',
  'Melatih literasi informasi': 'information-literacy',
  'Meningkatkan keterampilan akademik': 'academic-skills',
  'Menjelajahi perspektif baru': 'new-perspectives',
  Lainnya: 'other-goal',
};
const LEGACY_ONBOARDING_TOPICS: Record<string, string> = {
  'Berpikir Kritis': 'critical-thinking',
  'Literasi Informasi': 'information-literacy',
  'Sains & Teknologi': 'science-technology',
  'Sosial & Budaya': 'society-culture',
  Lingkungan: 'environment',
  'Ekonomi & Keuangan': 'economics-finance',
  'Seni & Kreativitas': 'arts-creativity',
  'Kesehatan & Gaya Hidup': 'health-lifestyle',
  Lainnya: 'other-topic',
};

function migrateOnboarding(value: unknown): Onboarding | null {
  if (!isOnboarding(value)) return null;
  return {
    ...value,
    goal: LEGACY_ONBOARDING_GOALS[value.goal] ?? value.goal,
    interests: value.interests.map((interest) => LEGACY_ONBOARDING_TOPICS[interest] ?? interest),
  };
}

function defaultData(now: number): NalarData {
  return {
    schemaVersion: 1,
    user: null,
    profile: { displayName: 'Pengguna NALAR', bio: '', avatar: '', photoData: '' },
    progress: { completedLevels: [], passedExams: [], completedLabModes: [], completedArticles: [] },
    xp: { total: 0, events: [] },
    streak: { activityDates: [] },
    energy: { current: ENERGY_MAX, max: ENERGY_MAX, lastRefillAt: now, isPlus: false },
    settings: { ...DEFAULT_SETTINGS },
    onboarding: null,
  };
}

function accountStorageKey(user: User): string {
  return `${ACCOUNT_STORAGE_PREFIX}${encodeURIComponent(user.id.toLowerCase())}`;
}

function readDeviceSettings(storage: Storage): Pick<Settings, 'language' | 'audioEnabled'> | null {
  const value = readJson(storage, DEVICE_SETTINGS_KEY);
  if (!isRecord(value)) return null;
  return {
    language: asLocale(value.language, DEFAULT_SETTINGS.language),
    audioEnabled: typeof value.audioEnabled === 'boolean' ? value.audioEnabled : DEFAULT_SETTINGS.audioEnabled,
  };
}

function readActiveUser(storage: Storage): User | null {
  const value = readJson(storage, ACTIVE_USER_KEY);
  if (!isRecord(value) || typeof value.id !== 'string' || typeof value.email !== 'string') return null;
  return { id: value.id, email: value.email };
}

function accountData(data: NalarData): NalarData {
  return {
    ...data,
    settings: {
      ...data.settings,
      language: DEFAULT_SETTINGS.language,
      audioEnabled: DEFAULT_SETTINGS.audioEnabled,
    },
  };
}

function parseCanonical(value: unknown, now: number): NalarData | null {
  if (!isRecord(value) || value.schemaVersion !== 1) return null;
  const user = value.user;
  const profile = value.profile;
  const progress = value.progress;
  const xp = value.xp;
  const streak = value.streak;
  const energy = value.energy;
  const settings = parseSettings(value.settings);
  if (
    (user !== null && (!isRecord(user) || typeof user.id !== 'string' || typeof user.email !== 'string'))
    || !isRecord(profile)
    || typeof profile.displayName !== 'string'
    || typeof profile.bio !== 'string'
    || typeof profile.avatar !== 'string'
    || typeof profile.photoData !== 'string'
    || !isRecord(progress)
    || !isStringArray(progress.completedLevels)
    || !Array.isArray(progress.passedExams)
    || !progress.passedExams.every((id) => Number.isInteger(id) && id > 0)
    || (progress.completedLabModes !== undefined && !isStringArray(progress.completedLabModes))
    || (progress.completedArticles !== undefined && !isStringArray(progress.completedArticles))
    || !isRecord(xp)
    || typeof xp.total !== 'number'
    || !Number.isFinite(xp.total)
    || xp.total < 0
    || !isRecord(streak)
    || !isStringArray(streak.activityDates)
    || !streak.activityDates.every(isValidDateKey)
    || !isRecord(energy)
    || typeof energy.current !== 'number'
    || typeof energy.max !== 'number'
    || typeof energy.lastRefillAt !== 'number'
    || typeof energy.isPlus !== 'boolean'
    || !settings
  ) return null;
  return {
    schemaVersion: 1,
    user: user ? {
      id: (user as Record<string, unknown>).id as string,
      email: (user as Record<string, unknown>).email as string,
    } : null,
    profile: {
      displayName: profile.displayName,
      bio: profile.bio,
      avatar: profile.avatar,
      photoData: profile.photoData,
    },
    progress: {
      completedLevels: Array.from(new Set(progress.completedLevels)),
      passedExams: Array.from(new Set(progress.passedExams as number[])),
      completedLabModes: Array.from(new Set(isStringArray(progress.completedLabModes) ? progress.completedLabModes : [])),
      completedArticles: Array.from(new Set(isStringArray(progress.completedArticles) ? progress.completedArticles : [])),
    },
    xp: { total: Math.floor(xp.total), events: parseXpEvents(xp.events) },
    streak: { activityDates: Array.from(new Set(streak.activityDates)) },
    energy: {
      current: Math.max(0, Math.min(ENERGY_MAX, Math.floor(energy.current))),
      max: ENERGY_MAX,
      lastRefillAt: Number.isFinite(energy.lastRefillAt) ? energy.lastRefillAt : now,
      isPlus: energy.isPlus,
    },
    settings,
    onboarding: migrateOnboarding(value.onboarding),
  };
}

function readJson(storage: Storage, key: string): unknown {
  try {
    const raw = storage.getItem(key);
    return raw === null ? null : JSON.parse(raw);
  } catch (error) {
    console.error(`Data lokal NALAR (${key}) tidak dapat dibaca.`, error);
    return null;
  }
}

// ===== NALAR · Migrasi — Membaca dan memvalidasi data versi lama =====
function readText(storage: Storage, key: string): string | null {
  try {
    return storage.getItem(key);
  } catch (error) {
    console.error(`Data lokal NALAR (${key}) tidak dapat dibaca.`, error);
    return null;
  }
}

function getLegacyProfile(storage: Storage, email: string): Record<string, unknown> {
  const keys = [
    'nalar-profile',
    'nalar-demo-profile.v1',
    'nalar-profile.v1',
    email ? `nalar-profile:${encodeURIComponent(email.toLowerCase())}` : '',
  ].filter(Boolean);
  return keys.reduce<Record<string, unknown>>((profile, key) => {
    const value = readJson(storage, key);
    return isRecord(value) ? { ...profile, ...value } : profile;
  }, {});
}

function migrateLegacy(storage: Storage, now: number, current: NalarData | null): NalarData {
  const state = current || defaultData(now);
  const sessionValue = readJson(storage, 'nalar-session.v1') || readJson(storage, 'nalar-demo-session.v1');
  const sessionUser = isRecord(sessionValue) && isRecord(sessionValue.user) ? sessionValue.user : null;
  const profile = getLegacyProfile(storage, sessionUser && typeof sessionUser.email === 'string' ? sessionUser.email : '');
  const legacySessionUser: User | null = sessionUser
    && typeof sessionUser.email === 'string'
    ? {
      id: typeof sessionUser.id === 'string' ? sessionUser.id : `local-${encodeURIComponent(sessionUser.email.toLowerCase())}`,
      email: sessionUser.email,
    }
    : null;
  const legacyProgress = readJson(storage, 'nalar.learning.progress.v1');
  const legacyEnergy = readJson(storage, 'nalar.energy.v1');
  const appSettings = readJson(storage, 'nalar.app-settings.v1');
  const oldPreferences = readJson(storage, 'nalar-preferences.v1')
    || readJson(storage, 'nalar-demo-preferences.v1');
  const profilePreferences = readJson(storage, 'nalar.profile-preferences.v1');
  const appValues = isRecord(appSettings) ? appSettings : {};
  const preferences = isRecord(oldPreferences) ? oldPreferences : {};
  const notificationPrefs = isRecord(preferences.notifications) ? preferences.notifications : {};
  const profilePrefs = isRecord(profilePreferences) ? profilePreferences : {};
  const legacyLanguage = readText(storage, 'nalar-language');
  const migratedSettings = parseSettings({
    language: legacyLanguage || appValues.language || preferences.language,
    notifications: typeof appValues.notifications === 'boolean'
      ? appValues.notifications
      : typeof notificationPrefs.learningActivity === 'boolean' ? notificationPrefs.learningActivity : undefined,
    learningMode: appValues.learningMode || preferences.learning_mode,
    audioEnabled: typeof appValues.audioEnabled === 'boolean' ? appValues.audioEnabled : preferences.audio_enabled,
    reminder: profilePrefs.reminder,
    streakReminder: profilePrefs.streakReminder,
    publicProfile: profilePrefs.publicProfile,
  });
  const migratedCompleted = isRecord(legacyProgress) && isStringArray(legacyProgress.completed)
    ? legacyProgress.completed
    : [];
  const migratedDates = isRecord(legacyProgress) && isStringArray(legacyProgress.activityDates)
    ? legacyProgress.activityDates.filter(isValidDateKey)
    : [];
  const migratedExams = isRecord(legacyProgress) && Array.isArray(legacyProgress.passedExams)
    ? legacyProgress.passedExams.map(Number).filter((id) => Number.isInteger(id) && id > 0)
    : [];
  const onboardingKey = legacySessionUser
    ? `nalar-onboarding:${encodeURIComponent(legacySessionUser.email.trim().toLowerCase())}`
    : '';
  const onboardingValue = onboardingKey ? readJson(storage, onboardingKey) : null;
  const legacyEnergyValue = isRecord(legacyEnergy) ? legacyEnergy : {};
  const savedEnergy = !current && Number.isFinite(legacyEnergyValue.n)
    ? {
      current: Math.max(0, Math.min(ENERGY_MAX, Math.floor(legacyEnergyValue.n as number))),
      max: ENERGY_MAX,
      lastRefillAt: Number.isFinite(legacyEnergyValue.t) ? legacyEnergyValue.t as number : now,
      isPlus: false,
    }
    : state.energy;
  const displayName = typeof profile.display_name === 'string' && profile.display_name.trim()
    ? profile.display_name.trim().slice(0, 40)
    : typeof appValues.displayName === 'string' && appValues.displayName.trim()
      ? appValues.displayName.trim().slice(0, 40)
      : state.profile.displayName;
  const migratedProfile: Profile = {
    displayName,
    bio: typeof profile.bio === 'string' ? profile.bio.slice(0, 160) : state.profile.bio,
    avatar: typeof profile.avatar === 'string' ? profile.avatar : state.profile.avatar,
    photoData: typeof profile.photoData === 'string' ? profile.photoData : state.profile.photoData,
  };
  const settings = current
    ? { ...migratedSettings, ...state.settings }
    : migratedSettings;
  const onboarding = state.onboarding || migrateOnboarding(onboardingValue);
  return {
    ...state,
    user: state.user || legacySessionUser,
    profile: current ? { ...migratedProfile, ...state.profile } : migratedProfile,
    progress: {
      completedLevels: Array.from(new Set([...migratedCompleted, ...state.progress.completedLevels])),
      passedExams: Array.from(new Set([...migratedExams, ...state.progress.passedExams])),
      completedLabModes: state.progress.completedLabModes,
      completedArticles: state.progress.completedArticles,
    },
    streak: { activityDates: Array.from(new Set([...migratedDates, ...state.streak.activityDates])) },
    energy: savedEnergy,
    settings,
    onboarding,
  };
}

function cleanLegacyKeys(storage: Storage, email: string) {
  LEGACY_KEYS.forEach((key) => storage.removeItem(key));
  if (email) {
    storage.removeItem(`nalar-profile:${encodeURIComponent(email.trim().toLowerCase())}`);
    storage.removeItem(`nalar-onboarding:${encodeURIComponent(email.trim().toLowerCase())}`);
  }
}

// ===== NALAR · Penyimpanan — Satu pintu baca/tulis state =====
export function createNalarDataStore(storage: Storage, now = Date.now()): NalarDataBridge {
  const listeners = new Set<() => void>();
  const legacyCanonical = parseCanonical(readJson(storage, STORAGE_KEY), now);
  const legacyState = migrateLegacy(storage, now, legacyCanonical);
  let deviceSettings = readDeviceSettings(storage) || {
    language: legacyState.settings.language,
    audioEnabled: legacyState.settings.audioEnabled,
  };
  const activeUser = legacyState.user || readActiveUser(storage);
  const accountValue = activeUser ? readJson(storage, accountStorageKey(activeUser)) : null;
  const savedAccount = parseCanonical(accountValue, now);
  let state = savedAccount || legacyState;
  if (!activeUser) state = defaultData(now);
  state = {
    ...state,
    user: activeUser ? { ...activeUser } : null,
    settings: { ...state.settings, ...deviceSettings },
  };
  try {
    storage.setItem(DEVICE_SETTINGS_KEY, JSON.stringify(deviceSettings));
    if (state.user) storage.setItem(accountStorageKey(state.user), JSON.stringify(accountData(state)));
    if (state.user) storage.setItem(ACTIVE_USER_KEY, JSON.stringify(state.user));
    if (legacyCanonical || legacyState.user) storage.removeItem(STORAGE_KEY);
    if (legacyState.user) cleanLegacyKeys(storage, legacyState.user.email);
  } catch (error) {
    console.error('Data lokal NALAR hasil migrasi belum dapat disimpan.', error);
  }

  function commit(next: NalarData) {
    const nextDeviceSettings = {
      language: next.settings.language,
      audioEnabled: next.settings.audioEnabled,
    };
    storage.setItem(DEVICE_SETTINGS_KEY, JSON.stringify(nextDeviceSettings));
    if (next.user) {
      storage.setItem(accountStorageKey(next.user), JSON.stringify(accountData(next)));
      storage.setItem(ACTIVE_USER_KEY, JSON.stringify(next.user));
    } else {
      storage.removeItem(ACTIVE_USER_KEY);
    }
    deviceSettings = nextDeviceSettings;
    state = next;
    listeners.forEach((listener) => listener());
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('nalar:data-change', { detail: state }));
    }
  }

  function changeAccount(user: User | null, displayName?: string) {
    const previousUserId = state.user?.id ?? null;
    const nextUserId = user?.id ?? null;
    if (previousUserId && state.user) {
      storage.setItem(accountStorageKey(state.user), JSON.stringify(accountData(state)));
    }

    if (previousUserId === nextUserId) {
      const nextProfileName = displayName?.trim().slice(0, 40);
      commit({
        ...state,
        user: user ? { ...user } : null,
        ...(nextProfileName ? { profile: { ...state.profile, displayName: nextProfileName } } : {}),
      });
      return;
    }

    const target = user
      ? parseCanonical(readJson(storage, accountStorageKey(user)), now)
      : null;
    const nextState = target || defaultData(Date.now());
    const fallbackName = user?.email.split('@')[0] || 'Pengguna NALAR';
    commit({
      ...nextState,
      user: user ? { ...user } : null,
      profile: {
        ...nextState.profile,
        displayName: target
          ? nextState.profile.displayName
          : displayName?.trim().slice(0, 40) || fallbackName,
      },
      settings: { ...nextState.settings, ...deviceSettings },
    });
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('nalar:account-change', {
        detail: { previousUserId, userId: nextUserId },
      }));
    }
  }

  function replace(patch: Partial<NalarData>) {
    commit({ ...state, ...patch });
  }

  function getEnergyStatus(at = Date.now()): EnergyStatus {
    const energy = state.energy;
    const elapsed = Math.max(0, at - energy.lastRefillAt);
    const refills = Math.floor(elapsed / ENERGY_REFILL_MS);
    const current = Math.min(energy.max, energy.current + refills);
    const lastRefillAt = current >= energy.max
      ? energy.current < energy.max ? at : energy.lastRefillAt
      : energy.lastRefillAt + refills * ENERGY_REFILL_MS;
    if (current !== energy.current || lastRefillAt !== energy.lastRefillAt) {
      replace({ energy: { ...energy, current, lastRefillAt } });
    }
    const nextRefillInMs = current >= energy.max
      ? ENERGY_REFILL_MS
      : Math.max(0, ENERGY_REFILL_MS - Math.max(0, at - lastRefillAt));
    return { energy: current, max: energy.max, isPlus: energy.isPlus, nextRefillInMs };
  }

  return {
    getSnapshot: () => state,
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    setUser(user) {
      if (user && (!user.id.trim() || !user.email.trim())) throw new Error('Identitas akun lokal tidak valid.');
      changeAccount(user ? { id: user.id, email: user.email } : null);
    },
    setSessionUser(email, name) {
      const normalizedEmail = email.trim().slice(0, 120);
      if (!normalizedEmail) throw new Error('Alamat email sesi lokal tidak boleh kosong.');
      changeAccount(
        { id: `local-${encodeURIComponent(normalizedEmail.toLowerCase())}`, email: normalizedEmail },
        name,
      );
    },
    updateProfile(updates) {
      replace({ profile: { ...state.profile, ...updates } });
    },
    updateSettings(updates) {
      replace({ settings: { ...state.settings, ...updates } });
    },
    updateLearningProgress(progress: Pick<Progress, 'completedLevels' | 'passedExams'> & { activityDates: string[] }) {
      if (!isStringArray(progress.completedLevels)
        || !Array.isArray(progress.passedExams)
        || !progress.passedExams.every((id) => Number.isInteger(id) && id > 0)
        || !isStringArray(progress.activityDates)
        || !progress.activityDates.every(isValidDateKey)) {
        throw new Error('Progres pembelajaran tidak valid.');
      }
      replace({
        progress: {
          ...state.progress,
          completedLevels: Array.from(new Set(progress.completedLevels)),
          passedExams: Array.from(new Set(progress.passedExams)),
        },
        streak: { activityDates: Array.from(new Set(progress.activityDates)).sort() },
      });
    },
    recordActivity(dateKey = getLocalDateKey()) {
      if (!isValidDateKey(dateKey)) throw new Error('Tanggal aktivitas tidak valid.');
      if (state.streak.activityDates.includes(dateKey)) return false;
      replace({ streak: { activityDates: [...state.streak.activityDates, dateKey].sort() } });
      return true;
    },
    recordLabCompletion(modeId) {
      const id = modeId.trim();
      if (!id) throw new Error('ID mode Lab tidak boleh kosong.');
      if (state.progress.completedLabModes.includes(id)) return false;
      const today = getLocalDateKey();
      replace({
        progress: { ...state.progress, completedLabModes: [...state.progress.completedLabModes, id] },
        streak: {
          activityDates: state.streak.activityDates.includes(today)
            ? state.streak.activityDates
            : [...state.streak.activityDates, today].sort(),
        },
      });
      return true;
    },
    completeArticleRead(articleId, xpAmount = 10) {
      const id = articleId.trim();
      if (!id) throw new Error('ID bacaan tidak boleh kosong.');
      if (!Number.isInteger(xpAmount) || xpAmount <= 0) throw new Error('XP bacaan harus berupa bilangan bulat positif.');
      if (state.progress.completedArticles.includes(id)) return false;
      const today = getLocalDateKey();
      const event: XpEvent = {
        id: `${Date.now()}-${state.xp.events.length}`,
        source: 'Jelajah',
        amount: xpAmount,
        occurredAt: new Date().toISOString(),
      };
      commit({
        ...state,
        progress: { ...state.progress, completedArticles: [...state.progress.completedArticles, id] },
        xp: {
          total: state.xp.total + xpAmount,
          events: [...state.xp.events, event].slice(-MAX_XP_EVENTS),
        },
        streak: {
          activityDates: state.streak.activityDates.includes(today)
            ? state.streak.activityDates
            : [...state.streak.activityDates, today].sort(),
        },
      });
      return true;
    },
    awardXp(amount, source = 'Aktivitas') {
      if (!Number.isInteger(amount) || amount <= 0) throw new Error('XP harus berupa bilangan bulat positif.');
      const event: XpEvent = {
        id: `${Date.now()}-${state.xp.events.length}`,
        source: source.trim() || 'Aktivitas',
        amount,
        occurredAt: new Date().toISOString(),
      };
      replace({
        xp: {
          total: state.xp.total + amount,
          events: [...state.xp.events, event].slice(-MAX_XP_EVENTS),
        },
      });
    },
    getLeagueProgress() {
      return getLeagueProgress(state.xp.total);
    },
    getEnergyStatus,
    spendEnergy(at = Date.now()) {
      const energy = getEnergyStatus(at);
      if (!energy.isPlus && energy.energy > 0) {
        replace({
          energy: {
            ...state.energy,
            current: energy.energy - 1,
            lastRefillAt: energy.energy === energy.max ? at : state.energy.lastRefillAt,
          },
        });
      }
      return state.energy.current;
    },
    restoreEnergy(amount) {
      if (!Number.isInteger(amount) || amount <= 0) throw new Error('Energi harus berupa bilangan bulat positif.');
      const current = Math.min(state.energy.max, state.energy.current + amount);
      replace({ energy: { ...state.energy, current, lastRefillAt: current >= state.energy.max ? Date.now() : state.energy.lastRefillAt } });
      return state.energy.current;
    },
    setPlusActive(active) {
      replace({ energy: { ...state.energy, isPlus: active } });
    },
    getOnboarding: () => state.onboarding,
    saveOnboarding(onboarding) {
      if (!isOnboarding(onboarding)) throw new Error('Data pengenalan NALAR tidak valid.');
      replace({ onboarding: { ...onboarding, interests: [...onboarding.interests] } });
    },
  };
}

function createMemoryStorage(): Storage {
  const values = new Map<string, string>();
  return {
    get length() { return values.size; },
    clear() { values.clear(); },
    getItem(key) { return values.get(key) ?? null; },
    key(index) { return Array.from(values.keys())[index] ?? null; },
    removeItem(key) { values.delete(key); },
    setItem(key, value) { values.set(key, String(value)); },
  };
}

export function initializeNalarData(): NalarDataBridge {
  try {
    return createNalarDataStore(window.localStorage);
  } catch (error) {
    console.error('Penyimpanan browser tidak tersedia; progres hanya tersimpan selama sesi ini.', error);
    return createNalarDataStore(createMemoryStorage());
  }
}

// ===== NALAR · Streak — Menghitung hari aktif berurutan =====
export function getCurrentStreak(activityDates: string[], today = new Date()): number {
  const dates = new Set(activityDates);
  const cursor = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const todayKey = `${cursor.getFullYear()}-${String(cursor.getMonth() + 1).padStart(2, '0')}-${String(cursor.getDate()).padStart(2, '0')}`;
  if (!dates.has(todayKey)) cursor.setDate(cursor.getDate() - 1);
  let streak = 0;
  while (true) {
    const dateKey = `${cursor.getFullYear()}-${String(cursor.getMonth() + 1).padStart(2, '0')}-${String(cursor.getDate()).padStart(2, '0')}`;
    if (!dates.has(dateKey)) return streak;
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
}
