// Fungsi: menyusun shell React dan memulai runtime legacy sebelum pengendali rute.
// Dipakai oleh: main.tsx sebagai komponen akar aplikasi.
// Data: memakai BASE_URL dan layanan global NALAR; menulis elemen script, tampilan React, serta status error runtime.
import { useEffect, useState } from 'react';
import { initRouteController } from './legacy/routeController';
import './audio/sfx';
import LandingPage from './features/landing/LandingPage';
import AuthContainer from './features/auth/AuthContainer';
import LearningApp from './pages/LearningApp';
import GlobalOverlays from './components/GlobalOverlays';
import EnergyPopup from './components/EnergyPopup';
import { useNalarData } from './data/useNalarData';
import './styles/index.css';

// Urutan wajib dipertahankan karena setiap runtime berikutnya memakai global dari runtime sebelumnya.
const runtimeScripts = [
  '01-assets.js',
  '02-landing.js',
  '03-rank-badges.js',
  '04-session.js',
  '05-app.js',
  '06-lesson-player.js',
].map((file) => `${import.meta.env.BASE_URL}legacy/runtime/${file}`);

// Input: URL satu skrip klasik. Proses: sisipkan ke dokumen lalu tunggu event load/error.
// Hasil: Promise selesai saat skrip siap; efek samping: menambahkan elemen script ke body.
function loadClassicScript(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = src;
    script.async = false;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error(`Gagal memuat ${src}`));
    document.body.appendChild(script);
  });
}

// Input: tidak menerima props. Proses: muat runtime berurutan, lalu pasang router dan shell React.
// Hasil: antarmuka aplikasi; efek samping: listener/runtime global dan pesan error bila pemuatan gagal.
export default function App() {
  const [runtimeError, setRuntimeError] = useState('');
  const accountId = useNalarData().user?.id ?? 'anonymous';

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        for (const src of runtimeScripts) await loadClassicScript(src);
        if (active) initRouteController();
      } catch (error) {
        console.error('NALAR legacy runtime error:', error);
        if (active) setRuntimeError(error instanceof Error ? error.message : 'Runtime NALAR gagal dimuat.');
      }
    })();
    return () => { active = false; };
  }, []);

  return (
    <>
      <LandingPage />
      <AuthContainer />
      <LearningApp />
      <GlobalOverlays />
      <EnergyPopup key={accountId} />
      {runtimeError && <div role="alert" className="nalar-runtime-error">Sebagian fitur gagal dimuat: {runtimeError}</div>}
    </>
  );
}
