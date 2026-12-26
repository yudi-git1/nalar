import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';

const rootElement = document.getElementById('root');
if (!rootElement) throw new Error('Elemen #root tidak ditemukan.');

// Avoid StrictMode's development double-mount because the preserved legacy runtime
// registers document-level listeners and is intentionally initialized once.
createRoot(rootElement).render(<App />);
