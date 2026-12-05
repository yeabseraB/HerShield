import { useMemo, useState } from 'react';
import { ChevronUp, ChevronDown, Eye } from 'lucide-react';
import StatusBadge from '../common/StatusBadge';
import { STATUS_LABELS, URGENCY_LABELS, CATEGORY_LABELS } from '../../data/mockReports';
import { useLanguage } from '../../context/LanguageContext';

const PAGE_SIZE = 5;

export default function ReportsTable({ reports, onSelect, showProvider = true }) {
  const { t } = useLanguage();
  const [q, setQ] = useState('');
  const [status, setStatus] = useState('');
  const [category, setCategory] = useState('');
  const [sort, setSort] = useState({ key: 'submittedAt', dir: -1 });
  const [page, setPage] = useState(0);

  const filtered = useMemo(() => {
    let list = [...reports];
    if (q) {
      const s = q.toLowerCase();
      list = list.filter((r) => r.ref.toLowerCase().includes(s) || (r.assignedProvider || '').toLowerCase().includes(s));
    }
    if (status) list = list.filter((r) => r.status === status);
    if (category) list = list.filter((r) => r.category === category);
    list.sort((a, b) => {
      const av = a[sort.key], bv = b[sort.key];
      return (av > bv ? 1 : av < bv ? -1 : 0) * sort.dir;
    });
    return list;
  }, [reports, q, status, category, sort]);

  const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const rows = filtered.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);

  const toggleSort = (key) =>
    setSort((s) => (s.key === key ? { key, dir: s.dir * -1 } : { key, dir: -1 }));

  const Th = ({ k, children, className = '' }) => (
    <th className={`px-4 py-3 text-left text-[11px] font-bold uppercase tracking-wider text-ink/50 ${className}`}>
      <button type="button" onClick={() => toggleSort(k)} className="inline-flex items-center gap-1 hover:text-charcoal">
        {children}
        {sort.key === k && (sort.dir === 1 ? <ChevronUp size={12} /> : <ChevronDown size={12} />)}
      </button>
    </th>
  );

  return (
    <div className="card overflow-hidden">
      <div className="flex flex-col gap-3 border-b border-line p-4 sm:flex-row sm:items-center">
        <input
          type="search"
          value={q}
          onChange={(e) => { setQ(e.target.value); setPage(0); }}
          placeholder={t('tbl.search')}
          className="input !w-full sm:!w-64"
          aria-label="Search requests"
        />
        <select value={status} onChange={(e) => { setStatus(e.target.value); setPage(0); }} className="input !w-auto" aria-label="Filter by status">
          <option value="">{t('tbl.allStatuses')}</option>
          {Object.keys(STATUS_LABELS).map((k) => <option key={k} value={k}>{t(`status.${k}`)}</option>)}
        </select>
        <select value={category} onChange={(e) => { setCategory(e.target.value); setPage(0); }} className="input !w-auto" aria-label="Filter by category">
          <option value="">{t('tbl.allCategories')}</option>
          {Object.keys(CATEGORY_LABELS).map((k) => <option key={k} value={k}>{t(`cat.${k}`)}</option>)}
        </select>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[720px] text-sm">
          <thead className="border-b border-line bg-ivory/50">
            <tr>
              <Th k="ref">{t('tbl.ref')}</Th>
              <Th k="category">{t('tbl.category')}</Th>
              <Th k="submittedAt">{t('tbl.submitted')}</Th>
              <Th k="urgency">{t('tbl.urgency')}</Th>
              <Th k="status">{t('tbl.status')}</Th>
              {showProvider && <Th k="assignedProvider">{t('tbl.provider')}</Th>}
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.ref} className="border-b border-line/50 transition-colors hover:bg-ivory/40">
                <td className="px-4 py-3 font-mono text-xs font-bold text-burnt">{r.ref}</td>
                <td className="px-4 py-3">{t(`cat.${r.category}`)}</td>
                <td className="px-4 py-3 text-ink/70">{new Date(r.submittedAt).toLocaleDateString()}</td>
                <td className="px-4 py-3"><StatusBadge status={r.urgency} label={t(`urg.${r.urgency}`)} /></td>
                <td className="px-4 py-3"><StatusBadge status={r.status} label={t(`status.${r.status}`)} /></td>
                {showProvider && <td className="px-4 py-3 text-ink/70">{r.assignedProvider || <span className="text-ink/40">{t('tbl.unassigned')}</span>}</td>}
                <td className="px-4 py-3 text-right">
                  {onSelect && (
                    <button type="button" onClick={() => onSelect(r)} className="rounded-lg p-1.5 text-ink/50 hover:bg-ivory hover:text-terracotta" aria-label={`${t('tbl.view')} ${r.ref}`}>
                      <Eye size={16} />
                    </button>
                  )}
                </td>
              </tr>
            ))}
            {!rows.length && (
              <tr><td colSpan={showProvider ? 7 : 6} className="px-4 py-10 text-center text-sm text-ink/50">{t('tbl.noResults')}</td></tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between border-t border-line px-4 py-3 text-xs text-ink/60">
        <span>{filtered.length} {filtered.length === 1 ? t('tbl.request') : t('tbl.requests')}</span>
        <div className="flex gap-2">
          <button type="button" disabled={page === 0} onClick={() => setPage(page - 1)} className="btn-secondary !px-3 !py-1.5 !text-xs disabled:opacity-40">{t('tbl.prev')}</button>
          <span className="self-center">{page + 1} / {pages}</span>
          <button type="button" disabled={page >= pages - 1} onClick={() => setPage(page + 1)} className="btn-secondary !px-3 !py-1.5 !text-xs disabled:opacity-40">{t('tbl.next')}</button>
        </div>
      </div>
    </div>
  );
}
