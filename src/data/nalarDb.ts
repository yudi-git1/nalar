import type { Locale } from './types';
import type {
  Article,
  ChapterContent,
  GameplayLevelData,
  LabMaterialPage,
  LabMode,
} from './types';
import { localizeContent } from '../i18n/content';
import { ARTICLES } from './content/articles';
import { CHAPTERS } from './content/chapters';
import { NALAR_DB_CREDIT } from './content/credits';
import { BAB1_GAMEPLAY } from './content/gameplay';
import { LAB_MATERIALS, LAB_MODES } from './content/lab';

export { CHAPTERS } from './content/chapters';
export { LAB_MODES, LAB_MATERIALS } from './content/lab';
export { ARTICLES } from './content/articles';
export { BAB1_GAMEPLAY } from './content/gameplay';
export { NALAR_DB_CREDIT } from './content/credits';

function createLocalizedNalarDb(locale: Locale) {
  return {
    chapters: localizeContent<ChapterContent[]>(CHAPTERS, locale),
    labModes: localizeContent<LabMode[]>(LAB_MODES, locale),
    labMaterials: localizeContent<Record<string, LabMaterialPage[]>>(LAB_MATERIALS, locale),
    articles: localizeContent<Article[]>(ARTICLES, locale),
    gameplay: localizeContent<GameplayLevelData[]>(BAB1_GAMEPLAY, locale),
    credit: localizeContent(NALAR_DB_CREDIT, locale),
  };
}

const localizedNalarDbCache = new Map<Locale, ReturnType<typeof createLocalizedNalarDb>>();

export function getLocalizedNalarDb(locale: Locale) {
  const cached = localizedNalarDbCache.get(locale);
  if (cached) return cached;

  const localized = createLocalizedNalarDb(locale);
  localizedNalarDbCache.set(locale, localized);
  return localized;
}
