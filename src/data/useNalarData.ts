import { useSyncExternalStore } from 'react';
import type { NalarData } from './types';

// ===== NALAR · Data React — Berlangganan snapshot lokal =====
export function useNalarData(): NalarData {
  return useSyncExternalStore(
    (listener) => window.nalarData.subscribe(listener),
    () => window.nalarData.getSnapshot(),
  );
}
