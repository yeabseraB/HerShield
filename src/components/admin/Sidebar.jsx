import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard, FileText, Building2, GitBranch, BarChart3, Users, Settings, LogOut,
} from 'lucide-react';
import Logo from '../common/Logo';
import { useAuth, ROLES } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { roleLabel } from '../../utils/roleLabel';

const NAV = [
  { to: '/admin', labelKey: 'admin.overview', icon: LayoutDashboard, end: true },
  { to: '/admin/reports', labelKey: 'admin.requests', icon: FileText },
  { to: '/admin/providers', labelKey: 'admin.providers', icon: Building2 },
  { to: '/admin/referrals', labelKey: 'admin.referrals', icon: GitBranch },
  { to: '/admin/analytics', labelKey: 'admin.analytics', icon: BarChart3 },
  { to: '/admin/users', labelKey: 'admin.users', icon: Users, roles: [ROLES.ADMIN] },
  { to: '/admin/settings', labelKey: 'admin.settings', icon: Settings },
];

export default function Sidebar({ open, onClose }) {
  const { user, logout, hasRole } = useAuth();
  const { t } = useLanguage();

  return (
    <>
      {open && <div className="fixed inset-0 z-40 bg-charcoal/50 lg:hidden" onClick={onClose} aria-hidden="true" />}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col bg-charcoal text-soft transition-transform duration-300 lg:translate-x-0 ${open ? 'translate-x-0' : '-translate-x-full'}`}
        aria-label="Admin navigation"
      >
        <div className="border-b border-soft/10 px-5 py-5">
          <Logo dark compact={false} />
          <p className="mt-2 text-[10px] font-bold uppercase tracking-[0.25em] text-sand">{t('admin.staffPortal')}</p>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4">
          <ul className="space-y-1">
            {NAV.filter((item) => !item.roles || hasRole(...item.roles)).map(({ to, labelKey, icon: Icon, end }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  end={end}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                      isActive ? 'bg-terracotta text-soft' : 'text-soft/70 hover:bg-soft/10 hover:text-soft'
                    }`
                  }
                >
                  <Icon size={17} aria-hidden="true" />
                  {t(labelKey)}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="border-t border-soft/10 p-4">
          <div className="mb-3 px-1">
            <p className="truncate text-sm font-bold">{user?.name}</p>
            <p className="truncate text-xs text-soft/60">{roleLabel(user?.role, t)}</p>
          </div>
          <button
            type="button"
            onClick={logout}
            className="flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-soft/70 transition-colors hover:bg-soft/10 hover:text-soft"
          >
            <LogOut size={17} aria-hidden="true" />
            {t('admin.logout')}
          </button>
        </div>
      </aside>
    </>
  );
}
