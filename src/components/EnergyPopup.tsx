import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useNalarData } from '../data/useNalarData';
import { t } from '../i18n';

import '../styles/energy-popup.css';

type EnergyStatus = {
  energy: number;
  max: number;
  isPlus: boolean;
  nextRefillInMs: number;
};

function readEnergyStatus(): EnergyStatus {
  return window.nalarData.getEnergyStatus();
}

function formatRefillTime(milliseconds: number) {
  const totalSeconds = Math.ceil(milliseconds / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${String(seconds).padStart(2, '0')}`;
}

export default function EnergyPopup() {
  const locale = useNalarData().settings.language;
  const [isOpen, setIsOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [status, setStatus] = useState(readEnergyStatus);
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
    ? t('energy.plusStatus', locale)
    : status.energy >= status.max
      ? t('energy.full', locale)
      : t('energy.refillIn', locale, { time: formatRefillTime(status.nextRefillInMs) });
  return createPortal(
    <div
      className={`energy-popup-backdrop${isClosing ? ' is-closing' : ''}`}
      hidden={!isOpen}
      onClick={(event) => {
        if (event.target === event.currentTarget) close();
      }}
    >
      <section
        aria-label={t('energy.title', locale)}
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
          aria-label={status.isPlus
            ? t('energy.unlimited', locale)
            : t('energy.amount', locale, { energy: status.energy, max: status.max })}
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
              onClick={() => {
                try {
                  window.nalarData.restoreEnergy(1);
                  window.dispatchEvent(new Event('nalar:energy-change'));
                } catch (error) {
                  console.error(t('energy.restoreError', locale), error);
                  window.showToast(t('energy.restoreUnavailable', locale));
                }
              }}
              type="button"
            >
              {t('energy.review', locale)}
            </button>
          )}
          <button
            className="energy-popup__plus"
            onClick={() => {
              close();
              window.navigateTo('plus');
            }}
            type="button"
          >
            {t('energy.plusButton', locale)}
          </button>
        </div>
      </section>
    </div>,
    document.body,
  );
}
