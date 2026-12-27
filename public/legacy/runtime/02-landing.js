
(() => {
  'use strict';
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const header = document.getElementById('siteHeader');
  const menuButton = document.getElementById('mobileMenuToggle');
  const nav = document.getElementById('primaryNav');
  const progress = document.getElementById('scrollProgress');
  const backToTop = document.getElementById('backToTop');
  const navLinks = [...document.querySelectorAll('.nav-link')];
  const languageSwitch = document.querySelector('.language-switch');
  const languageToggle = document.getElementById('languageToggle');
  const languageMenu = document.getElementById('languageMenu');
  const languageOptions = [...document.querySelectorAll('[data-language]')];
  const englishCopy = {
    'accessibility.skip': 'Skip to main content',
    'nav.home': 'Home',
    'nav.features': 'Features',
    'nav.how': 'How to Learn',
    'nav.about': 'About',
    'nav.login': 'Sign in',
    'nav.start': 'Start Learning',
    'hero.titleA': "Don't just accept information.",
    'hero.titleB': 'Learn to examine it.',
    'hero.description': 'Build the habit of reading carefully, weighing evidence, and forming reasoned conclusions through lessons, exercises, and case studies.',
    'hero.explore': 'Explore features',
    'intro.titleA': 'Information comes from everywhere.',
    'intro.titleB': 'Learn how to assess it.',
    'intro.description': 'NALAR helps you understand context, examine evidence, and consider different perspectives before reaching a conclusion.',
    'features.titleA': 'Everything you need to',
    'features.titleB': 'train your thinking.',
    'features.description': 'The same four spaces you will find in the app. Nala, our owl guide, goes with you every step of the way.',
    'features.practiceTitle': 'Check Sources',
    'features.practiceQuestion': 'Which statement is best supported by evidence?',
    'features.practiceAnswerA': 'The information includes a verifiable source.',
    'features.practiceAnswerB': 'Many people are sharing it.',
    'features.practiceBadge': '+1 insight',
    'features.lab': 'NALAR Lab',
    'features.labDescription': 'Train the skill you pick, with no chapter order: check sources, test evidence, dissect information, and run case simulations.',
    'features.labLink': 'Try NALAR Lab',
    'features.caseTitle': 'Information breakdown',
    'features.caseQuestion': 'Is all viral information accurate?',
    'features.claim': 'Claim',
    'features.evidence': 'Evidence',
    'features.context': 'Context',
    'features.explore': 'Explore',
    'features.exploreDescription': 'Read curated real-world information, then break down its claims, evidence, sources, and context.',
    'features.exploreLink': 'Start exploring',
    'features.path': 'Learning Path',
    'features.pathDescription': 'Learn step by step through Chapters and Levels. Read a Reading Card, answer questions, then prove your understanding in the Chapter Exam.',
    'features.pathLink': 'Start the Learning Path',
    'features.start': 'START',
    'features.league': 'League',
    'features.leagueDescription': 'An optional weekly competition based on the XP you earn. The League is not a measure of intelligence, just a boost to keep learning.',
    'features.leagueLink': 'See the League',
    'features.you': 'You',
    'method.titleA': 'Learn through steps that are',
    'method.titleB': 'easy to follow.',
    'method.description': 'You do not need to know the answer right away. Start by asking questions, then examine your reasoning.',
    'method.step1': 'Choose a topic',
    'method.step1Description': 'Choose a Learning Path, a Lab challenge, or a topic to explore.',
    'method.step2': 'Examine information',
    'method.step2Description': 'Check the sources, evidence, assumptions, and reasoning behind a claim.',
    'method.step3': 'Draw a conclusion',
    'method.step3Description': 'Review your answer and consider what you could improve.',
    'about.titleA': 'Ask with confidence.',
    'about.titleB': 'Be ready to question answers.',
    'about.description': 'Nalar is not about being quick to feel right. It is about building the habit of finding reasons, checking information, and staying open to new evidence.',
    'about.start': 'Start learning with NALAR',
    'closing.titleA': 'Start training',
    'closing.titleB': 'your thinking.',
    'closing.description': 'Sign up and start learning with NALAR.',
    'closing.createAccount': 'Create a NALAR account',
    'closing.haveAccount': 'Already have an account?',
    'closing.login': 'Sign in here',
    'footer.description': 'Learn to examine information and build clearer reasoning.',
    'footer.explore': 'Explore',
    'footer.about': 'About NALAR',
    'footer.account': 'Account',
    'footer.createAccount': 'Create an account',
    'footer.privacy': 'Privacy Policy',
    'footer.terms': 'Terms of Use',
    'footer.tagline': 'Think. Check. Understand.'
  };
  const closeLanguageMenu = () => {
    if (!languageToggle || !languageMenu) return;
    languageToggle.setAttribute('aria-expanded', 'false');
    languageMenu.hidden = true;
  };

  const setLanguage = (language) => {
    const selectedLanguage = language === 'en' ? 'en' : 'id';
    const currentFlag = languageToggle?.querySelector('.language-current-flag');
    const selectedOption = languageOptions.find((option) => option.dataset.language === selectedLanguage);
    const selectedFlag = selectedOption?.querySelector('.language-flag');
    if (currentFlag && selectedFlag) currentFlag.replaceChildren(selectedFlag.cloneNode(true));
    const languageLabel = languageToggle?.querySelector('[data-current-language]');
    if (languageLabel) languageLabel.textContent = selectedLanguage.toUpperCase();
    languageOptions.forEach((option) => {
      option.setAttribute('aria-pressed', String(option.dataset.language === selectedLanguage));
    });
    document.documentElement.lang = selectedLanguage;
    localStorage.setItem('nalar-language', selectedLanguage);
    document.querySelectorAll('[data-i18n]').forEach((element) => {
      if (!('i18nId' in element.dataset)) element.dataset.i18nId = element.textContent;
      element.textContent = selectedLanguage === 'en'
        ? englishCopy[element.dataset.i18n] || element.dataset.i18nId
        : element.dataset.i18nId;
    });
    if (languageToggle) languageToggle.setAttribute('aria-label', selectedLanguage === 'en' ? 'Choose language' : 'Pilih bahasa');
    if (languageSwitch) languageSwitch.setAttribute('aria-label', selectedLanguage === 'en' ? 'Language' : 'Bahasa');
    if (menuButton) {
      const menuOpen = menuButton.getAttribute('aria-expanded') === 'true';
      menuButton.setAttribute('aria-label', selectedLanguage === 'en'
        ? menuOpen ? 'Close navigation' : 'Open navigation'
        : menuOpen ? 'Tutup navigasi' : 'Buka navigasi');
    }
    if (backToTop) {
      const label = selectedLanguage === 'en' ? 'Back to top' : 'Kembali ke atas';
      backToTop.setAttribute('aria-label', label);
      backToTop.setAttribute('title', label);
    }
    document.title = selectedLanguage === 'en' ? 'NALAR — Learn to Think Critically' : 'NALAR — Think Before You Believe';
    const description = document.querySelector('meta[name="description"]');
    if (description) {
      description.content = selectedLanguage === 'en'
        ? 'Build critical thinking skills with NALAR. Explore learning materials, exercises, and case studies.'
        : 'Latih cara berpikir kritis bersama NALAR. Pelajari materi, kerjakan latihan, dan telaah studi kasus dengan lebih terarah.';
    }
  };

  languageToggle?.addEventListener('click', () => {
    const isOpen = languageToggle.getAttribute('aria-expanded') !== 'true';
    languageToggle.setAttribute('aria-expanded', String(isOpen));
    if (languageMenu) languageMenu.hidden = !isOpen;
    if (isOpen) languageOptions[0]?.focus();
  });
  languageOptions.forEach((option) => {
    option.addEventListener('click', () => {
      setLanguage(option.dataset.language);
      closeLanguageMenu();
      languageToggle?.focus();
    });
  });
  document.addEventListener('click', (event) => {
    if (languageSwitch && !languageSwitch.contains(event.target)) closeLanguageMenu();
  });
  languageToggle?.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowDown' && languageToggle.getAttribute('aria-expanded') !== 'true') {
      event.preventDefault();
      languageToggle.click();
    }
  });
  setLanguage(localStorage.getItem('nalar-language') === 'en' ? 'en' : 'id');

  const closeMenu = () => {
    if (!menuButton || !nav) return;
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', document.documentElement.lang === 'en' ? 'Open navigation' : 'Buka navigasi');
    nav.classList.remove('is-open');
  };

  menuButton?.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') !== 'true';
    menuButton.setAttribute('aria-expanded', String(isOpen));
    const english = document.documentElement.lang === 'en';
    menuButton.setAttribute('aria-label', isOpen
      ? english ? 'Close navigation' : 'Tutup navigasi'
      : english ? 'Open navigation' : 'Buka navigasi');
    nav?.classList.toggle('is-open', isOpen);
  });
  nav?.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeMenu();
      closeLanguageMenu();
    }
  });
  document.addEventListener('click', (event) => {
    if (nav?.classList.contains('is-open') && !nav.contains(event.target) && !menuButton?.contains(event.target)) closeMenu();
  });
  window.addEventListener('resize', () => { if (window.innerWidth > 850) closeMenu(); }, { passive: true });

  const updateScrollState = () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
    if (progress) progress.style.width = `${ratio * 100}%`;
    header?.classList.toggle('is-scrolled', window.scrollY > 12);
    const showBackToTop = window.scrollY > 420;
    backToTop?.classList.toggle('is-visible', showBackToTop);
    backToTop?.setAttribute('aria-hidden', String(!showBackToTop));
    backToTop?.setAttribute('tabindex', showBackToTop ? '0' : '-1');
  };
  backToTop?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  });
  window.addEventListener('scroll', updateScrollState, { passive: true });
  updateScrollState();

  const revealItems = [...document.querySelectorAll('.motion-in')];
  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  } else {
    document.documentElement.classList.add('motion-ready');
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -45px 0px' });
    revealItems.forEach((item) => revealObserver.observe(item));
  }

  const sections = ['top', 'fitur', 'alur', 'tentang'].map((id) => document.getElementById(id)).filter(Boolean);
  if ('IntersectionObserver' in window) {
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        navLinks.forEach((link) => {
          const active = link.getAttribute('href') === `#${id}`;
          link.classList.toggle('is-active', active);
          if (active) link.setAttribute('aria-current', 'location');
          else link.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-28% 0px -58% 0px', threshold: 0 });
    sections.forEach((section) => sectionObserver.observe(section));
  }

  const initializeMascot = (scene, owl, idPrefix = '') => {
    const find = (id) => owl.querySelector(`#${idPrefix}${id}`);
    const gazeLeft = find('gaze-left');
    const gazeRight = find('gaze-right');
    const lidShapeLeft = find('lid-shape-left');
    const lidShapeRight = find('lid-shape-right');
    const lidEdgeLeft = find('lid-edge-left');
    const lidEdgeRight = find('lid-edge-right');
    let targetLeft = { x: 0, y: 0 }, targetRight = { x: 0, y: 0 };
    let currentLeft = { x: 0, y: 0 }, currentRight = { x: 0, y: 0 };
    let frameId = 0, lastFrame = 0, clock = 0, nextBlink = 2.2 + Math.random() * 2.8;
    let blinkStart = -Infinity;

    const clamp = (n, min, max) => Math.max(min, Math.min(max, n));
    const smooth = (a, b, t) => a + (b - a) * t;
    const ease = (n) => (1 - Math.cos(Math.PI * clamp(n, 0, 1))) / 2;
    const blinkAmount = (time, start) => {
      const elapsed = time - start;
      if (elapsed < 0) return 0;
      if (elapsed < .10) return ease(elapsed / .10);
      if (elapsed < .17) return 1;
      if (elapsed < .31) return 1 - ease((elapsed - .17) / .14);
      return 0;
    };
    const setLid = (side, amount) => {
      const isLeft = side === 'left';
      const cx = isLeft ? 672 : 975.5;
      const cy = isLeft ? 760.5 : 728.5;
      const rx = isLeft ? 86 : 82.5;
      const ry = isLeft ? 93.5 : 94.5;
      const top = cy - ry - 3, bottom = cy + ry + 4;
      const y = top + (bottom - top) * amount;
      const x1 = cx - rx - 5, x2 = cx + rx + 5;
      const n = (v) => Number(v.toFixed(2));
      const path = `M ${n(x1)} ${n(top - 8)} L ${n(x2)} ${n(top - 8)} L ${n(x2)} ${n(y)} C ${n(cx + rx * .48)} ${n(y + 8)} ${n(cx - rx * .48)} ${n(y + 8)} ${n(x1)} ${n(y)} Z`;
      const edge = `M ${n(x1)} ${n(y)} C ${n(cx - rx * .48)} ${n(y + 8)} ${n(cx + rx * .48)} ${n(y + 8)} ${n(x2)} ${n(y)}`;
      const shape = isLeft ? lidShapeLeft : lidShapeRight;
      const line = isLeft ? lidEdgeLeft : lidEdgeRight;
      shape?.setAttribute('d', path);
      line?.setAttribute('d', edge);
      line?.setAttribute('opacity', String(clamp((amount - .15) / .55, 0, 1)));
    };
    const gazeFor = (point, cx, cy, restX, restY) => {
      const dx = point.x - cx, dy = point.y - cy;
      const distance = Math.hypot(dx, dy) || 1;
      const reach = 29 * Math.tanh(distance / 270);
      let x = dx / distance * reach - restX;
      let y = dy / distance * reach - restY;
      const ellipse = Math.sqrt((x * x) / (29 * 29) + (y * y) / (27 * 27));
      if (ellipse > 1) { x /= ellipse; y /= ellipse; }
      return { x: x + restX, y: y + restY };
    };
    const updateTargetFromPointer = (event) => {
      const matrix = owl.getScreenCTM();
      if (!matrix) return;
      const point = owl.createSVGPoint();
      point.x = event.clientX; point.y = event.clientY;
      const local = point.matrixTransform(matrix.inverse());
      targetLeft = gazeFor(local, 672, 760.5, 4.1, -5.8);
      targetRight = gazeFor(local, 975.5, 728.5, -5.6, -3.3);
    };
    const onPointerMove = (event) => {
      if (event.pointerType === 'touch') return;
      updateTargetFromPointer(event);
    };
    const onPointerLeave = () => {
      targetLeft = { x: 0, y: 0 };
      targetRight = { x: 0, y: 0 };
    };
    scene.addEventListener('pointermove', onPointerMove, { passive: true });
    scene.addEventListener('pointerleave', onPointerLeave, { passive: true });

    const animate = (now) => {
      if (document.hidden) { frameId = 0; lastFrame = 0; return; }
      const dt = lastFrame ? Math.min((now - lastFrame) / 1000, .05) : 0;
      lastFrame = now;
      clock += dt;
      const easing = reduceMotion ? .45 : .2;
      currentLeft.x = smooth(currentLeft.x, targetLeft.x, easing);
      currentLeft.y = smooth(currentLeft.y, targetLeft.y, easing);
      currentRight.x = smooth(currentRight.x, targetRight.x, easing);
      currentRight.y = smooth(currentRight.y, targetRight.y, easing);
      gazeLeft?.setAttribute('transform', `translate(${currentLeft.x.toFixed(2)} ${currentLeft.y.toFixed(2)})`);
      gazeRight?.setAttribute('transform', `translate(${currentRight.x.toFixed(2)} ${currentRight.y.toFixed(2)})`);
      if (!reduceMotion) {
        if (clock >= nextBlink) {
          blinkStart = clock;
          nextBlink = clock + 2.8 + Math.random() * 3.4;
        }
        const blink = blinkAmount(clock, blinkStart);
        setLid('left', blink);
        setLid('right', blink);
      }
      frameId = requestAnimationFrame(animate);
    };
    const onVisibilityChange = () => {
      if (document.hidden && frameId) { cancelAnimationFrame(frameId); frameId = 0; lastFrame = 0; }
      else if (!document.hidden && !frameId) frameId = requestAnimationFrame(animate);
    };
    document.addEventListener('visibilitychange', onVisibilityChange);
    frameId = requestAnimationFrame(animate);
    return () => {
      if (frameId) cancelAnimationFrame(frameId);
      scene.removeEventListener('pointermove', onPointerMove);
      scene.removeEventListener('pointerleave', onPointerLeave);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  };

  function createOwlMascotRig(root, svg, idPrefix) {
    'use strict';
    idPrefix = idPrefix || '';
    const $ = (id) => id === 'owl-placement' ? root.querySelector(`#${idPrefix}${id}`) : svg.querySelector(`#${idPrefix}${id}`);
    const stage = root;
    if (!svg || !stage) return null;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const E = {
      bounce:$('bounce'), tail:$('tail'), tailTop:$('tail-leaf-top'), tailMid:$('tail-leaf-mid'), tailBottom:$('tail-leaf-bottom'),
      wingR:$('wing-right'), feetL:$('foot-left'), feetR:$('foot-right'), body:$('body-assembly'), wingL:$('wing-left'),
      head:$('head'), crest:$('crest'), spike:$('crest-spike'), torsoFront:$('torso-front'),
      gazeL:$('gaze-left'), gazeR:$('gaze-right'), highlightL:$('highlight-gaze-left'), highlightR:$('highlight-gaze-right'),
      lidShapeL:$('lid-shape-left'), lidShapeR:$('lid-shape-right'), lidEdgeL:$('lid-edge-left'), lidEdgeR:$('lid-edge-right'), smileShapeL:$('smile-shape-left'), smileShapeR:$('smile-shape-right'), smileEdgeL:$('smile-edge-left'), smileEdgeR:$('smile-edge-right'), pupilL:$('pupil-left'), pupilR:$('pupil-right')
    };
    const defaults = {
      bounceY:0,stretch:0,bodyRoll:0,bodyShiftX:0,breath:0,headRot:0,headX:0,headY:0,crestRot:0,spikeRot:0,
      gazeLX:0,gazeLY:0,gazeRX:0,gazeRY:0,blinkL:0,blinkR:0,wingLRot:0,wingRRot:0,tailRot:0,leafTop:0,leafMid:0,leafBottom:0,headNod:0,smile:0,pupilScale:0,
      footL:{lift:0,shiftX:0,rot:0},footR:{lift:0,shiftX:0,rot:0}
    };
    let pose = structuredClone(defaults), playing = !reduceMotion, mode='idle', speed=1, clock=0, lastFrame=0, raf=0;
    let pointerActive=false, lastPointerAt=-Infinity, pointerGX=0, pointerGY=0;
    let gazeTarget={x:0,y:0}, gazeFrom={x:0,y:0}, gazeStarted=0, nextGazeAt=1.5;
    let blinkStart=-Infinity, blinkNext=2.4+Math.random()*3.2, blinkDouble=false, blinkSecondAt=0;
    let previousObjectUrl=null;
    const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
    const sin=(x)=>Math.sin(x);
    const easeInOutSine=(x)=>-(Math.cos(Math.PI*clamp(x,0,1))-1)/2;
    const easeOutCubic=(x)=>1-Math.pow(1-clamp(x,0,1),3);
    const lerp=(a,b,t)=>a+(b-a)*t;
    const fmt=(n)=>Number(n.toFixed(3));
    function resetPose(){ pose=structuredClone(defaults); }
    function blinkValue(t,start,durations=[.09,.06,.14]) {
      const [close,hold,open]=durations, q=t-start;
      if(q<0) return 0;
      if(q<close) return easeInOutSine(q/close);
      if(q<close+hold) return 1;
      if(q<close+hold+open) return 1-easeInOutSine((q-close-hold)/open);
      return 0;
    }
    function scheduledIdleBlink(t) {
      if(t>=blinkNext) {
        blinkStart=blinkNext;
        blinkDouble=Math.random()<.15;
        blinkSecondAt=blinkStart+.18;
        blinkNext=blinkStart+2.4+Math.random()*3.2+(blinkDouble?.18:0);
      }
      let v=blinkValue(t,blinkStart);
      if(blinkDouble) v=Math.max(v,blinkValue(t,blinkSecondAt));
      return v;
    }
    function randomGaze(t) {
      if(t>=nextGazeAt) {
        gazeFrom={x:gazeTarget.x,y:gazeTarget.y};
        const a=Math.random()*Math.PI*2, r=Math.sqrt(Math.random())*.55;
        gazeTarget={x:Math.cos(a)*32*r,y:Math.sin(a)*31*r};
        gazeStarted=t; nextGazeAt=t+1.4+Math.random()*1.8;
      }
      const q=clamp((t-gazeStarted)/.14,0,1), e=easeOutCubic(q);
      return {x:lerp(gazeFrom.x,gazeTarget.x,e)+.5*Math.sin(t*3.1),y:lerp(gazeFrom.y,gazeTarget.y,e)+.5*Math.sin(t*2.7+.7)};
    }
    function clampGaze(x,y,restX,restY) {
      const xx=restX+x, yy=restY+y, v=Math.sqrt((xx*xx)/(32*32)+(yy*yy)/(31*31));
      if(v>1){const scale=1/v; return {x:xx*scale-restX,y:yy*scale-restY};}
      return {x,y};
    }
    function headTiltAt(t) {
      const phase=t%7.2;
      if(phase<.9) return 7*easeInOutSine(phase/.9);
      if(phase<2.3) return 7;
      if(phase<3.2) return 7*(1-easeInOutSine((phase-2.3)/.9));
      if(phase<4.1) return -7*easeInOutSine((phase-3.2)/.9);
      if(phase<5.5) return -7;
      if(phase<6.4) return -7*(1-easeInOutSine((phase-5.5)/.9));
      return 0;
    }
    function periodicBlink(t) {
      const cycle=Math.floor(t/1.6), phase=t%1.6;
      const slow=cycle%2===1, close=slow?.16:.09, hold=slow?.12:.06, open=slow?.22:.14;
      return blinkValue(phase,0,[close,hold,open]);
    }
  
    const CLIPS = {
      hopIn:{duration:1.5,tracks:{bounceY:[[0,360],[.55,-26],[.8,0],[.95,4],[1.1,0]],stretch:[[0,.03],[.5,.03],[.8,-.045],[1,0]],wingLRot:[[0,10],[.55,26],[.8,-3],[1.1,0]],wingRRot:[[0,-8],[.55,-20],[.8,3],[1.1,0]],blink:[[0,1],[.8,1],[1,0]],headRot:[[.8,0],[1.1,6],[1.5,4]]}},
      wave:{duration:1.8,tracks:{wingLRot:[[0,0],[.25,30],[.45,14],[.65,30],[.85,14],[1.05,30],[1.3,8],[1.8,0]],headRot:[[0,0],[.3,6],[1.4,6],[1.8,0]],headY:[[0,0],[.45,2],[.65,0],[.85,2],[1.05,0],[1.25,2],[1.45,0],[1.8,0]],tailRot:[[0,0],[.3,6],[.6,-6],[.9,6],[1.2,-6],[1.8,0]],spikeRot:[[0,0],[.3,8],[.6,-8],[.9,8],[1.2,-8],[1.8,0]]}},
      anticipate:{duration:.25,tracks:{stretch:[[0,0],[.2,-.025]],bounceY:[[0,0],[.2,4]],wingLRot:[[0,0],[.2,-4]],wingRRot:[[0,0],[.2,3]],blink:[[0,0],[.2,.2]]}},
      exitHop:{duration:.5,tracks:{bounceY:[[0,0],[.2,-18],[.5,0]],stretch:[[0,0],[.15,.02],[.5,0]],headRot:[[0,0],[.2,5],[.5,0]]}},
      curiousTilt:{duration:1.2,tracks:{headRot:[[0,0],[.5,7],[1.2,7]],crestRot:[[0,0],[.5,3],[1.2,3]],spikeRot:[[0,0],[.5,6],[1.2,6]],gazeLY:[[0,0],[.5,8],[1.2,8]],gazeRY:[[0,0],[.5,8],[1.2,8]],pupilScale:[[0,0],[.5,.05],[1.2,.05]]}},
      nod:{duration:.7,tracks:{headNod:[[0,0],[.25,1],[.7,0]],bounceY:[[0,0],[.5,0],[.6,-3],[.7,0]]}},
      shake:{duration:.6,tracks:{headRot:[[0,0],[.1,-5],[.25,5],[.4,-4],[.5,2],[.6,0]]}},
      thumbsUp:{duration:1.2,tracks:{wingLRot:[[0,0],[.2,20],[.3,24],[.5,20],[.9,20],[1.2,0]],headNod:[[0,0],[.35,.7],[.7,0],[1.2,0]],blinkR:[[0,0],[.5,0],[.58,1],[.7,1],[.82,0],[1.2,0]]}},
      point:{duration:1,tracks:{wingLRot:[[0,0],[.25,18],[.75,18],[1,0]],headRot:[[0,0],[.2,7],[.75,7],[1,0]],gazeLX:[[0,0],[.25,20],[.75,20],[1,0]],gazeRX:[[0,0],[.25,20],[.75,20],[1,0]],bounceY:[[0,0],[.3,-3],[1,0]]}},
      hopSmall:{duration:.55,tracks:{bounceY:[[0,0],[.22,-10],[.45,0],[.5,2],[.55,0]],stretch:[[0,0],[.2,.015],[.45,-.02],[.55,0]]}},
      hopBig:{duration:.9,tracks:{bounceY:[[0,0],[.35,-24],[.7,0],[.8,3],[.9,0]],stretch:[[0,0],[.3,.025],[.7,-.03],[.9,0]],headRot:[[0,0],[.35,-4],[.7,0],[.9,0]]}},
      wingsFlutter:{duration:.9,custom:(q,p)=>{const u=clamp(q/.88,0,1),w=Math.sin(Math.PI*u)*(.5-.5*Math.cos(2*Math.PI*3*u));p.wingLRot+=13*w;p.wingRRot-=10*w;}},
      celebrate:{duration:2.8,tracks:{bounceY:[[0,4],[.25,4],[.55,-46],[.75,0],[1,0],[1.2,-14],[1.42,0],[1.65,-14],[1.87,0],[2.1,-14],[2.32,0],[2.8,0]],stretch:[[0,-.03],[.25,-.03],[.55,.03],[.75,-.04],[1,0],[1.2,.015],[1.4,-.02],[1.65,.015],[1.85,-.02],[2.1,.015],[2.3,0],[2.8,0]],wingLRot:[[0,-5],[.25,-5],[.55,32],[.75,4],[1,0],[1.2,10],[1.4,-5],[1.65,10],[1.85,-5],[2.1,10],[2.3,0],[2.8,0]],wingRRot:[[0,4],[.25,4],[.55,-26],[.75,-3],[1,0],[1.2,-10],[1.4,5],[1.65,-10],[1.85,5],[2.1,-10],[2.3,0],[2.8,0]],headRot:[[0,0],[.55,-6],[.85,0],[1.2,5],[1.6,-5],[2.1,5],[2.4,0],[2.8,0]],smile:[[0,0],[.45,1],[.75,.3],[1.2,.15],[2.4,.15],[2.8,.15]],spikeRot:[[0,0],[.55,10],[.85,0],[2.8,0]],pupilScale:[[0,0],[.55,.08],[2.4,.08],[2.8,.06]],tailRot:[[0,0],[.55,8],[.85,-5],[1.2,8],[1.6,-8],[2.1,8],[2.4,0],[2.8,0]]}},
      waveBye:{duration:1.2,tracks:{wingLRot:[[0,0],[.2,30],[.45,12],[.7,30],[.95,10],[1.2,0]],headRot:[[0,5],[1.2,5]],blink:[[0,0],[.45,0],[.55,1],[.7,1],[.82,0],[1.2,0]]}}
    };
    const MOOD_BIASES={
      neutral:{},curious:{headRot:4,crestRot:2,spikeRot:4,gazeLX:0,gazeLY:6,gazeRX:0,gazeRY:6,pupilScale:.04},
      thinking:{headRot:-5,gazeLX:-12,gazeLY:-14,gazeRX:-12,gazeRY:-14,wingLRot:8},
      happy:{pupilScale:.06,smile:.15}
    };
    let activeClips=[], currentMood='neutral', moodFrom={}, moodChangedAt=0;
    let manualLook={l:{x:0,y:0},r:{x:0,y:0}}, manualLookTarget={l:{x:0,y:0},r:{x:0,y:0}}, manualLookUntil=-1, manualHead=0, manualHeadUntil=-1;
    let speechTimer=null;
    function sampleTrack(points,q){
      if(!points||!points.length)return 0;
      if(q<=points[0][0])return points[0][1];
      for(let i=1;i<points.length;i++){
        const [t1,v1]=points[i]; if(q<=t1){const [t0,v0]=points[i-1],u=easeInOutSine((q-t0)/(t1-t0||1));return lerp(v0,v1,u);}
      }
      return points[points.length-1][1];
    }
    function playClip(name,opts={}){
      const spec=CLIPS[name]; if(!spec) return false;
      const onDone=typeof opts.onDone==='function'?opts.onDone:null;
      if(reduceMotion){ if(onDone) setTimeout(onDone,120); return true; }
      activeClips=activeClips.filter(c=>c.name!==name);
      if(activeClips.length>=2) activeClips.shift();
      activeClips.push({name,spec,start:clock+Math.max(0,opts.delay||0),speed:clamp(Number(opts.speed)||1,.1,4),direction:opts.direction===-1?-1:1,extraTracks:opts.extraTracks||null,onDone});
      mode='idle'; clock=clock; setPlaying(true); return true;
    }
    function playExclusive(name,opts={}){
      const onDone=typeof opts.onDone==='function'?opts.onDone:null;
      activeClips=[];
      const started=playClip(name,{...opts,onDone:()=>{mode='idle';if(onDone)onDone();}});
      if(started)mode='transition';else mode='idle';
      return started;
    }
    function stopClipsExcept(allowed=[]){activeClips=activeClips.filter(c=>allowed.includes(c.name));}
    function setMood(name){
      if(reduceMotion){moodFrom={};currentMood='neutral';moodChangedAt=clock;return;}
      const current=MOOD_BIASES[currentMood]||{}; moodFrom={...current}; currentMood=MOOD_BIASES[name]?name:'neutral'; moodChangedAt=clock;
      if(currentMood==='curious') blinkNext=Math.min(blinkNext,clock+1.9+Math.random()*2.6);
      else if(currentMood==='thinking') blinkNext=clock+3.8+Math.random()*5.0;
    }
    function setLookAtClient(x,y){
      if(reduceMotion)return;
      const pt=svg.createSVGPoint();pt.x=x;pt.y=y;
      const local=pt.matrixTransform(svg.getScreenCTM().inverse());
      const get=(cx,cy,rx,ry,restX,restY)=>{const dx=local.x-cx,dy=local.y-cy,d=Math.hypot(dx,dy)||1,reach=26*Math.tanh(d/320);return clampGaze(reach*dx/d,reach*dy/d,restX,restY);};
      manualLookTarget.l=get(672,760.5,86,93.5,4.1,-5.8);manualLookTarget.r=get(975.5,728.5,82.5,94.5,-5.5,-3.5);manualLookUntil=clock+1.1;
    }
    function setLookAtElement(el){if(reduceMotion||!el)return;const r=el.getBoundingClientRect();setLookAtClient(r.left+r.width/2,r.top+r.height/2);const owlRect=$('owl-placement').getBoundingClientRect();manualHead=clamp(((r.left+r.width/2)-(owlRect.left+owlRect.width/2))/40,-8,8);manualHeadUntil=clock+1.0;}
    function showSpeech(text,ms=0){const bubble=$('speech-bubble');if(!bubble)return;const target=bubble.querySelector('.mascot-speech-text')||bubble;target.textContent=String(text);bubble.setAttribute('aria-label',String(text));bubble.classList.add('visible');bubble.classList.toggle('compact-bubble',$('owl-placement')?.classList.contains('place-compact'));if(speechTimer)clearTimeout(speechTimer);if(ms>0)speechTimer=setTimeout(()=>bubble.classList.remove('visible'),ms);}
  
    function updatePose(t,dt) {
      resetPose();
      const idleBlink=()=>scheduledIdleBlink(t);
      if(mode==='idle') {
        pose.breath=sin(2*Math.PI*t/(currentMood==='thinking'?4.56:3.8));
        pose.headRot=2.2*sin(2*Math.PI*t/6.4+.6);
        pose.headX=1.5*sin(2*Math.PI*t/6.4+2.2);
        pose.headY=1.2*sin(2*Math.PI*t/3.8+.5);
        pose.crestRot=1.6*sin(2*Math.PI*(t-.25)/6.4+.6);
        pose.spikeRot=2.4*sin(2*Math.PI*(t-.35)/3.1);
        pose.wingLRot=1.4*sin(2*Math.PI*t/4.4+1);
        pose.wingRRot=-1.1*sin(2*Math.PI*t/4.4+1.4);
        pose.tailRot=1.6*sin(2*Math.PI*t/4.2);
        pose.leafMid=1*sin(2*Math.PI*(t-.35)/4.2);
        pose.leafBottom=1.6*sin(2*Math.PI*(t-.7)/4.2);
        pose.footL.shiftX=.6*sin(2*Math.PI*t/6.4);
        const gaze=randomGaze(t); pose.gazeLX=gaze.x; pose.gazeLY=gaze.y; pose.gazeRX=gaze.x; pose.gazeRY=gaze.y;
        pose.blinkL=pose.blinkR=idleBlink();
      } else if(mode==='breathing') {
        pose.breath=sin(2*Math.PI*t/3.2)*1.5;
        pose.wingLRot=.8*pose.breath; pose.wingRRot=-.8*pose.breath;
      } else if(mode==='head') {
        pose.headRot=headTiltAt(t); pose.headX=.6*pose.headRot; pose.headY=.25*Math.abs(pose.headRot);
        pose.gazeLX=pose.gazeRX=pose.headRot>0?8:-8;
        pose.bodyRoll=-.12*pose.headRot;
        pose.crestRot=1.6*Math.sin(2*Math.PI*(t-.2)/6.4);
        pose.breath=.5*sin(2*Math.PI*t/3.8);
      } else if(mode==='blink') {
        pose.breath=.3*sin(2*Math.PI*t/3.8);
        pose.blinkL=pose.blinkR=periodicBlink(t);
      } else if(mode==='tracking') {
        if(pointerActive && t-lastPointerAt<2.5) {
          // Pointer values are smoothed in the event handler; use the latest target.
          pose.gazeLX=pointerGX; pose.gazeLY=pointerGY; pose.gazeRX=pointerGX; pose.gazeRY=pointerGY;
        } else {
          const gx=22*sin(2*Math.PI*t/6), gy=16*sin(2*Math.PI*t/4.3);
          pose.gazeLX=pose.gazeRX=gx; pose.gazeLY=pose.gazeRY=gy;
        }
        pose.blinkL=pose.blinkR=idleBlink();
      } else if(mode==='wings') {
        const cycle=t%2.5, u=cycle<.88?cycle/.88:-1;
        if(u>=0){const w=sin(Math.PI*u)*(.5-.5*Math.cos(2*Math.PI*3*u));pose.wingLRot=clamp(13*w,-4,16);pose.wingRRot=-10*w;pose.bounceY=-2*w;pose.headY=-.35*w;}
      } else if(mode==='tail') {
        pose.tailRot=7*sin(2*Math.PI*1.2*t);
        pose.leafTop=2.5*sin(2*Math.PI*1.2*t);
        pose.leafMid=2.5*sin(2*Math.PI*1.2*(t-.12));
        pose.leafBottom=2.5*sin(2*Math.PI*1.2*(t-.24));
        pose.bodyRoll=-.4*sin(2*Math.PI*1.2*(t-.1));
        pose.crestRot=.8*sin(2*Math.PI*1.2*(t-.12));
      } else if(mode==='bounce') {
        const u=t%1;
        if(u<.7){const s=sin(Math.PI*u/.7);pose.bounceY=-14*s;pose.stretch=.02*s;pose.wingLRot=4*s;pose.wingRRot=-3*s;}
        else {pose.bounceY=0;pose.stretch=-.025*sin(Math.PI*(u-.7)/.3);}
        const lag=(t-.06)%1; pose.headRot=.5*sin(2*Math.PI*lag);
        pose.crestRot=2*sin(2*Math.PI*(t-.12)); pose.tailRot=2*sin(2*Math.PI*(t-.15));
      } else if(mode==='walk') {
        const phi=2*Math.PI*t, s=sin(phi), abs=Math.abs(s);
        pose.bodyRoll=3.2*s; pose.bounceY=-7*abs;
        if(s>0){const p=(phi%(2*Math.PI))/Math.PI, swing=sin(Math.PI*p);pose.footL={lift:18*swing,shiftX:-4*swing,rot:5*swing};}
        else if(s<0){const p=((phi%(2*Math.PI))-Math.PI)/Math.PI, swing=sin(Math.PI*p);pose.footR={lift:18*swing,shiftX:4*swing,rot:-5*swing};}
        const impact=Math.min(phi%(Math.PI),Math.PI-(phi%Math.PI));
        if(impact<.16)pose.stretch=-.01*(1-impact/.16);
        pose.headRot=-.35*pose.bodyRoll; pose.wingLRot=-4*Math.sin(phi-.1); pose.wingRRot=4*Math.sin(phi-.1);
        pose.tailRot=3.5*Math.sin(phi-.2); pose.crestRot=1.8*Math.sin(phi-.25); pose.breath=.3*sin(2*Math.PI*t/3.8);
      }
      if(reduceMotion) { pose.breath=.12*Math.sin(2*Math.PI*t/4.2); pose.headRot=0; pose.wingLRot=0; pose.wingRRot=0; pose.tailRot=0; pose.blinkL=pose.blinkR=scheduledIdleBlink(t); }
      const moodTarget=reduceMotion?{}:(MOOD_BIASES[currentMood]||{}), mw=easeInOutSine(clamp((t-moodChangedAt)/.4,0,1));
      for(const key of new Set([...Object.keys(moodFrom),...Object.keys(moodTarget)])) pose[key]=(pose[key]||0)+lerp(moodFrom[key]||0,moodTarget[key]||0,mw);
      if(!reduceMotion&&manualLookUntil>=0){const smooth=1-Math.exp(-Math.max(0,dt)/.09);const target=t<manualLookUntil?manualLookTarget:{l:{x:0,y:0},r:{x:0,y:0}};for(const side of ['l','r']){manualLook[side].x=lerp(manualLook[side].x,target[side].x,smooth);manualLook[side].y=lerp(manualLook[side].y,target[side].y,smooth);}pose.gazeLX=manualLook.l.x;pose.gazeLY=manualLook.l.y;pose.gazeRX=manualLook.r.x;pose.gazeRY=manualLook.r.y;}
      if(!reduceMotion&&t<manualHeadUntil) pose.headRot+=manualHead;
      const finished=[];
      for(const clip of activeClips){
        const q=(t-clip.start)*clip.speed; if(q<0)continue;
        if(clip.spec.tracks){for(const [key,points] of Object.entries(clip.spec.tracks)){const v=sampleTrack(points,q)*(clip.name==='exitHop'&&key==='headRot'?clip.direction:1);if(key==='blink'){pose.blinkL=Math.max(pose.blinkL,v);pose.blinkR=Math.max(pose.blinkR,v);}else if(key==='blinkL'||key==='blinkR')pose[key]=Math.max(pose[key],v);else if(key in pose)pose[key]+=v;}}
        if(clip.extraTracks){for(const [key,points] of Object.entries(clip.extraTracks)){if(key in pose)pose[key]+=sampleTrack(points,q);}}
        if(clip.spec.custom)clip.spec.custom(q,pose);
        if(q>=clip.spec.duration)finished.push(clip);
      }
      if(finished.length){activeClips=activeClips.filter(c=>!finished.includes(c));for(const c of finished){if(c.onDone)c.onDone();}}
      // Eye-specific rest offsets are preserved while keeping the pupil inside its travel ellipse.
      const l=clampGaze(pose.gazeLX,pose.gazeLY,4.1,-5.8), r=clampGaze(pose.gazeRX,pose.gazeRY,-5.5,-3.5);
      pose.gazeLX=l.x; pose.gazeLY=l.y; pose.gazeRX=r.x; pose.gazeRY=r.y;
    }
    function rotate(a,x,y){return `rotate(${fmt(a)} ${x} ${y})`;}
    function writePose() {
      const sx=1-pose.stretch/2, sy=1+pose.stretch;
      E.bounce.setAttribute('transform',`translate(0 ${fmt(pose.bounceY)}) translate(800 1405) scale(${fmt(sx)} ${fmt(sy)}) translate(-800 -1405)`);
      E.tail.setAttribute('transform',`translate(${fmt(pose.bodyShiftX)} 0) ${rotate(pose.bodyRoll,800,1405)} ${rotate(pose.tailRot,600,1190)}`);
      E.tailTop.setAttribute('transform',rotate(pose.leafTop,600,1190));
      E.tailMid.setAttribute('transform',rotate(pose.leafMid,600,1190));
      E.tailBottom.setAttribute('transform',rotate(pose.leafBottom,600,1190));
      E.wingR.setAttribute('transform',`translate(${fmt(pose.bodyShiftX)} 0) ${rotate(pose.bodyRoll,800,1405)} ${rotate(pose.wingRRot,1030,975)}`);
      E.feetL.setAttribute('transform',`translate(${fmt(pose.footL.shiftX)} ${fmt(-pose.footL.lift)}) ${rotate(pose.footL.rot,680,1325)}`);
      E.feetR.setAttribute('transform',`translate(${fmt(pose.footR.shiftX)} ${fmt(-pose.footR.lift)}) ${rotate(pose.footR.rot,915,1318)}`);
      const breathTransform=`translate(${fmt(pose.bodyShiftX)} 0) ${rotate(pose.bodyRoll,800,1405)} translate(800 1338) scale(${fmt(1-.004*pose.breath)} ${fmt(1+.012*pose.breath)}) translate(-800 -1338)`;
      E.body.setAttribute('transform',breathTransform);
      E.wingL.setAttribute('transform',rotate(pose.wingLRot,740,985));
      E.head.setAttribute('transform',`translate(${fmt(pose.bodyShiftX)} 0) ${rotate(pose.bodyRoll,800,1405)} translate(${fmt(pose.headX)} ${fmt(pose.headY-4.6*pose.breath+9*pose.headNod)}) translate(810 955) scale(1 ${fmt(1-.015*pose.headNod)}) translate(-810 -955) ${rotate(pose.headRot,810,955)}`);
      E.crest.setAttribute('transform',rotate(pose.crestRot,740,372));
      E.spike.setAttribute('transform',rotate(pose.spikeRot,835,378));
      E.torsoFront.setAttribute('transform',breathTransform);
      E.gazeL.setAttribute('transform',`translate(${fmt(pose.gazeLX)} ${fmt(pose.gazeLY)})`);
      E.gazeR.setAttribute('transform',`translate(${fmt(pose.gazeRX)} ${fmt(pose.gazeRY)})`);
      E.pupilL.setAttribute('transform',`translate(676.1 754.7) scale(${fmt(1+pose.pupilScale)}) translate(-676.1 -754.7)`);
      E.pupilR.setAttribute('transform',`translate(969.9 725.2) scale(${fmt(1+pose.pupilScale)}) translate(-969.9 -725.2)`);
      E.highlightL.setAttribute('transform',`translate(${fmt(-.35*pose.gazeLX)} ${fmt(-.35*pose.gazeLY)})`);
      E.highlightR.setAttribute('transform',`translate(${fmt(-.35*pose.gazeRX)} ${fmt(-.35*pose.gazeRY)})`);
      updateLid('left',pose.blinkL,pose.smile); updateLid('right',pose.blinkR,pose.smile);
    }
    function updateLid(side,v,smile=0) {
      const cx=side==='left'?672:975.5, cy=side==='left'?760.5:728.5, rx=side==='left'?86:82.5, ry=side==='left'?93.5:94.5;
      const top=cy-ry-3, bottom=cy+ry+4, y=top+(bottom-top)*v, x1=cx-rx-5, x2=cx+rx+5;
      const d=`M ${fmt(x1)} ${fmt(top-8)} L ${fmt(x2)} ${fmt(top-8)} L ${fmt(x2)} ${fmt(y)} C ${fmt(cx+rx*.48)} ${fmt(y+8)} ${fmt(cx-rx*.48)} ${fmt(y+8)} ${fmt(x1)} ${fmt(y)} Z`;
      const edge=`M ${fmt(x1)} ${fmt(y)} C ${fmt(cx-rx*.48)} ${fmt(y+8)} ${fmt(cx+rx*.48)} ${fmt(y+8)} ${fmt(x2)} ${fmt(y)}`;
      const shape=side==='left'?E.lidShapeL:E.lidShapeR, line=side==='left'?E.lidEdgeL:E.lidEdgeR;
      shape.setAttribute('d',d); line.setAttribute('d',edge); line.setAttribute('opacity',String(clamp((v-.15)/.55,0,1)));
      const sy=cy+ry*(.85-.8*clamp(smile,0,1)), sx1=cx-rx-5, sx2=cx+rx+5;
      const smileD=`M ${fmt(sx1)} ${fmt(bottom+8)} L ${fmt(sx2)} ${fmt(bottom+8)} L ${fmt(sx2)} ${fmt(sy)} C ${fmt(cx+rx*.55)} ${fmt(sy-10)} ${fmt(cx-rx*.55)} ${fmt(sy-10)} ${fmt(sx1)} ${fmt(sy)} Z`;
      const smileEdge=`M ${fmt(sx1)} ${fmt(sy)} C ${fmt(cx-rx*.55)} ${fmt(sy-10)} ${fmt(cx+rx*.55)} ${fmt(sy-10)} ${fmt(sx2)} ${fmt(sy)}`;
      const smileShape=side==='left'?E.smileShapeL:E.smileShapeR, smileLine=side==='left'?E.smileEdgeL:E.smileEdgeR;
      smileShape.setAttribute('d',smileD); smileShape.setAttribute('opacity',String(clamp(smile,0,1)));
      smileLine.setAttribute('d',smileEdge); smileLine.setAttribute('opacity',String(clamp(smile,0,1)));
    }
    function frame(now) {
      let dt=0;
      if(!document.hidden) {
        dt=lastFrame?Math.min((now-lastFrame)/1000,.05):0; lastFrame=now;
        if(playing) clock+=dt*speed;
        if(playing) updatePose(clock,dt);
        if(playing) writePose();
      }
      if(typeof window.__confettiTick==='function') window.__confettiTick(dt,now);
      raf=requestAnimationFrame(frame);
    }
    function setPlaying(value){playing=value;lastFrame=0;}
    function resetAll(){clock=0;resetPose();playing=false;setPlaying(false);blinkStart=-Infinity;blinkNext=2.4+Math.random()*3.2;blinkDouble=false;gazeTarget={x:0,y:0};gazeFrom={x:0,y:0};nextGazeAt=1.5;pointerActive=false;
      for(const el of svg.querySelectorAll(`#${idPrefix}owl [transform]`))el.removeAttribute('transform');
      updateLid('left',0);updateLid('right',0);
    }
    const onPointerMove=(e)=>setLookAtClient(e.clientX,e.clientY);
    const onPointerLeave=()=>{manualLookUntil=clock+.35;manualLookTarget={l:{x:0,y:0},r:{x:0,y:0}};};
    stage.addEventListener('pointermove',onPointerMove,{passive:true});
    stage.addEventListener('pointerleave',onPointerLeave);
    const onVisibilityChange=()=>{if(document.hidden){cancelAnimationFrame(raf);lastFrame=0;}else{lastFrame=0;raf=requestAnimationFrame(frame);}};
    document.addEventListener('visibilitychange',onVisibilityChange);
  
    const api = {
      play:(name,opts)=>playClip(name,opts), playExclusive, stopClips:stopClipsExcept,
      setMood, setPlacement:(name)=>{const el=$('owl-placement');if(!el)return;el.classList.remove('place-welcome','place-compact','place-celebrate');el.classList.add('place-'+(name==='compact'?'compact':name==='celebrate'?'celebrate':'welcome'));const b=$('speech-bubble');if(b)b.classList.toggle('compact-bubble',name==='compact');},
      lookAt:setLookAtClient, lookAtElement:setLookAtElement, say:showSpeech,
      reset:()=>{activeClips=[];setMood('neutral');manualLookUntil=-1;manualLookTarget={l:{x:0,y:0},r:{x:0,y:0}};manualHeadUntil=-1;resetAll();mode='idle';setPlaying(false);},
      setMode:(name)=>{mode=name;clock=0;activeClips=[];if(!reduceMotion)setPlaying(true);},
      setPlaying, reducedMotion:reduceMotion, getMode:()=>mode, getClock:()=>clock
    };
  
    // Establish a clean neutral pose before starting the mascot's idle animation.
    resetAll();
    setPlaying(true);
    raf=requestAnimationFrame(frame);
    return {
      ...api,
      destroy() {
        setPlaying(false);
        cancelAnimationFrame(raf);
        if (speechTimer) clearTimeout(speechTimer);
        stage.removeEventListener('pointermove', onPointerMove);
        stage.removeEventListener('pointerleave', onPointerLeave);
        document.removeEventListener('visibilitychange', onVisibilityChange);
      }
    };
  }

  window.nalarCreateMascotRig = (root, owl, idPrefix = '') => {
    const rig = createOwlMascotRig(root, owl, idPrefix);
    if (!rig) throw new Error('Nala animation rig could not be initialized.');
    return rig;
  };

  const heroScene = document.getElementById('owlScene');
  const heroOwl = document.getElementById('nalaOwl');
  if (heroScene && heroOwl) initializeMascot(heroScene, heroOwl);
  window.nalarInitializeMascot = initializeMascot;

  const aboutHost = document.querySelector('.about-image');
  if (heroOwl && aboutHost) {
    const idPrefix = 'about-';
    const aboutOwl = heroOwl.cloneNode(true);
    const elements = [aboutOwl, ...aboutOwl.querySelectorAll('*')];
    const ids = new Map();
    elements.forEach((element) => {
      const id = element.getAttribute('id');
      if (!id) return;
      ids.set(id, `${idPrefix}${id}`);
      element.setAttribute('id', `${idPrefix}${id}`);
    });
    elements.forEach((element) => {
      Array.from(element.attributes).forEach((attribute) => {
        let value = attribute.value.replace(/url\(#([^)]+)\)/g, (_, id) => `url(#${ids.get(id) || id})`);
        if (attribute.name === 'href' || attribute.name === 'xlink:href') {
          value = value.replace(/^#(.+)$/, (_, id) => `#${ids.get(id) || id}`);
        }
        if (value !== attribute.value) element.setAttribute(attribute.name, value);
      });
    });
    aboutOwl.setAttribute('aria-label', 'Nala, maskot burung hantu NALAR');
    aboutHost.replaceChildren(aboutOwl);
    initializeMascot(aboutHost, aboutOwl, idPrefix);
  }

  const year = document.getElementById('currentYear');
  if (year) year.textContent = String(new Date().getFullYear());
})();

