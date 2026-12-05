import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from 'recharts';
import { mockAnalytics } from '../../data/mockAnalytics';
import StatusBadge from '../../components/common/StatusBadge';
import { useLanguage } from '../../context/LanguageContext';
import { localizeName, localizeMonths } from '../../utils/chartLabels';

const PALETTE = ['#D65A24', '#B76B42', '#D8A15B', '#6B3FA0', '#A83A16', '#8a6a4f'];

function ChartCard({ title, children }) {
  return (
    <div className="card p-5">
      <h2 className="mb-4 text-sm font-bold text-charcoal">{title}</h2>
      {children}
    </div>
  );
}

export default function Analytics() {
  const { t } = useLanguage();
  const a = mockAnalytics;
  const overTime = localizeMonths(a.requestsOverTime, 'month', t);
  const byCategory = localizeName(a.requestsByCategory, 'name', t);
  const outcomes = localizeName(a.referralOutcomes, 'name', t);

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <StatusBadge status="demo" label={t('common.demo')} />
        <p className="text-sm text-ink/60">{t('admin.analytics.subtitle')}</p>
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <ChartCard title={t('chart.byCategory')}>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={byCategory}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E6D8C6" />
              <XAxis dataKey="name" tick={{ fontSize: 10 }} stroke="#B76B42" />
              <YAxis tick={{ fontSize: 11 }} stroke="#B76B42" />
              <Tooltip />
              <Bar dataKey="value" fill="#D65A24" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title={t('chart.overTime')}>
          <ResponsiveContainer width="100%" height={280}>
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
        </ChartCard>

        <ChartCard title={t('chart.completion')}>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie data={outcomes} dataKey="value" nameKey="name" innerRadius={60} outerRadius={100} paddingAngle={3}>
                {a.referralOutcomes.map((_, i) => <Cell key={i} fill={PALETTE[i % PALETTE.length]} />)}
              </Pie>
              <Tooltip />
              <Legend wrapperStyle={{ fontSize: 11 }} />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title={t('chart.geoDemand')}>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={a.serviceDistribution}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E6D8C6" />
              <XAxis dataKey="region" tick={{ fontSize: 10 }} stroke="#B76B42" />
              <YAxis tick={{ fontSize: 11 }} stroke="#B76B42" />
              <Tooltip />
              <Bar dataKey="value" fill="#6B3FA0" radius={[6, 6, 0, 0]} name={t('tbl.requests')} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      <ChartCard title={t('chart.providerResponse')}>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[480px] text-sm">
            <thead>
              <tr className="border-b border-line text-left">
                <th className="py-2 text-[11px] font-bold uppercase tracking-wider text-ink/50">{t('chart.provider')}</th>
                <th className="py-2 text-[11px] font-bold uppercase tracking-wider text-ink/50">{t('chart.avgResponse')}</th>
              </tr>
            </thead>
            <tbody>
              {a.providerResponse.map((p) => (
                <tr key={p.name} className="border-b border-line/50">
                  <td className="py-2.5 font-semibold text-charcoal">{p.name}</td>
                  <td className="py-2.5 text-ink/70">{p.avgHours} {t('chart.hours')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </ChartCard>

      <p className="rounded-xl border border-copper/30 bg-ivory/60 p-4 text-xs leading-relaxed text-ink/60">
        {t('chart.privacyNote')}
      </p>
    </div>
  );
}
