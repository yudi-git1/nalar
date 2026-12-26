import { useCallback, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import BottomSheet from '../components/BottomSheet';

function ProfileRowIcon({ name }: { name: 'settings' | 'help' | 'about' | 'logout' | 'chevron' }) {
  const paths = {
    settings: 'M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.09a2 2 0 0 1 1 1.73v.5a2 2 0 0 1-1 1.73l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.38a2 2 0 0 0-.73-2.73l-.15-.09a2 2 0 0 1-1-1.73v-.5a2 2 0 0 1 1-1.73l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z',
    help: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 .9-1 1.7M12 17v.01',
    about: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 11v5M12 8v.01',
    logout: 'M9 21H5V3h4M16 17l5-5-5-5M21 12H9',
    chevron: 'M9 6l6 6-6 6',
  } as const;

  return (
    <svg aria-hidden="true" className={name === 'chevron' ? 'profile-list__arrow' : undefined} viewBox="0 0 24 24">
      <path d={paths[name]} />
      {name === 'settings' && <circle cx="12" cy="12" r="3" />}
    </svg>
  );
}

export default function Profile() {
  const [bio, setBio] = useState('');
  const [bioDraft, setBioDraft] = useState('');
  const [profileRankBadge, setProfileRankBadge] = useState('');
  const [isBioEditorOpen, setIsBioEditorOpen] = useState(false);
  const [isBioSaving, setIsBioSaving] = useState(false);
  const [bioError, setBioError] = useState('');

  useEffect(() => {
    function handleProfileLoaded(event: Event) {
      if (!(event instanceof CustomEvent)) return;
      const profile = event.detail as { bio?: unknown } | null;
      setBio(typeof profile?.bio === 'string' ? profile.bio.slice(0, 160) : '');
    }

    window.addEventListener('nalar:profile-loaded', handleProfileLoaded);
    return () => window.removeEventListener('nalar:profile-loaded', handleProfileLoaded);
  }, []);

  useEffect(() => {
    function handleProfileRankUpdated(event: Event) {
      if (!(event instanceof CustomEvent)) return;
      const detail = event.detail as { badgeMarkup?: unknown } | null;
      if (typeof detail?.badgeMarkup === 'string') setProfileRankBadge(detail.badgeMarkup);
    }

    window.addEventListener('nalar:profile-rank-updated', handleProfileRankUpdated);
    window.renderLigaRank?.();
    return () => window.removeEventListener('nalar:profile-rank-updated', handleProfileRankUpdated);
  }, []);

  useEffect(() => {
    window.applyAppLanguage?.();
  }, [bio, bioDraft, bioError, isBioEditorOpen, isBioSaving]);

  function openBioEditor() {
    setBioError('');
    setBioDraft(bio);
    setIsBioEditorOpen(true);
  }

  const closeBioEditor = useCallback(() => setIsBioEditorOpen(false), []);

  async function saveBio() {
    setIsBioSaving(true);
    setBioError('');
    try {
      const nextBio = bioDraft.trim().slice(0, 160);
      await window.nalarCloud.saveProfileBio(nextBio);
      setBio(nextBio);
      closeBioEditor();
    } catch (error) {
      console.error('Bio profil gagal disimpan.', error);
      setBioError('Bio belum tersimpan. Coba lagi.');
    } finally {
      setIsBioSaving(false);
    }
  }

  return (
    <section className="view-section" id="view-profil">
      <div className="profile-page">
        <header className="profile-header">
          <button aria-label="Kembali ke halaman sebelumnya" onClick={() => window.goBackFromProfile()} type="button">
            <svg aria-hidden="true" viewBox="0 0 24 24"><path d="m15 6-6 6 6 6" /></svg>
          </button>
          <h1>Profil</h1>
        </header>

        <section className="profile-card">
          <div className="profile-card__top">
            <div className="profile-avatar">
              <div className="profile-avatar__fallback" id="profileAvatarFallback">N</div>
              <img alt="Foto profil" hidden id="profileAvatarImage" />
              <button aria-label="Ganti foto profil" onClick={() => window.openProfileAvatarDialog()} type="button">
                <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M4 8h3l2-3h6l2 3h3v11H4z" /><circle cx="12" cy="13.5" r="3" /></svg>
              </button>
              <input accept="image/*" hidden id="profilePhotoInput" onChange={(event) => window.uploadProfilePhoto?.(event.nativeEvent)} type="file" />
            </div>
            <div className="profile-identity">
              <h2 id="profileDisplayName">Pengguna NALAR</h2>
              <span className="profile-handle">@nalar_master</span>
              {bio
                ? <p className="profile-bio" data-no-translate="true">{bio}</p>
                : <p className="profile-bio profile-bio--empty">Tambahkan bio singkat tentang dirimu.</p>}
              <div className="profile-actions">
                <button
                  aria-expanded={isBioEditorOpen}
                  aria-haspopup="dialog"
                  className="profile-action-edit"
                  onClick={openBioEditor}
                  type="button"
                >
                  <svg aria-hidden="true" viewBox="0 0 24 24"><path d="m15 5 4 4M4 20l4.5-1 10-10a2.1 2.1 0 0 0-3-3l-10 10L4 20Z" /></svg>
                  Edit Profil
                </button>
                <button className="profile-action-share" onClick={() => window.shareProfile()} type="button">
                  <svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" /><path d="m8.7 10.6 6.6-4.1m-6.6 7 6.6 4" /></svg>
                  Bagikan
                </button>
              </div>
            </div>
          </div>
          <div className="profile-rank">
            <div dangerouslySetInnerHTML={{ __html: profileRankBadge }} id="profileRankBadge" aria-hidden="true" />
            <div>
              <strong id="profileRankName">Perintis I</strong>
              <div className="profile-rank__track"><i id="profileXpFill" /></div>
              <small><span id="profileXpStatus" /><br /><span id="profileXpNext" /></small>
            </div>
          </div>
        </section>

        <h2 className="profile-section-title">Statistik</h2>
        <div className="profile-stat-grid">
          {[
            ['245', 'Jawaban'],
            ['18', 'Master'],
            ['94%', 'Akurasi'],
            ['12', 'Studi Kasus'],
          ].map(([value, label]) => (
            <div className="profile-stat" key={label}><strong>{value}</strong><span>{label}</span></div>
          ))}
        </div>
        <p className="profile-stat-note">Statistik contoh.</p>

        <section className="profile-achievements">
          <div className="profile-section-row">
            <h2>Pencapaian</h2>
            <button onClick={() => window.openAllAchievements()} type="button">Lihat semua</button>
          </div>
          <div id="profileAchievementGrid" />
        </section>

        <section className="profile-plus">
          <svg aria-hidden="true" viewBox="-40 -34 80 72"><path d="M-34 0v9a34 27 0 0 0 68 0V0z" fill="#CC7600" /><ellipse rx="34" ry="27" fill="#FF9600" /><path d="M0 0C-4-10-18-10-18 0S-4 10 0 0 4-10 18-10 18 10 0 0z" fill="none" stroke="#fff" strokeLinecap="round" strokeLinejoin="round" strokeWidth="5.5" /></svg>
          <div>
            <strong>NALAR Plus</strong><span id="profilPlusBadge">Free</span>
            <p id="profilPlusDesc">Energi Otak tanpa batas dan semua 6 mode Lab.</p>
            <button id="profilPlusBtn" onClick={() => window.navigateTo('plus')} type="button">Lihat NALAR Plus</button>
          </div>
        </section>

        <section className="profile-list">
          <button onClick={() => window.navigateTo('pengaturan')} type="button">
            <span className="profile-list__icon"><ProfileRowIcon name="settings" /></span>
            <span className="profile-list__copy"><strong>Pengaturan</strong><small>Bahasa, pengingat, dan akun</small></span>
            <ProfileRowIcon name="chevron" />
          </button>
          <button onClick={() => window.openHelpModal()} type="button">
            <span className="profile-list__icon"><ProfileRowIcon name="help" /></span>
            <span className="profile-list__copy"><strong>Pusat Bantuan</strong><small>Jawaban atas pertanyaanmu</small></span>
            <ProfileRowIcon name="chevron" />
          </button>
          <button onClick={() => window.openAboutModal()} type="button">
            <span className="profile-list__icon"><ProfileRowIcon name="about" /></span>
            <span className="profile-list__copy"><strong>Tentang NALAR</strong><small>Versi dan informasi aplikasi</small></span>
            <ProfileRowIcon name="chevron" />
          </button>
        </section>

        <section className="profile-list profile-list--logout">
          <button data-account-logout onClick={() => window.confirmLogoutAccount()} type="button">
            <span className="profile-list__icon"><ProfileRowIcon name="logout" /></span>
            <span className="profile-list__copy"><strong>Keluar</strong><small>Keluar dari akun ini</small></span>
          </button>
        </section>
      </div>
      {isBioEditorOpen && typeof document !== 'undefined' && createPortal(
        <BottomSheet onClose={closeBioEditor} open title="Edit bio profil">
          <div className="profile-bio-editor">
            <label htmlFor="profileBioInput">Bio</label>
            <textarea
              id="profileBioInput"
              maxLength={160}
              onChange={(event) => setBioDraft(event.currentTarget.value)}
              placeholder="Ceritakan sedikit tentang dirimu"
              rows={4}
              value={bioDraft}
            />
            <div className="profile-bio-editor__footer">
              <span>{bioDraft.length}/160</span>
              <div>
                <button className="profile-bio-cancel" data-bottom-sheet-close onClick={closeBioEditor} type="button">Batal</button>
                <button className="profile-bio-save" disabled={isBioSaving} onClick={saveBio} type="button">
                  {isBioSaving ? 'Menyimpan…' : 'Simpan'}
                </button>
              </div>
            </div>
            {bioError && <p className="profile-bio-error" role="alert">{bioError}</p>}
          </div>
        </BottomSheet>,
        document.body,
      )}
    </section>
  );
}
