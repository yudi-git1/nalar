import { useEffect, useState } from 'react';
import markup from '../../legacy/views/LandingView.html?raw';
import LegacyMarkup from '../../components/LegacyMarkup';
import LegalPage, { type LegalDocument } from '../../pages/LegalPage';

export default function LandingPage() {
  const [legalDocument, setLegalDocument] = useState<LegalDocument | null>(() => {
    if (window.location.hash === '#/legal/privacy') return 'privacy';
    if (window.location.hash === '#/legal/terms') return 'terms';
    return null;
  });

  useEffect(() => {
    const openLegal = (event: Event) => {
      const requestedDocument = (event as CustomEvent<{ document: LegalDocument }>).detail.document;
      if (requestedDocument !== 'privacy' && requestedDocument !== 'terms') {
        console.error('Dokumen legal NALAR tidak valid:', requestedDocument);
        return;
      }
      setLegalDocument(requestedDocument);
    };
    const closeLegal = () => setLegalDocument(null);

    window.addEventListener('nalar:legal-open', openLegal);
    window.addEventListener('nalar:legal-close', closeLegal);
    return () => {
      window.removeEventListener('nalar:legal-open', openLegal);
      window.removeEventListener('nalar:legal-close', closeLegal);
    };
  }, []);

  return (
    <>
      <LegacyMarkup html={markup} data-legacy-page="landing" />
      <div id="legalView" hidden={!legalDocument}>
        {legalDocument && <LegalPage document={legalDocument} />}
      </div>
    </>
  );
}
