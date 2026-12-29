import { useEffect, useState } from 'react';
import { initRouteController } from './legacy/routeController';
import './audio/sfx';
import LandingPage from './features/landing/LandingPage';
import AuthContainer from './features/auth/AuthContainer';
import LearningApp from './pages/LearningApp';
import GlobalOverlays from './components/GlobalOverlays';
import EnergyPopup from './components/EnergyPopup';
import './styles/index.css';

const runtimeScripts = [
  '01-assets.js',
  '02-landing.js',
  '03-rank-badges.js',
  '04-session.js',
  '05-app.js',
  '06-lesson-player.js',
].map((file) => `${import.meta.env.BASE_URL}legacy/runtime/${file}`);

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

export default function App() {
  const [runtimeError, setRuntimeError] = useState('');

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
      <EnergyPopup />
      {runtimeError && <div role="alert" className="nalar-runtime-error">Sebagian fitur gagal dimuat: {runtimeError}</div>}
    </>
  );
}
