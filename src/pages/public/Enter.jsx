import { useState } from 'react';
import { Navigate, useNavigate, useSearchParams, Link } from 'react-router-dom';
import { ShieldCheck, KeyRound } from 'lucide-react';
import { verifyPin, hasAccount, hasSession, startSession } from '../../utils/pinAuth';
import { useLanguage } from '../../context/LanguageContext';

// Discreet PIN entry. Looks like a generic device unlock.
export default function Enter() {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const next = params.get('next') || '/';

  if (hasSession()) {
    return <Navigate to={next} replace />;
  }

  const submit = async (e) => {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    setError('');
    const ok = await verifyPin(pin);
    setBusy(false);
    if (ok) {
      startSession();
      navigate(next, { replace: true });
    } else {
      setError(t('enter.errWrong'));
      setPin('');
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-cream px-4">
      <div className="card w-full max-w-sm p-8">
        <div className="text-center">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-ivory text-burnt">
            <ShieldCheck size={26} aria-hidden="true" />
          </span>
          <h1 className="mt-5 font-serif text-2xl font-semibold text-charcoal">{t('enter.title')}</h1>
          <p className="mt-2 text-sm text-ink/60">{t('enter.subtitle')}</p>
        </div>

        <form onSubmit={submit} className="mt-8 space-y-4">
          <div>
            <label htmlFor="pin" className="sr-only">{t('enter.pinLabel')}</label>
            <input
              id="pin"
              type="password"
              inputMode="numeric"
              autoComplete="off"
              maxLength={8}
              value={pin}
              onChange={(e) => setPin(e.target.value.replace(/\D/g, ''))}
              placeholder="••••"
              className="input text-center !text-2xl !tracking-[0.5em]"
              autoFocus
            />
          </div>
          {error && <p className="text-center text-xs font-semibold text-burnt">{error}</p>}
          <button type="submit" disabled={busy || pin.length < 4} className="btn-primary w-full">
            <KeyRound size={16} aria-hidden="true" /> {t('enter.continue')}
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-ink/55">
          {hasAccount() ? (
            <Link to="/calendar" className="hover:text-charcoal">← {t('enter.back')}</Link>
          ) : (
            <>
              {t('enter.newHere')} <Link to="/register" className="font-semibold text-terracotta hover:text-burnt">{t('enter.createCode')}</Link>
            </>
          )}
        </p>
      </div>
    </div>
  );
}
