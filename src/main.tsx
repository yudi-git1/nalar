import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { BRAND_TAGLINE, getNalarPageTitle } from './config/brand';
import { initializeNalarData } from './data/storage';
import { setLocale, t, translateLanding, translateLegacyText } from './i18n';

window.nalarPageTitle = getNalarPageTitle;
window.nalarBrandTagline = BRAND_TAGLINE;
document.title = getNalarPageTitle();

const rootElement = document.getElementById('root');
if (!rootElement) throw new Error('Elemen #root tidak ditemukan.');
window.nalarData = initializeNalarData();
window.nalarI18n = { landingText: translateLanding, setLocale, t, translateLegacyText };

// Avoid StrictMode's development double-mount because the preserved legacy runtime
// registers document-level listeners and is intentionally initialized once.
createRoot(rootElement).render(<App />);
