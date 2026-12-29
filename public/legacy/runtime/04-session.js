(function () {
  'use strict';

  function getSnapshot() {
    return window.nalarData.getSnapshot();
  }

  function session() {
    const user = getSnapshot().user;
    return user ? { access_token: 'local-session', user: { ...user } } : null;
  }

  function profile() {
    const snapshot = getSnapshot();
    return {
      display_name: snapshot.profile.displayName,
      email: snapshot.user ? snapshot.user.email : '',
      bio: snapshot.profile.bio,
    };
  }

  function preferences() {
    const settings = getSnapshot().settings;
    return {
      language: settings.language,
      notifications: { learningActivity: settings.notifications },
      learning_mode: settings.learningMode,
      audio_enabled: settings.audioEnabled,
    };
  }

  function setUser(identity, name) {
    const email = String(identity || 'guest@nalar.local').trim().slice(0, 120) || 'guest@nalar.local';
    window.nalarData.setSessionUser(email, name);
    return session();
  }

  window.nalarCloud = {
    isConfigured: function () { return true; },
    isSignedIn: function () { return Boolean(session()); },
    getSession: session,
    setSessionUser: setUser,
    async initialize() {
      return { session: session(), profile: profile(), preferences: preferences() };
    },
    async signIn(email) {
      return setUser(email, '');
    },
    async signUp(email, password, name) {
      const currentSession = setUser(email, name);
      return { access_token: currentSession.access_token, user: currentSession.user };
    },
    async signOut() {
      window.nalarData.setUser(null);
    },
    async updatePassword() {
      throw new Error('Perubahan kata sandi tidak tersedia dalam sesi lokal.');
    },
    async saveSettings(settings) {
      window.nalarData.updateSettings({
        language: settings.language === 'en' ? 'en' : 'id',
        notifications: Boolean(settings.notifications),
        learningMode: settings.learningMode === 'independent' ? 'independent' : 'guided',
        audioEnabled: settings.audioEnabled === true,
      });
    },
    async saveProfile(name) {
      window.nalarData.updateProfile({
        displayName: String(name || 'Pembelajar NALAR').trim().slice(0, 40) || 'Pembelajar NALAR',
      });
    },
    async saveProfileBio(bio) {
      window.nalarData.updateProfile({ bio: String(bio || '').trim().slice(0, 160) });
    },
  };
})();
