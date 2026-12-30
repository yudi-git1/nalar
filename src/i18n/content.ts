/*
 * Fungsi: melokalkan pohon data bilingual tanpa mengubah sumbernya.
 * Dipakai oleh: i18n/index.ts dan pemanggil localizeContent pada lapisan konten.
 * Data: membaca objek/array konten dan locale; menghasilkan salinan terlokalisasi tanpa menulis storage.
 */
import type { Locale } from '../data/types';
import type { BilingualDataSource } from '../data/types';
import { translateExactLegacyMessage } from './legacy';

const NON_TRANSLATABLE_KEYS = new Set(['id', 'en', 'state', 'type', 'activity', 'quizKey']);

type Variant = { locale: Locale; id: string; value: Record<string, unknown> };

// Input: nilai sembarang. Proses: kenali record yang hanya memiliki teks ID atau EN.
// Hasil: metadata varian yang dapat dipasangkan, atau undefined; tidak mengubah record.
function getVariant(value: unknown): Variant | undefined {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return undefined;
  const record = value as Record<string, unknown>;
  if (typeof record.id === 'string' && typeof record.en !== 'string') {
    return { locale: 'id', id: record.id, value: record };
  }
  if (typeof record.en === 'string' && typeof record.id !== 'string') {
    return { locale: 'en', id: record.en, value: record };
  }
  return undefined;
}

// Input: node data dan locale. Proses: telusuri rekursif, gabungkan pasangan ID/EN, lalu terjemahkan string.
// Hasil: pohon baru; key non-translatable dipertahankan, tanpa efek samping pada sumber.
function translateTree(value: unknown, locale: Locale): unknown {
  if (typeof value === 'string') return translateExactLegacyMessage(value, locale);
  if (Array.isArray(value)) {
    const variantsById = new Map<string, Variant[]>();
    value.forEach((item) => {
      const variant = getVariant(item);
      if (!variant) return;
      const variants = variantsById.get(variant.id) ?? [];
      variants.push(variant);
      variantsById.set(variant.id, variants);
    });

    const emitted = new Set<string>();
    return value.flatMap((item) => {
      const variant = getVariant(item);
      if (!variant) return [translateTree(item, locale)];

      const variants = variantsById.get(variant.id) ?? [];
      const idVariant = variants.find((candidate) => candidate.locale === 'id');
      const enVariant = variants.find((candidate) => candidate.locale === 'en');
      if (!idVariant || !enVariant) return [translateTree(item, locale)];
      if (emitted.has(variant.id)) return [];
      emitted.add(variant.id);

      const base = idVariant.value;
      const localized = (locale === 'en' ? enVariant : idVariant).value;
      const merged: Record<string, unknown> = { ...base, ...localized, id: variant.id };
      delete merged.en;
      return [translateTree(merged, locale)];
    });
  }
  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value).map(([key, child]) => [
        key,
        NON_TRANSLATABLE_KEYS.has(key) ? child : translateTree(child, locale),
      ]),
    );
  }
  return value;
}

// Input: sumber konten bilingual dan locale. Proses: delegasikan traversal ke translateTree.
// Hasil: konten dengan tipe sumber; tidak menyimpan atau memutasi data.
export function localizeContent<T>(content: BilingualDataSource<T>, locale: Locale): T {
  return translateTree(content, locale) as T;
}
