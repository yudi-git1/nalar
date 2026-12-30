import { useEffect, useRef, useState } from 'react';
import { getNalarPageTitle } from '../../config/brand';
import { useNalarData } from '../../data/useNalarData';
import { t, type TranslationKey } from '../../i18n';

type AuthView = 'login' | 'register' | 'forgot';

export default function AuthPage() {
  const [type, setType] = useState<AuthView>('login');
  const [message, setMessage] = useState<TranslationKey | ''>('');
  const [busy, setBusy] = useState(false);
  const [passwordVisible, setPasswordVisible] = useState(false);
  const { settings: { language: locale } } = useNalarData();
  const mascotStageRef = useRef<HTMLDivElement>(null);
  const mascotRigRef = useRef<NalarMascotRig | null>(null);

  useEffect(() => {
    function handleAuthRender(event: Event) {
      if (!(event instanceof CustomEvent)) return;
      const nextType = event.detail?.type;
      if (nextType === 'login' || nextType === 'register' || nextType === 'forgot') {
        setType(nextType);
        setMessage('');
        setBusy(false);
        setPasswordVisible(false);

        if (!mascotRigRef.current && window.nalarCreateMascotRig && mascotStageRef.current) {
          const source = document.getElementById('nalaOwl');
          if (!(source instanceof SVGSVGElement)) {
            throw new Error('SVG maskot Nala tidak tersedia untuk halaman login.');
          }

          const prefix = 'auth-';
          const owl = source.cloneNode(true) as SVGSVGElement;
          const elements: SVGElement[] = [owl, ...Array.from(owl.querySelectorAll<SVGElement>('*'))];
          const ids = new Map<string, string>();
          elements.forEach((element) => {
            const id = element.getAttribute('id');
            if (!id) return;
            ids.set(id, prefix + id);
            element.setAttribute('id', prefix + id);
          });
          elements.forEach((element) => {
            Array.from(element.attributes).forEach((attribute) => {
              let value = attribute.value.replace(/url\(#([^)]+)\)/g, (_match, id: string) => `url(#${ids.get(id) || id})`);
              if (attribute.name === 'href' || attribute.name === 'xlink:href') {
                value = value.replace(/^#(.+)$/, (_match, id: string) => `#${ids.get(id) || id}`);
              } else if (attribute.name === 'aria-labelledby' || attribute.name === 'aria-describedby') {
                value = value.split(/\s+/).map((id) => ids.get(id) || id).join(' ');
              }
              if (value !== attribute.value) element.setAttribute(attribute.name, value);
            });
          });

          for (const side of ['left', 'right']) {
            const lid = owl.querySelector<SVGGElement>(`#${prefix}lid-${side}`);
            if (!lid) throw new Error(`Lapisan mata maskot Nala tidak lengkap: ${side}.`);
            if (owl.querySelector(`#${prefix}smile-shape-${side}`)) continue;
            const shape = document.createElementNS('http://www.w3.org/2000/svg', 'path');
            shape.setAttribute('id', `${prefix}smile-shape-${side}`);
            shape.setAttribute('fill', 'var(--white)');
            const edge = document.createElementNS('http://www.w3.org/2000/svg', 'path');
            edge.setAttribute('id', `${prefix}smile-edge-${side}`);
            edge.setAttribute('fill', 'none');
            edge.setAttribute('stroke', 'var(--navy)');
            edge.setAttribute('stroke-width', '5');
            edge.setAttribute('stroke-linecap', 'round');
            edge.setAttribute('opacity', '0');
            lid.append(shape, edge);
          }

          owl.classList.remove('nala-owl-svg');
          owl.classList.add('nalar-auth-owl');
          owl.setAttribute('id', prefix + 'owl-svg');
          owl.setAttribute('aria-label', window.nalarI18n.t('auth.mascotAlt', window.nalarData.getSnapshot().settings.language));
          const placement = mascotStageRef.current.querySelector<HTMLElement>('.nalar-auth-owl-placement');
          if (!placement) throw new Error('Tempat maskot halaman login tidak tersedia.');
          placement.appendChild(owl);
          mascotRigRef.current = window.nalarCreateMascotRig(mascotStageRef.current, owl, prefix);
        }
      }
    }
    window.addEventListener('nalar:auth-render', handleAuthRender);
    return () => {
      window.removeEventListener('nalar:auth-render', handleAuthRender);
      mascotRigRef.current?.setPlaying(false);
    };
  }, []);

  useEffect(() => {
    const owl = mascotStageRef.current?.querySelector<SVGSVGElement>('.nalar-auth-owl');
    owl?.setAttribute('aria-label', t('auth.mascotAlt', locale));
  }, [locale]);

  useEffect(() => {
    const authView = document.getElementById('authView');
    const authScreen = document.getElementById('authScreenView');
    if (!authView || authView.hidden || !authScreen || authScreen.hidden) return;
    const titleKey = type === 'register' ? 'auth.title.register' : type === 'forgot' ? 'auth.title.forgot' : 'auth.title.login';
    document.title = getNalarPageTitle(t(titleKey, locale));
  }, [locale, type]);

  const login = type === 'login';
  const register = type === 'register';
  const forgot = type === 'forgot';

  function handleSubmit() {
    if (forgot) {
      setMessage('auth.forgotUnavailable');
    }
  }

  return (
    <main className="nalar-auth-screen" id="authScreenView">
      <header className="nalar-auth-top">
        <a aria-label={t('auth.homeLabel', locale)} className="nalar-auth-brand" href="#top" data-auth-home>
          <svg aria-hidden="true" viewBox="0 0 466 371"><use href="#nl-owl" /></svg>
          <span>NALAR</span>
        </a>
      </header>

      <div className="nalar-auth-layout">
        <section className="nalar-auth-hero" aria-label={t('auth.heroLabel', locale)}>
          <div className="nalar-auth-mascot" aria-hidden="true" ref={mascotStageRef}>
            <div className="nalar-auth-owl-placement" />
          </div>
        </section>

        <section className="nalar-auth-card" aria-labelledby="auth-card-title">
          {login && (
            <>
              <h1 id="auth-card-title">{t('auth.form.loginTitle', locale)}</h1>
              <p className="nalar-auth-subtitle">{t('auth.form.loginDescription', locale)}</p>
            </>
          )}
          {register && (
            <>
              <h1 id="auth-card-title">{t('auth.form.registerTitle', locale)}</h1>
              <p className="nalar-auth-subtitle">{t('auth.form.registerDescription', locale)}</p>
            </>
          )}
          {forgot && (
            <>
              <h1 id="auth-card-title">{t('auth.form.forgotTitle', locale)}</h1>
              <p className="nalar-auth-subtitle">{t('auth.form.forgotDescription', locale)}</p>
            </>
          )}

          <form
            className="nalar-auth-form"
            data-form={type}
            id="authForm"
            aria-label={t(login ? 'auth.formLabel.login' : register ? 'auth.formLabel.register' : 'auth.formLabel.forgot', locale)}
            noValidate
            onSubmit={(event) => {
              event.preventDefault();
              handleSubmit();
            }}
          >
            {register && (
              <label>
                {t('auth.fullName', locale)}
                <input aria-label={t('auth.fullName', locale)} autoComplete="name" name="name" placeholder={t('auth.fullName', locale)} type="text" />
              </label>
            )}
            {!forgot && (
              <label>
                {t('auth.email', locale)}
                <input aria-label={t('auth.email', locale)} autoComplete="username" name="identity" placeholder={t('auth.emailPlaceholder', locale)} type="email" />
              </label>
            )}
            {!forgot && (
              <label>
                {t('auth.password', locale)}
                <div className="nalar-auth-password">
                  <input
                    aria-label={t('auth.password', locale)}
                    autoComplete={register ? 'new-password' : 'current-password'}
                    name="password"
                    placeholder={register ? t('auth.passwordMinimum', locale) : t('auth.passwordPlaceholder', locale)}
                    type={passwordVisible ? 'text' : 'password'}
                  />
                  <button
                    aria-label={t(passwordVisible ? 'auth.passwordHideAria' : 'auth.passwordShowAria', locale)}
                    className="nalar-auth-eye"
                    onClick={(event) => {
                      event.preventDefault();
                      setPasswordVisible((visible) => !visible);
                    }}
                    type="button"
                  >
                    {t(passwordVisible ? 'auth.passwordHide' : 'auth.passwordShow', locale)}
                  </button>
                </div>
              </label>
            )}
            {forgot && (
              <label>
                {t('auth.email', locale)}
                <input aria-label={t('auth.recoveryEmail', locale)} autoComplete="email" name="identity" placeholder={t('auth.emailPlaceholder', locale)} type="email" />
              </label>
            )}
            {register && (
              <label className="nalar-auth-agreement">
                <input name="terms" type="checkbox" />
                <span>{t('auth.termsPrefix', locale)} <a href="#/legal/terms">{t('auth.termsLink', locale)}</a> {t('auth.termsJoin', locale)} <a href="#/legal/privacy">{t('auth.privacyLink', locale)}</a>{t('auth.termsSuffix', locale)}</span>
              </label>
            )}
            {login && (
              <div className="nalar-auth-row">
                <label className="nalar-auth-remember"><input name="ingat" type="checkbox" /> {t('auth.rememberMe', locale)}</label>
                <a href="#/forgot">{t('auth.forgotLink', locale)}</a>
              </div>
            )}

            {message && <p className="nalar-auth-message" role="status">{t(message, locale)}</p>}

            {forgot ? (
              <button className="nalar-auth-primary" disabled={busy} type="submit">{t('auth.resetButton', locale)}</button>
            ) : (
              <button className="nalar-auth-primary" disabled={busy} type="submit">{t(register ? 'auth.submitRegister' : 'auth.submitLogin', locale)}</button>
            )}
          </form>

          {!forgot && (
            <>
              <div className="nalar-auth-divider"><span>{t('auth.divider', locale)}</span></div>
              <div className="nalar-auth-social">
                <button type="button" onClick={() => setMessage('')}>
                  <svg aria-hidden="true" viewBox="0 0 48 48">
                    <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
                    <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
                    <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
                    <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
                  </svg>
                  {t('auth.continueGoogle', locale)}
                </button>
                <button type="button" onClick={() => setMessage('')}>
                  <svg aria-hidden="true" viewBox="0 0 24 24"><path fill="#1877F2" d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" /></svg>
                  {t('auth.continueFacebook', locale)}
                </button>
              </div>
            </>
          )}

          {login && <p className="nalar-auth-footer">{t('auth.noAccount', locale)} <a href="#/register">{t('auth.registerLink', locale)}</a></p>}
          {register && <p className="nalar-auth-footer">{t('auth.haveAccount', locale)} <a href="#/login">{t('auth.loginLink', locale)}</a></p>}
          {forgot && <p className="nalar-auth-footer"><a href="#/login">{t('auth.backToLogin', locale)}</a></p>}
        </section>
      </div>
    </main>
  );
}
