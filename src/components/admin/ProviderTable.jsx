import { useState } from 'react';
import { Pencil, BadgeCheck, BadgeX } from 'lucide-react';
import StatusBadge from '../common/StatusBadge';
import { useLanguage } from '../../context/LanguageContext';

export default function ProviderTable({ providers, onVerify, onEdit }) {
  const { t } = useLanguage();
  const [q, setQ] = useState('');

  const rows = providers.filter((p) => {
    if (!q.trim()) return true;
    const s = q.toLowerCase();
    return p.name.toLowerCase().includes(s) || p.location.toLowerCase().includes(s);
  });

  return (
    <div className="card overflow-hidden">
      <div className="border-b border-line p-4">
        <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t('admin.search')} className="input !w-full sm:!w-72" aria-label="Search providers" />
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[720px] text-sm">
          <thead className="border-b border-line bg-ivory/50">
            <tr>
              <th className="px-4 py-3 text-left text-[11px] font-bold uppercase tracking-wider text-ink/50">{t('admin.providers.orgName')}</th>
              <th className="px-4 py-3 text-left text-[11px] font-bold uppercase tracking-wider text-ink/50">{t('admin.providers.categories')}</th>
              <th className="px-4 py-3 text-left text-[11px] font-bold uppercase tracking-wider text-ink/50">{t('admin.providers.location')}</th>
              <th className="px-4 py-3 text-left text-[11px] font-bold uppercase tracking-wider text-ink/50">{t('admin.providers.verification')}</th>
              <th className="px-4 py-3 text-right text-[11px] font-bold uppercase tracking-wider text-ink/50">{t('common.actions')}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((p) => (
              <tr key={p.id} className="border-b border-line/50 hover:bg-ivory/40">
                <td className="px-4 py-3 font-semibold text-charcoal">{p.name}</td>
                <td className="px-4 py-3">
                  <div className="flex flex-wrap gap-1">
                    {p.categories.map((c) => (
                      <span key={c} className="rounded-full bg-ivory px-2 py-0.5 text-[10px] font-semibold text-burnt">{t(`cat.${c}`)}</span>
                    ))}
                  </div>
                </td>
                <td className="px-4 py-3 text-ink/70">{p.location}</td>
                <td className="px-4 py-3">
                  {p.verified ? <StatusBadge status="verified" label={t('dir.verified')} /> : <StatusBadge status="demo" label={t('common.demo')} />}
                </td>
                <td className="px-4 py-3">
                  <div className="flex justify-end gap-1">
                    <button
                      type="button"
                      onClick={() => onVerify?.(p.id, !p.verified)}
                      className="flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-ink/60 hover:bg-ivory"
                      title={p.verified ? t('admin.providers.unverify') : t('admin.providers.verify')}
                    >
                      {p.verified ? <BadgeX size={14} className="text-burnt" /> : <BadgeCheck size={14} className="text-copper" />}
                      {p.verified ? t('admin.providers.unverify') : t('admin.providers.verify')}
                    </button>
                    <button type="button" onClick={() => onEdit?.(p)} className="rounded-lg p-1.5 text-ink/50 hover:bg-ivory hover:text-terracotta" aria-label={t('admin.providers.edit')}>
                      <Pencil size={15} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {!rows.length && (
              <tr><td colSpan={5} className="px-4 py-10 text-center text-sm text-ink/50">{t('dir.noResults')}</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
