import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import NALAR_DB, { NALAR_DB_CREDIT } from '../data/nalarDb';

type ExploreArticle = {
  category: string;
  title: string;
  building: string;
  pages: Array<[string, string]>;
  reference: string;
};

const ARTICLE_ROWS = NALAR_DB.artikel as unknown as [
  string,
  string,
  string,
  Array<[string, string]>,
  string,
][];

const ARTICLES: ExploreArticle[] = ARTICLE_ROWS.map(([category, title, building, pages, reference]) => ({
  category,
  title,
  building,
  pages,
  reference,
}));

const CATEGORIES = ['Semua', ...Array.from(new Set(ARTICLES.map((article) => article.category)))];

const PAGE_GUIDANCE: Record<string, string> = {
  'Informasi viral': 'Cek kembali siapa yang menerima, kapan pesan dibuat, dan apakah ada koreksi resmi. Jangan membagikan sebelum klaim dan konteksnya dapat ditelusuri.',
  'Teknologi dan AI': 'Bandingkan hasil dengan sumber primer dan catat batas penyimpulan. Teknologi dapat membantu pencarian, tetapi tidak menggantikan verifikasi manusia.',
  'Lingkungan': 'Tuliskan lokasi, waktu, satuan ukuran, dan lembaga yang mengumpulkan data. Bandingkan hasil dari periode atau tempat yang setara.',
  'Pendidikan': 'Pastikan sampel, metode, tanggal, dan kelompok yang dibandingkan sama. Angka yang besar tidak otomatis menggambarkan seluruh populasi.',
  'Ekonomi': 'Pisahkan fakta harga dari ajakan membeli. Bandingkan harga dasar, kualitas, biaya tambahan, dan sumber yang independen.',
  'Kesehatan': 'Prioritaskan sumber klinis dan lembaga kesehatan. Jangan mengubah pengobatan atau perilaku medis berdasarkan satu unggahan.',
};

function formatReaderCopy(article: ExploreArticle, pageIndex: number) {
  const [heading, body] = article.pages[pageIndex];
  const guidance = PAGE_GUIDANCE[article.category] || 'Catat klaim, bukti, sumber, dan konteksnya sebelum mengambil kesimpulan.';
  return { heading, body: `${body}\n\nLangkah lanjut:\n${guidance}` };
}

export default function Jelajah() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('Semua');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedArticle, setSelectedArticle] = useState<ExploreArticle | null>(null);
  const [pageIndex, setPageIndex] = useState(0);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const readerPageRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        if (!ARTICLES.length) throw new Error('Tidak ada bacaan Jelajah.');
        setLoading(false);
      } catch (caught) {
        setError(caught instanceof Error ? caught.message : 'Bacaan Jelajah tidak dapat dimuat.');
        setLoading(false);
      }
    }, 120);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    readerPageRef.current?.scrollTo({ top: 0 });
  }, [pageIndex]);

  useEffect(() => {
    if (!selectedArticle) return;
    closeButtonRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setSelectedArticle(null);
        setPageIndex(0);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedArticle]);

  const filteredArticles = useMemo(() => {
    const normalizedQuery = query.toLowerCase().trim();
    return ARTICLES.filter((article) => {
      const matchesCategory = category === 'Semua' || article.category === category;
      const searchable = `${article.category} ${article.title} ${article.pages.map((page) => page.join(' ')).join(' ')}`.toLowerCase();
      return matchesCategory && (!normalizedQuery || searchable.includes(normalizedQuery));
    });
  }, [category, query]);

  function resetExplore() {
    setQuery('');
    setCategory('Semua');
    searchRef.current?.focus();
  }

  function openArticle(article: ExploreArticle) {
    setSelectedArticle(article);
    setPageIndex(0);
  }

  function closeArticle() {
    setSelectedArticle(null);
    setPageIndex(0);
  }

  function openBedahInformasi() {
    closeArticle();
    window.navigateTo('lab');
    window.setTimeout(() => window.openLabMode?.(1), 0);
  }

  const readerPage = selectedArticle ? formatReaderCopy(selectedArticle, pageIndex) : null;

  const reader =
    selectedArticle && typeof document !== 'undefined'
      ? createPortal(
          <div
            aria-label={selectedArticle.title}
            aria-modal="true"
            className="jelajah-reader"
            id="read"
            role="dialog"
          >
            <div className="jelajah-reader__column">
              <header className="jelajah-reader__header">
                <button
                  aria-label="Tutup bacaan"
                  onClick={closeArticle}
                  ref={closeButtonRef}
                  type="button"
                >
                  <svg aria-hidden="true" viewBox="0 0 24 24">
                    <path d="m6 6 12 12M18 6 6 18" />
                  </svg>
                </button>
                <div
                  aria-label={`Halaman ${pageIndex + 1} dari ${selectedArticle.pages.length}`}
                  className="jelajah-reader__progress"
                  role="progressbar"
                  aria-valuemax={selectedArticle.pages.length}
                  aria-valuemin={1}
                  aria-valuenow={pageIndex + 1}
                >
                  <i style={{ width: `${((pageIndex + 1) / selectedArticle.pages.length) * 100}%` }} />
                </div>
              </header>
              <span className="jelajah-reader__tag">{selectedArticle.category} · Simulasi</span>
              <h1>{selectedArticle.title}</h1>
              <article className="jelajah-reader__page" ref={readerPageRef}>
                <h2>{readerPage?.heading}</h2>
                <p>{readerPage?.body}</p>
              </article>
              {pageIndex === selectedArticle.pages.length - 1 && (
                <aside className="jelajah-reader__reference">
                  <strong>Rujukan</strong>
                  <p>{selectedArticle.reference}</p>
                  <div className="jelajah-reader__credit">
                    <strong>Kredit UNESCO</strong>
                    <p>{NALAR_DB_CREDIT.source}</p>
                    <p>{NALAR_DB_CREDIT.editors} · Lisensi {NALAR_DB_CREDIT.license}</p>
                    <p>{NALAR_DB_CREDIT.notice}</p>
                  </div>
                </aside>
              )}
              <footer className="jelajah-reader__footer">
                <button
                  disabled={pageIndex === 0}
                  onClick={() => setPageIndex((current) => Math.max(0, current - 1))}
                  type="button"
                >
                  Sebelumnya
                </button>
                {pageIndex < selectedArticle.pages.length - 1 ? (
                  <button
                    className="is-primary"
                    onClick={() => setPageIndex((current) => Math.min(selectedArticle.pages.length - 1, current + 1))}
                    type="button"
                  >
                    Lanjut
                  </button>
                ) : (
                  <button className="is-primary" onClick={openBedahInformasi} type="button">
                    Bedah Informasi
                  </button>
                )}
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
            placeholder="Cari topik, berita, atau fakta..."
            ref={searchRef}
            type="search"
            value={query}
          />
        </label>

        <div className="jelajah-chips" id="categoryRow" role="list">
          {CATEGORIES.map((item) => (
            <button
              aria-pressed={category === item}
              className={category === item ? 'is-active' : ''}
              key={item}
              onClick={() => setCategory(item)}
              type="button"
            >
              {item === 'Semua' && (
                <svg aria-hidden="true" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M3 12h18M12 3c-5 5-5 13 0 18 5-5 5-13 0-18" />
                </svg>
              )}
              {item}
            </button>
          ))}
        </div>

        {loading ? (
          <div aria-live="polite" className="jelajah-state">
            Memuat bacaan Jelajah...
          </div>
        ) : error ? (
          <div aria-live="assertive" className="jelajah-state is-error">
            <p>{error}</p>
            <button onClick={() => window.location.reload()} type="button">Coba lagi</button>
          </div>
        ) : filteredArticles.length === 0 ? (
          <div aria-live="polite" className="jelajah-empty">
            <p>Belum ada bacaan yang cocok.</p>
            <button onClick={resetExplore} type="button">Lihat Semua</button>
          </div>
        ) : (
          <div className="jelajah-article-list" id="newsList">
            {filteredArticles.map((article, index) => (
              <button
                aria-label={`Baca ${article.title}`}
                className={`jelajah-article${index === 0 && category === 'Semua' && !query.trim() ? ' is-featured' : ''}`}
                key={`${article.category}-${article.title}`}
                onClick={() => openArticle(article)}
                type="button"
              >
                <svg
                  aria-hidden="true"
                  className="jelajah-article__picture"
                  viewBox="-90 -165 180 205"
                >
                  <use href={`#b-${article.building}`} x="-90" y="-165" width="180" height="205" />
                </svg>
                <span className="jelajah-article__copy">
                  <small>{article.category} · Simulasi</small>
                  <b>{article.title}</b>
                  <small>Simulasi · {article.pages.length} halaman</small>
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
    </section>
  );
}
