import AuthPage from '../pages/AuthPage';
import OnboardingPage from '../pages/OnboardingPage';

export default function AuthContainer() {
  return (
    <div id="authView" hidden>
      <AuthPage />
      <OnboardingPage />
    </div>
  );
}
