import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import { createPortal } from 'react-dom';
import Button3D from '../../components/Button3D';
import { buildingNames, type BuildingName } from '../../components/BuildingSprite';
import { LEARNING_PATH_PROPS } from '../../data/learningPathProps';
import { getLocalizedNalarDb } from '../../data/nalarDb';
import { useNalarData } from '../../data/useNalarData';
import { localizeContent, t } from '../../i18n';

const EMPTY_SNAPSHOT: NalarLearningPathSnapshot = {
  activeChapterId: 1,
  chapters: [],
  progressStorage: 'local',
};

const MAP_WIDTH = 360;
const MAP_SCALE = MAP_WIDTH / 430;
const NODE_GAP = 140;
const FIRST_NODE_Y = 300;
const ROUTE_EXIT_LENGTH = 96;
const MAP_BOTTOM_PADDING = 8;
const BUILDINGS: BuildingName[] = [
  'rumah',
  'kios_berita',
  'perpustakaan',
  'lab_cek_fakta',
  'papan_info',
  'menara_siar',
  'sekolah',
];

type MapPoint = { x: number; y: number };

function getNodeIconPath(entry: NalarLearningPathEntry, index: number, boss = false) {
  if (entry.state === 'complete') return 'm-11 0 8 8 15-17';
  if (entry.state === 'current') return 'm-6-10 15 10-15 10z';
  if (boss) return 'M0-16 4.7-5.3 16-4.1 7.5 3.8 9.8 15 0 9.4-9.8 15-7.5 3.8-16-4.1-4.7-5.3z';
  if (entry.exam && !entry.simulated) {
    return 'M-12 10h24M-9 10V-2h18v12M-6-2v-8h12v8M-4-10v-4h8v4M-5 3h10';
  }
  if (index % 3 === 0) return 'm0-14 4.5 9.2 10 1.3-7.3 7 1.9 10L0 8.6l-9.1 4.9 1.9-10-7.3-7 10-1.3z';
  if (index % 3 === 1) return 'M-13-9q8-4 13 1v21q-5-4-13-1zM13-9q-8-4-13 1v21q5-4 13-1z';
  return 'M-8 0v-5a8 8 0 0 1 16 0v5M-11 0h22v13h-22z';
}

export default function LearningPath() {
  const data = useNalarData();
  const locale = data.settings.language;
  const [snapshot, setSnapshot] = useState<NalarLearningPathSnapshot>(() =>
    typeof window.getLearningPathSnapshot === 'function'
      ? window.getLearningPathSnapshot()
      : EMPTY_SNAPSHOT,
  );
  const [isMobileMap, setIsMobileMap] = useState(() =>
    window.matchMedia('(max-width: 767px)').matches,
  );
  const [mapScreenOpen, setMapScreenOpen] = useState(false);
  const [selectedNodeIndex, setSelectedNodeIndex] = useState<number | null>(null);
  const nodeRefs = useRef<Array<SVGGElement | null>>([]);
  const popupActionRef = useRef<HTMLButtonElement>(null);
  const mapCloseButtonRef = useRef<HTMLButtonElement>(null);
  const wasMapOpenRef = useRef(false);
  const mapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 767px)');
    const updateMapLayout = () => setIsMobileMap(mediaQuery.matches);
    updateMapLayout();
    mediaQuery.addEventListener('change', updateMapLayout);
    return () => mediaQuery.removeEventListener('change', updateMapLayout);
  }, []);

  useEffect(() => {
    const refresh = () => {
      if (typeof window.getLearningPathSnapshot === 'function') {
        setSnapshot(window.getLearningPathSnapshot());
      }
    };
    const openMap = () => {
      setSelectedNodeIndex(null);
      setMapScreenOpen(true);
    };
    window.addEventListener('nalar:learning-path-updated', refresh);
    window.addEventListener('nalar:open-learning-map', openMap);
    refresh();
    return () => {
      window.removeEventListener('nalar:learning-path-updated', refresh);
      window.removeEventListener('nalar:open-learning-map', openMap);
    };
  }, []);

  const localizedChapters = useMemo(() => {
    const localizedSnapshot = localizeContent<NalarLearningPathChapter[]>(snapshot.chapters, locale);
    const contentChapters = getLocalizedNalarDb(locale).chapters;
    return localizedSnapshot.map((chapter) => {
      const contentChapter = contentChapters.find((item) => item.id === `bab-${chapter.id}`);
      if (!contentChapter) return chapter;
      return {
        ...chapter,
        entries: chapter.entries.map((entry) => {
          const contentLevel = contentChapter.levels.find(
            (level) => level.id === `bab-${chapter.id}-level-${entry.index + 1}`,
          );
          return contentLevel ? { ...entry, title: contentLevel.title } : entry;
        }),
      };
    });
  }, [snapshot.chapters, locale]);
  const activeChapter = localizedChapters.find(
    (chapter) => chapter.id === snapshot.activeChapterId,
  );
  const points = useMemo(
    () =>
      (activeChapter?.entries ?? []).map((_, index) => ({
        x: index % 2 === 0 ? 110 : 250,
        y: index * NODE_GAP + (isMobileMap ? FIRST_NODE_Y : 120),
      })),
    [activeChapter, isMobileMap],
  );
  const lastPoint = points[points.length - 1];
  const mapHeight = lastPoint
    ? lastPoint.y + (isMobileMap ? ROUTE_EXIT_LENGTH + MAP_BOTTOM_PADDING : 70)
    : 0;
  const route = points.reduce((path, point, index) => {
    if (index === 0) return `M${point.x} ${point.y}`;
    const previous = points[index - 1];
    return `${path} C${previous.x} ${point.y - NODE_GAP / 2} ${point.x} ${point.y - NODE_GAP / 2} ${point.x} ${point.y}`;
  }, '');
  const routeWithExit = isMobileMap && lastPoint
    ? `${route} C${lastPoint.x} ${lastPoint.y + ROUTE_EXIT_LENGTH / 3} ${MAP_WIDTH / 2} ${lastPoint.y + (ROUTE_EXIT_LENGTH * 2) / 3} ${MAP_WIDTH / 2} ${lastPoint.y + ROUTE_EXIT_LENGTH}`
    : route;
  const mobileRouteEntry = isMobileMap && points.length
    ? `M${MAP_WIDTH / 2} -320 C${MAP_WIDTH / 2} -120 ${points[0].x} ${FIRST_NODE_Y - 80} ${points[0].x} ${points[0].y}`
    : '';
  const completedCount = activeChapter?.entries.filter((entry) => entry.state === 'complete').length ?? 0;
  const progressPercent = activeChapter
    ? Math.round((completedCount / activeChapter.entries.length) * 100)
    : 0;

  useEffect(() => {
    if (mapScreenOpen) {
      wasMapOpenRef.current = true;
      mapCloseButtonRef.current?.focus();
    } else if (wasMapOpenRef.current) {
      wasMapOpenRef.current = false;
      document.getElementById('learningPathSyllabusButton')?.focus();
    }
    if (!mapScreenOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setMapScreenOpen(false);
        return;
      }
      if (event.key === 'Tab') {
        const focusable = Array.from(
          document.querySelectorAll<HTMLButtonElement>('#map button:not([disabled])'),
        );
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mapScreenOpen]);

  useEffect(() => {
    if (selectedNodeIndex === null) return;
    popupActionRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeNode();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedNodeIndex]);

  function chooseChapter(chapterId: number) {
    setMapScreenOpen(false);
    setSelectedNodeIndex(null);
    window.selectLearningChapter(chapterId);
  }

  function openNode(index: number) {
    setSelectedNodeIndex(index);
    window.setTimeout(() => {
      const node = nodeRefs.current[index];
      const svgRect = mapRef.current?.getBoundingClientRect();
      const nodeRect = node?.getBoundingClientRect();
      const popup = mapRef.current?.querySelector<HTMLElement>('.jalur-node-popover');
      if (!svgRect || !nodeRect || !popup) return;
      const x = nodeRect.left + nodeRect.width / 2 - svgRect.left;
      const width = Math.min(280, svgRect.width - 16);
      const left = Math.max(8, Math.min(x - width / 2, svgRect.width - width - 8));
      const top = nodeRect.bottom - svgRect.top + 18;
      popup.style.left = `${left}px`;
      popup.style.top = `${top}px`;
      popup.style.setProperty('--jalur-arrow-x', `${x - left}px`);
      popup.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      popupActionRef.current?.focus();
    }, 0);
  }

  function closeNode() {
    const index = selectedNodeIndex;
    setSelectedNodeIndex(null);
    if (index !== null) nodeRefs.current[index]?.focus();
  }

  function startSelectedNode() {
    if (selectedNodeIndex === null || !activeChapter) return;
    const entry = activeChapter.entries[selectedNodeIndex];
    if (!entry || entry.state === 'locked' || entry.simulated || !entry.quizKey) return;
    setSelectedNodeIndex(null);
    if (activeChapter.id === 1) {
      window.dispatchEvent(new CustomEvent<NalarGameplayLaunch>('nalar:open-gameplay', {
        detail: {
          chapterId: activeChapter.id,
          levelNumber: selectedNodeIndex + 1,
          quizKey: entry.quizKey,
          title: entry.title,
          boss: entry.exam,
        },
      }));
      return;
    }
    window.openQuiz(entry.quizKey);
  }

  const selectedNode =
    selectedNodeIndex === null ? null : activeChapter?.entries[selectedNodeIndex] ?? null;
  const selectedPoint =
    selectedNodeIndex === null ? null : points[selectedNodeIndex] ?? null;
  const mapScreen =
    mapScreenOpen && typeof document !== 'undefined'
      ? createPortal(
          <div
            aria-label={t('learningPath.chapterMap', locale)}
            aria-modal="true"
            className="jalur-map-screen"
            id="map"
            role="dialog"
          >
            <div className="jalur-map-screen__header">
              <button
                aria-label={t('learningPath.closeChapterMap', locale)}
                className="jalur-map-screen__close"
                onClick={() => setMapScreenOpen(false)}
                ref={mapCloseButtonRef}
                type="button"
              >
                <svg aria-hidden="true" viewBox="0 0 24 24">
                  <path d="m6 6 12 12M18 6 6 18" />
                </svg>
              </button>
              <h2>{t('learningPath.chapterMap', locale)}</h2>
            </div>
            {localizedChapters.map((chapter, index) => (
              <button
                className="jalur-map-chapter"
                key={chapter.id}
                onClick={() => chooseChapter(chapter.id)}
                style={{ '--c': '#1769E8', '--cd': '#0E4CAE' } as CSSProperties}
                type="button"
              >
                <span className="jalur-map-chapter__info">
                  <small>{t('learningPath.chapterUpper', locale, { number: chapter.id })}</small>
                  <b>{chapter.title}</b>
                  {chapter.completedCount > 0 ? (
                    <>
                      <span className="jalur-map-chapter__bar">
                        <i style={{ width: `${chapter.progressPercent}%` }} />
                      </span>
                      <small>{t('learningPath.chapterLevelsCompleted', locale, { count: chapter.completedCount })}</small>
                    </>
                  ) : (
                    <small>{chapter.focus}</small>
                  )}
                  <em>{chapter.id === snapshot.activeChapterId
                    ? t('learningPath.continue', locale)
                    : t('learningPath.viewChapter', locale)}</em>
                </span>
                <svg aria-hidden="true" viewBox="-90 -165 180 205">
                  <use
                    href={`#b-${BUILDINGS[index % BUILDINGS.length]}`}
                    height="205"
                    width="180"
                    x="-90"
                    y="-165"
                  />
                </svg>
              </button>
            ))}
          </div>,
          document.body,
        )
      : null;

  return (
    <section className="view-section active" id="view-jalur">
      <div className="jalur-page">
        <div className="jalur-chapter-wrap">
          <div className="jalur-chapter-card">
            <div className="jalur-chapter-card__title">
              <span className="jalur-chapter-card__text">
                <small id="learningPathChapterNumber">
                  {t('learningPath.chapterNumber', locale, {
                    number: activeChapter?.id ?? snapshot.activeChapterId,
                  })}
                  {activeChapter && !activeChapter.unlocked
                    ? ` · ${t('learningPath.state.locked', locale)}`
                    : ''}
                </small>
                <b id="learningPathChapterTitle">{activeChapter?.title ?? 'Memuat jalur belajar'}</b>
                <span id="learningPathChapterFocus">{activeChapter?.focus ?? 'Memuat materi...'}</span>
              </span>
            </div>
            <Button3D
              aria-controls="map"
              aria-haspopup="dialog"
              aria-label={t('learningPath.chapterMapNumber', locale, {
                number: activeChapter?.id ?? snapshot.activeChapterId,
              })}
              className="jalur-syllabus-button"
              id="learningPathSyllabusButton"
              onClick={() => window.openSyllabusModal()}
              title={t('learningPath.chapterMap', locale)}
              variant="secondary"
            >
              <span>{t('learningPath.chapterMap', locale)}</span>
              <svg aria-hidden="true" viewBox="0 0 24 24">
                <path d="M5 4h14v16H5zM8 8h8M8 12h8M8 16h5" />
              </svg>
            </Button3D>
            <span
              aria-label={t('learningPath.progressPercent', locale, { percent: progressPercent })}
              className="jalur-chapter-card__progress"
            >
              <i style={{ width: `${progressPercent}%` }} />
            </span>
          </div>
        </div>

        {activeChapter && points.length > 0 ? (
          <div
            aria-label={t('learningPath.chapterMapLabel', locale, { number: activeChapter.id })}
            className="jalur-city"
            id="lvPath"
            onClick={(event) => {
              const target = event.target;
              if (target instanceof Element && target.closest('.jalur-node-popover')) return;
              if (target instanceof Element && target.closest('[data-node-index]')) return;
              setSelectedNodeIndex(null);
            }}
            ref={mapRef}
            style={{ aspectRatio: `${MAP_WIDTH} / ${mapHeight}` }}
          >
            <svg
              aria-label={t('learningPath.cityRouteLabel', locale, {
                chapter: activeChapter.id,
                count: activeChapter.entries.length,
              })}
              className="jalur-city__svg"
              role="group"
              viewBox={`0 0 ${MAP_WIDTH} ${mapHeight}`}
            >
              <defs>
                {/* NALAR | UBAH: tekstur tanah */}
                <pattern
                  height={26 * MAP_SCALE}
                  id="jalur-field-texture"
                  patternUnits="userSpaceOnUse"
                  width={26 * MAP_SCALE}
                >
                  <circle cx={3 * MAP_SCALE} cy={4 * MAP_SCALE} r={1.1 * MAP_SCALE} fill="#9DC581" />
                  <circle cx={16 * MAP_SCALE} cy={9 * MAP_SCALE} r={0.8 * MAP_SCALE} fill="#E2F3D2" />
                  <circle cx={9 * MAP_SCALE} cy={19 * MAP_SCALE} r={0.9 * MAP_SCALE} fill="#A8CD8D" />
                  <circle cx={22 * MAP_SCALE} cy={22 * MAP_SCALE} r={1.2 * MAP_SCALE} fill="#D8EDC6" />
                  <circle cx={21 * MAP_SCALE} cy={2 * MAP_SCALE} r={0.6 * MAP_SCALE} fill="#8FBA73" />
                </pattern>
                <radialGradient id="jalur-patch-dark">
                  <stop offset=".55" stopColor="#A9CF8C" stopOpacity=".75" />
                  <stop offset="1" stopColor="#A9CF8C" stopOpacity="0" />
                </radialGradient>
                <radialGradient id="jalur-patch-light">
                  <stop offset=".55" stopColor="#DCF0C9" stopOpacity=".85" />
                  <stop offset="1" stopColor="#DCF0C9" stopOpacity="0" />
                </radialGradient>
                {/* NALAR | UBAH: kerikil hanya pada permukaan jalan */}
                <pattern
                  height={18 * MAP_SCALE}
                  id="jalur-road-gravel"
                  patternUnits="userSpaceOnUse"
                  width={18 * MAP_SCALE}
                >
                  <circle cx={3 * MAP_SCALE} cy={3 * MAP_SCALE} r={MAP_SCALE} fill="#E3D7B8" />
                  <circle cx={12 * MAP_SCALE} cy={7 * MAP_SCALE} r={0.7 * MAP_SCALE} fill="#fff" />
                  <circle cx={6 * MAP_SCALE} cy={13 * MAP_SCALE} r={0.8 * MAP_SCALE} fill="#D9CCAA" />
                  <circle cx={15 * MAP_SCALE} cy={15 * MAP_SCALE} r={1.1 * MAP_SCALE} fill="#FFFDF4" />
                </pattern>
                <mask
                  id="jalur-road-surface-mask"
                  maskContentUnits="userSpaceOnUse"
                  maskUnits="userSpaceOnUse"
                  x="0"
                  y="0"
                  width={MAP_WIDTH}
                  height={mapHeight}
                >
                  <rect width={MAP_WIDTH} height={mapHeight} fill="#000" />
                  <path
                    d={mobileRouteEntry}
                    fill="none"
                    stroke="#fff"
                    strokeWidth={56 * MAP_SCALE}
                    strokeLinecap="round"
                  />
                  <path
                    d={routeWithExit}
                    fill="none"
                    stroke="#fff"
                    strokeWidth={56 * MAP_SCALE}
                    strokeLinecap="round"
                  />
                  {points.map((point, index) => (
                    <circle
                      key={`road-mask-node-${index}`}
                      cx={point.x}
                      cy={point.y - MAP_SCALE}
                      r={55 * MAP_SCALE}
                      fill="#fff"
                    />
                  ))}
                </mask>
              </defs>
              {/* NALAR | UBAH: warna dasar, bercak, dan titik tanah */}
              <rect
                fill="#C4E0AE"
                width={MAP_WIDTH}
                height={mapHeight}
              />
              {Array.from({ length: Math.ceil(mapHeight / (62 * MAP_SCALE)) }, (_, i) => (
                <ellipse
                  key={i}
                  cx={(i * 157 * MAP_SCALE) % MAP_WIDTH}
                  cy={(i * 263 * MAP_SCALE) % mapHeight}
                  rx={(60 + (i % 5) * 16) * MAP_SCALE}
                  ry={(26 + (i % 4) * 9) * MAP_SCALE}
                  fill={`url(#jalur-patch-${i % 2 ? 'dark' : 'light'})`}
                />
              ))}
              <rect
                fill="url(#jalur-field-texture)"
                width={MAP_WIDTH}
                height={mapHeight}
              />
              {/* NALAR | UBAH: lapisan warna jalan */}
              <g aria-hidden="true" fill="none" strokeLinecap="round">
                <path
                  d={mobileRouteEntry}
                  stroke="#3F6B2E"
                  strokeWidth={66 * MAP_SCALE}
                  opacity=".18"
                  transform={`translate(0 ${18 * MAP_SCALE})`}
                />
                <path
                  d={routeWithExit}
                  stroke="#3F6B2E"
                  strokeWidth={66 * MAP_SCALE}
                  opacity=".18"
                  transform={`translate(0 ${18 * MAP_SCALE})`}
                />
                {points.map((point, index) => (
                  <circle
                    key={`road-shadow-node-${index}`}
                    cx={point.x}
                    cy={point.y + 18 * MAP_SCALE}
                    r={60 * MAP_SCALE}
                    fill="#3F6B2E"
                    opacity=".18"
                  />
                ))}
                <path
                  d={mobileRouteEntry}
                  stroke="#B7A98B"
                  strokeWidth={64 * MAP_SCALE}
                  transform={`translate(0 ${10 * MAP_SCALE})`}
                />
                <path
                  d={routeWithExit}
                  stroke="#B7A98B"
                  strokeWidth={64 * MAP_SCALE}
                  transform={`translate(0 ${10 * MAP_SCALE})`}
                />
                {points.map((point, index) => (
                  <circle
                    key={`road-side-node-${index}`}
                    cx={point.x}
                    cy={point.y + 10 * MAP_SCALE}
                    r={59 * MAP_SCALE}
                    fill="#B7A98B"
                  />
                ))}
                <path
                  d={mobileRouteEntry}
                  stroke="#CFC3A6"
                  strokeWidth={64 * MAP_SCALE}
                />
                <path
                  d={routeWithExit}
                  stroke="#CFC3A6"
                  strokeWidth={64 * MAP_SCALE}
                />
                {points.map((point, index) => (
                  <circle
                    key={`road-edge-node-${index}`}
                    cx={point.x}
                    cy={point.y}
                    r={59 * MAP_SCALE}
                    fill="#CFC3A6"
                  />
                ))}
                <path
                  d={mobileRouteEntry}
                  stroke="#F7F1E1"
                  strokeWidth={56 * MAP_SCALE}
                  transform={`translate(0 ${-MAP_SCALE})`}
                />
                <path
                  d={routeWithExit}
                  stroke="#F7F1E1"
                  strokeWidth={56 * MAP_SCALE}
                  transform={`translate(0 ${-MAP_SCALE})`}
                />
                {points.map((point, index) => (
                  <circle
                    key={`road-surface-node-${index}`}
                    cx={point.x}
                    cy={point.y - MAP_SCALE}
                    r={55 * MAP_SCALE}
                    fill="#F7F1E1"
                  />
                ))}
                <rect
                  width={MAP_WIDTH}
                  height={mapHeight}
                  fill="url(#jalur-road-gravel)"
                  mask="url(#jalur-road-surface-mask)"
                />
                <path
                  d={mobileRouteEntry}
                  stroke="#E6DCC2"
                  strokeWidth={3 * MAP_SCALE}
                  strokeDasharray={`${2 * MAP_SCALE} ${16 * MAP_SCALE}`}
                />
                <path
                  d={routeWithExit}
                  stroke="#E6DCC2"
                  strokeWidth={3 * MAP_SCALE}
                  strokeDasharray={`${2 * MAP_SCALE} ${16 * MAP_SCALE}`}
                />
              </g>
              <g className="jalur-city__props" aria-hidden="true">
                {points.map((point, index) => {
                  const propIndex = (activeChapter.id * 11 + index * 7) % LEARNING_PATH_PROPS.length;
                  const propX = point.x < 180 ? -35 : 255;
                  return (
                    <use
                      key={`prop-${activeChapter.id}-${index}`}
                      href={window.nalarAsset(`/assets/learning-path-props.svg#${LEARNING_PATH_PROPS[propIndex]}`)}
                      height="159"
                      width="140"
                      x={propX}
                      y={point.y - 128}
                    />
                  );
                })}
              </g>
              {points.map((point, index) => {
                const entry = activeChapter.entries[index];
                const building = BUILDINGS[index % BUILDINGS.length];
                const buildingX = point.x < 180 ? 190 : 6;
                const status = entry.state;
                const colors =
                  status === 'complete'
                    ? { face: '#FFB627', side: '#D4860A', icon: '#FFFFFF' }
                    : status === 'current'
                      ? { face: '#1769E8', side: '#0E4CAE', icon: '#FFFFFF' }
                      : { face: '#FFFFFF', side: '#B4C0D6', icon: '#AFBBD1' };
                const isBoss = activeChapter.id === 1 && entry.exam;
                const label = isBoss
                  ? t('learningPath.bossLabel', locale)
                  : entry.exam
                    ? t('learningPath.examLabel', locale)
                    : entry.simulated
                      ? t('learningPath.simulationLabel', locale)
                      : t('learningPath.levelLabel', locale, { number: index + 1 });
                const title = entry.simulated
                  ? t('learningPath.state.simulationUnavailable', locale)
                  : entry.title;
                const selected = index === selectedNodeIndex;
                return (
                  <g key={`${activeChapter.id}-${index}`}>
                    <use
                      aria-hidden="true"
                      href={`#b-${building}`}
                      height="187"
                      width="164"
                      x={buildingX}
                      y={point.y - 112}
                    />
                    <g
                      aria-disabled={status === 'locked' || entry.simulated || !entry.quizKey}
                      aria-label={`${label}: ${title}. ${status === 'complete'
                        ? t('learningPath.state.complete', locale)
                        : status === 'current'
                          ? t('learningPath.state.startHere', locale)
                          : t('learningPath.state.locked', locale)}`}
                      className={`jalur-node ${status === 'complete' ? 'is-complete' : status === 'current' ? 'is-current' : 'is-locked'}${selected ? ' is-selected' : ''}`}
                      data-node-index={index}
                      onClick={(event) => {
                        event.stopPropagation();
                        openNode(index);
                      }}
                      onKeyDown={(event) => {
                        if (event.key === 'Enter' || event.key === ' ') {
                          event.preventDefault();
                          event.stopPropagation();
                          openNode(index);
                        }
                      }}
                      ref={(node) => {
                        nodeRefs.current[index] = node;
                      }}
                      role="button"
                      tabIndex={0}
                    >
                      {status === 'current' && (
                        <>
                          <ellipse
                            aria-hidden="true"
                            className="jalur-node__ring jalur-node__ring--lower"
                            cx={point.x}
                            cy={point.y + 8}
                            fill="none"
                            pointerEvents="none"
                            rx="46"
                            ry="37"
                            stroke="#0E4CAE"
                            strokeWidth="4"
                          />
                          <ellipse
                            aria-hidden="true"
                            className="jalur-node__ring jalur-node__ring--upper"
                            cx={point.x}
                            cy={point.y + 5}
                            fill="none"
                            pointerEvents="none"
                            rx="46"
                            ry="37"
                            stroke="#7FB0F7"
                            strokeWidth="4"
                          />
                        </>
                      )}
                      <ellipse
                        cx={point.x}
                        cy={point.y + 14}
                        fill="#14294B"
                        opacity=".13"
                        rx="40"
                        ry="30"
                      />
                      <path
                        d={`M${point.x - 39} ${point.y}v10a39 29 0 0 0 78 0v-10z`}
                        fill={colors.side}
                      />
                      <ellipse
                        className="jalur-node__face"
                        cx={point.x}
                        cy={point.y}
                        fill={colors.face}
                        rx="39"
                        ry="29"
                      />
                      <svg
                        aria-hidden="true"
                        height="40"
                        viewBox="-20 -20 40 40"
                        width="40"
                        x={point.x - 20}
                        y={point.y - 21}
                      >
                        <path
                          d={getNodeIconPath(entry, index, isBoss)}
                          fill={status === 'locked' && !entry.exam && index % 3 === 0 ? colors.icon : 'none'}
                          stroke={status === 'locked' && !entry.exam && index % 3 === 0 ? 'none' : colors.icon}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="3.5"
                        />
                      </svg>
                    </g>
                  </g>
                );
              })}
            </svg>
            {selectedNode && selectedPoint && (
              <div
                className={`jalur-node-popover${selectedNode.state === 'locked' ? ' is-locked' : ''}`}
                ref={(node) => {
                  if (node) node.style.top = `${((selectedPoint.y + 30) / mapHeight) * 100}%`;
                }}
              >
                <b>{selectedNode.simulated ? t('learningPath.state.simulationUnavailable', locale) : selectedNode.title}</b>
                <small>
                  {selectedNode.exam
                    ? t('learningPath.examPosition', locale, { chapter: activeChapter.id })
                    : t('learningPath.levelPosition', locale, {
                      chapter: activeChapter.id,
                      level: (selectedNodeIndex ?? 0) + 1,
                      count: activeChapter.entries.length,
                    })}
                </small>
                {selectedNode.simulated && (
                  <p>{t('learningPath.state.simulationSlot', locale)}</p>
                )}
                {!selectedNode.simulated && !selectedNode.quizKey && (
                  <p>{t('learningPath.state.challengeUnavailable', locale)}</p>
                )}
                <button
                  aria-disabled={selectedNode.state === 'locked' || selectedNode.simulated || !selectedNode.quizKey}
                  onClick={startSelectedNode}
                  ref={popupActionRef}
                  type="button"
                >
                  {selectedNode.state === 'locked'
                    ? t('learningPath.state.locked', locale)
                    : selectedNode.simulated || !selectedNode.quizKey
                      ? t('learningPath.state.unavailable', locale)
                      : selectedNode.state === 'complete'
                        ? t('learningPath.state.replay', locale)
                        : t('learningPath.state.start', locale)}
                </button>
                <button
                  aria-label={t('learningPath.closeNodeDetails', locale)}
                  className="jalur-node-popover__close"
                  onClick={closeNode}
                  type="button"
                >
                  <svg aria-hidden="true" viewBox="0 0 24 24">
                    <path d="m6 6 12 12M18 6 6 18" />
                  </svg>
                </button>
              </div>
            )}
          </div>
        ) : (
          <p aria-live="polite" className="jalur-loading">Memuat jalur belajar...</p>
        )}

      </div>
      {mapScreen}
    </section>
  );
}
