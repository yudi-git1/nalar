/*
 * Fungsi: menampilkan identitas, progres, pencapaian, dan editor bio pengguna.
 * Dipakai oleh: LearningApp.tsx pada view Profil.
 * Data: membaca profile/progress/XP/streak/settings; bio ditulis melalui layanan cloud, sementara badge berasal dari runtime.
 */
import { useCallback, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import BottomSheet from '../components/BottomSheet';
import { getLeagueProgress, LEAGUE_TRACKS } from '../data/league';
import { getCurrentStreak } from '../data/storage';
import { useNalarData } from '../data/useNalarData';
import { t, translateLeagueRankName, type TranslationKey } from '../i18n';

type ProfileAchievement = {
  id: string;
  icon: string;
  nameKey: TranslationKey;
  requirementKey: TranslationKey;
  unitKey: TranslationKey;
  value: number;
  target: number;
  unlocked: boolean;
};

// Input: snapshot data pengguna dan streak. Proses: hitung progres delapan syarat pencapaian.
// Hasil: daftar badge beserta status terbuka; tidak menulis progres.
function getProfileAchievements(data: ReturnType<typeof useNalarData>, streak: number): ProfileAchievement[] {
  const completedLessons = data.progress.completedLevels.filter((key) => !/:exam/.test(key)).length;
  const definitions: Omit<ProfileAchievement, 'unlocked'>[] = [
    { id: 'first-lesson', icon: 'peta', nameKey: 'profile.achievement.firstLesson.name', requirementKey: 'profile.achievement.firstLesson.requirement', value: completedLessons, target: 1, unitKey: 'profile.unit.lesson' },
    { id: 'ten-lessons', icon: 'wawasan', nameKey: 'profile.achievement.tenLessons.name', requirementKey: 'profile.achievement.tenLessons.requirement', value: completedLessons, target: 10, unitKey: 'profile.unit.lesson' },
    { id: 'chapter-one', icon: 'pencarian', nameKey: 'profile.achievement.chapterOne.name', requirementKey: 'profile.achievement.chapterOne.requirement', value: Number(data.progress.passedExams.includes(1)), target: 1, unitKey: 'profile.unit.exam' },
    { id: 'xp-500', icon: 'progres', nameKey: 'profile.achievement.xp500.name', requirementKey: 'profile.achievement.xp500.requirement', value: data.xp.total, target: 500, unitKey: 'profile.unit.xp' },
    { id: 'streak-seven', icon: 'stopwatch', nameKey: 'profile.achievement.streakSeven.name', requirementKey: 'profile.achievement.streakSeven.requirement', value: streak, target: 7, unitKey: 'profile.unit.days' },
    { id: 'lab-three', icon: 'puzzle', nameKey: 'profile.achievement.labThree.name', requirementKey: 'profile.achievement.labThree.requirement', value: data.progress.completedLabModes.length, target: 3, unitKey: 'profile.unit.labModes' },
    { id: 'read-one', icon: 'misteri', nameKey: 'profile.achievement.readOne.name', requirementKey: 'profile.achievement.readOne.requirement', value: data.progress.completedArticles.length, target: 1, unitKey: 'profile.unit.reading' },
    { id: 'read-five', icon: 'mahkota', nameKey: 'profile.achievement.readFive.name', requirementKey: 'profile.achievement.readFive.requirement', value: data.progress.completedArticles.length, target: 5, unitKey: 'profile.unit.reading' },
  ];

  return definitions.map((achievement) => ({
    ...achievement,
    unlocked: achievement.value >= achievement.target,
  }));
}

function ProfileSettingsIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-2.9 1.2v.1a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-2.9-1.2l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0-1.2-2.9H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.2-2.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 2.9-1.2V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 2.9 1.2l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0 1.2 2.9h.1a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z" />
    </svg>
  );
}

// Input: tidak menerima props. Proses: turunkan ringkasan dari data pengguna dan sambungkan event badge/editor bio.
// Hasil: halaman profil; efek samping: listener dibersihkan saat unmount dan penyimpanan bio memakai layanan cloud.
export default function Profile() {
  const data = useNalarData();
  const locale = data.settings.language;
  const bio = data.profile.bio;
  const displayName = data.profile.displayName === 'Pengguna NALAR'
    ? t('profile.defaultName', locale)
    : data.profile.displayName || t('profile.defaultName', locale);
  const currentStreak = getCurrentStreak(data.streak.activityDates);
  const achievements = getProfileAchievements(data, currentStreak);
  const rankProgress = getLeagueProgress(data.xp.total);
  const nextRankXp = Math.max(0, rankProgress.need - rankProgress.have);
  const [bioDraft, setBioDraft] = useState('');
  const [profileRankBadge, setProfileRankBadge] = useState('');
  const [streakFlameMarkup, setStreakFlameMarkup] = useState('');
  const [isBioEditorOpen, setIsBioEditorOpen] = useState(false);
  const [isBioSaving, setIsBioSaving] = useState(false);
  const [bioError, setBioError] = useState('');
  const [selectedAchievementId, setSelectedAchievementId] = useState<string | null>(null);
  const selectedAchievementData = achievements.find((achievement) => achievement.id === selectedAchievementId) ?? null;
  const [, setAchievementRevision] = useState(0);
  const formatNumber = (value: number) => new Intl.NumberFormat(locale === 'en' ? 'en-US' : 'id-ID').format(value);
  const achievementName = (achievement: ProfileAchievement) => t(achievement.nameKey, locale);
  const achievementProgress = (achievement: ProfileAchievement) => (
    `${formatNumber(Math.min(achievement.value, achievement.target))} / ${formatNumber(achievement.target)} ${t(achievement.unitKey, locale)}`
  );

  // Sinkronkan badge/flame ketika runtime memberi pembaruan rank; paksa hitung ulang pencapaian.
  useEffect(() => {
    function handleProfileRankUpdated(event: Event) {
      if (!(event instanceof CustomEvent)) return;
      const detail = event.detail as { badgeMarkup?: unknown } | null;
      if (typeof detail?.badgeMarkup === 'string') setProfileRankBadge(detail.badgeMarkup);
      const flameMarkup = window.nalarBadges?.getStreakFlameMarkup?.(currentStreak > 0);
      if (typeof flameMarkup === 'string') setStreakFlameMarkup(flameMarkup);
      setAchievementRevision((revision) => revision + 1);
    }

    window.addEventListener('nalar:profile-rank-updated', handleProfileRankUpdated);
    window.renderLigaRank?.();
    return () => window.removeEventListener('nalar:profile-rank-updated', handleProfileRankUpdated);
  }, [currentStreak, data.xp.total]);

  // Ambil markup badge dan flame dari runtime sesuai rank serta streak saat ini.
  useEffect(() => {
    const rank = LEAGUE_TRACKS[rankProgress.track];
    const badgeMarkup = window.nalarBadges?.getRankBadgeMarkup(rank.id, rankProgress.tier + 1, 48);
    const flameMarkup = window.nalarBadges?.getStreakFlameMarkup?.(currentStreak > 0);
    if (typeof badgeMarkup === 'string') setProfileRankBadge(badgeMarkup);
    if (typeof flameMarkup === 'string') setStreakFlameMarkup(flameMarkup);
  }, [currentStreak, rankProgress.tier, rankProgress.track]);

  // Terapkan ulang teks legacy setelah state yang memengaruhinya berubah.
  useEffect(() => {
    window.applyAppLanguage?.();
  }, [bio, bioDraft, bioError, isBioEditorOpen, isBioSaving]);

  // Buka editor dari bio tersimpan dengan batas input yang sama seperti form.
  function openBioEditor() {
    setBioError('');
    setBioDraft(bio.slice(0, 120));
    setIsBioEditorOpen(true);
  }

  const closeBioEditor = useCallback(() => setIsBioEditorOpen(false), []);

  // Input: draft bio saat ini. Proses: trim dan batasi panjang, lalu simpan ke profil cloud.
  // Hasil: editor ditutup bila berhasil; error dicatat dan ditampilkan bila gagal.
  async function saveBio() {
    setIsBioSaving(true);
    setBioError('');
    try {
      const nextBio = bioDraft.trim().slice(0, 120);
      await window.nalarCloud.saveProfileBio(nextBio);
      closeBioEditor();
    } catch (error) {
      console.error(t('profile.bioSaveFailure', locale), error);
      setBioError(t('profile.bioSaveError', locale));
    } finally {
      setIsBioSaving(false);
    }
  }

  return (
    <section className="view-section" id="view-profil">
        <header className="profile-mockup-header">
          <button aria-label={t('profile.back', locale)} onClick={() => window.goBackFromProfile()} type="button">
            <svg aria-hidden="true" viewBox="0 0 24 24"><path d="m15 6-6 6 6 6" /></svg>
          </button>
          <h1>{t('profile.title', locale)}</h1>
          <button aria-label={t('profile.settings', locale)} id="settingsRow" onClick={() => window.navigateTo('pengaturan')} type="button">
            <ProfileSettingsIcon />
          </button>
        </header>

        <section className="profile-card">
          <div className="profile-top">
            <div className="profile-avatar-wrap">
              <div className="profile-avatar-fallback" id="profileAvatarFallback">{displayName.charAt(0).toUpperCase() || 'N'}</div>
              <img alt={t('profile.photoAlt', locale)} className="profile-avatar-image" id="profileAvatarImage" />
              <button aria-label={t('profile.changePhoto', locale)} className="profile-avatar-camera" id="avatarButton" onClick={() => window.openProfileAvatarDialog()} type="button">
                <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M4 8h3l2-3h6l2 3h3v11H4z" /><circle cx="12" cy="13.5" r="3" /></svg>
              </button>
              <input accept="image/*" hidden id="profilePhotoInput" onChange={(event) => window.uploadProfilePhoto?.(event.nativeEvent)} type="file" />
            </div>
            <div className="profile-identity">
              <h2 id="profileDisplayName">{displayName}</h2>
              <button
                aria-expanded={isBioEditorOpen}
                aria-haspopup="dialog"
                className="profile-bio"
                data-no-translate={bio ? 'true' : undefined}
                id="bioButton"
                onClick={openBioEditor}
                type="button"
              >
                {bio || t('profile.emptyBio', locale)}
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
              {t('profile.editBio', locale)}
            </button>
            <button className="profile-action-chip" id="shareButton" onClick={() => window.shareProfile()} type="button">
              {t('profile.share', locale)}
            </button>
          </div>
        </section>

        <h2 className="profile-section-title">{t('profile.summary', locale)}</h2>
        <div className="pg-streak">
          <i
            aria-hidden="true"
            className="ov-i"
            dangerouslySetInnerHTML={{ __html: streakFlameMarkup }}
            id="streakIcon"
          />
          <strong>{currentStreak} {t('profile.daysStreak', locale)}</strong>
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
              <strong>{t('profile.league', locale)} <span id="profileRankName">{translateLeagueRankName(rankProgress.index, locale)}</span></strong>
              <b id="profileXpStatus">{formatNumber(data.xp.total)} XP</b>
            </div>
            <div className="profile-xp-track"><i id="profileXpFill" style={{ width: `${Math.min(100, (rankProgress.have / rankProgress.need) * 100)}%` }} /></div>
            <small id="profileXpNext">
              {rankProgress.index < 24
                ? `${formatNumber(nextRankXp)} ${t('profile.xpToNext', locale)} ${translateLeagueRankName(rankProgress.index + 1, locale)}`
                : t('profile.highestRank', locale)}
            </small>
          </div>
        </div>

        <section className="profile-achievement-card">
          <h2 className="profile-section-title">{t('profile.achievements', locale)}</h2>
          <div aria-label={t('profile.achievements', locale)} className="profile-achievement-strip" id="profileAchievementGrid">
            {achievements.map((achievement, index) => {
              const badgeMarkup = window.nalarBadges?.getAchievementBadgeMarkup(
                achievement.icon,
                58,
                achievement.unlocked ? '' : 'profile-achievement-badge is-locked',
              );
              return (
                <button
                  aria-label={`${achievementName(achievement)}, ${t(achievement.unlocked ? 'profile.achieved' : 'profile.locked', locale)}`}
                  className={`profile-achievement-item${achievement.unlocked ? ' is-unlocked' : ' is-locked'}`}
                  key={achievement.id}
                  onClick={() => setSelectedAchievementId(achievement.id)}
                  type="button"
                >
                  {badgeMarkup
                    ? <span aria-hidden="true" className="profile-achievement-icon" dangerouslySetInnerHTML={{ __html: badgeMarkup }} />
                    : <span aria-hidden="true" className="profile-achievement-fallback">{index + 1}</span>}
                  <small>{achievementName(achievement)}</small>
                </button>
              );
            })}
          </div>
        </section>

        <section className="profile-plus-card">
          <svg aria-hidden="true" viewBox="-40 -34 80 72"><path d="M-34 0v9a34 27 0 0 0 68 0V0z" fill="#CC7600" /><ellipse rx="34" ry="27" fill="#FF9600" /><path d="M0 0C-4-10-18-10-18 0S-4 10 0 0 4-10 18-10 18 10 0 0z" fill="none" stroke="#fff" strokeLinecap="round" strokeLinejoin="round" strokeWidth="5.5" /></svg>
          <div className="profile-plus-copy">
            <strong>NALAR Plus</strong><span className="profile-plus-chip" id="profilPlusBadge">{data.energy.isPlus ? 'Plus' : 'Free'}</span>
            <p id="profilPlusDesc">{t('profile.plusBenefit', locale)}</p>
            <button className="profile-plus-button" id="profilPlusBtn" onClick={() => window.navigateTo('plus')} type="button">
              {t('profile.viewPlus', locale)}
            </button>
          </div>
        </section>
      {isBioEditorOpen && typeof document !== 'undefined' && createPortal(
        <BottomSheet onClose={closeBioEditor} open title={t('profile.editBio', locale)}>
          <div className="profile-bio-editor">
            <textarea
              aria-label={t('profile.bioLabel', locale)}
              id="profileBioInput"
              maxLength={120}
              onChange={(event) => setBioDraft(event.currentTarget.value)}
              placeholder={t('profile.bioPlaceholder', locale)}
              rows={4}
              value={bioDraft}
            />
            <button className="profile-bio-save" disabled={isBioSaving} onClick={saveBio} type="button">
              {isBioSaving ? t('profile.saving', locale) : t('profile.saveBio', locale)}
            </button>
            {bioError && <p className="profile-bio-error" role="alert">{bioError}</p>}
          </div>
        </BottomSheet>,
        document.body,
      )}
      {selectedAchievementData && (
        <BottomSheet
          onClose={() => setSelectedAchievementId(null)}
          open
          title={achievementName(selectedAchievementData)}
        >
          <div className="profile-achievement-detail">
            <div
              aria-hidden="true"
              className={`profile-achievement-detail__badge${selectedAchievementData.unlocked ? '' : ' is-locked'}`}
              dangerouslySetInnerHTML={{
                __html: window.nalarBadges?.getAchievementBadgeMarkup(
                  selectedAchievementData.icon,
                  112,
                  selectedAchievementData.unlocked ? '' : 'profile-achievement-badge is-locked',
                ) || '',
              }}
            />
            <p className="profile-achievement-detail__state">
              {t(selectedAchievementData.unlocked ? 'profile.achieved' : 'profile.locked', locale)}
            </p>
            <p className="profile-achievement-detail__description">
              <strong>{t('profile.requirement', locale)}</strong> {t(selectedAchievementData.requirementKey, locale)}
            </p>
            <div
              aria-label={`${t('profile.progressLabel', locale)} ${achievementProgress(selectedAchievementData)}`}
              aria-valuemax={selectedAchievementData.target}
              aria-valuemin={0}
              aria-valuenow={Math.min(selectedAchievementData.value, selectedAchievementData.target)}
              className="profile-achievement-progress"
              role="progressbar"
            >
              <i style={{ width: `${Math.min(100, (selectedAchievementData.value / selectedAchievementData.target) * 100)}%` }} />
            </div>
            <small>{achievementProgress(selectedAchievementData)}</small>
          </div>
        </BottomSheet>
      )}
    </section>
  );
}
