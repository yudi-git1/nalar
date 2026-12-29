import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { EXPLORE_ARTICLES } from '../../data/exploreArticles';
import { getLocalizedNalarDb } from '../../data/nalarDb';
import { useNalarData } from '../../data/useNalarData';
import { LAB_MODES, LabGame } from '../lab/NalarLab';
import type { ExploreArticle } from '../../data/exploreArticles';
import { getExploreArticleText } from '../../i18n/explore';
import { t } from '../../i18n';

const CATEGORIES = ['Semua', ...Array.from(new Set(EXPLORE_ARTICLES.map((article) => article.category)))];

export default function Explore() {
  const data = useNalarData();
  const locale = data.settings.language;
  const localizedLabModes = useMemo(
    () => getLocalizedNalarDb(locale).labModes.map((mode) => {
      const sourceMode = LAB_MODES.find((item) => item.id === mode.id);
      if (!sourceMode) throw new Error(`Lab mode "${mode.id}" is missing from the source database.`);
      return { ...mode, soft: sourceMode.soft, accent: sourceMode.accent };
    }),
    [locale],
  );
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('Semua');
  const [cardsRevision, setCardsRevision] = useState(0);
  const [selectedArticle, setSelectedArticle] = useState<ExploreArticle | null>(null);
  const [activeLabMode, setActiveLabMode] = useState<(typeof LAB_MODES)[number] | null>(null);
  const [isReaderClosing, setIsReaderClosing] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isAtBottom, setIsAtBottom] = useState(false);
  const [showXpReward, setShowXpReward] = useState(false);
  const [xpRewardCount, setXpRewardCount] = useState(0);
  const readerRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const closeTimerRef = useRef<number | null>(null);

  const closeArticle = useCallback(() => {
    if (closeTimerRef.current !== null) window.clearTimeout(closeTimerRef.current);
    setIsReaderClosing(true);
    closeTimerRef.current = window.setTimeout(() => {
      setSelectedArticle(null);
      setIsReaderClosing(false);
      setScrollProgress(0);
      setIsAtBottom(false);
      setShowXpReward(false);
      previousFocusRef.current?.focus();
      closeTimerRef.current = null;
    }, 300);
  }, []);

  const filteredArticles = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase();
    return EXPLORE_ARTICLES.filter((article) => {
      const articleText = getExploreArticleText(article, locale);
      const matchesCategory = category === 'Semua' || article.category === category;
      const searchable = [
        articleText.category,
        articleText.title,
        articleText.lead,
        ...articleText.paragraphs,
      ].join(' ').toLocaleLowerCase();
      return matchesCategory && (!normalizedQuery || searchable.includes(normalizedQuery));
    });
  }, [category, locale, query]);

  const readArticle = (article: ExploreArticle) =>
    data.progress.completedArticles.includes(article.id);

  const updateReaderProgress = useCallback(() => {
    const reader = readerRef.current;
    if (!reader) return;
    const maxScroll = reader.scrollHeight - reader.clientHeight;
    const remaining = maxScroll - reader.scrollTop;
    setScrollProgress(maxScroll <= 0 ? 100 : Math.min(100, (reader.scrollTop / maxScroll) * 100));
    setIsAtBottom(remaining <= 40);
  }, []);

  useEffect(() => {
    if (!selectedArticle) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();
    const frame = window.requestAnimationFrame(updateReaderProgress);
    const reader = readerRef.current;
    const observer = reader && typeof ResizeObserver !== 'undefined'
      ? new ResizeObserver(updateReaderProgress)
      : null;
    if (reader && observer) observer.observe(reader);
    return () => {
      window.cancelAnimationFrame(frame);
      observer?.disconnect();
      document.body.style.overflow = previousOverflow;
    };
  }, [selectedArticle, updateReaderProgress]);

  useEffect(() => {
    if (!selectedArticle || activeLabMode) return undefined;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeArticle();
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeLabMode, closeArticle, selectedArticle]);

  useEffect(() => {
    if (!showXpReward) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setXpRewardCount(10);
      return undefined;
    }
    let frame = 0;
    let startedAt = 0;
    const animateCount = (time: number) => {
      if (!startedAt) startedAt = time;
      const progress = Math.min(1, (time - startedAt) / 650);
      setXpRewardCount(Math.round(progress * 10));
      if (progress < 1) frame = window.requestAnimationFrame(animateCount);
    };
    frame = window.requestAnimationFrame(animateCount);
    return () => window.cancelAnimationFrame(frame);
  }, [showXpReward]);

  useEffect(() => () => {
    if (closeTimerRef.current !== null) window.clearTimeout(closeTimerRef.current);
  }, []);

  function openArticle(article: ExploreArticle) {
    if (closeTimerRef.current !== null) window.clearTimeout(closeTimerRef.current);
    previousFocusRef.current = document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null;
    setSelectedArticle(article);
    setIsReaderClosing(false);
    setScrollProgress(0);
    setIsAtBottom(false);
    setShowXpReward(false);
    setXpRewardCount(0);
  }

  function resetExplore() {
    setQuery('');
    setCategory('Semua');
    setCardsRevision((revision) => revision + 1);
    searchRef.current?.focus();
  }

  function selectCategory(nextCategory: string) {
    setCategory(nextCategory);
    setCardsRevision((revision) => revision + 1);
  }

  function finishReading() {
    if (!selectedArticle || !isAtBottom) return;
    if (readArticle(selectedArticle)) {
      closeArticle();
      return;
    }
    try {
      const wasNewRead = window.nalarData.completeArticleRead(selectedArticle.id, 10);
      if (wasNewRead) setShowXpReward(true);
    } catch (error) {
      console.error('Progres bacaan Jelajah belum dapat disimpan.', error);
      window.showToast(t('explore.readSaved', locale));
    }
  }

  function openMappedLab() {
    if (!selectedArticle) return;
    const mode = localizedLabModes[selectedArticle.labModeIndex];
    if (!mode) {
      console.error(`Mode Lab Jelajah tidak ditemukan: ${selectedArticle.labModeIndex}.`);
      window.showToast(t('explore.labUnavailable', locale));
      return;
    }
    setActiveLabMode(mode);
  }

  const reader = selectedArticle && typeof document !== 'undefined'
    ? createPortal(
        <div
          aria-label={getExploreArticleText(selectedArticle, locale).title}
          aria-modal="true"
          className={`jelajah-reader${isReaderClosing ? ' is-closing' : ''}`}
          id="read"
          onScroll={updateReaderProgress}
          ref={readerRef}
          role="dialog"
        >
          <div className="jelajah-reader__column">
            <header className="jelajah-reader__header">
              <button
                aria-label={t('explore.readerClose', locale)}
                onClick={closeArticle}
                ref={closeButtonRef}
                type="button"
              >
                <svg aria-hidden="true" viewBox="0 0 24 24">
                  <path d="m6 6 12 12M18 6 6 18" />
                </svg>
              </button>
              <div
                aria-label={`${t('explore.readingProgress', locale)} ${Math.round(scrollProgress)}%`}
                aria-valuemax={100}
                aria-valuemin={0}
                aria-valuenow={Math.round(scrollProgress)}
                className="jelajah-reader__progress"
                role="progressbar"
              >
                <i style={{ width: `${scrollProgress}%` }} />
              </div>
            </header>
            <main className="jelajah-reader__content">
              <figure className="jelajah-reader__figure">
                <img alt={getExploreArticleText(selectedArticle, locale).caption} src={selectedArticle.image} />
                <figcaption>{getExploreArticleText(selectedArticle, locale).caption}</figcaption>
                <p className="jelajah-reader__source">
                  {getExploreArticleText(selectedArticle, locale).imageCredit === (locale === 'en' ? 'Image source' : 'Sumber gambar')
                    ? ''
                    : `${t('explore.imageCredit', locale)} `}
                  {selectedArticle.sourceUrl
                    ? (
                      <a href={selectedArticle.sourceUrl} rel="noopener noreferrer" target="_blank">
                        {getExploreArticleText(selectedArticle, locale).imageCredit}
                      </a>
                    )
                    : <span>{getExploreArticleText(selectedArticle, locale).imageCredit}</span>}
                </p>
              </figure>
              <span className="jelajah-reader__tag">{getExploreArticleText(selectedArticle, locale).category}</span>
              <h1>{getExploreArticleText(selectedArticle, locale).title}</h1>
              <p className="jelajah-reader__lead">{getExploreArticleText(selectedArticle, locale).lead}</p>
              <article className="jelajah-reader__body">
                {getExploreArticleText(selectedArticle, locale).paragraphs.map((paragraph, index) => (
                  paragraph.startsWith('# ')
                    ? <h2 key={`${selectedArticle.id}-heading-${index}`}>{paragraph.slice(2)}</h2>
                    : <p key={`${selectedArticle.id}-paragraph-${index}`}>{paragraph}</p>
                ))}
              </article>
            </main>
            {showXpReward && (
              <div aria-live="polite" className="jelajah-xp-reward" role="status">
                +{xpRewardCount} XP
              </div>
            )}
            <footer className="jelajah-reader__footer">
              <button onClick={openMappedLab} type="button">
                {t('explore.trainInLab', locale)} {localizedLabModes[selectedArticle.labModeIndex]?.title || t('explore.openSimulation', locale)}
              </button>
              <button
                className="is-primary"
                disabled={!isAtBottom}
                onClick={finishReading}
                type="button"
              >
                {readArticle(selectedArticle)
                  ? `✓ ${t('explore.alreadyRead', locale)}`
                  : isAtBottom ? t('explore.finishReading', locale) : t('explore.readToEnd', locale)}
              </button>
            </footer>
          </div>
        </div>,
        document.body,
      )
    : null;

  return (
    <section className="view-section" id="view-jelajah">
      <div className="jelajah-page">
        <label className="jelajah-search">
          <svg aria-hidden="true" viewBox="0 0 24 24">
            <circle cx="11" cy="11" r="7" />
            <path d="m16.5 16.5 4 4" />
          </svg>
          <input
            id="exploreSearchInput"
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t('explore.searchPlaceholder', locale)}
            ref={searchRef}
            type="search"
            value={query}
          />
        </label>

        <div className="jelajah-chips" id="categoryRow" role="list">
          {CATEGORIES.map((item) => {
            const categoryArticle = EXPLORE_ARTICLES.find((article) => article.category === item);
            const label = item === 'Semua'
              ? t('explore.all', locale)
              : categoryArticle
                ? getExploreArticleText(categoryArticle, locale).category
                : item;
            return (
            <button
              aria-pressed={category === item}
              className={category === item ? 'is-active' : ''}
              key={item}
              onClick={() => selectCategory(item)}
              type="button"
            >
              {item === 'Semua' && (
                <svg aria-hidden="true" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M3 12h18M12 3c-5 5-5 13 0 18 5-5 5-13 0-18" />
                </svg>
              )}
              {label}
            </button>
            );
          })}
        </div>

        {filteredArticles.length === 0 ? (
          <div aria-live="polite" className="jelajah-empty">
            <p>{t('explore.empty', locale)}</p>
            <button onClick={resetExplore} type="button">{t('explore.showAll', locale)}</button>
          </div>
        ) : (
          <div className="jelajah-article-list" id="newsList">
            {filteredArticles.map((article, index) => (
              <button
                aria-label={`${t('explore.readLabel', locale)} ${getExploreArticleText(article, locale).title}${readArticle(article) ? `, ${t('explore.alreadyRead', locale).toLocaleLowerCase()}` : ''}`}
                className={`jelajah-article${index === 0 && category === 'Semua' && !query.trim() ? ' is-featured' : ''}`}
                key={`${article.id}-${cardsRevision}`}
                onClick={() => openArticle(article)}
                style={{ animationDelay: `${index * 60}ms` }}
                type="button"
              >
                <img alt="" className="jelajah-article__picture" src={article.image} />
                <span className="jelajah-article__copy">
                  <small>{getExploreArticleText(article, locale).category}</small>
                  <b>{getExploreArticleText(article, locale).title}</b>
                  <small>
                    {article.readingMinutes} {t('explore.readingTime', locale)}
                    {readArticle(article) ? ` · ✓ ${t('explore.alreadyRead', locale)}` : ''}
                  </small>
                </span>
                <svg aria-hidden="true" className="jelajah-article__arrow" viewBox="0 0 24 24">
                  <path d="M9 6l6 6-6 6" />
                </svg>
              </button>
            ))}
          </div>
        )}
      </div>
      {reader}
      {activeLabMode && <LabGame mode={activeLabMode} onClose={() => setActiveLabMode(null)} />}
    </section>
  );
}
