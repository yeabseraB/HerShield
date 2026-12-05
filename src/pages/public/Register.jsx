import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { KeyRound, ShieldCheck } from 'lucide-react';
import { registerPin, hasAccount, isValidPin } from '../../utils/pinAuth';
import { useLanguage } from '../../context/LanguageContext';

// Registration: create a private access PIN. No personal data collected.
export default function Register() {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [pin, setPin] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  if (hasAccount()) {
    // Account already exists on this device — send to login instead.
    return <NavigateToEnter />;
  }

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    if (!isValidPin(pin)) {
      setError(t('reg.errPin'));
      return;
    }
    if (pin !== confirm) {
      setError(t('reg.errMatch'));
      return;
    }
    setBusy(true);
    await registerPin(pin);
    navigate('/', { replace: true });
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-cream px-4">
      <div className="card w-full max-w-sm p-8">
        <div className="text-center">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-ivory text-burnt">
            <ShieldCheck size={26} aria-hidden="true" />
          </span>
          <h1 className="mt-5 font-serif text-2xl font-semibold text-charcoal">{t('reg.title')}</h1>
          <p className="mt-2 text-sm leading-relaxed text-ink/60">
            {t('reg.subtitle')}
          </p>
        </div>

        <form onSubmit={submit} className="mt-8 space-y-4">
          <div>
            <label htmlFor="pin" className="label">{t('reg.pinLabel')}</label>
            <input
              id="pin"
              type="password"
              inputMode="numeric"
              autoComplete="new-password"
              maxLength={8}
              value={pin}
              onChange={(e) => setPin(e.target.value.replace(/\D/g, ''))}
              className="input text-center !text-xl !tracking-[0.4em]"
              required
            />
          </div>
          <div>
            <label htmlFor="confirm" className="label">{t('reg.confirmLabel')}</label>
            <input
              id="confirm"
              type="password"
              inputMode="numeric"
              autoComplete="new-password"
              maxLength={8}
              value={confirm}
              onChange={(e) => setConfirm(e.target.value.replace(/\D/g, ''))}
              className="input text-center !text-xl !tracking-[0.4em]"
              required
            />
          </div>
          {error && <p className="text-xs font-semibold text-burnt">{error}</p>}
          <button type="submit" disabled={busy || pin.length < 4 || confirm.length < 4} className="btn-primary w-full">
            <KeyRound size={16} aria-hidden="true" /> {t('reg.submit')}
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-ink/55">
          {t('reg.haveCode')} <Link to="/enter" className="font-semibold text-terracotta hover:text-burnt">{t('reg.signIn')}</Link>
        </p>
      </div>
    </div>
  );
}

function NavigateToEnter() {
  const { t } = useLanguage();
  return (
    <div className="flex min-h-screen items-center justify-center bg-cream px-4">
      <div className="card max-w-sm p-8 text-center">
        <p className="text-sm text-ink/70">{t('reg.exists')}</p>
        <Link to="/enter" className="btn-primary mt-5 inline-flex">{t('reg.signIn')}</Link>
      </div>
    </div>
  );
}
