import AuthPage from './AuthPage';
import OnboardingPage from '../onboarding/OnboardingPage';

export default function AuthContainer() {
  return (
    <div id="authView" hidden>
      <AuthPage />
      <OnboardingPage />
    </div>
  );
}
