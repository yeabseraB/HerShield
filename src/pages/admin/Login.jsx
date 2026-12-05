import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogIn, ShieldCheck } from 'lucide-react';
import Logo from '../../components/common/Logo';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import LanguageSelector from '../../components/common/LanguageSelector';

export default function Login() {
  const { login } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const submit = (e) => {
    e.preventDefault();
    // Demo auth: any credentials sign in as administrator.
    if (!email.trim() || !password) {
      setError(t('login.errRequired'));
      return;
    }
    login(email.trim());
    navigate('/admin');
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-cream px-4 py-10">
      <div className="absolute right-4 top-4">
        <LanguageSelector />
      </div>
      <div className="card w-full max-w-md p-8">
        <div className="text-center">
          <Logo />
          <h1 className="mt-6 font-serif text-2xl font-semibold text-charcoal">{t('admin.login.title')}</h1>
          <p className="mt-2 text-sm text-ink/60">{t('admin.login.subtitle')}</p>
        </div>

        <form onSubmit={submit} className="mt-8 space-y-4">
          <div>
            <label htmlFor="email" className="label">{t('admin.login.email')}</label>
            <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="input" autoComplete="username" required />
          </div>
          <div>
            <label htmlFor="password" className="label">{t('admin.login.password')}</label>
            <input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="input" autoComplete="current-password" required />
          </div>
          {error && <p className="text-xs font-semibold text-burnt">{error}</p>}
          <button type="submit" className="btn-primary w-full">
            <LogIn size={16} aria-hidden="true" /> {t('admin.login.button')}
          </button>
        </form>

        <div className="mt-6 flex items-start gap-2 rounded-xl bg-ivory/70 p-3 text-[11px] leading-relaxed text-ink/60">
          <ShieldCheck size={14} className="mt-0.5 shrink-0 text-copper" aria-hidden="true" />
          {t('admin.login.demo')}
        </div>
      </div>
    </div>
  );
}
