import { useState } from 'react';
import { mockUsers } from '../../data/mockReports';
import { ROLES } from '../../context/AuthContext';
import StatusBadge from '../../components/common/StatusBadge';
import { useLanguage } from '../../context/LanguageContext';
import { roleLabel } from '../../utils/roleLabel';

const ROLE_COLORS = {
  [ROLES.ADMIN]: 'bg-terracotta/15 text-burnt border-terracotta/40',
  [ROLES.COORDINATOR]: 'bg-copper/15 text-burnt border-copper/40',
  [ROLES.PROVIDER]: 'bg-ribbon/10 text-ribbon border-ribbon/30',
};

export default function Users() {
  const { t } = useLanguage();
  const [users, setUsers] = useState(mockUsers);

  const toggleActive = (id) =>
    setUsers((us) => us.map((u) => (u.id === id ? { ...u, active: !u.active } : u)));

  return (
    <div className="space-y-5">
      <p className="text-sm text-ink/60">{t('admin.users.subtitle')}</p>
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-sm">
            <thead className="border-b border-line bg-ivory/50">
              <tr>
                <th className="px-4 py-3 text-left text-[11px] font-bold uppercase tracking-wider text-ink/50">{t('usr.name')}</th>
                <th className="px-4 py-3 text-left text-[11px] font-bold uppercase tracking-wider text-ink/50">{t('usr.email')}</th>
                <th className="px-4 py-3 text-left text-[11px] font-bold uppercase tracking-wider text-ink/50">{t('admin.users.role')}</th>
                <th className="px-4 py-3 text-left text-[11px] font-bold uppercase tracking-wider text-ink/50">{t('admin.users.org')}</th>
                <th className="px-4 py-3 text-left text-[11px] font-bold uppercase tracking-wider text-ink/50">{t('admin.users.active')}</th>
                <th className="px-4 py-3 text-right text-[11px] font-bold uppercase tracking-wider text-ink/50">{t('common.actions')}</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id} className="border-b border-line/50 hover:bg-ivory/40">
                  <td className="px-4 py-3 font-semibold text-charcoal">{u.name}</td>
                  <td className="px-4 py-3 text-ink/70">{u.email}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${ROLE_COLORS[u.role] || ''}`}>{roleLabel(u.role, t)}</span>
                  </td>
                  <td className="px-4 py-3 text-ink/70">{u.org}</td>
                  <td className="px-4 py-3"><StatusBadge status={u.active ? 'active' : 'inactive'} label={u.active ? t('admin.users.active') : t('admin.users.inactive')} /></td>
                  <td className="px-4 py-3 text-right">
                    <button
                      type="button"
                      onClick={() => toggleActive(u.id)}
                      className="rounded-lg px-3 py-1.5 text-xs font-semibold text-ink/60 hover:bg-ivory"
                    >
                      {u.active ? t('usr.deactivate') : t('usr.activate')}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <p className="text-xs text-ink/50">
        {t('usr.rolesNote')}
      </p>
    </div>
  );
}
