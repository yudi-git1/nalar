import markup from '../legacy/views/Streak.html?raw';
import LegacyElement from '../components/LegacyElement';
import { useNalarData } from '../data/useNalarData';
import { t } from '../i18n';

export default function Streak() {
  const locale = useNalarData().settings.language;
  const localizedMarkup = markup.replace('Jejak aktivitas belajarmu', t('streak.subtitle', locale));
  return <LegacyElement tag="section" attributes={{"id": "view-streak", "className": "view-section"}} html={localizedMarkup} />;
}
