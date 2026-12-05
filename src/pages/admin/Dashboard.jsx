import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FileText, Clock, GitBranch, CheckCircle2, Building2, Timer, ArrowRight } from 'lucide-react';
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from 'recharts';
import KPICard from '../../components/admin/KPICard';
import StatusBadge from '../../components/common/StatusBadge';
import { demoKpis, mockAnalytics } from '../../data/mockAnalytics';
import { mockReports } from '../../data/mockReports';
import { aiService } from '../../services/aiService';
import { useLanguage } from '../../context/LanguageContext';
import { localizeName, localizeMonths } from '../../utils/chartLabels';

const PALETTE = ['#D65A24', '#B76B42', '#D8A15B', '#6B3FA0', '#A83A16', '#8a6a4f'];

export default function Dashboard() {
  const { t } = useLanguage();
  const [data, setData] = useState(null);
  const [reports, setReports] = useState(mockReports);

  useEffect(() => {
    aiService.analytics().then(setData);
  }, []);

  const kpis = data?.kpis || demoKpis;
  const analytics = data?.analytics || mockAnalytics;

  const overTime = localizeMonths(analytics.requestsOverTime, 'month', t);
  const byCategory = localizeName(analytics.requestsByCategory, 'name', t);
  const outcomes = localizeName(analytics.referralOutcomes, 'name', t);
  const distribution = analytics.serviceDistribution;

  const kpiCards = [
    { label: t('admin.kpi.total'), value: kpis.totalRequests, icon: FileText, accent: 'text-terracotta bg-terracotta/10' },
    { label: t('admin.kpi.pending'), value: kpis.pendingRequests, icon: Clock, accent: 'text-burnt bg-sand/25' },
    { label: t('admin.kpi.activeReferrals'), value: kpis.activeReferrals, icon: GitBranch, accent: 'text-copper bg-copper/15' },
    { label: t('admin.kpi.completed'), value: kpis.completedReferrals, icon: CheckCircle2, accent: 'text-charcoal bg-ivory' },
    { label: t('admin.kpi.providers'), value: kpis.registeredProviders, icon: Building2, accent: 'text-ribbon bg-ribbon/10' },
    { label: t('admin.kpi.responseTime'), value: `${kpis.avgResponseHours}h`, icon: Timer, accent: 'text-burnt bg-terracotta/10' },
  ];

  const recent = [...reports].sort((a, b) => new Date(b.submittedAt) - new Date(a.submittedAt)).slice(0, 5);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-ink/60">{t('admin.kpi.demoNote')}</p>
        <Link to="/admin/reports" className="btn-outline !px-4 !py-2 text-xs">
          {t('admin.requests')} <ArrowRight size={13} aria-hidden="true" />
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-6">
        {kpiCards.map((k) => <KPICard key={k.label} {...k} />)}
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <div className="card p-5">
          <h2 className="mb-4 text-sm font-bold text-charcoal">{t('chart.overTime')}</h2>
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={overTime}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E6D8C6" />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke="#B76B42" />
              <YAxis tick={{ fontSize: 11 }} stroke="#B76B42" />
              <Tooltip />
              <Legend wrapperStyle={{ fontSize: 11 }} />
              <Line type="monotone" dataKey="requests" stroke="#D65A24" strokeWidth={2.5} dot={{ r: 3 }} name={t('tbl.requests')} />
              <Line type="monotone" dataKey="referrals" stroke="#B76B42" strokeWidth={2} dot={{ r: 3 }} name={t('admin.referrals')} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="card p-5">
          <h2 className="mb-4 text-sm font-bold text-charcoal">{t('chart.byCategory')}</h2>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={byCategory}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E6D8C6" />
              <XAxis dataKey="name" tick={{ fontSize: 10 }} stroke="#B76B42" />
              <YAxis tick={{ fontSize: 11 }} stroke="#B76B42" />
              <Tooltip />
              <Bar dataKey="value" fill="#D65A24" radius={[6, 6, 0, 0]} name={t('tbl.requests')} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card p-5">
          <h2 className="mb-4 text-sm font-bold text-charcoal">{t('chart.outcomes')}</h2>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie data={outcomes} dataKey="value" nameKey="name" innerRadius={55} outerRadius={90} paddingAngle={3}>
                {analytics.referralOutcomes.map((_, i) => <Cell key={i} fill={PALETTE[i % PALETTE.length]} />)}
              </Pie>
              <Tooltip />
              <Legend wrapperStyle={{ fontSize: 11 }} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="card p-5">
          <h2 className="mb-4 text-sm font-bold text-charcoal">{t('chart.distribution')}</h2>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={analytics.serviceDistribution} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#E6D8C6" />
              <XAxis type="number" tick={{ fontSize: 11 }} stroke="#B76B42" />
              <YAxis type="category" dataKey="region" width={80} tick={{ fontSize: 10 }} stroke="#B76B42" />
              <Tooltip />
              <Bar dataKey="value" fill="#B76B42" radius={[0, 6, 6, 0]} name={t('tbl.requests')} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="card overflow-hidden">
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <h2 className="text-sm font-bold text-charcoal">{t('chart.recent')}</h2>
          <StatusBadge status="demo" label={t('common.demo')} />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-sm">
            <thead className="border-b border-line bg-ivory/40">
              <tr>
                <th className="px-5 py-3 text-left text-[11px] font-bold uppercase tracking-wider text-ink/50">{t('tbl.ref')}</th>
                <th className="px-5 py-3 text-left text-[11px] font-bold uppercase tracking-wider text-ink/50">{t('tbl.category')}</th>
                <th className="px-5 py-3 text-left text-[11px] font-bold uppercase tracking-wider text-ink/50">{t('tbl.submitted')}</th>
                <th className="px-5 py-3 text-left text-[11px] font-bold uppercase tracking-wider text-ink/50">{t('tbl.status')}</th>
              </tr>
            </thead>
            <tbody>
              {recent.map((r) => (
                <tr key={r.ref} className="border-b border-line/50 hover:bg-ivory/40">
                  <td className="px-5 py-3 font-mono text-xs font-bold text-burnt">{r.ref}</td>
                  <td className="px-5 py-3">{t(`cat.${r.category}`)}</td>
                  <td className="px-5 py-3 text-ink/70">{new Date(r.submittedAt).toLocaleDateString()}</td>
                  <td className="px-5 py-3"><StatusBadge status={r.status} label={t(`status.${r.status}`)} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
