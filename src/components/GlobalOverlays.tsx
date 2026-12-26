import markup from '../legacy/views/GlobalOverlays.html?raw';
import LegacyMarkup from './LegacyMarkup';

export default function GlobalOverlays() {
  return <LegacyMarkup html={markup} data-legacy-global="overlays" />;
}
