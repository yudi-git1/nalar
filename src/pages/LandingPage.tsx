import markup from '../legacy/views/LandingView.html?raw';
import LegacyMarkup from '../components/LegacyMarkup';

export default function LandingPage() {
  return <LegacyMarkup html={markup} data-legacy-page="landing" />;
}
