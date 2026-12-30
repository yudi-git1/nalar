/*
 * Fungsi: merender kebijakan privasi atau ketentuan penggunaan dalam locale pilihan.
 * Dipakai oleh: LandingPage.tsx ketika route legal aktif.
 * Data: membaca settings.language dan copy legal; menulis metadata dokumen serta status scroll/menu, tanpa menyimpan isi dokumen.
 */
import { useEffect, useRef, useState } from 'react';
import { getNalarPageTitle } from '../config/brand';
import { useNalarData } from '../data/useNalarData';
import { setLocale, t } from '../i18n';
import '../styles/legal.css';

export type LegalDocument = 'privacy' | 'terms';

type Language = 'id' | 'en';

type LegalSection = {
  heading: string;
  paragraphs?: string[];
  items?: string[];
  contact?: string;
};

type LegalCopy = {
  title: string;
  description: string;
  effectiveDate: string;
  sections: LegalSection[];
};

// Isi dokumen tetap mengikuti locale; judul tab browser ditetapkan terpisah dari judul tampak.
const copy: Record<Language, Record<LegalDocument, LegalCopy>> = {
  id: {
    privacy: {
      title: 'Kebijakan Privasi',
      description: 'Data apa yang dipakai NALAR, disimpan di mana, dan apa pilihanmu.',
      effectiveDate: 'Berlaku sejak 27 Desember 2026',
      sections: [
        {
          heading: '1. Data yang kamu isi',
          items: [
            'Data akun dan perkenalan, misalnya nama, email, dan pilihan belajar.',
            'Progres belajar: jawaban, XP, streak, dan peringkat.',
            'Foto atau avatar profil, kalau kamu memilihnya.',
          ],
        },
        {
          heading: '2. Di mana data disimpan',
          paragraphs: [
            'NALAR saat ini masih prototipe. Data di atas diproses di browser perangkatmu dan tidak dikirim ke server akun NALAR. Sebagian hanya bertahan selama halaman terbuka.',
          ],
        },
        {
          heading: '3. Untuk apa dipakai',
          paragraphs: [
            'Hanya untuk menjalankan fitur belajar dan menampilkan progresmu. Kami tidak menjual data atau memakainya untuk iklan.',
          ],
        },
        {
          heading: '4. Layanan pihak lain',
          paragraphs: [
            'Situs ini di-hosting di Vercel dan memuat huruf dari Google Fonts. Keduanya dapat menerima data teknis seperti alamat IP dan jenis browser.',
          ],
        },
        {
          heading: '5. Kendali di tanganmu',
          paragraphs: [
            'Kamu bisa menghapus data yang tersimpan lewat pengaturan browser (hapus data situs). Progres yang terhapus tidak bisa dipulihkan.',
          ],
        },
        {
          heading: '6. Pengguna anak dan remaja',
          paragraphs: [
            'Kalau kamu belum dewasa, pakailah NALAR dengan sepengetahuan orang tua atau wali.',
          ],
        },
        {
          heading: '7. Perubahan dan kontak',
          paragraphs: [
            'Kalau kebijakan ini berubah, tanggal di atas ikut diperbarui. Pertanyaan bisa dikirim ke',
          ],
          contact: '[email kontak]',
        },
      ],
    },
    terms: {
      title: 'Ketentuan Penggunaan',
      description: 'Aturan main singkat selama kamu belajar di NALAR.',
      effectiveDate: 'Berlaku sejak 27 Desember 2026',
      sections: [
        {
          heading: '1. Menggunakan NALAR',
          paragraphs: [
            'Dengan memakai NALAR, kamu menyetujui ketentuan ini. NALAR adalah ruang latihan berpikir kritis dan masih berupa prototipe.',
          ],
        },
        {
          heading: '2. Akunmu',
          paragraphs: [
            'Isi data dengan wajar, jaga kata sandimu, dan jangan memakai identitas orang lain.',
          ],
        },
        {
          heading: '3. Yang tidak boleh dilakukan',
          items: [
            'Mengganggu atau merusak layanan.',
            'Memanipulasi XP, streak, atau peringkat.',
            'Memakai nama atau foto profil yang menghina atau melanggar hak orang lain.',
          ],
        },
        {
          heading: '4. Materi belajar',
          paragraphs: [
            'Materi dan studi kasus dibuat untuk latihan, bukan nasihat profesional. Periksa sumber asli sebelum mengambil keputusan penting.',
          ],
        },
        {
          heading: '5. XP dan Liga',
          paragraphs: [
            'XP, peringkat, dan Liga hanya penyemangat belajar. Nilainya bukan uang dan bukan ukuran kecerdasan.',
          ],
        },
        {
          heading: '6. Hak atas konten',
          paragraphs: [
            'Nama NALAR, maskot Nala, dan materi di dalamnya tidak boleh disalin untuk tujuan komersial tanpa izin. Konten pihak lain tetap milik pemiliknya.',
          ],
        },
        {
          heading: '7. Ketersediaan',
          paragraphs: [
            'Fitur dapat berubah atau berhenti, dan data prototipe bisa hilang.',
          ],
        },
        {
          heading: '8. Perubahan dan kontak',
          paragraphs: [
            'Versi terbaru selalu ada di halaman ini. Pertanyaan bisa dikirim ke',
          ],
          contact: '[email kontak]',
        },
      ],
    },
  },
  en: {
    privacy: {
      title: 'Privacy Policy',
      description: 'What data NALAR uses, where it is kept, and your choices.',
      effectiveDate: 'Effective 27 December 2026',
      sections: [
        {
          heading: '1. Data you enter',
          items: [
            'Account and onboarding details, such as your name, email and learning choices.',
            'Learning progress: answers, XP, streak and rank.',
            'Profile photo or avatar, if you choose one.',
          ],
        },
        {
          heading: '2. Where data is kept',
          paragraphs: [
            'NALAR is currently a prototype. The data above is processed in your device’s browser and is not sent to a NALAR account server. Some of it lasts only while the page is open.',
          ],
        },
        {
          heading: '3. What it is used for',
          paragraphs: [
            'Only to run the learning features and show your progress. We do not sell your data or use it for ads.',
          ],
        },
        {
          heading: '4. Third-party services',
          paragraphs: [
            'This site is hosted on Vercel and loads fonts from Google Fonts. Both may receive technical data such as your IP address and browser type.',
          ],
        },
        {
          heading: '5. Your control',
          paragraphs: [
            'You can delete stored data in your browser settings (clear site data). Deleted progress cannot be restored.',
          ],
        },
        {
          heading: '6. Children and teenagers',
          paragraphs: [
            'If you are not yet an adult, use NALAR with the knowledge of a parent or guardian.',
          ],
        },
        {
          heading: '7. Changes and contact',
          paragraphs: [
            'If this policy changes, the date above will be updated. Send questions to',
          ],
          contact: '[contact email]',
        },
      ],
    },
    terms: {
      title: 'Terms of Use',
      description: 'The short ground rules while you learn on NALAR.',
      effectiveDate: 'Effective 27 December 2026',
      sections: [
        {
          heading: '1. Using NALAR',
          paragraphs: [
            'By using NALAR, you agree to these terms. NALAR is a space to practise critical thinking and is still a prototype.',
          ],
        },
        {
          heading: '2. Your account',
          paragraphs: [
            'Enter reasonable information, keep your password safe and do not use someone else’s identity.',
          ],
        },
        {
          heading: '3. What you must not do',
          items: [
            'Disrupt or damage the service.',
            'Manipulate XP, streaks or ranks.',
            'Use a name or profile photo that is insulting or violates others’ rights.',
          ],
        },
        {
          heading: '4. Learning material',
          paragraphs: [
            'Lessons and case studies are for practice, not professional advice. Check original sources before making important decisions.',
          ],
        },
        {
          heading: '5. XP and League',
          paragraphs: [
            'XP, ranks and Leagues are only there to motivate you. They are not money or a measure of intelligence.',
          ],
        },
        {
          heading: '6. Content rights',
          paragraphs: [
            'The NALAR name, the Nala mascot and its materials may not be copied for commercial use without permission. Third-party content belongs to its owners.',
          ],
        },
        {
          heading: '7. Availability',
          paragraphs: [
            'Features may change or stop, and prototype data may be lost.',
          ],
        },
        {
          heading: '8. Changes and contact',
          paragraphs: [
            'The latest version is always on this page. Send questions to',
          ],
          contact: '[contact email]',
        },
      ],
    },
  },
};

const labels: Record<Language, {
  skip: string;
  home: string;
  features: string;
  how: string;
  about: string;
  login: string;
  start: string;
  createAccount: string;
  explore: string;
  account: string;
  privacy: string;
  terms: string;
  description: string;
  tagline: string;
  languageMenu: string;
  selectLanguage: string;
  documents: string;
  brandHome: string;
  mainNavigation: string;
  openNavigation: string;
  closeNavigation: string;
}> = {
  id: {
    skip: 'Lewati ke konten utama',
    home: 'Beranda',
    features: 'Fitur',
    how: 'Cara Belajar',
    about: 'Tentang',
    login: 'Masuk',
    start: 'Mulai Belajar',
    createAccount: 'Buat Akun',
    explore: 'Jelajahi',
    account: 'Akun',
    privacy: 'Kebijakan Privasi',
    terms: 'Ketentuan Penggunaan',
    description: 'Belajar memeriksa informasi dan menyusun alasan dengan lebih jernih.',
    tagline: 'Think Before You Believe',
    languageMenu: 'Bahasa Indonesia',
    selectLanguage: 'Pilih bahasa',
    documents: 'Dokumen',
    brandHome: 'NALAR, kembali ke atas',
    mainNavigation: 'Navigasi utama',
    openNavigation: 'Buka navigasi',
    closeNavigation: 'Tutup navigasi',
  },
  en: {
    skip: 'Skip to main content',
    home: 'Home',
    features: 'Features',
    how: 'How to Learn',
    about: 'About',
    login: 'Log in',
    start: 'Start Learning',
    createAccount: 'Create Account',
    explore: 'Explore',
    account: 'Account',
    privacy: 'Privacy Policy',
    terms: 'Terms of Use',
    description: 'Learn to check information and build your reasoning more clearly.',
    tagline: 'Think Before You Believe',
    languageMenu: 'English',
    selectLanguage: 'Choose language',
    documents: 'Documents',
    brandHome: 'NALAR, back to top',
    mainNavigation: 'Main navigation',
    openNavigation: 'Open navigation',
    closeNavigation: 'Close navigation',
  },
};

// Input: tidak ada. Proses: baca locale dari snapshot data aplikasi.
// Hasil: locale yang tersimpan untuk pembuatan modal legal.
function readLanguage(): Language {
  return window.nalarData.getSnapshot().settings.language;
}

// Input: jenis dokumen. Proses: pilih copy aktif, escape isi, lalu bentuk markup bagian legal.
// Hasil: judul dan body modal; tidak menulis data atau memasang markup sendiri.
export function getLegalDocumentModalContent(document: LegalDocument) {
  const legal = copy[readLanguage()][document];
  const escapeHtml = (value: string) => value.replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[character] || character);
  const sections = legal.sections.map((section) => {
    const paragraphs = section.paragraphs?.map((paragraph, index, allParagraphs) => {
      const contact = section.contact && index === allParagraphs.length - 1
        ? ` <strong>${escapeHtml(section.contact)}</strong>.`
        : '';
      return `<p>${escapeHtml(paragraph)}${contact}</p>`;
    }).join('') || '';
    const items = section.items
      ? `<ul>${section.items.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul>`
      : '';
    return `<section><h3>${escapeHtml(section.heading)}</h3>${paragraphs}${items}</section>`;
  }).join('');

  return {
    title: legal.title,
    body: `<div class="legal-modal-content"><p class="legal-modal-lead">${escapeHtml(legal.description)}</p><p class="legal-modal-date">${escapeHtml(legal.effectiveDate)}</p>${sections}</div>`,
  };
}

function LanguageFlag({ language }: { language: Language }) {
  if (language === 'id') {
    return (
      <svg aria-hidden="true" className="language-flag" viewBox="0 0 18 12">
        <rect width="18" height="6" fill="#E53935" />
        <rect y="6" width="18" height="6" fill="#FFFFFF" />
      </svg>
    );
  }

  return (
    <svg aria-hidden="true" className="language-flag" viewBox="0 0 18 12">
      <rect width="18" height="12" fill="#24457B" />
      <path d="M0 0 18 12M18 0 0 12" stroke="#FFFFFF" strokeWidth="3" />
      <path d="M0 0 18 12M18 0 0 12" stroke="#C83B4A" strokeWidth="1.2" />
      <path d="M9 0v12M0 6h18" stroke="#FFFFFF" strokeWidth="4" />
      <path d="M9 0v12M0 6h18" stroke="#C83B4A" strokeWidth="2" />
    </svg>
  );
}

function NalarBrand() {
  return (
    <span aria-label="NALAR" className="nl" role="img">
      <svg aria-hidden="true" focusable="false" viewBox="0 0 466 371">
        <use href="#nl-owl" />
      </svg>
      <span aria-hidden="true">NALAR</span>
    </span>
  );
}

// Input: jenis dokumen aktif. Proses: render copy lokal dan kontrol bahasa, serta sinkronkan metadata/scroll.
// Hasil: halaman legal; efek samping: judul/deskripsi dokumen, listener scroll, dan settings.language dapat berubah.
export default function LegalPage({ document: activeDocument }: { document: LegalDocument }) {
  const data = useNalarData();
  const language = data.settings.language;
  const [menuOpen, setMenuOpen] = useState(false);
  const [languageMenuOpen, setLanguageMenuOpen] = useState(false);
  const progressRef = useRef<HTMLSpanElement>(null);
  const currentCopy = copy[language][activeDocument];
  const currentLabels = labels[language];

  // Judul tab tetap memakai nama dokumen Inggris, sedangkan judul dan isi halaman mengikuti locale.
  useEffect(() => {
    document.documentElement.lang = language;
    document.title = getNalarPageTitle(activeDocument === 'terms' ? 'Terms of Use' : 'Privacy Policy');
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (description) description.content = currentCopy.description;
    return () => {
      if (description) description.content = t('document.description', language);
    };
  }, [activeDocument, currentCopy.description, language]);

  // Pantau progres gulir untuk header dan indikator; listener dilepas saat halaman unmount.
  useEffect(() => {
    const header = document.getElementById('legalSiteHeader');
    const updateScrollState = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (progressRef.current) {
        progressRef.current.style.width = `${maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0}%`;
      }
      header?.classList.toggle('is-scrolled', window.scrollY > 10);
    };

    window.addEventListener('scroll', updateScrollState, { passive: true });
    updateScrollState();
    return () => window.removeEventListener('scroll', updateScrollState);
  }, []);

  // Input: locale pilihan. Proses: tutup menu lalu simpan lewat satu-satunya setter bahasa.
  // Hasil: halaman merender ulang sesuai locale; kegagalan simpan dicatat di console.
  function chooseLanguage(nextLanguage: Language) {
    setLanguageMenuOpen(false);
    try {
      setLocale(nextLanguage);
    } catch (error) {
      console.error('Preferensi bahasa aplikasi tidak dapat disimpan.', error);
    }
  }

  const legalPath = (kind: LegalDocument) => `#/legal/${kind}`;

  return (
    <div className="legal-view">
      <a className="skip-link" href="#main-content">{currentLabels.skip}</a>
      <div aria-hidden="true" className="scroll-progress"><span ref={progressRef} /></div>

      <header className="site-header" id="legalSiteHeader">
        <div className="container nav-shell legal-nav-shell">
          <a aria-label={currentLabels.brandHome} className="brand" href="#top">
            <NalarBrand />
          </a>
          <button
            aria-controls="legalPrimaryNav"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? currentLabels.closeNavigation : currentLabels.openNavigation}
            className="mobile-menu-toggle"
            onClick={() => setMenuOpen((open) => !open)}
            type="button"
          >
            <span />
            <span />
          </button>

          <nav aria-label={currentLabels.mainNavigation} className={`primary-nav${menuOpen ? ' is-open' : ''}`} id="legalPrimaryNav">
            <a className="nav-link" href="#top" onClick={() => setMenuOpen(false)}>{currentLabels.home}</a>
            <a className="nav-link" href="#fitur" onClick={() => setMenuOpen(false)}>{currentLabels.features}</a>
            <a className="nav-link" href="#alur" onClick={() => setMenuOpen(false)}>{currentLabels.how}</a>
            <a className="nav-link" href="#tentang" onClick={() => setMenuOpen(false)}>{currentLabels.about}</a>

            <div className="language-switch">
              <button
                aria-controls="legalLanguageMenu"
                aria-expanded={languageMenuOpen}
                aria-label={currentLabels.selectLanguage}
                className="language-toggle"
                onClick={() => setLanguageMenuOpen((open) => !open)}
                type="button"
              >
                <span className="language-current-flag"><LanguageFlag language={language} /></span>
                <span>{language.toUpperCase()}</span>
                <svg aria-hidden="true" className="language-chevron" viewBox="0 0 16 16">
                  <path d="m4 6 4 4 4-4" />
                </svg>
              </button>
              <div className="language-menu" hidden={!languageMenuOpen} id="legalLanguageMenu">
                {(['id', 'en'] as const).map((option) => (
                  <button
                    aria-pressed={language === option}
                    className="language-option"
                    key={option}
                    onClick={() => chooseLanguage(option)}
                    type="button"
                  >
                    <LanguageFlag language={option} />
                    <span>{labels[option].languageMenu}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="mobile-nav-actions">
              <a className="button button-quiet" href="#/login">{currentLabels.login}</a>
                <a className="button button-primary" href="#/login">
                {currentLabels.start} <span aria-hidden="true" className="button-arrow">↗</span>
              </a>
            </div>
          </nav>
          <div className="nav-actions">
            <a className="nav-login" href="#/login">{currentLabels.login}</a>
            <a className="button button-primary button-small" href="#/login">
              {currentLabels.start} <span aria-hidden="true" className="button-arrow">↗</span>
            </a>
          </div>
        </div>
      </header>

      <main className="legal" id="main-content">
        <nav
          aria-label={currentLabels.documents}
          className="tabs"
          data-doc={activeDocument === 'terms' ? 'ketentuan' : 'privasi'}
        >
          <a aria-current={activeDocument === 'privacy' ? 'page' : undefined} href={legalPath('privacy')}>
            {currentLabels.privacy}
          </a>
          <a aria-current={activeDocument === 'terms' ? 'page' : undefined} href={legalPath('terms')}>
            {currentLabels.terms}
          </a>
        </nav>

        <article aria-labelledby="legal-title" className="legal-article">
          <h1 id="legal-title">{currentCopy.title}</h1>
          <p className="lead">{currentCopy.description}</p>
          <p className="date">{currentCopy.effectiveDate}</p>
          {currentCopy.sections.map((section) => (
            <section key={section.heading}>
              <h2>{section.heading}</h2>
              {section.paragraphs?.map((paragraph, index, paragraphs) => (
                <p key={paragraph}>
                  {paragraph}
                  {section.contact && index === paragraphs.length - 1 && (
                    <> <strong>{section.contact}</strong>.</>
                  )}
                </p>
              ))}
              {section.items && (
                <ul>
                  {section.items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              )}
            </section>
          ))}
        </article>
      </main>

      <footer className="site-footer">
        <div className="container footer-main">
          <div className="footer-brand-block">
            <a aria-label={currentLabels.brandHome} className="footer-brand" href="#top">
              <NalarBrand />
            </a>
            <p>{currentLabels.description}</p>
          </div>
          <div className="footer-column">
            <strong>{currentLabels.explore}</strong>
            <a href="#fitur">{currentLabels.features} NALAR</a>
            <a href="#alur">{currentLabels.how}</a>
            <a href="#tentang">{currentLabels.about} NALAR</a>
          </div>
          <div className="footer-column">
            <strong>{currentLabels.account}</strong>
            <a href="#/login">{currentLabels.login}</a>
            <a href="#/register">{currentLabels.createAccount}</a>
            <a href={legalPath('privacy')}>{currentLabels.privacy}</a>
            <a href={legalPath('terms')}>{currentLabels.terms}</a>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>© {new Date().getFullYear()} NALAR</span>
          <span>{currentLabels.tagline}</span>
        </div>
      </footer>
    </div>
  );
}
