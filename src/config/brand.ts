// ===== NALAR · Brand — judul dan tagline =====
export const BRAND_TAGLINE = 'Think Before You Believe';

export function getNalarPageTitle(pageName?: string): string {
  return pageName
    ? `${pageName} — NALAR`
    : `NALAR — ${BRAND_TAGLINE}`;
}
