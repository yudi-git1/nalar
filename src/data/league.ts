import type { LeagueProgress } from './types';

// ===== NALAR · Liga — Turunkan rank dari XP tersimpan =====
export const LEAGUE_TRACKS = [
  { id: 'perintis', name: 'Perintis' },
  { id: 'pengamat', name: 'Pengamat' },
  { id: 'analis', name: 'Analis' },
  { id: 'peneliti', name: 'Peneliti' },
  { id: 'pemikir', name: 'Pemikir' },
] as const;

export const LEAGUE_TIERS = ['I', 'II', 'III', 'IV', 'V'] as const;
const XP_STEPS = [1000, 1500, 2000, 2500, 3000];

export function getLeagueProgress(totalXp: number): LeagueProgress {
  let index = 0;
  let have = Math.max(0, Math.floor(totalXp));
  while (index < 24 && have >= XP_STEPS[Math.floor(index / 5)]) {
    have -= XP_STEPS[Math.floor(index / 5)];
    index += 1;
  }
  return {
    index,
    track: Math.floor(index / 5),
    tier: index % 5,
    have,
    need: XP_STEPS[Math.min(4, Math.floor(index / 5))],
    total: Math.max(0, Math.floor(totalXp)),
  };
}

export function getLeagueThreshold(index: number): number {
  const boundedIndex = Math.max(0, Math.min(24, Math.floor(index)));
  let total = 0;
  for (let rankIndex = 0; rankIndex < boundedIndex; rankIndex += 1) {
    total += XP_STEPS[Math.floor(rankIndex / 5)];
  }
  return total;
}

export function getLeagueRankName(index: number): string {
  const boundedIndex = Math.max(0, Math.min(24, Math.floor(index)));
  return `${LEAGUE_TRACKS[Math.floor(boundedIndex / 5)].name} ${LEAGUE_TIERS[boundedIndex % 5]}`;
}
