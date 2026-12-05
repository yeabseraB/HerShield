import { useEffect, useMemo, useState } from 'react';
import ReferralCard from '../../components/admin/ReferralCard';
import { referralService } from '../../services/referralService';
import { providerService } from '../../services/providerService';
import { mockReferrals } from '../../data/mockReports';
import { useLanguage } from '../../context/LanguageContext';

export default function Referrals() {
  const { t } = useLanguage();
  const [referrals, setReferrals] = useState(mockReferrals);
  const [providers, setProviders] = useState([]);
  const [eligible, setEligible] = useState([]);
  const [selReport, setSelReport] = useState('');
  const [selProvider, setSelProvider] = useState('');

  const refresh = async () => {
    const [refs, provs, elig] = await Promise.all([referralService.list(), providerService.list(), referralService.eligibleRequests()]);
    setReferrals(refs);
    setProviders(provs);
    setEligible(elig);
  };

  useEffect(() => {
    refresh();
  }, []);

  const assign = async () => {
    if (!selReport || !selProvider) return;
    const report = eligible.find((r) => r.ref === selReport);
    const provider = providers.find((p) => p.id === selProvider);
    if (!report || !provider) return;
    await referralService.assign({
      reportRef: report.ref,
      providerId: provider.id,
      providerName: provider.name,
      category: report.category,
    });
    setSelReport('');
    setSelProvider('');
    refresh();
  };

  const status = async (id, s) => {
    const updated = await referralService.updateStatus(id, s);
    setReferrals((rs) => rs.map((r) => (r.id === id ? updated : r)));
  };

  const note = async (id, text) => {
    const updated = await referralService.addNote(id, text);
    setReferrals((rs) => rs.map((r) => (r.id === id ? updated : r)));
  };

  const sorted = useMemo(() => [...referrals].sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt)), [referrals]);

  return (
    <div className="space-y-6">
      <p className="text-sm text-ink/60">{t('admin.referrals.subtitle')}</p>

      {/* New referral assignment */}
      <div className="card flex flex-col gap-3 p-5 sm:flex-row sm:items-end">
        <div className="flex-1">
          <label htmlFor="el-report" className="label">{t('ref.requestLabel')}</label>
          <select id="el-report" value={selReport} onChange={(e) => setSelReport(e.target.value)} className="input">
            <option value="">{t('ref.selectRequest')}</option>
            {eligible.map((r) => (
              <option key={r.ref} value={r.ref}>{r.ref} — {t(`cat.${r.category}`)}</option>
            ))}
          </select>
        </div>
        <div className="flex-1">
          <label htmlFor="el-provider" className="label">{t('admin.referrals.assign')}</label>
          <select id="el-provider" value={selProvider} onChange={(e) => setSelProvider(e.target.value)} className="input">
            <option value="">{t('ref.selectProvider')}</option>
            {providers.map((p) => (
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
          </select>
        </div>
        <button type="button" onClick={assign} disabled={!selReport || !selProvider} className="btn-primary !px-5 !py-2.5 text-xs disabled:opacity-40">
          {t('admin.referrals.assign')}
        </button>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        {sorted.map((r) => (
          <ReferralCard key={r.id} referral={r} providers={providers} onStatus={status} onNote={note} />
        ))}
      </div>
      {!sorted.length && (
        <div className="card p-10 text-center text-sm text-ink/50">{t('ref.empty')}</div>
      )}
    </div>
  );
}
