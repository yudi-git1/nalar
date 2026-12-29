import { useCallback, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import BottomSheet from '../components/BottomSheet';
import { getLeagueProgress, getLeagueRankName, LEAGUE_TRACKS } from '../data/league';
import { getCurrentStreak } from '../data/storage';
import { useNalarData } from '../data/useNalarData';

function ProfileSettingsIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-2.9 1.2v.1a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-2.9-1.2l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0-1.2-2.9H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.2-2.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 2.9-1.2V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 2.9 1.2l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0 1.2 2.9h.1a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z" />
    </svg>
  );
}

export default function Profile() {
  const data = useNalarData();
  const bio = data.profile.bio;
  const currentStreak = getCurrentStreak(data.streak.activityDates);
  const rankProgress = getLeagueProgress(data.xp.total);
  const nextRankXp = Math.max(0, rankProgress.need - rankProgress.have);
  const [bioDraft, setBioDraft] = useState('');
  const [profileRankBadge, setProfileRankBadge] = useState('');
  const [streakFlameMarkup, setStreakFlameMarkup] = useState('');
  const [isBioEditorOpen, setIsBioEditorOpen] = useState(false);
  const [isBioSaving, setIsBioSaving] = useState(false);
  const [bioError, setBioError] = useState('');

  useEffect(() => {
    function handleProfileRankUpdated(event: Event) {
      if (!(event instanceof CustomEvent)) return;
      const detail = event.detail as { badgeMarkup?: unknown } | null;
      if (typeof detail?.badgeMarkup === 'string') setProfileRankBadge(detail.badgeMarkup);
      const flameMarkup = window.nalarBadges?.getStreakFlameMarkup?.(currentStreak > 0);
      if (typeof flameMarkup === 'string') setStreakFlameMarkup(flameMarkup);
    }

    window.addEventListener('nalar:profile-rank-updated', handleProfileRankUpdated);
    window.renderLigaRank?.();
    return () => window.removeEventListener('nalar:profile-rank-updated', handleProfileRankUpdated);
  }, [currentStreak, data.xp.total]);

  useEffect(() => {
    const rank = LEAGUE_TRACKS[rankProgress.track];
    const badgeMarkup = window.nalarBadges?.getRankBadgeMarkup(rank.id, rankProgress.tier + 1, 48);
    const flameMarkup = window.nalarBadges?.getStreakFlameMarkup?.(currentStreak > 0);
    if (typeof badgeMarkup === 'string') setProfileRankBadge(badgeMarkup);
    if (typeof flameMarkup === 'string') setStreakFlameMarkup(flameMarkup);
  }, [currentStreak, rankProgress.tier, rankProgress.track]);

  useEffect(() => {
    window.applyAppLanguage?.();
  }, [bio, bioDraft, bioError, isBioEditorOpen, isBioSaving]);

  function openBioEditor() {
    setBioError('');
    setBioDraft(bio.slice(0, 120));
    setIsBioEditorOpen(true);
  }

  const closeBioEditor = useCallback(() => setIsBioEditorOpen(false), []);

  async function saveBio() {
    setIsBioSaving(true);
    setBioError('');
    try {
      const nextBio = bioDraft.trim().slice(0, 120);
      await window.nalarCloud.saveProfileBio(nextBio);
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
        <header className="profile-mockup-header">
          <button aria-label="Kembali ke halaman sebelumnya" onClick={() => window.goBackFromProfile()} type="button">
            <svg aria-hidden="true" viewBox="0 0 24 24"><path d="m15 6-6 6 6 6" /></svg>
          </button>
          <h1>Profil</h1>
          <button aria-label="Pengaturan" id="settingsRow" onClick={() => window.navigateTo('pengaturan')} type="button">
            <ProfileSettingsIcon />
          </button>
        </header>

        <section className="profile-card">
          <div className="profile-top">
            <div className="profile-avatar-wrap">
              <div className="profile-avatar-fallback" id="profileAvatarFallback">{data.profile.displayName.charAt(0).toUpperCase() || 'N'}</div>
              <img alt="Foto profil" className="profile-avatar-image" id="profileAvatarImage" />
              <button aria-label="Ganti foto profil" className="profile-avatar-camera" id="avatarButton" onClick={() => window.openProfileAvatarDialog()} type="button">
                <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M4 8h3l2-3h6l2 3h3v11H4z" /><circle cx="12" cy="13.5" r="3" /></svg>
              </button>
              <input accept="image/*" hidden id="profilePhotoInput" onChange={(event) => window.uploadProfilePhoto?.(event.nativeEvent)} type="file" />
            </div>
            <div className="profile-identity">
              <h2 id="profileDisplayName">{data.profile.displayName || 'Pengguna NALAR'}</h2>
              <button
                aria-expanded={isBioEditorOpen}
                aria-haspopup="dialog"
                className="profile-bio"
                data-no-translate={bio ? 'true' : undefined}
                id="bioButton"
                onClick={openBioEditor}
                type="button"
              >
                {bio || 'Belum ada bio.'}
              </button>
            </div>
          </div>
          <div className="profile-actions">
            <button
              aria-expanded={isBioEditorOpen}
              aria-haspopup="dialog"
              className="profile-action-chip"
              id="editBioButton"
              onClick={openBioEditor}
              type="button"
            >
              Edit bio
            </button>
            <button className="profile-action-chip" id="shareButton" onClick={() => window.shareProfile()} type="button">
              Bagikan
            </button>
          </div>
        </section>

        <h2 className="profile-section-title">Ringkasan</h2>
        <div className="pg-streak">
          <i
            aria-hidden="true"
            className="ov-i"
            dangerouslySetInnerHTML={{ __html: streakFlameMarkup }}
            id="streakIcon"
          />
          <strong>{currentStreak ? `${currentStreak} hari streak` : 'Belum ada streak'}</strong>
        </div>
        <div className="pg-liga">
          <i
            aria-hidden="true"
            className="ov-i"
            dangerouslySetInnerHTML={{ __html: profileRankBadge }}
            id="profileRankBadge"
          />
          <div className="pg-body">
            <div className="pg-row">
              <strong>Liga <span id="profileRankName">{getLeagueRankName(rankProgress.index)}</span></strong>
              <b id="profileXpStatus">{rankProgress.have.toLocaleString('id-ID')} / {rankProgress.need.toLocaleString('id-ID')} XP</b>
            </div>
            <div className="profile-xp-track"><i id="profileXpFill" style={{ width: `${Math.min(100, (rankProgress.have / rankProgress.need) * 100)}%` }} /></div>
            <small id="profileXpNext">
              {rankProgress.index < 24
                ? `${nextRankXp.toLocaleString('id-ID')} XP lagi ke ${getLeagueRankName(rankProgress.index + 1)}`
                : 'Rank tertinggi'}
            </small>
          </div>
        </div>

        <section className="profile-achievement-card">
          <div className="profile-section-row">
            <h2 className="profile-section-title">Pencapaian</h2>
            <button className="profile-all-link" id="allAchievementsButton" onClick={() => window.openAllAchievements()} type="button">
              Lihat semua
            </button>
          </div>
          <div id="profileAchievementGrid" />
        </section>

        <section className="profile-plus-card">
          <svg aria-hidden="true" viewBox="-40 -34 80 72"><path d="M-34 0v9a34 27 0 0 0 68 0V0z" fill="#CC7600" /><ellipse rx="34" ry="27" fill="#FF9600" /><path d="M0 0C-4-10-18-10-18 0S-4 10 0 0 4-10 18-10 18 10 0 0z" fill="none" stroke="#fff" strokeLinecap="round" strokeLinejoin="round" strokeWidth="5.5" /></svg>
          <div className="profile-plus-copy">
            <strong>NALAR Plus</strong><span className="profile-plus-chip" id="profilPlusBadge">{data.energy.isPlus ? 'Plus' : 'Free'}</span>
            <p id="profilPlusDesc">Energi Otak tanpa batas dan semua 6 mode Lab.</p>
            <button className="profile-plus-button" id="profilPlusBtn" onClick={() => window.navigateTo('plus')} type="button">
              Lihat NALAR Plus
            </button>
          </div>
        </section>
      {isBioEditorOpen && typeof document !== 'undefined' && createPortal(
        <BottomSheet onClose={closeBioEditor} open title="Edit bio">
          <div className="profile-bio-editor">
            <textarea
              aria-label="Bio"
              id="profileBioInput"
              maxLength={120}
              onChange={(event) => setBioDraft(event.currentTarget.value)}
              placeholder="Ceritakan sedikit tentang kamu"
              rows={4}
              value={bioDraft}
            />
            <button className="profile-bio-save" disabled={isBioSaving} onClick={saveBio} type="button">
              {isBioSaving ? 'Menyimpan…' : 'Simpan bio'}
            </button>
            {bioError && <p className="profile-bio-error" role="alert">{bioError}</p>}
          </div>
        </BottomSheet>,
        document.body,
      )}
    </section>
  );
}
