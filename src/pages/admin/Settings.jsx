import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import StatusBadge from '../../components/common/StatusBadge';
import LanguageSelector from '../../components/common/LanguageSelector';
import { roleLabel } from '../../utils/roleLabel';
import { isMockMode } from '../../services/api';

export default function Settings() {
  const { user } = useAuth();
  const { t, lang, setLang, languages } = useLanguage();
  const [saved, setSaved] = useState(false);
  const [prefs, setPrefs] = useState({ notifications: true, analytics: false });

  const save = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="max-w-2xl space-y-6">
      <div className="card p-6">
        <h2 className="font-serif text-lg font-semibold text-charcoal">{t('set.profile')}</h2>
        <dl className="mt-4 space-y-3 text-sm">
          <div className="flex justify-between border-b border-line/60 pb-2"><dt className="text-ink/60">{t('usr.name')}</dt><dd className="font-semibold text-charcoal">{user?.name}</dd></div>
          <div className="flex justify-between border-b border-line/60 pb-2"><dt className="text-ink/60">{t('usr.email')}</dt><dd className="font-semibold text-charcoal">{user?.email}</dd></div>
          <div className="flex justify-between"><dt className="text-ink/60">{t('usr.role')}</dt><dd className="font-semibold text-charcoal">{roleLabel(user?.role, t)}</dd></div>
        </dl>
      </div>

      <div className="card p-6">
        <h2 className="font-serif text-lg font-semibold text-charcoal">{t('common.language')}</h2>
        <div className="mt-4 flex items-center gap-4">
          <LanguageSelector />
          <span className="text-xs text-ink/50">{t('set.currentLang')}: {languages.find((l) => l.code === lang)?.native}</span>
        </div>
        <p className="mt-3 text-xs text-ink/50">{t('set.langNote')}</p>
      </div>

      <div className="card p-6">
        <h2 className="font-serif text-lg font-semibold text-charcoal">{t('set.prefs')}</h2>
        <div className="mt-4 space-y-3">
          {[
            ['notifications', t('set.notif')],
            ['analytics', t('set.analytics')],
          ].map(([key, label]) => (
            <label key={key} className="flex cursor-pointer items-center justify-between rounded-xl border border-line bg-soft px-4 py-3">
              <span className="text-sm font-semibold text-charcoal">{label}</span>
              <input
                type="checkbox"
                checked={prefs[key]}
                onChange={(e) => setPrefs({ ...prefs, [key]: e.target.checked })}
                className="h-4 w-4 accent-[#D65A24]"
              />
            </label>
          ))}
        </div>
        <button type="button" onClick={save} className="btn-primary mt-5 !px-5 !py-2.5 text-xs">
          {saved ? t('set.saved') : t('common.save')}
        </button>
      </div>

      <div className="card border-l-4 !border-l-copper p-6">
        <div className="flex items-center gap-3">
          <h2 className="font-serif text-lg font-semibold text-charcoal">{t('set.backend')}</h2>
          <StatusBadge status={isMockMode() ? 'demo' : 'verified'} label={isMockMode() ? t('set.mockMode') : t('set.apiMode')} />
        </div>
        <p className="mt-3 text-sm leading-relaxed text-ink/65">
          {t('set.backendNote')}{' '}<code className="rounded bg-ivory px-1.5 py-0.5 text-xs">VITE_USE_MOCK=false</code>{' '}{t('set.backendNote2')}{' '}<code className="rounded bg-ivory px-1.5 py-0.5 text-xs">VITE_API_BASE_URL</code>{' '}{t('set.backendNote3')}
        </p>
      </div>
    </div>
  );
}
