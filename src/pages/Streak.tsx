import markup from '../legacy/views/Streak.html?raw';
import LegacyElement from '../components/LegacyElement';

export default function Streak() {
  return <LegacyElement tag="section" attributes={{"id": "view-streak", "className": "view-section"}} html={markup} />;
}
