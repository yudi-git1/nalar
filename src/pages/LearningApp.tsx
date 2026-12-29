import LegacyElement from '../components/LegacyElement';
import AppHeader from '../components/AppHeader';
import AppNav from '../components/AppNav';
import { BuildingSpriteDefinitions } from '../components/BuildingSprite';
import toast from '../legacy/views/ToastBox.html?raw';
import navSymbols from '../legacy/views/NavSymbols.html?raw';
import modal from '../legacy/views/AppModal.html?raw';
import profileDialog from '../legacy/views/ProfileAvatarDialog.html?raw';
import LearningPath from '../features/learning-path/LearningPath';
import NalarLab from '../features/lab/NalarLab';
import Explore from '../features/explore/Explore';
import Rank from './Rank';
import Profile from './Profile';
import Settings from './Settings';
import NalarPlus from './NalarPlus';
import Streak from './Streak';
import Gameplay from './Gameplay';

export default function LearningApp() {
  return (
    <div id="appView" className="flat-view" hidden>
      <LegacyElement tag="div" attributes={{ id: 'toastBox', className: 'toast-popup fixed top-4 left-1/2 z-50 bg-[#14294B] text-white px-4 py-2.5 rounded-full shadow-xl text-xs font-bold flex items-center gap-2 whitespace-nowrap border border-white/20' }} html={toast} />
      <AppHeader />
      <main id="mainScrollArea" className="scroll-area px-4 pt-1">
        <LearningPath />
        <NalarLab />
        <Explore />
        <Rank />
        <Profile />
        <Settings />
        <NalarPlus />
        <Streak />
      </main>
      <BuildingSpriteDefinitions />
      <LegacyElement tag="svg" attributes={{ className: 'nav-symbol-defs', 'aria-hidden': 'true', focusable: 'false' }} html={navSymbols} />
      <AppNav />
      <div aria-hidden="true" className="nalar-bottom-sheet hidden" id="appModal">
        <LegacyElement tag="div" attributes={{ id: 'appModalContent' }} html={modal} />
        <LegacyElement
          tag="div"
          attributes={{ id: 'profileAvatarDialog', className: 'avatar-picker-dialog nalar-bottom-sheet__panel hidden', 'aria-labelledby': 'avatarPickerTitle', 'aria-modal': 'true', role: 'dialog', tabIndex: -1 }}
          html={profileDialog}
        />
      </div>
      <Gameplay />
    </div>
  );
}
