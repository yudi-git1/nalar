// Fungsi: menyiapkan data, bahasa, dan jembatan global NALAR sebelum React dipasang.
// Dipakai oleh: entry point halaman melalui Vite.
// Data: membaca preferensi tersimpan melalui storage; menulis global NALAR, judul/bahasa dokumen, dan React ke #root.
import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { BRAND_TAGLINE, getNalarPageTitle } from './config/brand';
import { initializeNalarData } from './data/storage';
import { setLocale, t, translateLanding, translateLeagueRankName, updateDocumentLanguage } from './i18n';
import { translateExactLegacyMessage } from './i18n/legacy';

window.nalarPageTitle = getNalarPageTitle;
window.nalarBrandTagline = BRAND_TAGLINE;
document.title = getNalarPageTitle();

const rootElement = document.getElementById('root');
if (!rootElement) throw new Error('Elemen #root tidak ditemukan.');
window.nalarData = initializeNalarData();
updateDocumentLanguage();
window.nalarI18n = {
  landingText: translateLanding,
  legacyText: translateExactLegacyMessage,
  setLocale,
  t,
  translateLeagueRankName,
};

// Runtime legacy memasang listener global, jadi entry point ini tidak memakai StrictMode agar inisialisasi tidak berulang.
createRoot(rootElement).render(<App />);
