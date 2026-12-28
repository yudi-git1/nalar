import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

import '../styles/energy-popup.css';

type EnergyStatus = {
  energy: number;
  max: number;
  isPlus: boolean;
  nextRefillInMs: number;
};

type RewardedAdUsage = {
  date: string;
  used: number;
};

const REWARDED_AD_KEY = 'nalar.energy.rewarded-ad.v1';
const DAILY_REWARDED_AD_LIMIT = 3;

const defaultStatus: EnergyStatus = {
  energy: 10,
  max: 10,
  isPlus: false,
  nextRefillInMs: 0,
};

function todayKey() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
}

function readRewardedAdUsage(): { used: number; available: boolean } {
  try {
    const saved = JSON.parse(localStorage.getItem(REWARDED_AD_KEY) || 'null') as RewardedAdUsage | null;
    if (!saved || saved.date !== todayKey() || !Number.isInteger(saved.used)) {
      return { used: 0, available: true };
    }
    return { used: Math.max(0, Math.min(DAILY_REWARDED_AD_LIMIT, saved.used)), available: true };
  } catch (error) {
    console.error('Batas harian iklan simulasi tidak dapat dibaca.', error);
    return { used: DAILY_REWARDED_AD_LIMIT, available: false };
  }
}

function readEnergyStatus(): EnergyStatus {
  return window.nalarEnergy?.getStatus() ?? defaultStatus;
}

function formatRefillTime(milliseconds: number) {
  const totalSeconds = Math.ceil(milliseconds / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${String(seconds).padStart(2, '0')}`;
}

export default function EnergyPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [status, setStatus] = useState(readEnergyStatus);
  const [showRewardedAd, setShowRewardedAd] = useState(false);
  const [adUsage, setAdUsage] = useState(readRewardedAdUsage);
  const [adMessage, setAdMessage] = useState('');
  const dialogRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const closeTimerRef = useRef<number | null>(null);

  const refreshStatus = useCallback(() => {
    setStatus(readEnergyStatus());
  }, []);

  const close = useCallback(() => {
    if (!isOpen || isClosing) return;
    setIsClosing(true);
    closeTimerRef.current = window.setTimeout(() => {
      setIsOpen(false);
      setIsClosing(false);
      closeTimerRef.current = null;
      triggerRef.current?.focus();
    }, window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 240);
  }, [isClosing, isOpen]);

  useEffect(() => {
    const handleOpen = (event: Event) => {
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
        closeTimerRef.current = null;
      }
      setIsClosing(false);
      triggerRef.current = document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
      const detail = event instanceof CustomEvent
        ? event.detail as { showRewardedAd?: boolean } | undefined
        : undefined;
      setShowRewardedAd(Boolean(detail?.showRewardedAd));
      setAdUsage(readRewardedAdUsage());
      setAdMessage('');
      refreshStatus();
      setIsOpen(true);
    };

    window.addEventListener('nalar:open-energy', handleOpen);
    window.addEventListener('nalar:energy-change', refreshStatus);
    return () => {
      window.removeEventListener('nalar:open-energy', handleOpen);
      window.removeEventListener('nalar:energy-change', refreshStatus);
    };
  }, [refreshStatus]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [close, isOpen]);

  useEffect(() => () => {
    if (closeTimerRef.current !== null) window.clearTimeout(closeTimerRef.current);
  }, []);

  useEffect(() => {
    if (!isOpen) return undefined;

    const previousOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    dialogRef.current?.focus();
    const timer = window.setInterval(refreshStatus, 1000);

    return () => {
      document.documentElement.style.overflow = previousOverflow;
      window.clearInterval(timer);
    };
  }, [isOpen, refreshStatus]);

  const percent = status.isPlus
    ? 100
    : Math.max(0, Math.min(100, (status.energy / status.max) * 100));
  const refillLabel = status.isPlus
    ? 'Energi tanpa batas dengan NALAR Plus.'
    : status.energy >= status.max
      ? 'Energi penuh.'
      : `+1 energi dalam ${formatRefillTime(status.nextRefillInMs)}`;
  const adRemaining = Math.max(0, DAILY_REWARDED_AD_LIMIT - adUsage.used);
  const canWatchSimulatedAd = showRewardedAd &&
    adUsage.available &&
    adRemaining > 0 &&
    !status.isPlus &&
    status.energy < status.max;

  return createPortal(
    <div
      className={`energy-popup-backdrop${isClosing ? ' is-closing' : ''}`}
      hidden={!isOpen}
      onClick={(event) => {
        if (event.target === event.currentTarget) close();
      }}
    >
      <section
        aria-label="Energi Otak"
        aria-modal="true"
        className="energy-popup"
        id="energyPopup"
        ref={dialogRef}
        role="dialog"
        tabIndex={-1}
      >
        <div className="energy-popup__brain-wrap">
          <span
            aria-hidden="true"
            className="energy-popup__brain energy-popup__brain--large"
          >
            <svg className="energy-popup__brain-base" viewBox="70 10 1160 1160">
              <use href="#nb-utuh" />
            </svg>
            <span className="energy-popup__brain-fill" style={{ height: `${percent}%` }}>
              <svg viewBox="70 10 1160 1160">
                <use href="#nb-utuh" />
              </svg>
            </span>
          </span>
        </div>

        <h2 className="energy-popup__count">
          {status.isPlus ? '∞' : status.energy}
          {!status.isPlus && <span>/{status.max}</span>}
          {!status.isPlus && (
            <span className="energy-popup__percent">{Math.round(percent)}%</span>
          )}
        </h2>
        <p className="energy-popup__timer">{refillLabel}</p>
        <div
          aria-label={status.isPlus ? 'Energi tanpa batas' : `Energi ${status.energy} dari ${status.max}`}
          aria-valuemax={status.max}
          aria-valuemin={0}
          aria-valuenow={status.energy}
          className="energy-popup__segments"
          role="progressbar"
        >
          {Array.from({ length: status.max }, (_, index) => (
            <span
              aria-hidden="true"
              className={status.isPlus || index < status.energy ? 'is-filled' : ''}
              key={index}
            />
          ))}
        </div>

        <div className="energy-popup__actions">
          {!status.isPlus && status.energy < status.max && (
            <button
              className="energy-popup__review"
              onClick={() => window.nalarEnergy.review()}
              type="button"
            >
              Ulas materi, +1 energi
            </button>
          )}
          {showRewardedAd && !status.isPlus && status.energy < status.max && (
            <button
              className="energy-popup__ad"
              disabled={!canWatchSimulatedAd}
              onClick={() => {
                if (!canWatchSimulatedAd) return;
                const nextUsage = { date: todayKey(), used: adUsage.used + 1 };
                try {
                  localStorage.setItem(REWARDED_AD_KEY, JSON.stringify(nextUsage));
                } catch (error) {
                  console.error('Batas harian iklan simulasi tidak dapat disimpan.', error);
                  setAdUsage({ used: DAILY_REWARDED_AD_LIMIT, available: false });
                  setAdMessage('Iklan simulasi tidak tersedia karena batas hariannya gagal disimpan.');
                  return;
                }
                setAdUsage({ used: nextUsage.used, available: true });
                window.nalarEnergy.review();
                setAdMessage('Iklan simulasi selesai · +1 energi.');
              }}
              type="button"
            >
              Iklan simulasi · {adRemaining}× tersisa hari ini
            </button>
          )}
          {adMessage && <p aria-live="polite" className="energy-popup__ad-message">{adMessage}</p>}
          <button
            className="energy-popup__plus"
            onClick={() => {
              if (showRewardedAd) window.dispatchEvent(new Event('nalar:close-gameplay'));
              close();
              window.navigateTo('plus');
            }}
            type="button"
          >
            Energi ∞ dengan Plus
          </button>
        </div>
      </section>
    </div>,
    document.body,
  );
}
