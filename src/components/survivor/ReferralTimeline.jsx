import { CheckCircle2, CircleDot } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const ORDER = ['received', 'assigned', 'responded', 'progress', 'completed'];

export default function ReferralTimeline({ report, referral }) {
  const { t } = useLanguage();
  const currentStatus = referral?.status || report?.status || 'received';
  const currentIndex = Math.max(ORDER.indexOf(currentStatus), 0);

  const events = referral?.timeline?.length
    ? referral.timeline
    : [{ at: report?.submittedAt, label: t('status.received'), by: 'System' }];

  return (
    <div className="space-y-6">
      <ol className="flex items-center">
        {ORDER.map((s, i) => {
          const done = i <= currentIndex;
          return (
            <li key={s} className={`flex items-center ${i < ORDER.length - 1 ? 'flex-1' : ''}`}>
              <div className="flex flex-col items-center gap-1.5">
                <span
                  className={`flex h-8 w-8 items-center justify-center rounded-full border-2 transition-colors ${
                    done ? 'border-terracotta bg-terracotta text-soft' : 'border-line bg-soft text-ink/30'
                  }`}
                  aria-current={i === currentIndex ? 'step' : undefined}
                >
                  {done ? <CheckCircle2 size={15} aria-hidden="true" /> : <CircleDot size={13} aria-hidden="true" />}
                </span>
                <span className={`text-center text-[10px] font-semibold leading-tight ${done ? 'text-burnt' : 'text-ink/40'}`}>
                  {t(`status.${s}`)}
                </span>
              </div>
              {i < ORDER.length - 1 && (
                <div className={`mx-1 mb-5 h-0.5 flex-1 rounded ${i < currentIndex ? 'bg-terracotta' : 'bg-line'}`} aria-hidden="true" />
              )}
            </li>
          );
        })}
      </ol>

      <div className="rounded-2xl border border-line bg-ivory/50 p-4">
        <h4 className="text-xs font-bold uppercase tracking-wider text-ink/60">{t('det.timeline')}</h4>
        <ul className="mt-3 space-y-3">
          {events.map((e, i) => (
            <li key={i} className="flex gap-3 text-sm">
              <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-copper" aria-hidden="true" />
              <div>
                <p className="text-charcoal">{e.label}</p>
                <p className="text-xs text-ink/50">
                  {new Date(e.at).toLocaleString()} · {e.by}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
