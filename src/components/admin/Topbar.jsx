import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Search, Bell, Menu, User } from 'lucide-react';
import LanguageSelector from '../common/LanguageSelector';
import { useLanguage } from '../../context/LanguageContext';

const TITLES = {
  '/admin': 'admin.overview',
  '/admin/reports': 'admin.requests',
  '/admin/providers': 'admin.providers',
  '/admin/referrals': 'admin.referrals',
  '/admin/analytics': 'admin.analytics',
  '/admin/users': 'admin.users',
  '/admin/settings': 'admin.settings',
};

export default function Topbar({ onMenu }) {
  const { t } = useLanguage();
  const location = useLocation();
  const titleKey = TITLES[location.pathname] || 'admin.overview';
  const [q, setQ] = useState('');

  return (
    <header className="sticky top-0 z-30 flex items-center gap-3 border-b border-line bg-cream/90 px-4 py-3 backdrop-blur-md sm:px-6">
      <button type="button" onClick={onMenu} aria-label="Menu" className="rounded-lg p-2 text-ink/60 hover:bg-ivory lg:hidden">
        <Menu size={20} />
      </button>
      <h1 className="font-serif text-lg font-semibold text-charcoal sm:text-xl">{t(titleKey)}</h1>

      <div className="ml-auto flex items-center gap-2">
        <div className="relative hidden md:block">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink/40" aria-hidden="true" />
          <label htmlFor="admin-search" className="sr-only">{t('admin.search')}</label>
          <input
            id="admin-search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={t('admin.search')}
            className="input !w-52 !py-1.5 !pl-9 !text-xs"
          />
        </div>
        <button type="button" aria-label={t('admin.notifications')} className="relative rounded-lg p-2 text-ink/60 hover:bg-ivory">
          <Bell size={18} />
          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-terracotta" aria-hidden="true" />
        </button>
        <LanguageSelector />
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-charcoal text-soft" aria-hidden="true">
          <User size={16} />
        </span>
      </div>
    </header>
  );
}
