import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import StatusBadge from '../../components/common/StatusBadge';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import ReferralTimeline from '../../components/survivor/ReferralTimeline';
import { reportService } from '../../services/reportService';
import { referralService } from '../../services/referralService';
import { LANGUAGES } from '../../data/translations';
import { useLanguage } from '../../context/LanguageContext';

export default function ReportDetails() {
  const { t } = useLanguage();
  const { ref } = useParams();
  const [report, setReport] = useState(null);
  const [referral, setReferral] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const [r, refs] = await Promise.all([reportService.get(ref), referralService.list()]);
      setReport(r);
      setReferral(refs.find((x) => x.reportRef === ref) || null);
      setLoading(false);
    })();
  }, [ref]);

  if (loading) return <LoadingSpinner />;
  if (!report) {
    return (
      <div className="card p-10 text-center">
        <p className="text-ink/60">{t('det.notFound')}</p>
        <Link to="/admin/reports" className="btn-secondary mt-4 !px-4 !py-2 text-xs"><ArrowLeft size={13} /> {t('common.back')}</Link>
      </div>
    );
  }

  const langLabel = LANGUAGES.find((l) => l.code === report.language)?.native || report.language;

  return (
    <div className="space-y-6">
      <Link to="/admin/reports" className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink/60 hover:text-charcoal">
        <ArrowLeft size={15} /> {t('det.back')}
      </Link>

      <div className="card p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="font-mono text-lg font-bold text-burnt">{report.ref}</p>
            <p className="mt-1 text-sm text-ink/60">{t('det.submitted')} {new Date(report.submittedAt).toLocaleString()}</p>
          </div>
          <div className="flex gap-2">
            <StatusBadge status={report.status} label={t(`status.${report.status}`)} />
            <StatusBadge status={report.urgency} label={t(`urg.${report.urgency}`)} />
          </div>
        </div>
        <dl className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div><dt className="text-xs font-bold uppercase tracking-wider text-ink/50">{t('tbl.category')}</dt><dd className="mt-1 text-sm font-semibold text-charcoal">{t(`cat.${report.category}`)}</dd></div>
          <div><dt className="text-xs font-bold uppercase tracking-wider text-ink/50">{t('det.lang')}</dt><dd className="mt-1 text-sm font-semibold text-charcoal">{langLabel}</dd></div>
          <div><dt className="text-xs font-bold uppercase tracking-wider text-ink/50">{t('det.contactPref')}</dt><dd className="mt-1 text-sm font-semibold text-charcoal">{report.contactPreference}</dd></div>
          <div><dt className="text-xs font-bold uppercase tracking-wider text-ink/50">{t('det.provider')}</dt><dd className="mt-1 text-sm font-semibold text-charcoal">{report.assignedProvider || t('tbl.unassigned')}</dd></div>
          <div><dt className="text-xs font-bold uppercase tracking-wider text-ink/50">{t('det.consent')}</dt><dd className="mt-1 text-sm font-semibold text-charcoal">{report.consentGiven ? t('det.given') : t('det.notGiven')}</dd></div>
        </dl>
        <p className="mt-6 rounded-xl bg-ivory/60 p-4 text-xs leading-relaxed text-ink/55">
          {t('det.restricted')}
        </p>
      </div>

      <div className="card p-6">
        <h2 className="mb-5 text-sm font-bold text-charcoal">{t('det.timeline')}</h2>
        <ReferralTimeline report={report} referral={referral} />
      </div>
    </div>
  );
}
