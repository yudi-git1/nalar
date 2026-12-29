

    let currentView = 'jalur';
    let previousView = 'jalur';
    let selectedPlan = { name: '1 Bulan', price: 'Rp 29.000' };
    let activeCategory = 'Semua';
    let toastTimer = null;
    let modalCloseTimer = null;
    let modalPreviousFocus = null;
    let selectedProfileAvatar = '';
    const allowedProfileAvatars = new Set([
      '01_wizard_hat.svg', '02_headphones_hoodie.svg', '03_ninja_mask.svg',
      '04_animal_hood.svg', '05_sunglasses.svg', '06_baseball_cap.svg',
      '07_scarf_book.svg', '08_headphones_companion.svg', '09_hooded_mask.svg'
    ]);

    function normalizeProfileAvatar(avatar) {
      if (typeof avatar !== 'string') return '';
      const fileName = avatar.split(/[\\/]/).pop().split(/[?#]/)[0];
      const svgAvatar = fileName.replace(/\.png$/i, '.svg');
      return allowedProfileAvatars.has(svgAvatar) ? svgAvatar : '';
    }

    function readLegacyNalarProfile() {
      const profile = window.nalarData.getSnapshot().profile;
      return { avatar: profile.avatar, photoData: profile.photoData };
    }

    function setAvatarImage(prefix, avatar) {
      const fallback = document.getElementById(prefix + 'Fallback');
      const image = document.getElementById(prefix + 'Image');
      if (!fallback || !image) return;

      image.style.display = 'none';
      fallback.style.display = '';
      image.dataset.avatar = avatar || '';
      if (!avatar) {
        image.removeAttribute('src');
        return;
      }

      const imagePath = window.nalarAsset('/assets/profile/' + avatar);
      image.onload = function () {
        if (image.dataset.avatar !== avatar) return;
        fallback.style.display = 'none';
        image.style.display = 'block';
      };
      image.onerror = function () {
        if (image.dataset.avatar !== avatar) return;
        console.error('Unable to load the selected profile avatar:', imagePath);
        fallback.style.display = '';
        image.style.display = 'none';
      };
      image.src = imagePath;
    }

    function syncDefaultProfileAvatarPicker() {
      const profileFallback = document.getElementById('profileAvatarFallback');
      const previewFallback = document.getElementById('avatarPickerPreviewFallback');
      const defaultChoice = document.querySelector('#avatarChoiceDefault .avatar-picker-default');
      if (!profileFallback || !previewFallback || !defaultChoice) return;
      previewFallback.innerHTML = profileFallback.innerHTML;
      defaultChoice.innerHTML = profileFallback.innerHTML;
    }

    function applyProfileAvatar(avatar) {
      ['topProfileAvatar', 'profileAvatar', 'settingsAvatar'].forEach(function (prefix) {
        setAvatarImage(prefix, avatar);
      });
    }

    function applySavedProfileAvatar() {
      const profile = readLegacyNalarProfile();
      const hasSavedAvatar = Boolean(profile && Object.prototype.hasOwnProperty.call(profile, 'avatar'));
      const savedAvatar = profile ? normalizeProfileAvatar(profile.avatar) : '';
      const avatar = savedAvatar || (hasSavedAvatar && profile.avatar === '' ? '' : '01_wizard_hat.svg');
      if (profile && avatar && profile.avatar !== avatar) {
        window.nalarData.updateProfile({ avatar: avatar });
      }
      applyProfileAvatar(avatar);
      const photoData = profile && typeof profile.photoData === 'string' && /^data:image\/jpeg;base64,/.test(profile.photoData)
        ? profile.photoData
        : '';
      if (photoData) applyUploadedProfilePhoto(photoData);
    }

    function applyUploadedProfilePhoto(photoData) {
      ['topProfileAvatar', 'profileAvatar', 'settingsAvatar'].forEach(function (prefix) {
        const fallback = document.getElementById(prefix + 'Fallback');
        const image = document.getElementById(prefix + 'Image');
        if (!fallback || !image) return;
        image.dataset.avatar = 'uploaded';
        image.onload = function () {
          if (image.dataset.avatar !== 'uploaded') return;
          fallback.hidden = true;
          fallback.style.display = 'none';
          image.hidden = false;
          image.style.display = 'block';
        };
        image.onerror = function () {
          if (image.dataset.avatar !== 'uploaded') return;
          console.error('Unable to load the uploaded profile photo.');
          fallback.hidden = false;
          fallback.style.display = '';
          image.hidden = true;
          image.style.display = 'none';
        };
        image.src = photoData;
      });
    }

    function openProfileAvatarDialog() {
      const dialog = document.getElementById('profileAvatarDialog');
      const modal = document.getElementById('appModal');
      if (!dialog || !modal) {
        showToast(appSettings.language === 'en'
          ? 'The profile photo picker is unavailable in this browser.'
          : 'Pemilih foto profil tidak tersedia di browser ini.');
        return;
      }

      const profile = readLegacyNalarProfile();
      const savedAvatar = profile ? normalizeProfileAvatar(profile.avatar) : '';
      selectedProfileAvatar = savedAvatar;
      updateProfileAvatarPicker();
      if (modalCloseTimer) clearTimeout(modalCloseTimer);
      if (modal.classList.contains('hidden')) modalPreviousFocus = document.activeElement;
      dialog.classList.remove('hidden');
      modal.classList.remove('hidden', 'is-closing');
      modal.classList.add('is-avatar-picker');
      modal.setAttribute('aria-hidden', 'false');
      dialog.setAttribute('aria-hidden', 'false');
      document.getElementById('appModalContent').setAttribute('aria-hidden', 'true');
      modal.getBoundingClientRect();
      modal.classList.add('is-open');
      const closeButton = dialog.querySelector('[data-bottom-sheet-close]');
      if (closeButton) closeButton.focus();
    }

    function closeProfileAvatarDialog() {
      closeModal();
    }

    function selectProfileAvatar(avatar) {
      if (avatar && !allowedProfileAvatars.has(avatar)) {
        console.error('Rejected an unknown profile avatar:', avatar);
        return;
      }
      selectedProfileAvatar = avatar || '';
      updateProfileAvatarPicker();
    }

    function updateProfileAvatarPicker() {
      document.querySelectorAll('#profileAvatarDialog .avatar-picker-choice').forEach(function (choice) {
        const isSelected = (choice.dataset.avatar || '') === selectedProfileAvatar;
        choice.classList.toggle('is-selected', isSelected);
        choice.setAttribute('aria-pressed', String(isSelected));
      });
      setAvatarImage('avatarPickerPreview', selectedProfileAvatar);
      const profile = readLegacyNalarProfile();
      if (!selectedProfileAvatar && profile && typeof profile.photoData === 'string' && /^data:image\/jpeg;base64,/.test(profile.photoData)) {
        const fallback = document.getElementById('avatarPickerPreviewFallback');
        const image = document.getElementById('avatarPickerPreviewImage');
        if (fallback && image) {
          image.src = profile.photoData;
          image.style.display = 'block';
          fallback.style.display = 'none';
        }
      }
      const status = document.getElementById('avatarPickerStatus');
      if (status) {
        status.textContent = appSettings.language === 'en'
          ? 'Selection not saved.'
          : 'Pilihan belum disimpan.';
      }
    }

    function saveProfileAvatar() {
      const profile = readLegacyNalarProfile();
      const status = document.getElementById('avatarPickerStatus');
      if (!profile) {
        if (status) {
          status.textContent = appSettings.language === 'en'
            ? 'Could not save your profile photo. Check this browser’s storage and try again.'
            : 'Foto belum bisa disimpan. Periksa penyimpanan browser ini, lalu coba lagi.';
        }
        return;
      }

      try {
        window.nalarData.updateProfile({ avatar: selectedProfileAvatar, photoData: '' });
        applyProfileAvatar(selectedProfileAvatar);
        closeProfileAvatarDialog();
        showToast(appSettings.language === 'en'
          ? 'Profile photo updated.'
          : 'Foto profil berhasil diperbarui.');
      } catch (error) {
        console.error('Unable to save the selected NALAR profile avatar.', error);
        if (status) {
          status.textContent = appSettings.language === 'en'
            ? 'Could not save your profile photo. Check this browser’s storage and try again.'
            : 'Foto belum bisa disimpan. Periksa penyimpanan browser ini, lalu coba lagi.';
        }
      }
    }

    function openProfilePhotoFilePicker() {
      const input = document.getElementById('profilePhotoInput');
      if (input) input.click();
    }

    function uploadProfilePhoto(event) {
      const input = event.target;
      const file = input && input.files && input.files[0];
      if (!file) return;
      if (!file.type || file.type.indexOf('image/') !== 0 || file.size > 10 * 1024 * 1024) {
        showToast('Pilih file gambar berukuran maksimal 10 MB.');
        input.value = '';
        return;
      }

      const reader = new FileReader();
      reader.onerror = function () {
        console.error('Unable to read the selected profile photo.');
        showToast('Foto tidak dapat dibaca. Coba pilih file lain.');
        input.value = '';
      };
      reader.onload = function () {
        const image = new Image();
        image.onerror = function () {
          console.error('Unable to decode the selected profile photo.');
          showToast('Foto tidak dapat dibuka. Coba pilih file gambar lain.');
          input.value = '';
        };
        image.onload = function () {
          const canvas = document.createElement('canvas');
          canvas.width = 160;
          canvas.height = 160;
          const size = Math.min(image.naturalWidth, image.naturalHeight);
          const context = canvas.getContext('2d');
          if (!context || !size) {
            showToast('Foto tidak dapat diproses di browser ini.');
            input.value = '';
            return;
          }
          context.drawImage(image, (image.naturalWidth - size) / 2, (image.naturalHeight - size) / 2, size, size, 0, 0, 160, 160);
          const photoData = canvas.toDataURL('image/jpeg', 0.82);
          const profile = readLegacyNalarProfile();
          if (!profile) {
            showToast('Foto belum bisa disimpan. Periksa penyimpanan browser ini.');
            input.value = '';
            return;
          }
          try {
            window.nalarData.updateProfile({ avatar: '', photoData: photoData });
            applyUploadedProfilePhoto(photoData);
            closeProfileAvatarDialog();
            showToast('Foto profil berhasil diperbarui.');
          } catch (error) {
            console.error('Unable to save the uploaded profile photo.', error);
            showToast('Foto belum bisa disimpan. Periksa ruang penyimpanan browser ini.');
          }
          input.value = '';
        };
        image.src = String(reader.result);
      };
      reader.readAsDataURL(file);
    }

    function showToast(msg) {
      const box = document.getElementById('toastBox');
      const txt = document.getElementById('toastText');
      if (!box || !txt) return;
      txt.textContent = msg;
      box.classList.add('show');
      if (toastTimer) clearTimeout(toastTimer);
      toastTimer = setTimeout(function () {
        box.classList.remove('show');
      }, 2600);
    }

    const storedSettings = window.nalarData.getSnapshot().settings;
    const defaultAppSettings = {
      displayName: window.nalarData.getSnapshot().profile.displayName,
      language: storedSettings.language,
      notifications: storedSettings.notifications,
      learningMode: storedSettings.learningMode,
      audioEnabled: storedSettings.audioEnabled
    };
    const englishUiPhrases = new Map([
      ['Coba semua 6 mode Lab tanpa batas energi.', 'Try all 6 Lab modes with unlimited energy.'],
      ['Jelajahi NALAR Plus', 'Explore NALAR Plus'],
      ['Selamat Datang', 'Welcome'], ['Lewati', 'Skip'], ['Mulai', 'Start'],
      ['Pertanyaan', 'Questions'], ['Minat', 'Interests'], ['Selesai', 'Done'],
      ['Apa yang ingin kamu capai?', 'What do you want to achieve?'],
      ['Pilih satu.', 'Choose one.'], ['Pilih satu atau lebih.', 'Choose one or more.'],
      ['Topik apa yang kamu sukai?', 'Which topics interest you?'],
      ['Belum dipilih', 'Not selected'], ['Fokus:', 'Focus:'], ['Siap mulai belajar?', 'Ready to start learning?'],
      ['Bisa kamu ubah kapan saja.', 'You can change this anytime.'], ['Mulai Belajar', 'Start Learning'],
      ['Meningkatkan berpikir kritis', 'Improve critical thinking'],
      ['Lebih mudah menganalisis informasi dan membuat keputusan.', 'Analyze information and make decisions more easily.'],
      ['Menambah wawasan & pengetahuan', 'Add insight and knowledge'],
      ['Memahami berbagai topik dengan lebih mendalam.', 'Understand a wide range of topics more deeply.'],
      ['Melatih literasi informasi', 'Practice information literacy'],
      ['Membedakan fakta, opini, dan informasi yang menyesatkan.', 'Distinguish facts, opinions, and misleading information.'],
      ['Menjelajahi perspektif baru', 'Explore new perspectives'],
      ['Melihat suatu isu dari berbagai sudut pandang.', 'View issues from different perspectives.'],
      ['Berpikir Kritis', 'Critical Thinking'], ['Literasi Informasi', 'Information Literacy'],
      ['Sains & Teknologi', 'Science and Technology'], ['Sosial & Budaya', 'Social and Cultural Studies'],
      ['Ekonomi & Keuangan', 'Economics and Finance'], ['Seni & Kreativitas', 'Arts and Creativity'],
      ['Kesehatan & Gaya Hidup', 'Health and Lifestyle'], ['Lainnya', 'More'],
      ['Masuk', 'Sign In'], ['Daftar sekarang', 'Sign up now'], ['Masuk di sini', 'Sign in here'],
      ['Nama Lengkap', 'Full Name'], ['Nama lengkap', 'Full name'], ['Masukan kata sandi', 'Enter password'],
      ['Konfirmasi Kata Sandi', 'Confirm Password'], ['Ulangi kata sandi (opsional)', 'Repeat password (optional)'],
      ['Saya menyetujui', 'I agree'], ['Ketentuan Penggunaan', 'Terms of Use'],
      ['Kebijakan Privasi', 'Privacy Policy'], ['Buat Akun', 'Create Account'],
      ['Belum punya akun?', 'New to NALAR?'], ['Sudah punya akun?', 'Already have an account?'],
      ['Edit Profil', 'Edit Profile'], ['Bagikan', 'Share'], ['Bio', 'Bio'],
      ['Peta Bab', 'Chapter Map'],
      ['Pilih Mode Latihan', 'Choose a Training Mode'],
      ['Pelajari materi singkat sebelum mulai bermain.', 'Learn a short lesson before you start playing.'],
      ['Misi Detektif', 'Detective Mission'],
      ['Selidiki satu kabar dari awal sampai kesimpulan', 'Investigate a piece of news from start to conclusion'],
      ['Bedah Informasi', 'Analyze Information'],
      ['Baca berlapis: tentukan jenis tiap kalimat', 'Read in layers: identify each statement type'],
      ['Periksa Sumber', 'Check Sources'],
      ['Buka, bandingkan, lalu pilih sumber terbaik', 'Open and compare sources, then choose the best one'],
      ['Uji Bukti', 'Test Evidence'],
      ['Cocokkan bukti dengan klaim', 'Match evidence to a claim'],
      ['Susun Argumen', 'Build an Argument'],
      ['Rangkai alasan sampai kesimpulan', 'Build reasons toward a conclusion'],
      ['Rangkai alasan jadi kesimpulan', 'Build reasons into a conclusion'],
      ['Simulasi Kasus', 'Case Simulation'],
      ['Ambil keputusan dan lihat akibatnya', 'Make a decision and see the consequences'],
      ['Ambil keputusan, lihat akibatnya', 'Make a decision and see the consequences'],
      ['GRATIS', 'FREE'], ['TERKUNCI · PLUS', 'LOCKED · PLUS'], ['PLUS', 'PLUS'],
      ['Mode NALAR Plus', 'NALAR Plus Mode'],
      ['terkunci untuk pengguna gratis.', 'is locked for free users.'],
      ['Aktifkan NALAR Plus untuk membuka mode ini.', 'Activate NALAR Plus to unlock this mode.'],
      ['Nanti saja', 'Maybe later'], ['Lihat NALAR Plus', 'View NALAR Plus'],
      ['Semua', 'All'], ['Informasi viral', 'Viral information'],
      ['Teknologi dan AI', 'Technology and AI'], ['Lingkungan', 'Environment'],
      ['Pendidikan', 'Education'], ['Ekonomi', 'Economics'],
      ['Cari topik, berita, atau fakta...', 'Search topics, news, or facts...'],
      ['Memuat bacaan Jelajah...', 'Loading Explore articles...'],
      ['Belum ada bacaan yang cocok.', 'No matching articles found.'],
      ['Lihat Semua', 'View All'], ['Lihat semua', 'View all'],
      ['Bacaan Jelajah tidak dapat dimuat.', 'Explore articles could not be loaded.'],
      ['Tidak ada bacaan Jelajah.', 'No Explore articles are available.'],
      ['Coba lagi', 'Try again'], ['Tutup bacaan', 'Close article'],
      ['Rujukan', 'References'], ['Sebelumnya', 'Previous'], ['Lanjut', 'Next'],
      ['Halaman', 'Page'], ['dari', 'of'], ['halaman', 'pages'], ['Simulasi', 'Simulation'],
      ['Peringkat', 'Leaderboard'], ['Liga Saya', 'My League'], ['Hadiah', 'Rewards'],
      ['Pratinjau klasemen simulasi, bukan peringkat langsung.', 'This is a simulated leaderboard preview, not a live ranking.'],
      ['XP Kamu mengikuti progres akun.', 'Your XP follows your account progress.'],
      ['Statistik posisi dan rincian bonus di bawah adalah simulasi, bukan hasil klasemen live.', 'Position statistics and bonus details below are simulated, not live league results.'],
      ['Hadiah dan progres berikut hanya pratinjau; belum terhubung ke klasemen atau distribusi hadiah.', 'Rewards and progress below are previews only; they are not connected to live rankings or reward distribution.'],
      ['Batas zona promosi: peringkat 10', 'Promotion zone limit: rank 10'],
      ['XP kamu', 'Your XP'], ['Posisi simulasi', 'Simulated position'],
      ['Contoh XP per aktivitas', 'Example XP per activity'],
      ['Level baru selesai', 'New level completed'], ['Ulang level', 'Replay level'],
      ['Bonus tanpa salah', 'Perfect answer bonus'], ['Jawaban benar di Lab', 'Correct Lab answer'],
      ['Contoh hadiah juara 1 divisi', 'Example division champion reward'],
      ['Contoh hadiah juara 2–3', 'Example 2nd–3rd place reward'],
      ['Bingkai emas', 'Golden frame'], ['Energi penuh', 'Full energy'],
      ['Tantangan mingguan · simulasi', 'Weekly challenge · simulation'],
      ['1.000 poin', '1,000 points'],
      ['Capai target untuk melihat contoh hadiah eksklusif.', 'Reach the target to preview an exclusive reward.'],
      ['Ikut Sekarang', 'Join Now'],
      ['Pratinjau klasemen simulasi, bukan peringkat langsung. XP Kamu mengikuti progres akun.', 'Simulated leaderboard preview, not a live ranking. Your XP follows account progress.'],
      ['Belajar tanpa menunggu energi pulih', 'Learn without waiting for energy to refill'],
      ['Plus menghapus batas Energi Otak, jadi kamu bisa terus berlatih.', 'Plus removes the Brain Energy limit, so you can keep practicing.'],
      ['Energi Otak kamu sekarang', 'Your Brain Energy is now'],
      ['Coba dulu mode Plus', 'Try Plus modes'],
      ['Satu soal per mode. Tidak memakai energi.', 'One question per mode. No energy required.'],
      ['Coba', 'Try'], ['Gratis atau Plus', 'Free or Plus'], ['Gratis', 'Free'],
      ['Energi Otak', 'Brain Energy'], ['3 mode Lab dasar', '3 basic Lab modes'],
      ['3 mode Lab lanjutan', '3 advanced Lab modes'], ['Koleksi kasus lanjutan', 'Advanced case collection'],
      ['Penjelasan dan pembanding', 'Explanations and comparisons'],
      ['Tanpa iklan', 'Ad-free'], ['Analisis Nala mendalam', 'In-depth Nala analysis'],
      ['Statistik dan riwayat rinci', 'Detailed statistics and history'],
      ['Bingkai dan banner profil', 'Profile frames and banners'],
      ['Pilih paket', 'Choose a plan'], ['Harga contoh, belum final.', 'Example prices, not final.'],
      ['Paket langganan', 'Subscription plan'], ['Paling hemat', 'Best value'],
      ['Hemat 9%', 'Save 9%'], ['Hemat 28%', 'Save 28%'],
      ['Ditagih', 'Charged'], ['Mulai NALAR Plus', 'Start NALAR Plus'],
      ['1 Bulan', '1 Month'], ['3 Bulan', '3 Months'], ['12 Bulan', '12 Months'],
      ['Rp 29.000 / bulan', 'Rp 29.000 / month'], ['Rp 26.333 / bulan', 'Rp 26.333 / month'],
      ['Rp 20.750 / bulan', 'Rp 20.750 / month'], ['Rp 29.000', 'Rp 29.000'],
      ['Rp 79.000', 'Rp 79.000'], ['Rp 249.000', 'Rp 249.000'],
      ['Lihat isi lengkap NALAR Plus', 'View full NALAR Plus details'],
      ['NALAR Plus aktif', 'NALAR Plus is active'],
      ['Aktif', 'Active'],
      ['Profile', 'Profile'], ['Lab NALAR', 'NALAR Lab'], ['Statistik', 'Statistics'],
      ['Pencapaian', 'Achievements'], ['Jawaban', 'Answers'], ['Master', 'Master'],
      ['Akurasi', 'Accuracy'], ['Studi Kasus', 'Case Studies'],
      ['Statistik contoh.', 'Example statistics.'], ['Perintis I', 'Pioneer I'],
      ['XP lagi ke', 'XP until'], ['lagi ke', 'until'],
      ['Perintis', 'Pioneer'], ['Pengamat', 'Observer'], ['Analis', 'Analyst'],
      ['Peneliti', 'Researcher'], ['Pemikir', 'Thinker'], ['You', 'You'], ['Kamu', 'You'],
      ['Tampilkan pemberitahuan progres.', 'Show learning progress notifications.'],
      ['Pusat Bantuan', 'Help Center'], ['Jawaban atas pertanyaanmu', 'Answers to your questions'],
      ['Bahasa, pengingat, dan akun', 'Language, reminders, and account'],
      ['Keluar', 'Log out'], ['Langkah Pertama', 'First Step'],
      ['Otak Tajam', 'Sharp Mind'], ['Tepat Sasaran', 'Right on Target'], ['Konsisten', 'Consistent'],
      ['Energi Otak tanpa batas dan semua 6 mode Lab.', 'Unlimited Brain Energy and all 6 Lab modes.'],
      ['Jejak aktivitas belajarmu', 'Your learning activity'],
      ['Lanjut belajar', 'Continue learning'], ['Streak Belajar', 'Learning streak'],
      ['Runtun Belajar', 'Learning streak'], ['Hari dengan aktivitas belajar', 'Days with learning activity'],
      ['Tidak ada streak', 'No streak'], ['Belum ada streak', 'No active streak'],
      ['Selesaikan 1 level hari ini supaya apinya tetap menyala.', 'Complete 1 level today to keep your streak going.'],
      ['Belum ada bio.', 'No bio yet.'],
      ['Ceritakan sedikit tentang dirimu', 'Tell us a little about yourself'],
      ['Bio tersimpan.', 'Bio saved.'],
      ['Bio belum tersimpan. Coba lagi.', 'Could not save your bio. Try again.'],
      ['Menyimpan…', 'Saving…'],
      ['Label antarmuka tersedia dalam Bahasa Inggris; materi belajar tetap Bahasa Indonesia.', 'Interface labels are available in English; learning content remains in Indonesian.'],
      ['Jalur Belajar', 'Learning Path'], ['Jalur', 'Learning Path'], ['Jelajah', 'Explore'], ['Liga', 'League'], ['Profil', 'Profile'],
      ['Buka Profil', 'Open Profile'], ['Kembali ke Profil', 'Back to Profile'],
      ['Preferensi', 'Preferences'], ['Pembelajaran', 'Learning'], ['Akun dan info', 'Account and info'],
      ['Dipakai di tantangan Lab. Jalur Belajar tidak pernah terkunci.', 'Used in Lab challenges. The Learning Path never locks.'],
      ['Bunyi saat jawaban benar atau salah.', 'Sounds play when an answer is right or wrong.'],
      ['Data apa yang dipakai NALAR', 'What data NALAR uses'], ['Aturan pemakaian NALAR', 'Rules for using NALAR'],
      ['Versi dan informasi aplikasi', 'Version and app information'],
      ['Keluar dari Akun', 'Log out'], ['Keluar dari akun ini', 'Log out of this account'],
      ['Terapkan', 'Apply'], ['Pilih Bahasa', 'Choose a language'],
      ['Seluruh aplikasi', 'The entire app'],
      ['Menu dan pengaturan; materi tetap Bahasa Indonesia', 'Menus and settings; learning content remains in Indonesian'],
      ['Ganti foto profil', 'Change profile photo'], ['Pilih avatar yang mewakili kamu.', 'Choose an avatar that represents you.'],
      ['Pratinjau foto profil', 'Profile photo preview'], ['Pilih avatar', 'Choose avatar'], ['Pilih avatar bawaan', 'Choose default avatar'],
      ['Pilih avatar 1', 'Choose avatar 1'], ['Pilih avatar 2', 'Choose avatar 2'], ['Pilih avatar 3', 'Choose avatar 3'],
      ['Pilih avatar 4', 'Choose avatar 4'], ['Pilih avatar 5', 'Choose avatar 5'], ['Pilih avatar 6', 'Choose avatar 6'],
      ['Pilih avatar 7', 'Choose avatar 7'], ['Pilih avatar 8', 'Choose avatar 8'], ['Pilih avatar 9', 'Choose avatar 9'],
      ['Pilihan belum disimpan.', 'Selection not saved.'], ['Batal', 'Cancel'], ['Gunakan foto ini', 'Use this photo'],
      ['Kembali ke halaman sebelumnya', 'Back to previous page'],
      ['Silabus Bab', 'Chapter Syllabus'], ['Silabus', 'Syllabus'],
      ['SESI AKUN', 'ACCOUNT SESSION'], ['Ubah kata sandi', 'Change password'],
      ['Masuk ke NALAR', 'Sign in to NALAR'], ['Buat akun NALAR', 'Create a NALAR account'],
      ['Nama tampilan', 'Display name'], ['Email', 'Email'], ['Kata sandi baru', 'New password'],
      ['Kata sandi', 'Password'], ['Simpan kata sandi', 'Save password'],
      ['Sudah punya akun? Masuk', 'Already have an account? Sign in'],
      ['Belum punya akun? Daftar', 'New to NALAR? Sign up'],
      ['Pendaftaran lokal tidak mengirim email verifikasi. Kata sandi tidak diverifikasi atau disimpan.', 'Local sign-up does not send email verification. Passwords are not verified or stored.'],
      ['Sesi lokal aktif. Preferensi tersimpan di browser ini.', 'Local session active. Preferences are saved in this browser.'],
      ['Sesi lokal aktif', 'Local session active'],
      ['Bahasa aplikasi', 'App language'], ['Mode belajar', 'Learning mode'],
      ['Notifikasi aktivitas belajar', 'Learning activity notifications'], ['Efek suara', 'Sound effects'],
      ['Pilih Bab', 'Choose a chapter'],
      ['Bab berikutnya terbuka setelah ujian sebelumnya lulus.', 'The next chapter unlocks after you pass the previous exam.'],
      ['Tutup pilihan bab', 'Close chapter picker'], ['Perkenalan', 'Introduction'],
      ['Mengenali klaim dan informasi', 'Recognizing claims and information'],
      ['Memilah Informasi', 'Sorting Information'], ['Jenis Informasi Kacau', 'Misleading Information'],
      ['Menilai Sumber', 'Evaluating Sources'], ['Menelusuri Sumber Asli', 'Tracing Original Sources'],
      ['Memeriksa Bukti', 'Checking Evidence'], ['Data dan Angka', 'Data and Numbers'],
      ['Asumsi dan Bias', 'Assumptions and Bias'], ['Perspektif', 'Perspectives'],
      ['Kesimpulan Beralasan', 'Reasoned Conclusions'],
      ['Mengenali klaim dan informasi', 'Recognizing claims and information'],
      ['Memisahkan fakta, tafsiran, dan opini', 'Separating facts, interpretations, and opinions'],
      ['Misinformasi, disinformasi, dan malinformasi', 'Misinformation, disinformation, and malinformation'],
      ['Kredibilitas, relevansi, tujuan, dan kebaruan sumber', 'Source credibility, relevance, purpose, and recency'],
      ['Menemukan dan memeriksa sumber primer', 'Finding and checking primary sources'],
      ['Relevansi, kekuatan, dan keterbatasan bukti', 'Evidence relevance, strength, and limitations'],
      ['Membaca statistik dan memahami batas interpretasi', 'Reading statistics and understanding limits of interpretation'],
      ['Asumsi tersembunyi dan bias penalaran', 'Hidden assumptions and reasoning biases'],
      ['Menimbang pihak terkait dan penjelasan alternatif', 'Considering stakeholders and alternative explanations'],
      ['Menyusun kesimpulan berdasarkan bukti', 'Building conclusions from evidence'],
      ['Bahasa Indonesia', 'Indonesian'], ['Bahasa', 'Language'],
      ['Label Jalur Belajar dan Pengaturan; sebagian bagian lain tetap Bahasa Indonesia.', 'Learning Path and Settings labels; some other sections remain in Indonesian.'],
      ['Preferensi Akun', 'Account Preferences'], ['Pengaturan Pembelajaran', 'Learning Settings'],
      ['Pengaturan', 'Settings'], ['Lainnya', 'More'], ['Notifikasi', 'Notifications'],
      ['Tampilkan atau sembunyikan pemberitahuan progres dalam aplikasi.', 'Show or hide in-app progress notifications.'],
      ['Mode Belajar', 'Learning Mode'], ['Petunjuk ditampilkan sebelum menjawab', 'Show a hint before answering'],
      ['Terpandu', 'Guided'], ['Mandiri', 'Independent'], ['Energi Otak', 'Brain Energy'],
      ['Energi tidak membatasi Jalur Belajar dan tidak dapat diubah di sini.', 'Energy does not limit the Learning Path and cannot be changed here.'],
      ['Audio & Suara', 'Audio & Sound'], ['Atur suara dalam game dan materi', 'Manage sound effects in activities'],
      ['Sesi Akun', 'Account Session'], ['Status sesi lokal', 'Local session status'],
      ['Kebijakan Privasi', 'Privacy Policy'], ['Baca kebijakan privasi NALAR', 'Read NALAR’s privacy policy'],
      ['Syarat & Ketentuan', 'Terms of Use'], ['Baca syarat dan ketentuan penggunaan', 'Read the terms of use'],
      ['Tentang NALAR', 'About NALAR'], ['Versi aplikasi dan informasi lainnya', 'App version and information'],
      ['Keluar dari Akun', 'Sign Out'], ['Keluar dari akun ini', 'Sign out of this account'],
      ['Simpan', 'Save'], ['Pilih bahasa aplikasi', 'Choose the app language'],
      ['Selesai, bisa diulang', 'Complete, replayable'], ['Mulai di sini', 'Start here'],
      ['Tantangan belum tersedia', 'Challenge not available yet'],
      ['Selesaikan langkah sebelumnya', 'Complete the previous step'],
      ['Terbuka', 'Available'], ['Terkunci', 'Locked'], ['Lulus', 'Passed'],
      ['Level', 'Level'], ['Ujian', 'Exam'], ['Tutup', 'Close'],
      ['Progres Bab', 'Chapter progress'], ['Progres', 'Progress'], ['Bab', 'Chapter'], ['dari', 'of'], ['level selesai', 'levels completed'],
      ['Bab ini terkunci sampai Ujian Bab', 'This chapter is locked until Chapter'],
      ['lulus', 'is passed'], ['Selesaikan level sebelumnya dulu.', 'Complete the previous level first.'],
      ['Tantangan ini belum tersedia.', 'This challenge is not available yet.'],
      ['Selesaikan dan lulus Ujian Bab sebelumnya untuk membuka bab ini.', 'Pass the previous chapter exam to unlock this chapter.'],
      ['Petunjuk', 'Hint'],
      ['BAB 1 • LEVEL 1', 'CHAPTER 1 • LEVEL 1'], ['BAB 1 • LEVEL 2', 'CHAPTER 1 • LEVEL 2'],
      ['BAB 1 • LEVEL 3', 'CHAPTER 1 • LEVEL 3'], ['BAB 1 • LEVEL 4', 'CHAPTER 1 • LEVEL 4'],
      ['Sebuah pesan menyebut “Minum ramuan ini pasti menyembuhkan semua penyakit.” Bagian mana yang merupakan klaim?', 'A message says, “This remedy will definitely cure every disease.” Which part is the claim?'],
      ['Cari pernyataan yang menyampaikan sesuatu seolah-olah benar.', 'Look for the statement presented as true.'],
      ['Ramuan ini menyembuhkan semua penyakit.', 'This remedy cures every disease.'],
      ['Pesan itu diterima melalui aplikasi percakapan.', 'The message arrived through a chat app.'],
      ['Manakah di bawah ini yang merupakan pernyataan FAKTA yang dapat diverifikasi?', 'Which statement below is a verifiable FACT?'],
      ['Fakta dapat diperiksa dengan bukti; opini menunjukkan penilaian atau kesukaan.', 'Facts can be checked with evidence; opinions express judgments or preferences.'],
      ['Air mendidih pada suhu 100°C di tekanan atmosfer standar.', 'Water boils at 100°C at standard atmospheric pressure.'],
      ['Minum kopi di pagi hari adalah cara terbaik memulai hari.', 'Drinking coffee in the morning is the best way to start the day.'],
      ['Kamu menemukan klaim kesehatan yang viral. Langkah awal yang paling kuat untuk memeriksanya adalah...', 'You find a viral health claim. What is the strongest first step to check it?'],
      ['Telusuri sumber asli dan cari bukti yang dapat diperiksa secara independen.', 'Trace the original source and look for independently verifiable evidence.'],
      ['Mencari sumber asli dan membandingkannya dengan sumber tepercaya.', 'Find the original source and compare it with reliable sources.'],
      ['Menganggap klaim benar karena banyak orang membagikannya.', 'Assume the claim is true because many people shared it.'],
      ['Sebuah unggahan menyebut “90% peserta membaik”, tetapi tidak menjelaskan jumlah peserta atau cara pengukuran. Kesimpulan terbaik adalah...', 'A post says “90% of participants improved” but gives no sample size or measurement method. What is the best conclusion?'],
      ['Angka yang bisa dibaca belum cukup tanpa konteks metode dan sampel.', 'A readable number is not enough without context about the method and sample.'],
      ['Klaim belum cukup didukung; perlu memeriksa metode dan jumlah peserta.', 'The claim is not sufficiently supported; check the method and number of participants.'],
      ['Klaim pasti benar karena menggunakan persentase.', 'The claim must be true because it uses a percentage.'],
      ['Sesi lokal', 'Local session'],
      ['Pengaturan dan sesi saat ini tersimpan di browser ini. Sinkronisasi akun belum tersedia. Kata sandi tidak diverifikasi atau disimpan.', 'Settings and sessions are stored in this browser. Account sync is unavailable. Passwords are not verified or stored.'],
      ['Sesi disimpan di browser ini. Kata sandi tidak diverifikasi atau disimpan.', 'Sessions are stored in this browser. Passwords are not verified or stored.'],
      ['Sesi lokal dibuat. Kata sandi tidak diverifikasi atau disimpan.', 'Local session created. Passwords are not verified or stored.'],
      ['Sesi lokal dimulai. Kata sandi tidak diverifikasi atau disimpan.', 'Local session started. Passwords are not verified or stored.'],
      ['Sesi lokal belum tersedia.', 'Local session is unavailable.'],
      ['Pendaftaran lokal tidak mengirim email verifikasi.', 'Local sign-up does not send email verification.'],
      ['Mode lokal · belum masuk', 'Local mode · signed out'],
      ['Mode lokal · cloud belum dikonfigurasi', 'Local mode · cloud not configured'],
      ['Preferensi tersimpan di browser ini.', 'Preferences are saved in this browser.'],
      ['Semua preferensi tersimpan di browser ini.', 'All preferences are saved in this browser.'],
      ['Mode sesi lokal aktif; pengaturan tersimpan di browser ini.', 'Local session mode is active; settings are saved in this browser.'],
      ['Masuk untuk memulai sesi lokal.', 'Sign in to start a local session.'],
      ['Kelola sesi lokal dan data di browser ini.', 'Manage your local session and browser data.'],
      ['Tidak dapat menyimpan preferensi di browser ini.', 'Could not save preferences in this browser.'],
      ['Preferensi tersimpan di browser ini.', 'Preferences are saved in this browser.'],
      ['Fakta atau opini?', 'Fact or opinion?'], ['Kenalan dengan klaim', 'Getting to know claims'],
      ['Bagaimana cara mengeceknya?', 'How can you check it?'],
      ['Bisa dicek bukan berarti benar', 'Verifiable does not mean true'],
      ['Opini yang menyamar sebagai fakta', 'Opinion disguised as fact'],
      ['Campuran dan alasan', 'Mixed statements and reasoning'],
      ['Ujian Bab', 'Chapter exam'], ['Ujian Akhir Jalur', 'Final Path Exam']
    ]);
    const englishUiPhraseEntries = Array.from(englishUiPhrases.entries()).sort(function (a, b) { return b[0].length - a[0].length; });
    const localizedTextState = new WeakMap();
    const localizedAttributeState = new WeakMap();
    let appSettings = loadAppSettings();
    let selectedSettingsLanguage = appSettings.language;

    function loadAppSettings() {
      const state = window.nalarData.getSnapshot();
      return {
        displayName: state.profile.displayName || defaultAppSettings.displayName,
        language: state.settings.language,
        notifications: state.settings.notifications,
        learningMode: state.settings.learningMode,
        audioEnabled: state.settings.audioEnabled
      };
    }

    function applyAppLanguage() {
      const english = appSettings.language === 'en';
      document.getElementById('appView').lang = english ? 'en' : 'id';
      function translate(value) {
        if (!english) return value;
        const replacements = [];
        let text = value;
        englishUiPhraseEntries.forEach(function (pair, index) {
          const marker = '__NALAR_I18N_' + index + '__';
          if (text.includes(pair[0])) {
            text = text.split(pair[0]).join(marker);
            replacements.push([marker, pair[1]]);
          }
        });
        replacements.forEach(function (pair) {
          text = text.split(pair[0]).join(pair[1]);
        });
        return text;
      }
      const walker = document.createTreeWalker(document.getElementById('appView'), NodeFilter.SHOW_TEXT);
      let node;
      while ((node = walker.nextNode())) {
        if (node.parentElement && node.parentElement.closest('[data-no-translate="true"]')) continue;
        const current = node.nodeValue || '';
        let state = localizedTextState.get(node);
        if (!state) state = { source: current, rendered: current };
        else if (current !== state.rendered) state.source = current;
        const rendered = translate(state.source);
        state.rendered = rendered;
        localizedTextState.set(node, state);
        if (current !== rendered) node.nodeValue = rendered;
      }
      document.getElementById('appView').querySelectorAll('[placeholder], [aria-label], [title]').forEach(function (element) {
        let state = localizedAttributeState.get(element);
        if (!state) {
          state = new Map();
          localizedAttributeState.set(element, state);
        }
        ['placeholder', 'aria-label', 'title'].forEach(function (attribute) {
          const current = element.getAttribute(attribute);
          if (!current) return;
          let valueState = state.get(attribute);
          if (!valueState) valueState = { source: current, rendered: current };
          else if (current !== valueState.rendered) valueState.source = current;
          const rendered = translate(valueState.source);
          valueState.rendered = rendered;
          state.set(attribute, valueState);
          if (current !== rendered) element.setAttribute(attribute, rendered);
        });
      });
    }

    function persistAppSettings() {
      try {
        window.nalarData.updateSettings({
          language: appSettings.language,
          notifications: appSettings.notifications,
          learningMode: appSettings.learningMode,
          audioEnabled: appSettings.audioEnabled
        });
        window.nalarData.updateProfile({ displayName: appSettings.displayName });
      } catch (error) {
        console.error('Gagal menyimpan preferensi aplikasi.', error);
        showToast('Pengaturan belum dapat disimpan di browser ini.');
      }
    }

    window.addEventListener('nalar:data-change', function () {
      const state = window.nalarData.getSnapshot();
      const languageChanged = appSettings.language !== state.settings.language;
      appSettings = {
        ...appSettings,
        displayName: state.profile.displayName,
        language: state.settings.language,
        notifications: state.settings.notifications,
        learningMode: state.settings.learningMode,
        audioEnabled: state.settings.audioEnabled
      };
      if (languageChanged) {
        selectedSettingsLanguage = state.settings.language;
        if (typeof applyAppLanguage === 'function') applyAppLanguage();
      }
      if (typeof renderProfileAchievements === 'function') renderProfileAchievements();
    });

    function hydrateSettingsControls() {
      const name = document.getElementById('settingDisplayName');
      const language = document.getElementById('settingLanguage');
      const notifications = document.getElementById('settingNotifications');
      const mode = document.getElementById('settingLearningMode');
      const audio = document.getElementById('settingAudio');
      const preview = document.getElementById('settingsDisplayNamePreview');
      const profileName = document.getElementById('profileDisplayName');
      const profileFallback = document.getElementById('profileAvatarFallback');
      const topProfileFallback = document.getElementById('topProfileAvatarFallback');
      if (name) name.value = appSettings.displayName;
      if (language) language.value = appSettings.language;
      const languageLabel = document.getElementById('settingLanguageLabel');
      if (languageLabel) languageLabel.textContent = appSettings.language === 'en' ? 'English' : 'Bahasa Indonesia';
      if (notifications) notifications.setAttribute('aria-pressed', String(appSettings.notifications));
      if (mode) mode.value = appSettings.learningMode;
      document.querySelectorAll('[data-learning-mode]').forEach(function (button) {
        button.setAttribute('aria-pressed', String(button.getAttribute('data-learning-mode') === appSettings.learningMode));
      });
      document.querySelectorAll('#view-pengaturan .seg').forEach(function (segment) {
        segment.style.setProperty('--x', appSettings.learningMode === 'independent' ? '100%' : '0%');
      });
      if (audio) audio.setAttribute('aria-pressed', String(appSettings.audioEnabled));
      if (preview) preview.textContent = appSettings.displayName;
      if (profileName) profileName.textContent = appSettings.displayName;
      if (profileFallback) profileFallback.textContent = appSettings.displayName.charAt(0).toUpperCase();
      if (topProfileFallback) topProfileFallback.textContent = appSettings.displayName.charAt(0).toUpperCase();
      applyAppLanguage();
    }

    function saveSettings() {
      const name = document.getElementById('settingDisplayName');
      const language = document.getElementById('settingLanguage');
      const notifications = document.getElementById('settingNotifications');
      const mode = document.getElementById('settingLearningMode');
      const audio = document.getElementById('settingAudio');
      if (name) {
        appSettings.displayName = name.value.trim()
          ? name.value.trim().slice(0, 40)
          : defaultAppSettings.displayName;
      }
      appSettings.language = language && language.value === 'en' ? 'en' : 'id';
      appSettings.notifications = Boolean(notifications && notifications.getAttribute('aria-pressed') === 'true');
      appSettings.learningMode = mode && mode.value === 'independent' ? 'independent' : 'guided';
      appSettings.audioEnabled = Boolean(audio && audio.getAttribute('aria-pressed') === 'true');
      const languageLabel = document.getElementById('settingLanguageLabel');
      if (languageLabel) languageLabel.textContent = appSettings.language === 'en' ? 'English' : 'Bahasa Indonesia';
      document.querySelectorAll('[data-learning-mode]').forEach(function (button) {
        button.setAttribute('aria-pressed', String(button.getAttribute('data-learning-mode') === appSettings.learningMode));
      });
      document.querySelectorAll('#view-pengaturan .seg').forEach(function (segment) {
        segment.style.setProperty('--x', appSettings.learningMode === 'independent' ? '100%' : '0%');
      });
      persistAppSettings();
      const preview = document.getElementById('settingsDisplayNamePreview');
      if (preview) preview.textContent = appSettings.displayName;
      const profileName = document.getElementById('profileDisplayName');
      const profileFallback = document.getElementById('profileAvatarFallback');
      const topProfileFallback = document.getElementById('topProfileAvatarFallback');
      if (profileName) profileName.textContent = appSettings.displayName;
      if (profileFallback) profileFallback.textContent = appSettings.displayName.charAt(0).toUpperCase();
      if (topProfileFallback) topProfileFallback.textContent = appSettings.displayName.charAt(0).toUpperCase();
      applyAppLanguage();
      renderLearningPath();
      renderStreakCalendar();
      const syncStatus = document.getElementById('settingsSyncStatus');
      if (syncStatus) syncStatus.textContent = 'Preferensi tersimpan di browser ini.';
      if (window.nalarCloud && window.nalarCloud.isConfigured() && window.nalarCloud.isSignedIn()) {
        Promise.all([
          window.nalarCloud.saveSettings(appSettings),
          window.nalarCloud.saveProfile(appSettings.displayName)
        ]).then(function () {
          if (syncStatus) syncStatus.textContent = 'Preferensi tersimpan di browser ini.';
          applyAppLanguage();
        }).catch(function (error) {
          console.error('Gagal menyimpan preferensi akun lokal.', error);
          if (syncStatus) syncStatus.textContent = 'Tidak dapat menyimpan preferensi di browser ini.';
          applyAppLanguage();
        });
      } else if (window.nalarCloud && window.nalarCloud.isConfigured()) {
        if (syncStatus) syncStatus.textContent = 'Preferensi tersimpan di browser ini.';
      }
      applyAppLanguage();
    }

    function toggleAppSetting(key) {
      const control = document.getElementById(key === 'notifications' ? 'settingNotifications' : 'settingAudio');
      if (!control) return;
      control.setAttribute('aria-pressed', String(control.getAttribute('aria-pressed') !== 'true'));
      saveSettings();
    }

    function openLanguage() {
      const overlay = document.getElementById('settingsOverlay');
      if (!overlay) {
        openModal('Pilih bahasa aplikasi',
          '<div class="space-y-2">' +
            '<button type="button" aria-pressed="' + String(appSettings.language === 'id') + '" onclick="setAppLanguage(\'id\')" class="language-option' + (appSettings.language === 'id' ? ' is-selected' : '') + '"><span>Bahasa Indonesia</span><span>' + (appSettings.language === 'id' ? '✓' : '') + '</span></button>' +
            '<button type="button" aria-pressed="' + String(appSettings.language === 'en') + '" onclick="setAppLanguage(\'en\')" class="language-option' + (appSettings.language === 'en' ? ' is-selected' : '') + '"><span>English</span><span>' + (appSettings.language === 'en' ? '✓' : '') + '</span></button>' +
          '</div>');
        return;
      }
      selectedSettingsLanguage = appSettings.language;
      openModal('Pilih Bahasa', '');
      renderSettingsLanguageOptions();
    }

    function showSettingsSheet(title, body) {
      openModal(title, body +
        '<button type="button" class="nalar-modal-secondary w-full" onclick="closeSettingsSheet()">Tutup</button>');
    }

    function closeSettingsSheet() {
      closeModal();
    }

    function renderSettingsLanguageOptions() {
      const bodyNode = document.getElementById('modalBody');
      if (!bodyNode) return;
      const choices = [
        { language: 'id', badge: 'ID', label: 'Bahasa Indonesia', preview: ['Jalur', 'Lab', 'Jelajah', 'Liga'] },
        { language: 'en', badge: 'EN', label: 'English', preview: ['Path', 'Lab', 'Explore', 'League'] }
      ];
      bodyNode.innerHTML =
        '<div class="prev">' + choices.find(function (item) { return item.language === selectedSettingsLanguage; }).preview
          .map(function (label, index) { return '<span style="animation-delay:' + index * 50 + 'ms">' + label + '</span>'; }).join('') + '</div>' +
        choices.map(function (item) {
          const selected = item.language === selectedSettingsLanguage;
          return '<button type="button" class="opt' + (selected ? ' sel' : '') + '" aria-pressed="' + selected +
            '" onclick="selectSettingsLanguage(\'' + item.language + '\')"><i class="coin">' + item.badge +
            '</i><span><b>' + item.label + '</b><small>' +
            (item.language === 'id' ? 'Seluruh aplikasi' : 'Menu dan pengaturan; materi tetap Bahasa Indonesia') +
            '</small></span><em class="rad" aria-hidden="true"></em></button>';
        }).join('') +
        '<button type="button" class="go nalar-modal-primary" onclick="applySettingsLanguage()">Terapkan</button>' +
        '<button type="button" class="nalar-modal-secondary w-full" onclick="closeSettingsSheet()">Tutup</button>';
      applyAppLanguage();
    }

    function selectSettingsLanguage(language) {
      if (!['id', 'en'].includes(language)) return;
      selectedSettingsLanguage = language;
      renderSettingsLanguageOptions();
    }

    function applySettingsLanguage() {
      setAppLanguage(selectedSettingsLanguage);
    }

    function openSettingsAbout() {
      showSettingsSheet('Tentang NALAR',
        '<p><b>' + window.nalarBrandTagline + '.</b></p><p>Platform latihan literasi informasi dan berpikir kritis.</p><p class="mut">Versi 5.0.0</p>');
    }

    function setAppLanguage(language) {
      const control = document.getElementById('settingLanguage');
      if (!control || !['id', 'en'].includes(language)) return;
      control.value = language;
      saveSettings();
      closeModal();
    }

    function setLearningMode(mode) {
      const control = document.getElementById('settingLearningMode');
      if (!control || !['guided', 'independent'].includes(mode)) return;
      control.value = mode;
      saveSettings();
    }

    function playAnswerSound(correct) {
      if (!appSettings.audioEnabled) return;
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) {
        showToast('Efek audio tidak didukung browser ini.');
        return;
      }
      try {
        const context = new AudioContext();
        const oscillator = context.createOscillator();
        const gain = context.createGain();
        oscillator.type = 'sine';
        oscillator.frequency.value = correct ? 740 : 260;
        gain.gain.setValueAtTime(0.06, context.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + 0.18);
        oscillator.connect(gain);
        gain.connect(context.destination);
        oscillator.start();
        oscillator.stop(context.currentTime + 0.18);
        oscillator.onended = function () { context.close(); };
      } catch (error) {
        console.error('Gagal memutar efek audio.', error);
        showToast('Efek audio tidak dapat diputar di browser ini.');
      }
    }

    function openAboutModal() {
      openModal('NALAR · v5.0.0',
        '<p class="text-main font-extrabold mb-2">' + window.nalarBrandTagline + '.</p><p class="text-sub mb-4">Platform latihan literasi informasi dan berpikir kritis. Versi 5.0.0.</p><button type="button" onclick="closeModal()" class="w-full py-2.5 rounded-full bg-[#1769E8] text-white font-extrabold">Tutup</button>');
    }

    function openHelpModal() {
      openModal('Ada yang bisa dibantu?',
        '<p class="text-sub mb-4">Butuh bantuan? Hubungi <a class="text-[#1769E8] font-extrabold underline" href="mailto:bantuan@nalar.id">bantuan@nalar.id</a>.</p>' +
        '<button type="button" onclick="closeModal()" class="w-full py-2.5 rounded-full bg-[#1769E8] text-white font-extrabold">Tutup</button>');
    }

    async function shareProfile() {
      const name = document.getElementById('profileDisplayName');
      const shareData = {
        title: 'Profil NALAR',
        text: 'Lihat profil ' + (name ? name.textContent : 'pembelajar NALAR') + ' di NALAR.',
        url: window.location.origin + window.location.pathname + '#/app/profile'
      };
      if (navigator.share) {
        try {
          await navigator.share(shareData);
          return;
        } catch (error) {
          if (error && error.name === 'AbortError') return;
          console.error('Profil tidak dapat dibagikan.', error);
        }
      }
      try {
        await navigator.clipboard.writeText(shareData.url);
        showToast('Tautan profil berhasil disalin.');
      } catch (error) {
        console.error('Tautan profil tidak dapat disalin.', error);
        showToast('Tidak dapat membagikan profil dari browser ini.');
      }
    }

    function confirmLogoutAccount() {
      const cloud = window.nalarCloud;
      const hasSession = Boolean(cloud && cloud.isSignedIn());
      openModal(hasSession ? 'Keluar dari akun?' : 'Keluar dari aplikasi?',
        '<p class="text-sub mb-4">' + (hasSession
          ? 'Kamu dapat masuk kembali kapan saja. Preferensi lokal tetap tersimpan di browser ini.'
          : 'Kamu akan kembali ke halaman awal. Preferensi lokal tetap tersimpan di browser ini.') + '</p>' +
          '<div class="nalar-modal-actions nalar-modal-actions--logout">' +
            '<button type="button" onclick="logoutAccount()" class="nalar-modal-danger w-full">Ya, keluar</button>' +
            '<button type="button" onclick="closeModal()" class="nalar-modal-secondary w-full">Tidak</button>' +
        '</div>');
    }

    function updateAccountUI(session, profile) {
      const status = document.getElementById('settingsAccountStatus');
      const description = document.getElementById('accountSecurityDescription');
      const syncStatus = document.getElementById('settingsSyncStatus');
      const nameField = document.getElementById('settingDisplayName');
      const preview = document.getElementById('settingsDisplayNamePreview');
      const profileNameNode = document.getElementById('profileDisplayName');
      const profileBioNode = document.querySelector('#view-profil .profile-bio');
      const profileFallback = document.getElementById('profileAvatarFallback');
      const topProfileFallback = document.getElementById('topProfileAvatarFallback');
      const hasSession = Boolean(session && session.user);
      document.querySelectorAll('[data-account-logout]').forEach(function (button) {
        button.disabled = false;
        button.removeAttribute('aria-disabled');
        button.title = hasSession ? 'Keluar dari akun' : 'Kembali ke halaman awal';
      });
      if (hasSession) {
        const displayName = profile && profile.display_name ? profile.display_name : appSettings.displayName;
        if (profileBioNode) profileBioNode.textContent = profile && typeof profile.bio === 'string' && profile.bio
          ? profile.bio
          : 'Belum ada bio.';
        if (displayName) {
          appSettings.displayName = displayName;
          if (nameField) nameField.value = displayName;
          if (preview) preview.textContent = displayName;
          if (profileNameNode) profileNameNode.textContent = displayName;
          if (profileFallback) profileFallback.textContent = displayName.charAt(0).toUpperCase();
        }
        if (status) status.textContent = session.user.email || 'Akun tersambung';
        if (description) description.textContent = 'Kelola sesi lokal dan data di browser ini.';
        if (syncStatus) syncStatus.textContent = 'Sesi lokal aktif. Preferensi tersimpan di browser ini.';
      } else {
        if (profileBioNode) profileBioNode.textContent = 'Belum ada bio.';
        if (status) status.textContent = window.nalarCloud && window.nalarCloud.isConfigured()
          ? 'Mode lokal · belum masuk'
          : 'Mode lokal · cloud belum dikonfigurasi';
        if (description) description.textContent = window.nalarCloud && window.nalarCloud.isConfigured()
          ? 'Masuk untuk memulai sesi lokal.'
          : 'Mode sesi lokal aktif; pengaturan tersimpan di browser ini.';
        if (syncStatus) syncStatus.textContent = window.nalarCloud && window.nalarCloud.isConfigured()
          ? 'Preferensi tersimpan di browser ini.'
          : 'Semua preferensi tersimpan di browser ini.';
      }
      if (topProfileFallback) topProfileFallback.textContent = appSettings.displayName.charAt(0).toUpperCase();
      syncDefaultProfileAvatarPicker();
      applySavedProfileAvatar();
      applyAppLanguage();
      window.dispatchEvent(new CustomEvent('nalar:profile-loaded', { detail: profile || null }));
    }

    function applyCloudSettings(result) {
      const preferences = result && result.preferences;
      if (preferences) {
        appSettings.language = preferences.language === 'en' ? 'en' : 'id';
        appSettings.learningMode = preferences.learning_mode === 'independent' ? 'independent' : 'guided';
        appSettings.audioEnabled = preferences.audio_enabled === true;
        appSettings.notifications = preferences.notifications?.learningActivity !== false;
      }
      if (result && result.profile && result.profile.display_name) {
        appSettings.displayName = String(result.profile.display_name).slice(0, 40);
      }
      persistAppSettings();
      hydrateSettingsControls();
      renderLearningPath();
      renderStreakCalendar();
      updateAccountUI(result && result.session, result && result.profile);
    }

    // ===== NALAR · Sesi akun — menjelaskan penyimpanan lokal =====
    function openAccountSettings() {
      const cloud = window.nalarCloud;
      if (!cloud || !cloud.isConfigured()) {
        openModal('Sesi lokal',
          '<p class="text-sub mb-3">Pengaturan dan sesi saat ini tersimpan di browser ini. Sinkronisasi akun belum tersedia. Kata sandi tidak diverifikasi atau disimpan.</p><button type="button" onclick="closeModal()" class="w-full py-2.5 rounded-full bg-[#1769E8] text-white font-extrabold">Mengerti</button>');
        return;
      }
      if (cloud.isSignedIn()) {
        showAccountForm('password');
        return;
      }
      showAccountForm('signin');
    }

    function showAccountForm(action) {
      const cloud = window.nalarCloud;
      const signedIn = cloud && cloud.isSignedIn();
      if (signedIn && action !== 'password') action = 'password';
      const passwordForm = action === 'password';
      const signupForm = action === 'signup';
      const title = passwordForm ? 'Ubah kata sandi' : signupForm ? 'Buat akun NALAR' : 'Masuk ke NALAR';
      const sessionNotice = signupForm
        ? '<p class="text-xs text-sub mt-3">Pendaftaran lokal tidak mengirim email verifikasi. Kata sandi tidak diverifikasi atau disimpan.</p>'
        : passwordForm
          ? ''
          : '<p class="text-xs text-sub mt-3">Sesi disimpan di browser ini. Kata sandi tidak diverifikasi atau disimpan.</p>';
      const nameInput = signupForm
        ? '<label class="block text-xs font-bold mb-3">Nama tampilan<input class="settings-control mt-1 w-full" name="displayName" maxlength="40" autocomplete="name" required></label>'
        : '';
      const emailInput = passwordForm
        ? ''
        : '<label class="block text-xs font-bold mb-3">Email<input class="settings-control mt-1 w-full" name="email" type="text" autocomplete="email" required></label>';
      const passwordLabel = passwordForm ? 'Kata sandi baru' : 'Kata sandi';
      const passwordMinLength = signupForm || passwordForm ? '' : '';
      const passwordInput = '<label class="block text-xs font-bold mb-3">' + passwordLabel + '<input class="settings-control mt-1 w-full" name="password" type="password" ' + passwordMinLength + ' autocomplete="' + (passwordForm ? 'new-password' : signupForm ? 'new-password' : 'current-password') + '" required></label>';
      const alternatives = passwordForm
        ? '<button type="button" onclick="logoutAccount()" class="w-full py-2.5 rounded-full border border-slate-200 text-main font-extrabold">Keluar dari akun</button>'
        : '<button type="button" onclick="showAccountForm(\'' + (signupForm ? 'signin' : 'signup') + '\')" class="w-full py-2.5 rounded-full border border-slate-200 text-main font-extrabold">' + (signupForm ? 'Sudah punya akun? Masuk' : 'Belum punya akun? Daftar') + '</button>';
      openModal(title,
        (passwordForm ? '<p id="accountEmail" class="text-sub mb-3"></p>' : '') +
        '<form id="accountSettingsForm" data-account-action="' + action + '" onsubmit="submitAccountForm(event)">' +
        nameInput + emailInput + passwordInput +
        '<button type="submit" class="w-full py-2.5 rounded-full bg-[#1769E8] text-white font-extrabold mb-2">' + (passwordForm ? 'Simpan kata sandi' : signupForm ? 'Daftar' : 'Masuk') + '</button>' +
        '<p id="accountFormStatus" class="text-xs text-sub mb-3" role="status" aria-live="polite"></p></form>' +
        alternatives +
        sessionNotice);
      const email = document.getElementById('accountEmail');
      if (email && cloud.getSession()?.user?.email) email.textContent = cloud.getSession().user.email;
    }

    async function submitAccountForm(event) {
      event.preventDefault();
      const form = event.target;
      const status = document.getElementById('accountFormStatus');
      const cloud = window.nalarCloud;
      if (!cloud || !cloud.isConfigured()) {
        if (status) status.textContent = 'Sesi lokal belum tersedia.';
        return;
      }
      const formData = new FormData(form);
      const action = form.dataset.accountAction;
      const email = String(formData.get('email') || '').trim();
      const password = String(formData.get('password') || '');
      try {
        if (action === 'password') {
          await cloud.updatePassword(password);
          if (status) status.textContent = 'Kata sandi berhasil diperbarui.';
          applyAppLanguage();
          return;
        }
        if (action === 'signup') {
          const name = String(formData.get('displayName') || '').trim();
          const response = await cloud.signUp(email, password, name);
          if (response.access_token) {
            const result = await cloud.initialize();
            await cloud.saveSettings(appSettings);
            await cloud.saveProfile(name);
            applyCloudSettings({ ...result, profile: { ...(result.profile || {}), display_name: name } });
            closeModal();
            showToast('Sesi lokal dibuat. Kata sandi tidak diverifikasi atau disimpan.');
          } else if (status) {
            status.textContent = 'Pendaftaran lokal tidak mengirim email verifikasi.';
            applyAppLanguage();
          }
          return;
        }
        await cloud.signIn(email, password);
        const result = await cloud.initialize();
        if (result.preferences) {
          applyCloudSettings(result);
        } else {
          await cloud.saveSettings(appSettings);
          applyCloudSettings(result);
        }
        closeModal();
        showToast('Sesi lokal dimulai. Kata sandi tidak diverifikasi atau disimpan.');
      } catch (error) {
        console.error('Operasi sesi akun lokal gagal.', error);
        if (status) status.textContent = error.message || 'Permintaan akun gagal. Coba lagi.';
        applyAppLanguage();
      }
    }

    async function logoutAccount() {
      const cloud = window.nalarCloud;
      if (!cloud || !cloud.isSignedIn()) {
        closeModal();
        if (window.showNalarLanding) window.showNalarLanding();
        showToast('Kamu keluar dari aplikasi.');
        return;
      }
      try {
        await cloud.signOut();
        closeModal();
        updateAccountUI(null, null);
        window.showNalarLanding();
      } catch (error) {
        console.error('Gagal mengakhiri sesi lokal.', error);
        showToast(error.message || 'Tidak dapat keluar dari akun.');
      }
    }

    const primaryNavigationViews = ['jalur', 'lab', 'jelajah', 'liga'];
    let lastPrimaryNavIndex = 0;
    let navPosition = 0;
    let navVelocity = 0;
    let navTarget = 0;
    let navAnimationFrame = 0;
    let navPointerId = null;
    let navPointerStartX = 0;
    let navPointerDragged = false;
    let suppressNavClick = false;

    function paintNavSelector() {
      const nav = document.querySelector('.bottom-nav');
      const selector = document.getElementById('navSelector');
      if (!nav || !selector) return;
      const cellWidth = (nav.clientWidth - 12) / primaryNavigationViews.length;
      const stretch = Math.min(Math.abs(navVelocity) * 1.8, 0.3);
      selector.style.transform = 'translate3d(' + (navPosition * cellWidth) + 'px, 0, 0) scale(' + (1 + stretch) + ', ' + (1 - stretch * 0.45) + ')';
    }

    function markNavSelection(index) {
      const nav = document.querySelector('.bottom-nav');
      const selector = document.getElementById('navSelector');
      const tabs = Array.from(document.querySelectorAll('.bottom-nav .nav-btn'));
      tabs.forEach(function (tab, tabIndex) {
        const selected = tabIndex === index;
        tab.classList.toggle('active', selected);
        if (selected) tab.setAttribute('aria-current', 'page');
        else tab.removeAttribute('aria-current');
      });
      if (index < 0 || !selector || !tabs[index]) {
        if (selector) selector.classList.add('is-hidden');
        return;
      }
      selector.classList.remove('is-hidden');
      if (nav) nav.style.setProperty('--nav-color', tabs[index].dataset.color || '#ffdbe4');
    }

    function animateNavSelector(index) {
      const selector = document.getElementById('navSelector');
      if (!selector) return;
      if (index < 0) index = lastPrimaryNavIndex;
      else lastPrimaryNavIndex = index;
      markNavSelection(index);
      navTarget = index;
      const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReducedMotion) {
        navPosition = index;
        navVelocity = 0;
        paintNavSelector();
        return;
      }
      if (!navAnimationFrame) navAnimationFrame = requestAnimationFrame(animateNavFrame);
    }

    function animateNavFrame() {
      navVelocity += (navTarget - navPosition) * 0.13;
      navVelocity *= 0.72;
      navPosition += navVelocity;
      if (Math.abs(navVelocity) < 0.001 && Math.abs(navTarget - navPosition) < 0.001) {
        navPosition = navTarget;
        navVelocity = 0;
        paintNavSelector();
        navAnimationFrame = 0;
        return;
      }
      paintNavSelector();
      navAnimationFrame = requestAnimationFrame(animateNavFrame);
    }

    function getNavIndexFromPointer(clientX) {
      const nav = document.querySelector('.bottom-nav');
      if (!nav) return 0;
      const cellWidth = (nav.clientWidth - 12) / primaryNavigationViews.length;
      return Math.max(0, Math.min(primaryNavigationViews.length - 1,
        Math.round((clientX - nav.getBoundingClientRect().left - 6) / cellWidth - 0.5)));
    }

    const primaryNav = document.querySelector('.bottom-nav');
    if (primaryNav) {
      primaryNav.addEventListener('pointerdown', function (event) {
        if (window.matchMedia && window.matchMedia('(min-width: 1000px)').matches) return;
        if (event.button !== 0 || event.target.closest('.bottom-nav-brand')) return;
        navPointerId = event.pointerId;
        navPointerStartX = event.clientX;
        navPointerDragged = false;
      });
      document.addEventListener('pointermove', function (event) {
        if (event.pointerId !== navPointerId) return;
        if (!navPointerDragged && Math.abs(event.clientX - navPointerStartX) > 6) {
          navPointerDragged = true;
          primaryNav.setPointerCapture(event.pointerId);
        }
        if (!navPointerDragged) return;
        navTarget = Math.max(0, Math.min(primaryNavigationViews.length - 1,
          (event.clientX - primaryNav.getBoundingClientRect().left - 6) / ((primaryNav.clientWidth - 12) / primaryNavigationViews.length) - 0.5));
        navPosition = navTarget;
        navVelocity = 0;
        markNavSelection(Math.round(navTarget));
        paintNavSelector();
      });
      document.addEventListener('pointerup', function (event) {
        if (event.pointerId !== navPointerId) return;
        const wasDragged = navPointerDragged;
        const selectedIndex = getNavIndexFromPointer(event.clientX);
        navPointerId = null;
        navPointerDragged = false;
        if (wasDragged) {
          event.preventDefault();
          suppressNavClick = true;
          setTimeout(function () { suppressNavClick = false; }, 0);
          navigateTo(primaryNavigationViews[selectedIndex]);
        }
      });
      document.addEventListener('pointercancel', function (event) {
        if (event.pointerId !== navPointerId) return;
        navPointerId = null;
        navPointerDragged = false;
        animateNavSelector(primaryNavigationViews.indexOf(currentView));
      });
      primaryNav.addEventListener('click', function (event) {
        if (!suppressNavClick) return;
        event.preventDefault();
        event.stopImmediatePropagation();
        suppressNavClick = false;
      }, true);
      primaryNav.addEventListener('keydown', function (event) {
        const currentIndex = primaryNavigationViews.indexOf(currentView);
        if (currentIndex < 0) return;
        let nextIndex = currentIndex;
        if (event.key === 'ArrowLeft') nextIndex = Math.max(0, currentIndex - 1);
        else if (event.key === 'ArrowRight') nextIndex = Math.min(primaryNavigationViews.length - 1, currentIndex + 1);
        else if (event.key === 'Home') nextIndex = 0;
        else if (event.key === 'End') nextIndex = primaryNavigationViews.length - 1;
        else return;
        event.preventDefault();
        navigateTo(primaryNavigationViews[nextIndex]);
        primaryNav.querySelectorAll('.nav-btn')[nextIndex].focus();
      });
      window.addEventListener('resize', paintNavSelector);
    }
    markNavSelection(0);
    paintNavSelector();

    function navigateTo(viewName, addHistory) {
      if (window.nalarSetAppRoute) window.nalarSetAppRoute(viewName, addHistory);
      if (viewName !== currentView) {
        previousView = currentView;
      }
      currentView = viewName;
      const pageNames = {
        jalur: 'Jalur Belajar',
        lab: 'Lab NALAR',
        jelajah: 'Jelajah',
        liga: 'Liga',
        profil: 'Profil',
        pengaturan: 'Pengaturan',
        plus: 'NALAR Plus',
        streak: 'Streak'
      };
      if (pageNames[viewName]) document.title = window.nalarPageTitle(pageNames[viewName]);
      const appView = document.getElementById('appView');
      if (appView) appView.classList.toggle('flat-view', ['jalur', 'lab', 'jelajah', 'liga'].includes(viewName));
      const bottomNav = document.querySelector('.bottom-nav');
      if (bottomNav) {
        bottomNav.style.display = primaryNavigationViews.includes(viewName) ? '' : 'none';
      }

      const sections = document.querySelectorAll('.view-section');
      sections.forEach(function (sec) {
        sec.classList.remove('active');
      });

      const target = document.getElementById('view-' + viewName);
      if (target) {
        target.classList.add('active');
      }
      if (viewName === 'profil') renderProfileAchievements();

      const topBar = document.getElementById('topStatusBar');
      if (topBar) {
        topBar.style.display = primaryNavigationViews.includes(viewName) ? 'flex' : 'none';
      }
      const isProfile = viewName === 'profil';
      const streakButton = document.getElementById('topStreakButton');
      const energyButton = document.getElementById('topEnergyButton');
      if (streakButton) streakButton.style.display = isProfile ? 'none' : '';
      if (energyButton) energyButton.style.display = isProfile ? 'none' : '';

      const scrollArea = document.getElementById('mainScrollArea');
      if (scrollArea) scrollArea.scrollTop = 0;

      animateNavSelector(primaryNavigationViews.indexOf(viewName));
    }

    function goBackFromPlus() {
      const backTarget = (previousView && previousView !== 'plus') ? previousView : 'jalur';
      navigateTo(backTarget);
    }

    function goBackFromStreak() {
      const backTarget = previousView && previousView !== 'streak' ? previousView : 'jalur';
      navigateTo(backTarget);
    }

    function goBackFromProfile() {
      const backTarget = previousView && !['profil', 'pengaturan', 'plus'].includes(previousView)
        ? previousView
        : 'jalur';
      navigateTo(backTarget);
    }

    function addXP(amount, source) {
      try {
        window.nalarData.awardXp(amount, source || 'Aktivitas');
      } catch (error) {
        console.error('XP tidak dapat disimpan.', error);
        showToast('XP belum dapat disimpan di perangkat ini.');
        return;
      }
      if (window.renderLigaRank) window.renderLigaRank();
      if (appSettings.notifications) showToast('Hebat! Kamu mendapatkan +' + amount + ' XP!');
    }

    function openModal(title, htmlBody) {
      const modal = document.getElementById('appModal');
      if (modalCloseTimer) clearTimeout(modalCloseTimer);
      if (modal.classList.contains('hidden')) modalPreviousFocus = document.activeElement;
      const avatarDialog = document.getElementById('profileAvatarDialog');
      if (avatarDialog) {
        avatarDialog.classList.add('hidden');
        avatarDialog.setAttribute('aria-hidden', 'true');
      }
      const modalContent = document.getElementById('appModalContent');
      if (modalContent) modalContent.setAttribute('aria-hidden', 'false');
      modal.classList.remove('is-avatar-picker', 'is-closing', 'profile-help-sheet', 'hidden');
      document.getElementById('modalTitle').textContent = title;
      document.getElementById('modalBody').innerHTML = htmlBody;
      modal.setAttribute('aria-hidden', 'false');
      applyAppLanguage();
      modal.getBoundingClientRect();
      modal.classList.add('is-open');
      const closeButton = modal.querySelector('#appModalContent [data-bottom-sheet-close]');
      if (closeButton) closeButton.focus();
    }

    function closeModal() {
      const modal = document.getElementById('appModal');
      if (!modal || modal.classList.contains('hidden')) return;
      if (modalCloseTimer) clearTimeout(modalCloseTimer);
      modal.classList.remove('is-open');
      modal.classList.add('is-closing');
      modal.setAttribute('aria-hidden', 'true');
      const modalContent = document.getElementById('appModalContent');
      const avatarDialog = document.getElementById('profileAvatarDialog');
      if (modalContent) modalContent.setAttribute('aria-hidden', 'true');
      if (avatarDialog) avatarDialog.setAttribute('aria-hidden', 'true');
      const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      modalCloseTimer = window.setTimeout(function () {
        modal.classList.add('hidden');
        modal.classList.remove('is-closing', 'is-avatar-picker', 'profile-help-sheet');
        if (avatarDialog) avatarDialog.classList.add('hidden');
        modalCloseTimer = null;
        if (modalPreviousFocus && modalPreviousFocus.isConnected) modalPreviousFocus.focus();
        modalPreviousFocus = null;
      }, reducedMotion ? 0 : 250);
    }

    const quizBank = {
      intro: {
        badge: 'BAB 1 • LEVEL 1',
        title: 'Kenalan dengan klaim',
        question: 'Sebuah pesan menyebut “Minum ramuan ini pasti menyembuhkan semua penyakit.” Bagian mana yang merupakan klaim?',
        hint: 'Cari pernyataan yang menyampaikan sesuatu seolah-olah benar.',
        options: [
          { text: 'Ramuan ini menyembuhkan semua penyakit.', ok: true },
          { text: 'Pesan itu diterima melalui aplikasi percakapan.', ok: false }
        ]
      },
      level1: {
        badge: 'BAB 1 • LEVEL 2',
        title: 'Fakta atau opini?',
        question: 'Manakah di bawah ini yang merupakan pernyataan FAKTA yang dapat diverifikasi?',
        hint: 'Fakta dapat diperiksa dengan bukti; opini menunjukkan penilaian atau kesukaan.',
        options: [
          { text: 'Air mendidih pada suhu 100°C di tekanan atmosfer standar.', ok: true },
          { text: 'Minum kopi di pagi hari adalah cara terbaik memulai hari.', ok: false }
        ]
      },
      level2: {
        badge: 'BAB 1 • LEVEL 3',
        title: 'Bagaimana cara mengeceknya?',
        question: 'Kamu menemukan klaim kesehatan yang viral. Langkah awal yang paling kuat untuk memeriksanya adalah...',
        hint: 'Telusuri sumber asli dan cari bukti yang dapat diperiksa secara independen.',
        options: [
          { text: 'Mencari sumber asli dan membandingkannya dengan sumber tepercaya.', ok: true },
          { text: 'Menganggap klaim benar karena banyak orang membagikannya.', ok: false }
        ]
      },
      level3: {
        badge: 'BAB 1 • LEVEL 4',
        title: 'Bisa dicek bukan berarti benar',
        question: 'Sebuah unggahan menyebut “90% peserta membaik”, tetapi tidak menjelaskan jumlah peserta atau cara pengukuran. Kesimpulan terbaik adalah...',
        hint: 'Angka yang bisa dibaca belum cukup tanpa konteks metode dan sampel.',
        options: [
          { text: 'Klaim belum cukup didukung; perlu memeriksa metode dan jumlah peserta.', ok: true },
          { text: 'Klaim pasti benar karena menggunakan persentase.', ok: false }
        ]
      }
    };

    function makeUnspecifiedLevels(chapterNumber, count) {
      return Array.from({ length: count }, function (_, index) {
        return { title: 'Level ' + (index + 1) + ' · rincian belum disetujui', quizKey: null };
      });
    }

    const learningChapters = [
      { id: 1, title: 'Perkenalan', focus: 'Mengenali klaim dan informasi', levels: [
        { title: 'Kenalan dengan klaim', quizKey: 'intro' },
        { title: 'Fakta atau opini?', quizKey: 'level1' },
        { title: 'Bagaimana cara mengeceknya?', quizKey: 'level2' },
        { title: 'Bisa dicek bukan berarti benar', quizKey: 'level3' },
        { title: 'Opini yang menyamar', quizKey: 'level4' },
        { title: 'Kalimat campuran dan alasan', quizKey: 'level5' },
        { title: 'Bukti dan cerita', quizKey: 'gameplay-b1-7' },
        { title: 'Memilih sumber', quizKey: 'gameplay-b1-8' },
        { title: 'Bukti yang relevan', quizKey: 'gameplay-b1-9' },
        { title: 'Angka perlu konteks', quizKey: 'gameplay-b1-10' },
        { title: 'Memilih klaim penting', quizKey: 'gameplay-b1-11' },
        { title: 'Mencari bukti independen', quizKey: 'gameplay-b1-12' },
        { title: 'Menimbang hasil', quizKey: 'gameplay-b1-13' },
        { title: 'Berbagi dengan bertanggung jawab', quizKey: 'gameplay-b1-14' }
      ] },
      { id: 2, title: 'Memilah Informasi', focus: 'Memisahkan fakta, tafsiran, dan opini', levels: [
        'Tiga lapis: fakta, tafsiran, opini', 'Tafsiran atau fakta?', 'Data sama, tafsiran beda',
        'Kalimat campuran', 'Memisahkan satu paragraf', 'Susun alasan untuk tafsiran dan opini', 'Campuran dan kasus kecil'
      ].map(function (title) { return { title: title, quizKey: null }; }) },
      { id: 3, title: 'Jenis Informasi Kacau', focus: 'Misinformasi, disinformasi, dan malinformasi', levels: makeUnspecifiedLevels(3, 7) },
      { id: 4, title: 'Menilai Sumber', focus: 'Kredibilitas, relevansi, tujuan, dan kebaruan sumber', levels: makeUnspecifiedLevels(4, 8) },
      { id: 5, title: 'Menelusuri Sumber Asli', focus: 'Menemukan dan memeriksa sumber primer', levels: makeUnspecifiedLevels(5, 8) },
      { id: 6, title: 'Memeriksa Bukti', focus: 'Relevansi, kekuatan, dan keterbatasan bukti', levels: makeUnspecifiedLevels(6, 9) },
      { id: 7, title: 'Data dan Angka', focus: 'Membaca statistik dan memahami batas interpretasi', levels: makeUnspecifiedLevels(7, 9) },
      { id: 8, title: 'Asumsi dan Bias', focus: 'Asumsi tersembunyi dan bias penalaran', levels: makeUnspecifiedLevels(8, 10) },
      { id: 9, title: 'Perspektif', focus: 'Menimbang pihak terkait dan penjelasan alternatif', levels: makeUnspecifiedLevels(9, 10) },
      { id: 10, title: 'Kesimpulan Beralasan', focus: 'Menyusun kesimpulan berdasarkan bukti', levels: [
        'Dari bukti ke kesimpulan', 'Tingkat keyakinan', 'Hal yang belum diketahui',
        'Kesimpulan yang melampaui bukti', 'Dua sumber yang bertentangan',
        'Memperbarui kesimpulan saat bukti baru', 'Menulis kesimpulan satu kalimat',
        'Kasus gabungan: sumber dan bukti', 'Kasus gabungan: asumsi dan perspektif',
        'Kasus tujuh langkah penuh'
      ].map(function (title) { return { title: title, quizKey: null }; }) }
    ];
    learningChapters.forEach(function (chapter) {
      chapter.examTitle = chapter.id === 1
        ? 'Boss Bab 1 · Kabar air keruh'
        : chapter.id === 10 ? 'Ujian Akhir Jalur' : 'Ujian Bab ' + chapter.id;
      chapter.exam = { title: chapter.examTitle, quizKey: chapter.id === 1 ? 'exam1' : null };
    });

    const learningMapLevelCount = 14;
    const completedLearningSteps = new Set();
    const learningActivityDates = new Set();
    const passedChapterExams = new Set();
    let activeChapterId = 1;
    let activeLearningStep = null;
    let streakCalendarMonth = new Date(new Date().getFullYear(), new Date().getMonth(), 1);

    function getLocalDateKey(date) {
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, '0');
      const day = String(date.getDate()).padStart(2, '0');
      return year + '-' + month + '-' + day;
    }

    function isValidActivityDateKey(value) {
      if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
      const parts = value.split('-').map(Number);
      const date = new Date(parts[0], parts[1] - 1, parts[2]);
      return date.getFullYear() === parts[0] &&
        date.getMonth() === parts[1] - 1 &&
        date.getDate() === parts[2];
    }

    function getLearningStreak() {
      const today = new Date();
      const todayKey = getLocalDateKey(today);
      const yesterday = new Date(today.getFullYear(), today.getMonth(), today.getDate() - 1);
      const yesterdayKey = getLocalDateKey(yesterday);
      const lastActiveKey = learningActivityDates.has(todayKey)
        ? todayKey
        : learningActivityDates.has(yesterdayKey) ? yesterdayKey : '';
      if (!lastActiveKey) return { count: 0, isActive: false };

      const parts = lastActiveKey.split('-').map(Number);
      const cursor = new Date(parts[0], parts[1] - 1, parts[2]);
      let count = 0;
      while (learningActivityDates.has(getLocalDateKey(cursor))) {
        count += 1;
        cursor.setDate(cursor.getDate() - 1);
      }
      return { count: count, isActive: count > 0 };
    }

    function getNextStreakGoal(count) {
      const goals = [7, 14, 30, 50, 100, 365];
      return goals.find(function (goal) { return goal > count; }) || count + 100;
    }

    function updateStreakDisplay() {
      const streak = getLearningStreak();
      const didStudyToday = learningActivityDates.has(getLocalDateKey(new Date()));
      const streakGoal = getNextStreakGoal(streak.count);
      const iconMarkup = window.nalarBadges && window.nalarBadges.getStreakFlameMarkup
        ? window.nalarBadges.getStreakFlameMarkup(streak.isActive)
        : '';
      ['topStreakFlame', 'streakCalendarFlame', 'streakSummaryFlame'].forEach(function (id) {
        const icon = document.getElementById(id);
        if (icon) icon.innerHTML = iconMarkup;
      });
      ['topStreakCount', 'streakPageCount'].forEach(function (id) {
        const count = document.getElementById(id);
        if (count) count.textContent = String(streak.count);
      });

      const label = appSettings.language === 'en'
        ? 'Open streak calendar, ' + streak.count + ' day streak'
        : 'Buka kalender streak, ' + streak.count + ' hari';
      const streakButton = document.getElementById('topStreakButton');
      if (streakButton) streakButton.setAttribute('aria-label', label);

      const summaryCount = document.getElementById('streakSummaryCount');
      const summaryCopy = document.getElementById('streakSummaryCopy');
      const streakTitle = document.getElementById('streakCalendarTitle');
      const streakLegend = document.getElementById('streakCalendarLegend');
      const startLearningButton = document.getElementById('streakStartLearning');
      const goalTitle = document.getElementById('streakGoalTitle');
      const goalCopy = document.getElementById('streakGoalCopy');
      const goalBar = document.getElementById('streakGoalBar');
      const goalProgress = Math.min(100, streak.count / streakGoal * 100);
      if (streakTitle) streakTitle.textContent = appSettings.language === 'en' ? 'Learning streak' : 'Runtun Belajar';
      if (streakLegend) streakLegend.textContent = appSettings.language === 'en' ? 'Days with learning activity' : 'Hari dengan aktivitas belajar';
      if (startLearningButton) startLearningButton.hidden = didStudyToday;
      if (summaryCount) {
        summaryCount.textContent = appSettings.language === 'en'
          ? (streak.count ? streak.count + '-day streak' : 'No active streak')
          : (streak.count ? streak.count + ' hari beruntun' : 'Belum ada streak');
      }
      if (summaryCopy) {
        summaryCopy.textContent = didStudyToday
          ? (appSettings.language === 'en' ? 'Your streak is safe for today.' : 'Apinya aman untuk hari ini.')
          : (appSettings.language === 'en' ? 'Complete a level today to keep your streak going.' : 'Selesaikan 1 level hari ini supaya apinya tetap menyala.');
      }
      if (goalTitle) {
        goalTitle.textContent = appSettings.language === 'en'
          ? 'Target: ' + streakGoal + ' days'
          : 'Target ' + streakGoal + ' hari';
      }
      if (goalCopy) {
        const remaining = Math.max(0, streakGoal - streak.count);
        goalCopy.textContent = appSettings.language === 'en'
          ? remaining + ' more days to reach your goal.'
          : remaining + ' hari lagi untuk mencapai target.';
      }
      if (goalBar) {
        const fill = goalBar.querySelector('i');
        if (fill) fill.style.width = goalProgress + '%';
        goalBar.setAttribute('aria-valuemax', String(streakGoal));
        goalBar.setAttribute('aria-valuenow', String(Math.min(streak.count, streakGoal)));
      }
    }

    function openStreakCalendar() {
      const today = new Date();
      streakCalendarMonth = new Date(today.getFullYear(), today.getMonth(), 1);
      renderStreakCalendar();
      navigateTo('streak');
    }

    function changeStreakCalendarMonth(offset) {
      const nextMonth = new Date(streakCalendarMonth.getFullYear(), streakCalendarMonth.getMonth() + offset, 1);
      const today = new Date();
      if (nextMonth > new Date(today.getFullYear(), today.getMonth(), 1)) return;
      streakCalendarMonth = nextMonth;
      renderStreakCalendar();
    }

    function renderStreakCalendar() {
      updateStreakDisplay();
      const monthLabel = document.getElementById('streakCalendarMonth');
      const weekdays = document.getElementById('streakCalendarWeekdays');
      const grid = document.getElementById('streakCalendarGrid');
      const nextButton = document.getElementById('streakCalendarNext');
      if (!monthLabel || !weekdays || !grid) return;

      const language = appSettings.language === 'en' ? 'en-US' : 'id-ID';
      monthLabel.textContent = streakCalendarMonth.toLocaleDateString(language, { month: 'long', year: 'numeric' });
      const weekdayNames = appSettings.language === 'en'
        ? ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
        : ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'];
      weekdays.innerHTML = weekdayNames.map(function (name) { return '<span>' + name + '</span>'; }).join('');

      const year = streakCalendarMonth.getFullYear();
      const month = streakCalendarMonth.getMonth();
      const daysInMonth = new Date(year, month + 1, 0).getDate();
      const firstWeekday = (new Date(year, month, 1).getDay() + 6) % 7;
      const totalCells = Math.ceil((firstWeekday + daysInMonth) / 7) * 7;
      const todayKey = getLocalDateKey(new Date());
      const today = new Date();
      grid.innerHTML = Array.from({ length: totalCells }, function (_, index) {
        const day = index - firstWeekday + 1;
        if (day < 1 || day > daysInMonth) {
          return '<span class="streak-calendar-day is-empty" aria-hidden="true"></span>';
        }
        const date = new Date(year, month, day);
        const dateKey = getLocalDateKey(date);
        const isToday = dateKey === todayKey;
        const todayDate = new Date(today.getFullYear(), today.getMonth(), today.getDate());
        const isFuture = date > todayDate;
        const hasActivity = !isFuture && learningActivityDates.has(dateKey);
        const hasPreviousActivity = hasActivity && day > 1 &&
          learningActivityDates.has(getLocalDateKey(new Date(year, month, day - 1)));
        const hasNextActivity = hasActivity && day < daysInMonth &&
          learningActivityDates.has(getLocalDateKey(new Date(year, month, day + 1)));
        const classNames = ['dy'];
        if (hasActivity) {
          classNames.push('on');
          if (!hasPreviousActivity) classNames.push('l');
          if (!hasNextActivity) classNames.push('r');
        }
        if (isToday) classNames.push('now');
        if (isFuture) classNames.push('is-future');
        const dateLabel = date.toLocaleDateString(language, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
        const activityLabel = appSettings.language === 'en'
          ? (hasActivity ? 'learning activity recorded' : 'no learning activity')
          : (hasActivity ? 'ada aktivitas belajar' : 'belum ada aktivitas belajar');
        return '<div class="' + classNames.join(' ') + '" role="gridcell" aria-label="' + dateLabel + ', ' + activityLabel + '">' +
          '<b>' + day + '</b>' +
        '</div>';
      }).join('');
      if (nextButton) nextButton.disabled = year === today.getFullYear() && month >= today.getMonth();
    }

    function recordLearningActivity() {
      const todayKey = getLocalDateKey(new Date());
      if (learningActivityDates.has(todayKey)) return false;
      learningActivityDates.add(todayKey);
      return true;
    }

    function loadLearningProgress() {
      const state = window.nalarData.getSnapshot();
      state.progress.completedLevels.forEach(function (key) { completedLearningSteps.add(key); });
      state.streak.activityDates.forEach(function (dateKey) {
        if (isValidActivityDateKey(dateKey)) learningActivityDates.add(dateKey);
      });
      state.progress.passedExams.forEach(function (chapterId) { passedChapterExams.add(chapterId); });
      updateStreakDisplay();
    }

    function saveLearningProgress() {
      try {
        window.nalarData.updateLearningProgress({
          completedLevels: Array.from(completedLearningSteps),
          activityDates: Array.from(learningActivityDates).sort(),
          passedExams: Array.from(passedChapterExams)
        });
      } catch (error) {
        console.error('Gagal menyimpan progres Jalur Belajar.', error);
        showToast('Progres belum tersimpan di perangkat ini.');
        return false;
      }
      updateStreakDisplay();
      return true;
    }

    function isChapterUnlocked(chapterId) {
      return chapterId === 1 || passedChapterExams.has(chapterId - 1);
    }

    function getChapterStepStates(chapter) {
      let canStart = isChapterUnlocked(chapter.id);
      return chapter.levels.concat(chapter.exam).map(function (step, index) {
        const complete = step.quizKey ? completedLearningSteps.has(chapter.id + ':' + step.quizKey) : false;
        const current = canStart && Boolean(step.quizKey) && !complete;
        const state = complete ? 'complete' : current ? 'current' : 'locked';
        if (!complete) canStart = false;
        return { step: step, index: index, state: state };
      });
    }

    function openChapterPicker() {
      window.dispatchEvent(new Event('nalar:open-chapter-picker'));
    }

    function closeChapterPicker() {
      window.dispatchEvent(new Event('nalar:close-chapter-picker'));
      document.getElementById('learningPathChapterButton')?.setAttribute('aria-expanded', 'false');
      document.getElementById('learningPathChapterButton')?.focus();
    }

    function selectLearningChapter(chapterId) {
      const chapter = learningChapters.find(function (item) { return item.id === chapterId; });
      if (!chapter) return;
      activeChapterId = chapter.id;
      closeChapterPicker();
      renderLearningPath();
    }

    function openSyllabusModal() {
      window.dispatchEvent(new Event('nalar:open-learning-map'));
    }

    function getLearningPathSnapshot() {
      const chapters = learningChapters.map(function (chapter) {
        const states = getChapterStepStates(chapter);
        const entries = chapter.levels.slice(0, learningMapLevelCount).map(function (step, index) {
          return {
            index: index,
            title: step.title,
            quizKey: step.quizKey,
            state: states[index].state,
            simulated: false,
            exam: false
          };
        });
        for (let index = entries.length; index < learningMapLevelCount; index += 1) {
          entries.push({
            index: index,
            title: 'Slot simulasi',
            quizKey: null,
            state: 'locked',
            simulated: true,
            exam: false
          });
        }
        const exam = states[chapter.levels.length];
        if (exam) {
          entries.push({
            index: learningMapLevelCount,
            title: exam.step.title,
            quizKey: exam.step.quizKey,
            state: exam.state,
            simulated: false,
            exam: true
          });
        }
        const completedCount = entries.filter(function (entry) {
          return entry.state === 'complete';
        }).length;
        return {
          id: chapter.id,
          title: chapter.title,
          focus: chapter.focus,
          unlocked: isChapterUnlocked(chapter.id),
          passed: passedChapterExams.has(chapter.id),
          entries: entries,
          completedCount: completedCount,
          progressPercent: Math.round(completedCount / entries.length * 100),
          availableLevelCount: chapter.levels.filter(function (step) {
            return Boolean(step.quizKey);
          }).length
        };
      });
      return {
        activeChapterId: activeChapterId,
        chapters: chapters,
        progressStorage: 'local'
      };
    }

    function renderLearningPath() {
      const chapter = learningChapters.find(function (item) { return item.id === activeChapterId; });
      if (!chapter) return;
      const titleNumber = document.getElementById('learningPathChapterNumber');
      const title = document.getElementById('learningPathChapterTitle');
      const focus = document.getElementById('learningPathChapterFocus');
      const syllabusButton = document.getElementById('learningPathSyllabusButton');
      if (titleNumber) titleNumber.textContent = 'Bab ' + chapter.id + (isChapterUnlocked(chapter.id) ? '' : ' · Terkunci');
      if (title) title.textContent = chapter.title;
      if (focus) focus.textContent = chapter.focus;
      if (syllabusButton) syllabusButton.setAttribute('aria-label', 'Peta Bab ' + chapter.id);
      window.dispatchEvent(new CustomEvent('nalar:learning-path-updated', {
        detail: getLearningPathSnapshot()
      }));
      applyAppLanguage();
    }

    function completeGameplayLevel(chapterId, quizKey, xp) {
      const chapter = learningChapters.find(function (item) { return item.id === chapterId; });
      if (!chapter || chapter.id !== 1 || typeof quizKey !== 'string' || !Number.isFinite(xp) || xp < 0) {
        throw new Error('Data penyelesaian gameplay tidak valid.');
      }
      const isBoss = chapter.exam.quizKey === quizKey;
      const step = isBoss
        ? chapter.exam
        : chapter.levels.find(function (item) { return item.quizKey === quizKey; });
      if (!step) throw new Error('Level gameplay tidak ditemukan di Jalur Belajar.');
      if (!isChapterUnlocked(chapterId)) throw new Error('Bab gameplay ini belum terbuka.');

      const progressKey = chapter.id + ':' + quizKey;
      const alreadyComplete = completedLearningSteps.has(progressKey);
      const alreadyPassedBoss = passedChapterExams.has(chapter.id);
      const activityDate = getLocalDateKey(new Date());
      let xpAwarded = 0;
      let dirty = false;
      if (!alreadyComplete) {
        completedLearningSteps.add(progressKey);
        xpAwarded = xp;
        dirty = true;
      }
      if (isBoss && !alreadyPassedBoss) {
        passedChapterExams.add(chapter.id);
        dirty = true;
      }
      const addedActivity = recordLearningActivity();
      if (addedActivity) dirty = true;
      if (dirty && !saveLearningProgress()) {
        if (!alreadyComplete) completedLearningSteps.delete(progressKey);
        if (isBoss && !alreadyPassedBoss) passedChapterExams.delete(chapter.id);
        if (addedActivity) learningActivityDates.delete(activityDate);
        throw new Error('Progres level tidak tersimpan. Periksa ruang penyimpanan lalu coba lagi.');
      }
      if (xpAwarded) addXP(xpAwarded, isBoss ? 'Ujian Bab' : 'Jalur Belajar');
      const completedLevels = Array.from(completedLearningSteps).filter(function (key) {
        return key.indexOf(chapter.id + ':') === 0 && !/:exam/.test(key);
      }).length;
      const completedCount = document.getElementById('profileLevelsDone');
      if (completedCount) completedCount.textContent = String(completedLevels);
      renderLearningPath();
      return {
        xpAwarded: xpAwarded,
        boss: isBoss,
        nextChapterUnlocked: isBoss && isChapterUnlocked(chapterId + 1)
      };
    }

    const ligaRankTracks = [
      { id: 'perintis', name: 'Perintis' },
      { id: 'pengamat', name: 'Pengamat' },
      { id: 'analis', name: 'Analis' },
      { id: 'peneliti', name: 'Peneliti' },
      { id: 'pemikir', name: 'Pemikir' }
    ];
    let selectedLigaRankTrack = 0;
    let selectedLigaRankTier = 0;
    const ligaRankTierNames = ['I', 'II', 'III', 'IV', 'V'];
    const ligaRankXpSteps = [1000, 1500, 2000, 2500, 3000];

    function getLigaRankProgress() {
      return window.nalarData.getLeagueProgress();
    }

    function getLigaRankName(index) {
      return ligaRankTracks[Math.floor(index / 5)].name + ' ' + ligaRankTierNames[index % 5];
    }

    function getLigaRankThreshold(index) {
      let total = 0;
      for (let rankIndex = 0; rankIndex < index; rankIndex += 1) {
        total += ligaRankXpSteps[Math.floor(rankIndex / 5)];
      }
      return total;
    }

    function renderProfileRank() {
      const progress = getLigaRankProgress();
      const rankName = document.getElementById('profileRankName');
      const xpFill = document.getElementById('profileXpFill');
      const xpStatus = document.getElementById('profileXpStatus');
      const xpNext = document.getElementById('profileXpNext');
      if (rankName) rankName.textContent = getLigaRankName(progress.index);
      if (window.nalarBadges) {
        const badgeMarkup = window.nalarBadges.getRankBadgeMarkup(ligaRankTracks[progress.track].id, progress.tier + 1, 48);
        window.dispatchEvent(new CustomEvent('nalar:profile-rank-updated', { detail: { badgeMarkup: badgeMarkup } }));
      }
      if (xpFill) xpFill.style.width = Math.min(100, progress.have / progress.need * 100) + '%';
      if (xpStatus) {
        xpStatus.textContent = progress.have.toLocaleString('id-ID') + ' / ' + progress.need.toLocaleString('id-ID') + ' XP';
      }
      if (xpNext) {
        xpNext.textContent = progress.index < 24
          ? (progress.need - progress.have).toLocaleString('id-ID') + ' XP lagi ke ' + getLigaRankName(progress.index + 1)
          : 'Rank tertinggi';
      }
    }

    const profileAchievements = [
      { id: 'first-level', icon: 'peta', name: 'Langkah Pertama', description: 'Selesaikan satu level.' },
      { id: 'clean-level', icon: 'otak', name: 'Otak Tajam', description: 'Selesaikan satu level tanpa salah.' },
      { id: 'chapter-one', icon: 'wawasan', name: 'Tamat Bab 1', description: 'Lulus Ujian Bab 1.' },
      { id: 'source-detective', icon: 'pencarian', name: 'Detektif Sumber', description: 'Selesaikan 5 Bedah Informasi.' },
      { id: 'argument-builder', icon: 'puzzle', name: 'Perangkai Alasan', description: 'Selesaikan 5 latihan Susun Argumen.' },
      { id: 'accuracy', icon: 'target', name: 'Tepat Sasaran', description: 'Jawab 10 soal benar berturut-turut.' },
      { id: 'streak', icon: 'stopwatch', name: 'Konsisten', description: 'Belajar 7 hari berturut-turut.' },
      { id: 'perspective', icon: 'pikiran', name: 'Pikiran Terbuka', description: 'Bandingkan 10 perspektif.' },
      { id: 'case-expert', icon: 'strategi', name: 'Ahli Kasus', description: 'Selesaikan 3 Simulasi Kasus.' },
      { id: 'rank-up', icon: 'progres', name: 'Naik Tingkat', description: 'Naik ke tier rank berikutnya.' },
      { id: 'master', icon: 'mahkota', name: 'Mahir', description: 'Tamatkan 10 Bab.' },
      { id: 'mystery', icon: 'misteri', name: 'Rahasia', description: 'Syaratnya belum terungkap.' }
    ];

    function getProfileAchievements() {
      const state = window.nalarData.getSnapshot();
      const completedLevels = state.progress.completedLevels.filter(function (key) { return !/:exam/.test(key); });
      const streak = getLearningStreak().count;
      const unlockedById = {
        'first-level': completedLevels.length > 0,
        'chapter-one': state.progress.passedExams.includes(1),
        streak: streak >= 7,
        'rank-up': state.xp.total >= 1000
      };
      return profileAchievements.map(function (achievement) {
        return { ...achievement, unlocked: Boolean(unlockedById[achievement.id]) };
      });
    }

    function renderProfileAchievements() {
      const grid = document.getElementById('profileAchievementGrid');
      if (!grid || !window.nalarBadges) return;

      const achievements = getProfileAchievements();
      const unlocked = achievements.filter(function (achievement) {
        return achievement.unlocked;
      });
      grid.innerHTML = unlocked.length ? unlocked.map(function (achievement) {
        const index = profileAchievements.findIndex(function (item) { return item.id === achievement.id; });
        return '<button type="button" class="profile-achievement-item" aria-label="Lihat pencapaian ' + achievement.name + '" onclick="showAchievementDetail(' + index + ')">' +
          window.nalarBadges.getAchievementBadgeMarkup(achievement.icon, 52, 'profile-achievement-badge') +
          '<span class="profile-achievement-copy"><strong>' + achievement.name + '</strong><small>' + achievement.description + '</small></span>' +
        '</button>';
      }).join('') : '<p class="profile-achievement-empty">Belum ada pencapaian tercatat.</p>';
    }

    function showAchievementDetail(index) {
      const achievement = getProfileAchievements()[index];
      if (!achievement) return;
      openModal(achievement.name,
        '<div id="dialogContent" class="profile-dialog__content">' +
          '<div class="profile-achievement-detail">' +
            '<div class="profile-achievement-detail__actions">' +
              '<span aria-hidden="true"></span>' +
              '<button type="button" class="profile-achievement-detail__share" data-achievement-share>Bagikan</button>' +
            '</div>' +
            '<div class="profile-achievement-detail__badge">' +
              window.nalarBadges.getAchievementBadgeMarkup(achievement.icon, 112, achievement.unlocked ? '' : 'profile-achievement-badge is-locked') +
            '</div>' +
            '<p class="profile-achievement-detail__state' + (achievement.unlocked ? ' is-unlocked' : '') + '">' +
              (achievement.unlocked ? 'Sudah didapat' : 'Belum didapat') +
            '</p>' +
            '<p class="profile-achievement-detail__description">' + achievement.description + '</p>' +
            '<button type="button" class="profile-achievement-detail__continue" data-achievement-continue>Lanjut</button>' +
          '</div>' +
        '</div>');
      const shareButton = document.querySelector('#dialogContent [data-achievement-share]');
      const continueButton = document.querySelector('#dialogContent [data-achievement-continue]');
      if (shareButton) {
        shareButton.addEventListener('click', async function () {
          const shareData = {
            title: 'Pencapaian NALAR: ' + achievement.name,
            text: achievement.name + ' — ' + achievement.description
          };
          if (navigator.share) {
            try {
              await navigator.share(shareData);
              return;
            } catch (error) {
              if (error && error.name === 'AbortError') return;
              console.error('Pencapaian tidak dapat dibagikan.', error);
            }
          }
          try {
            await navigator.clipboard.writeText(shareData.text);
            showToast('Teks pencapaian berhasil disalin.');
          } catch (error) {
            console.error('Teks pencapaian tidak dapat disalin.', error);
            showToast('Tidak dapat membagikan pencapaian dari browser ini.');
          }
        });
      }
      if (continueButton) continueButton.addEventListener('click', closeModal);
    }

    function openAllAchievements() {
      const achievements = getProfileAchievements();
      const unlockedCount = achievements.filter(function (achievement) { return achievement.unlocked; }).length;
      const rows = achievements.map(function (achievement, index) {
        return { achievement: achievement, index: index };
      }).sort(function (left, right) {
        return Number(right.achievement.unlocked) - Number(left.achievement.unlocked);
      }).map(function (item) {
        const achievement = item.achievement;
        const index = item.index;
        return '<button type="button" class="achievement-list-item" aria-label="' + (achievement.unlocked ? 'Sudah didapat: ' : 'Belum didapat: ') + achievement.name + '" onclick="showAchievementDetail(' + index + ')">' +
          window.nalarBadges.getAchievementBadgeMarkup(achievement.icon, 48, achievement.unlocked ? '' : 'profile-achievement-badge is-locked') +
          '<span class="achievement-list-copy"><strong>' + achievement.name + '</strong><small>' + achievement.description + '</small></span>' +
        '</button>';
      }).join('');
      openModal('Semua pencapaian (' + unlockedCount + ' dari ' + achievements.length + ')',
        '<div class="achievement-list">' + rows + '</div>');
    }

    function renderLigaRank() {
      renderProfileRank();
      const rankBox = document.getElementById('rankBox');
      if (!rankBox || !window.nalarBadges) return;

      const progress = getLigaRankProgress();
      const selectedTrack = ligaRankTracks[selectedLigaRankTrack];
      const selectedRankIndex = selectedLigaRankTrack * 5 + selectedLigaRankTier;
      const isCurrentRank = selectedRankIndex === progress.index;
      const isPassedRank = selectedRankIndex < progress.index;
      const xpAtRank = getLigaRankThreshold(selectedRankIndex);
      const percent = isCurrentRank ? Math.min(100, progress.have / progress.need * 100) : isPassedRank ? 100 : 0;
      const rankStatus = isCurrentRank
        ? progress.have.toLocaleString('id-ID') + ' / ' + progress.need.toLocaleString('id-ID') + ' XP'
        : isPassedRank ? 'Sudah dilewati' : 'Terbuka di ' + xpAtRank.toLocaleString('id-ID') + ' XP';
      const rankSummary = isCurrentRank
        ? (selectedRankIndex < 24
          ? (progress.need - progress.have).toLocaleString('id-ID') + ' XP lagi ke ' + getLigaRankName(selectedRankIndex + 1)
          : 'Rank tertinggi')
        : 'Total XP kamu ' + progress.total.toLocaleString('id-ID');
      const currentXpText = progress.total.toLocaleString('id-ID');
      ['ligaCurrentXp', 'ligaMyXp'].forEach(function (id) {
        const node = document.getElementById(id);
        if (node) node.textContent = currentXpText;
      });

      rankBox.innerHTML =
        '<section class="league-rank-hero">' +
          '<div class="league-rank-hero__medal">' +
            window.nalarBadges.getRankBadgeMarkup(selectedTrack.id, selectedLigaRankTier + 1, 168, selectedRankIndex > progress.index ? 'rank-is-locked' : '') +
          '</div>' +
          '<h2>' + getLigaRankName(selectedRankIndex) + '</h2>' +
          '<div class="league-rank-hero__progress" role="progressbar" aria-label="Progres XP rank" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + Math.round(percent) + '"><i style="width:' + percent + '%"></i></div>' +
          '<p class="league-rank-hero__status"><b>' + rankStatus + '</b><small>' + rankSummary + '</small></p>' +
          '<div class="league-rank-hero__tiers">' + ligaRankTierNames.map(function (tier, index) {
            return '<button type="button" data-rank-tier="' + index + '" aria-label="Rank ' + selectedTrack.name + ' ' + tier + '" aria-pressed="' + (index === selectedLigaRankTier) + '">' + tier + '</button>';
          }).join('') + '</div>' +
          '<div class="league-rank-hero__tracks">' + ligaRankTracks.map(function (track, index) {
            const isLocked = index > progress.track;
            return '<button type="button" data-rank-track="' + index + '" aria-pressed="' + (index === selectedLigaRankTrack) + '">' +
              window.nalarBadges.getRankBadgeMarkup(track.id, 1, 40, isLocked ? 'rank-is-locked' : '') + track.name + '</button>';
          }).join('') + '</div>' +
        '</section>';
    }

    // openQuiz: lihat <script id="lesson-player"> (sheet Mulai + pemutar Level)

    function submitQuizAnswer(isCorrect, btnEl) {
      playAnswerSound(isCorrect);
      if (isCorrect) {
        btnEl.classList.add('bg-emerald-500', 'text-white', 'border-emerald-500');
        setTimeout(function () {
          closeModal();
          addXP(20, 'Jawaban kuis');
        }, 480);
      } else {
        btnEl.classList.add('bg-rose-500', 'text-white', 'border-rose-500');
        showToast('Kurang tepat. Coba analisis lagi pilihan lainnya.');
      }
    }

    const labModesData = [
      {
        title: 'Bedah Informasi',
        badge: 'LAB NALAR • FREE',
        isPlus: false,
        prompt: 'Sebuah unggahan menyebut: "Minum air lemon hangat menyembuhkan semua penyakit dalam 2 hari." Bagian mana yang termasuk klaim berlebihan?',
        choices: [
          { text: '"Menyembuhkan semua penyakit dalam 2 hari" (klaim tanpa bukti medis)', ok: true },
          { text: '"Air lemon hangat" sebagai minuman biasa', ok: false }
        ]
      },
      {
        title: 'Baca Berlapis',
        badge: 'LAB NALAR • FREE',
        isPlus: false,
        prompt: 'Saat membaca artikel kebijakan publik, mengapa memahami konteks waktu dan lokasi penerbitan itu penting?',
        choices: [
          { text: 'Agar tidak menyalahartikan aturan lama sebagai aturan yang baru berlaku.', ok: true },
          { text: 'Supaya artikel terlihat lebih panjang saat dibaca.', ok: false }
        ]
      },
      {
        title: 'Uji Bukti',
        badge: 'LAB NALAR • FREE',
        isPlus: false,
        prompt: 'Manakah bukti yang paling kuat untuk mendukung klaim ilmiah?',
        choices: [
          { text: 'Komentar anonim tanpa sumber rujukan.', ok: false },
          { text: 'Hasil riset terpublikasi dengan data dan metodologi yang jelas.', ok: true }
        ]
      },
      {
        title: 'Lacak Sumber',
        badge: 'LAB NALAR • PLUS',
        isPlus: true,
        prompt: 'Foto bencana alam beredar luas di media sosial. Bagaimana cara cepat memastikan keaslian foto tersebut?',
        choices: [
          { text: 'Gunakan penelusuran gambar balik (Reverse Image Search) untuk cek waktu unggah awal.', ok: true },
          { text: 'Percaya saja jika jumlah bagikan sudah ribuan.', ok: false }
        ]
      },
      {
        title: 'Lihat Perspektif',
        badge: 'LAB NALAR • PLUS',
        isPlus: true,
        prompt: 'Mengapa penting membaca lebih dari satu sudut pandang dalam sebuah isu publik?',
        choices: [
          { text: 'Untuk mengenali potensi bias kepentingan dan melihat gambaran utuh.', ok: true },
          { text: 'Untuk mencari komentar paling emosional.', ok: false }
        ]
      },
      {
        title: 'Simpulkan dengan Alasan',
        badge: 'LAB NALAR • PLUS',
        isPlus: true,
        prompt: 'Data menunjukkan penjualan payung dan es krim naik pada bulan yang sama. Kesimpulan logisnya adalah...',
        choices: [
          { text: 'Korelasi tidak selalu berarti sebab-akibat langsung (dipengaruhi faktor cuaca).', ok: true },
          { text: 'Membeli payung menyebabkan orang ingin makan es krim.', ok: false }
        ]
      }
    ];

    function openLabMode(idx) {
      if (typeof window.nalarReactLabMode === 'function') {
        window.nalarReactLabMode(idx);
        return;
      }
      const mode = labModesData[idx];
      if (!mode) return;
      activeLearningStep = null;
      if (mode.isPlus && !window.nalarData.getSnapshot().energy.isPlus) {
        openModal(
          mode.title,
          '<p class="text-sub mb-4">Mode latihan <strong>' + mode.title + '</strong> tersedia khusus untuk anggota <strong>NALAR Plus</strong> dengan Energi Otak Unlimited.</p>' +
          '<div class="flex gap-2">' +
            '<button type="button" onclick="closeModal()" class="flex-1 py-2.5 rounded-[12px] border border-slate-200 font-bold text-sub">Nanti Saja</button>' +
            '<button type="button" onclick="closeModal(); navigateTo(\'plus\')" class="flex-1 py-2.5 rounded-[12px] bg-gradient-to-r from-[#FFB703] to-[#FF9F1C] text-white font-extrabold shadow">Lihat Paket Plus</button>' +
          '</div>'
        );
        return;
      }

      let html = '<p class="font-semibold text-main mb-3">' + mode.prompt + '</p>';
      mode.choices.forEach(function (c, i) {
        html += '<button type="button" onclick="submitQuizAnswer(' + c.ok + ', this)" class="w-full text-left p-3 rounded-2xl border border-slate-200  hover:border-[#1769E8] font-bold text-main transition mb-2">' + (i + 1) + '. ' + c.text + '</button>';
      });
      openModal(mode.title, html);
    }

    function openAboutLabModal() {
      openModal(
        '6 Modul Keterampilan Berpikir Kritis',
        '<p class="text-sub mb-3">Lab NALAR melatihmu membedah informasi secara sistematis: mulai dari memilah fakta, membaca berlapis, menguji bukti, melacak sumber, melihat perspektif, hingga menyimpulkan dengan alasan yang logis.</p>' +
        '<button type="button" onclick="closeModal()" class="w-full py-2.5 rounded-full bg-[#1769E8] text-white font-extrabold">Siap Berlatih</button>'
      );
    }

    function setCategory(cat, btnEl) {
      activeCategory = cat;
      document.querySelectorAll('.cat-pill').forEach(function (pill) {
        pill.classList.remove('active', 'bg-[#1769E8]', 'text-white', 'font-extrabold');
        pill.classList.add('nalar-card', 'text-main', 'font-bold');
      });
      btnEl.classList.add('active', 'bg-[#1769E8]', 'text-white', 'font-extrabold');
      btnEl.classList.remove('nalar-card', 'text-main', 'font-bold');
      filterExplore();
    }

    function filterExplore() {
      const input = document.getElementById('exploreSearchInput');
      const query = input ? input.value.toLowerCase().trim() : '';
      document.querySelectorAll('.news-card').forEach(function (card) {
        const cats = card.getAttribute('data-cat') || '';
        const text = card.textContent.toLowerCase();
        const matchCat = (activeCategory === 'Semua') || cats.indexOf(activeCategory) !== -1;
        const matchQuery = !query || text.indexOf(query) !== -1;
        card.style.display = (matchCat && matchQuery) ? 'flex' : 'none';
      });
    }

    function resetExplore() {
      const input = document.getElementById('exploreSearchInput');
      if (input) input.value = '';
      const firstPill = document.querySelector('.cat-pill');
      if (firstPill) setCategory('Semua', firstPill);
      showToast('Menampilkan semua topik dan berita terkini');
    }

    function openArticle(title, meta, summary) {
      openModal(
        title,
        '<p class="text-sub text-xs font-extrabold mb-2">' + meta + '</p>' +
        '<p class="text-main mb-3 leading-relaxed">' + summary + '</p>' +
        '<div class="p-3 rounded-2xl bg-blue-50  mb-3">' +
          '<div class="font-extrabold text-[#1769E8] mb-1 flex items-center gap-1.5"><svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18h6M10 22h4M8 14c-1.2-1-2-2.5-2-4a6 6 0 1 1 12 0c0 1.5-.8 3-2 4-.7.6-1 1.2-1 2h-6c0-.8-.3-1.4-1-2z"/></svg><span>Cek Fakta Kritis</span></div>' +
          '<p class="text-sub">Bandingkan informasi ini dengan minimal dua sumber rujukan primer atau lembaga riset terkait.</p>' +
        '</div>' +
        '<button type="button" onclick="closeModal(); addXP(15, \'Membaca artikel\')" class="w-full py-2.5 rounded-full bg-[#1769E8] text-white font-extrabold">Selesai Membaca (+15 XP)</button>'
      );
    }

    function copyHandle() {
      showToast('Handle publik belum tersedia di mode lokal.');
    }

    function selectPlan(name, price, cardEl) {
      selectedPlan = { name: name, price: price };
      document.querySelectorAll('#planCardsContainer .plan-card, #planCardsContainer .plan').forEach(function (card) {
        const isSelected = card === cardEl;
        card.classList.remove('selected', 'border-[#1769E8]');
        card.classList.toggle('on', isSelected);
        card.classList.add('border-transparent');
        card.setAttribute('aria-checked', String(isSelected));
        const radio = card.querySelector('.plan-radio');
        const dot = card.querySelector('.plan-dot');
        if (radio) {
          radio.classList.remove('border-[#1769E8]');
          radio.classList.add('border-slate-300');
        }
        if (dot) {
          dot.classList.remove('bg-[#1769E8]');
          dot.classList.add('bg-transparent');
        }
      });

      cardEl.classList.add('selected', 'border-[#1769E8]');
      cardEl.classList.remove('border-transparent');
      const activeRadio = cardEl.querySelector('.plan-radio');
      const activeDot = cardEl.querySelector('.plan-dot');
      if (activeRadio) {
        activeRadio.classList.add('border-[#1769E8]');
        activeRadio.classList.remove('border-slate-300');
      }
      if (activeDot) {
        activeDot.classList.add('bg-[#1769E8]');
        activeDot.classList.remove('bg-transparent');
      }
      const bill = document.getElementById('bill');
      if (bill) bill.textContent = 'Ditagih ' + price + ' untuk ' + name.toLowerCase();
    }

    const plusModeQuestions = [
      {
        title: 'Uji Bukti',
        question: 'Klaim menyebut suatu minuman meningkatkan fokus. Bukti mana yang paling kuat untuk mengujinya?',
        options: [
          { text: 'Hasil penelitian terkontrol yang metodenya dapat diperiksa.', correct: true },
          { text: 'Banyak komentar yang mengatakan minuman itu terasa manjur.', correct: false }
        ]
      },
      {
        title: 'Susun Argumen',
        question: 'Apa yang paling membantu agar kesimpulan mengikuti alasan yang diberikan?',
        options: [
          { text: 'Hubungkan bukti yang relevan dengan klaim dan jelaskan alasannya.', correct: true },
          { text: 'Gunakan kesimpulan yang paling sering diulang.', correct: false }
        ]
      },
      {
        title: 'Simulasi Kasus',
        question: 'Kamu menerima unggahan viral yang meminta segera dibagikan. Apa langkah terbaik?',
        options: [
          { text: 'Periksa sumber dan bukti sebelum memutuskan untuk membagikan.', correct: true },
          { text: 'Bagikan dulu agar orang lain ikut memeriksa.', correct: false }
        ]
      }
    ];

    function tryMode(index) {
      const mode = plusModeQuestions[index];
      if (!mode) return;
      const quiz = document.getElementById('qz');
      if (quiz) {
        const title = document.getElementById('qt');
        const question = document.getElementById('qq');
        const answers = document.getElementById('qa');
        const feedback = document.getElementById('qf');
        if (!title || !question || !answers || !feedback) return;
        title.textContent = mode.title;
        question.textContent = mode.question;
        feedback.textContent = '';
        answers.textContent = '';
        mode.options.forEach(function (option, optionIndex) {
          const button = document.createElement('button');
          button.type = 'button';
          button.className = 'an';
          button.textContent = option.text;
          button.addEventListener('click', function () {
            answerPlusMode(index, optionIndex);
          });
          answers.appendChild(button);
        });
        quiz.classList.add('on');
        return;
      }

      const answers = mode.options.map(function (option, optionIndex) {
        return '<button type="button" class="plus-quiz-option" onclick="answerPlusMode(' + index + ',' + optionIndex + ')">' + option.text + '</button>';
      }).join('');
      openModal(mode.title,
        '<p class="text-sub mb-3">' + mode.question + '</p><div class="space-y-2">' + answers + '</div>');
    }

    function answerPlusMode(modeIndex, optionIndex) {
      const mode = plusModeQuestions[modeIndex];
      const answer = mode && mode.options[optionIndex];
      if (!answer) return;
      const quiz = document.getElementById('qz');
      if (quiz) {
        const answerButtons = document.querySelectorAll('#qa .an');
        answerButtons.forEach(function (button, index) {
          button.classList.remove('ok', 'no');
          if (index === optionIndex) button.classList.add(answer.correct ? 'ok' : 'no');
        });
        const feedback = document.getElementById('qf');
        if (feedback) {
          feedback.textContent = answer.correct
            ? 'Tepat. Kamu memilih pendekatan yang menilai bukti dan alasan sebelum mengambil kesimpulan.'
            : 'Belum tepat, coba pilihan lain.';
        }
        return;
      }

      openModal(answer.correct ? 'Jawabanmu tepat' : 'Belum tepat',
        '<p class="text-sub mb-4">' + (answer.correct
          ? 'Kamu memilih pendekatan yang menilai bukti dan alasan sebelum mengambil kesimpulan.'
          : 'Pertimbangkan kualitas sumber dan bukti yang dapat diperiksa sebelum mengambil kesimpulan.') + '</p>' +
        '<div class="flex gap-2">' +
          '<button type="button" onclick="closeModal()" class="flex-1 py-2.5 rounded-full border border-slate-200 text-main font-extrabold">Selesai</button>' +
          '<button type="button" onclick="tryMode(' + modeIndex + ')" class="flex-1 py-2.5 rounded-full bg-[#1769E8] text-white font-extrabold">Coba Lagi</button>' +
        '</div>');
    }

    function activatePlus() {
      try {
        window.nalarData.setPlusActive(true);
      } catch (error) {
        console.error('Status NALAR Plus belum dapat disimpan.', error);
        showToast('Status NALAR Plus belum dapat disimpan di perangkat ini.');
        return;
      }
      const topEnergy = document.getElementById('topEnergyText');
      const settingsEnergy = document.getElementById('settingsEnergyStatus');
      const settingsEnergyFill = document.querySelector('#view-pengaturan .settings-energy-track i');
      const btnLabel = document.getElementById('btnActivatePlusLabel');
      const plusEnergy = document.getElementById('myE');
      const plusBill = document.getElementById('bill');

      if (topEnergy) topEnergy.textContent = '∞';
      if (settingsEnergy) settingsEnergy.textContent = 'Unlimited ›';
      if (settingsEnergyFill) settingsEnergyFill.style.width = '100%';
      if (btnLabel) btnLabel.textContent = 'NALAR Plus (' + selectedPlan.name + ') Aktif';
      if (plusEnergy) plusEnergy.textContent = '∞';
      if (plusBill) plusBill.textContent = 'Terima kasih sudah mendukung NALAR';

      const profBadge = document.getElementById('profilPlusBadge');
      const profDesc = document.getElementById('profilPlusDesc');
      const profBtn = document.getElementById('profilPlusBtn');
      if (profBadge) {
        profBadge.textContent = 'Aktif';
        profBadge.className = 'px-2 py-0.5 rounded-full bg-[#FFB703] text-[#5C2D00] text-[10px] font-extrabold';
      }
      if (profDesc) {
        profDesc.textContent = 'Energi Otak tanpa batas dan semua 6 mode Lab.';
      }
      if (profBtn) {
        profBtn.textContent = 'Kelola Langganan ›';
      }

      document.querySelectorAll('.lab-plus-badge').forEach(function (badge) {
        badge.textContent = 'Terbuka';
      });

      showPlusToast('Selamat! NALAR Plus (' + selectedPlan.name + ') aktif — Energi Otak ∞.');
    }

    function showPlusToast(message) {
      const toast = document.getElementById('plusToast');
      if (!toast) {
        showToast(message);
        return;
      }
      const currentTimer = Number(toast.getAttribute('data-timer'));
      if (currentTimer) window.clearTimeout(currentTimer);
      toast.textContent = message;
      toast.classList.add('on');
      const timer = window.setTimeout(function () {
        toast.classList.remove('on');
      }, 2600);
      toast.setAttribute('data-timer', String(timer));
    }

    function closePlusQuiz(event) {
      const overlay = document.getElementById('qz');
      if (!overlay || (event && event.target !== overlay)) return;
      overlay.classList.remove('on');
    }

    function closePlusInfo(event) {
      const overlay = document.getElementById('ov');
      if (!overlay || (event && event.target !== overlay)) return;
      overlay.classList.remove('on');
    }

    function openPlusInfoModal() {
      const info = document.getElementById('ov');
      if (info) {
        info.classList.add('on');
        return;
      }
      openModal(
        'Belajar Lebih Bebas dengan NALAR Plus',
        '<p class="text-sub mb-3">Anggota <strong>NALAR Plus</strong> mendapatkan Energi Otak tanpa batas (∞) sehingga kamu bisa berlatih kapan saja tanpa menunggu pengisian ulang.</p>' +
        '<ul class="space-y-1.5 text-xs font-semibold text-main mb-4">' +
          '<li>• <strong>Energi Otak Unlimited (∞)</strong> setiap hari</li>' +
          '<li>• Akses penuh ke modul <strong>Lacak Sumber</strong>, <strong>Lihat Perspektif</strong>, dan <strong>Simpulkan dengan Alasan</strong></li>' +
          '<li>• Bonus XP tambahan setiap menyelesaikan tantangan</li>' +
        '</ul>' +
        '<button type="button" onclick="closeModal()" class="w-full py-2.5 rounded-full bg-[#1769E8] text-white font-extrabold">Mengerti</button>'
      );
    }

    const rankBox = document.getElementById('rankBox');
    if (rankBox) {
      rankBox.addEventListener('click', function (event) {
        const button = event.target.closest('button');
        if (!button) return;
        if (button.hasAttribute('data-rank-track')) {
          selectedLigaRankTrack = Number(button.getAttribute('data-rank-track'));
        } else if (button.hasAttribute('data-rank-tier')) {
          selectedLigaRankTier = Number(button.getAttribute('data-rank-tier'));
        } else if (button.hasAttribute('data-rank-shift')) {
          selectedLigaRankTrack += Number(button.getAttribute('data-rank-shift'));
        } else {
          return;
        }
        renderLigaRank();
      });
    }

    Object.assign(window, {
      addXP: addXP,
      applyCloudSettings: applyCloudSettings,
      applyAppLanguage: applyAppLanguage,
      changeStreakCalendarMonth: changeStreakCalendarMonth,
      closeModal: closeModal,
      closePlusInfo: closePlusInfo,
      closePlusQuiz: closePlusQuiz,
      closeSettingsSheet: closeSettingsSheet,
      closeChapterPicker: closeChapterPicker,
      closeProfileAvatarDialog: closeProfileAvatarDialog,
      completeGameplayLevel: completeGameplayLevel,
      confirmLogoutAccount: confirmLogoutAccount,
      copyHandle: copyHandle,
      goBackFromPlus: goBackFromPlus,
      goBackFromProfile: goBackFromProfile,
      logoutAccount: logoutAccount,
      navigateTo: navigateTo,
      openAboutModal: openAboutModal,
      openAboutLabModal: openAboutLabModal,
      openArticle: openArticle,
      openAccountSettings: openAccountSettings,
      openAllAchievements: openAllAchievements,
      openHelpModal: openHelpModal,
      openChapterPicker: openChapterPicker,
      openLanguage: openLanguage,
      openSettingsAbout: openSettingsAbout,
      openLabMode: openLabMode,
      openModal: openModal,
      openPlusInfoModal: openPlusInfoModal,
      openProfileAvatarDialog: openProfileAvatarDialog,
      openProfilePhotoFilePicker: openProfilePhotoFilePicker,
      openStreakCalendar: openStreakCalendar,
      openSyllabusModal: openSyllabusModal,
      getLearningPathSnapshot: getLearningPathSnapshot,
      saveProfileAvatar: saveProfileAvatar,
      saveSettings: saveSettings,
      selectPlan: selectPlan,
      selectProfileAvatar: selectProfileAvatar,
      selectSettingsLanguage: selectSettingsLanguage,
      applySettingsLanguage: applySettingsLanguage,
      selectLearningChapter: selectLearningChapter,
      setAppLanguage: setAppLanguage,
      setCategory: setCategory,
      setLearningMode: setLearningMode,
      shareProfile: shareProfile,
      showAccountForm: showAccountForm,
      showAchievementDetail: showAchievementDetail,
      showToast: showToast,
      submitAccountForm: submitAccountForm,
      tryMode: tryMode,
      answerPlusMode: answerPlusMode,
      toggleAppSetting: toggleAppSetting,
      updateAccountUI: updateAccountUI,
      renderLigaRank: renderLigaRank,
      activatePlus: activatePlus,
      nalarPlusActive: function () { return window.nalarData.getSnapshot().energy.isPlus; },
      goBackFromStreak: goBackFromStreak,
      resetExplore: resetExplore,
      filterExplore: filterExplore,
      submitQuizAnswer: submitQuizAnswer,
      uploadProfilePhoto: uploadProfilePhoto
    });

    applySavedProfileAvatar();
    loadLearningProgress();
    hydrateSettingsControls();
    renderLearningPath();
    renderLigaRank();
    const appModal = document.getElementById('appModal');
    if (appModal) {
      appModal.addEventListener('click', function (event) {
        if (event.target === appModal) closeModal();
      });
    }
    window.addEventListener('keydown', function (event) {
      const modal = document.getElementById('appModal');
      if (event.key === 'Escape' && modal && modal.classList.contains('is-open')) {
        event.preventDefault();
        closeModal();
        return;
      }
      const chapterPickerBackdrop = document.getElementById('chapterPickerBackdrop');
      if (event.key === 'Escape' && chapterPickerBackdrop && !chapterPickerBackdrop.hidden) closeChapterPicker();
      const settingsOverlay = document.getElementById('settingsOverlay');
      if (event.key === 'Escape' && settingsOverlay && settingsOverlay.classList.contains('on')) closeSettingsSheet();
    });
  
