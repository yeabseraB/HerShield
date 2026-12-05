import { BadgeCheck, MapPin, Clock, Languages } from 'lucide-react';
import StatusBadge from '../common/StatusBadge';
import { useLanguage } from '../../context/LanguageContext';

const AVAIL_KEYS = {
  Weekdays: 'avail.weekdays',
  'Mon–Fri': 'avail.monFri',
  'By appointment': 'avail.byAppointment',
  '24/7 intake': 'avail.intake247',
  'Mon–Sat': 'avail.monSat',
};

export default function ProviderCard({ provider, onSelect }) {
  const { t, lang } = useLanguage();
  const availLabel = AVAIL_KEYS[provider.availability] ? t(AVAIL_KEYS[provider.availability]) : provider.availability;
  return (
    <article className="card flex flex-col p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_50px_-30px_rgba(36,23,25,0.5)]">
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-serif text-lg font-semibold leading-snug text-charcoal">{provider.name}</h3>
        {provider.verified ? (
          <StatusBadge status="verified" label={t('dir.verified')} />
        ) : (
          <StatusBadge status="demo" label={t('common.demo')} />
        )}
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {provider.categories.map((c) => (
          <span key={c} className="rounded-full bg-ivory px-2.5 py-1 text-[11px] font-semibold text-burnt">
            {t(`cat.${c}`)}
          </span>
        ))}
      </div>

      <ul className="mt-4 space-y-1.5 text-sm text-ink/70">
        <li className="flex items-center gap-2">
          <MapPin size={14} className="shrink-0 text-copper" aria-hidden="true" />
          {provider.location}
        </li>
        <li className="flex items-center gap-2">
          <Clock size={14} className="shrink-0 text-copper" aria-hidden="true" />
          {availLabel}
        </li>
        <li className="flex items-center gap-2">
          <Languages size={14} className="shrink-0 text-copper" aria-hidden="true" />
          <span className="uppercase tracking-wide text-xs">{provider.languages.join(', ')}</span>
        </li>
      </ul>

      <p className="mt-3 text-xs text-ink/50">{provider.description}</p>

      {provider.contact && (
        <p className="mt-2 text-xs text-ink/60">
          <span className="font-semibold">{t('dir.contact')}:</span> {provider.contact?.startsWith('Demo listing') ? t('dir.demoContact') : provider.contact}
        </p>
      )}

      <button type="button" onClick={() => onSelect?.(provider)} className="btn-outline mt-5 w-full !py-2.5 text-xs">
        {t('dir.viewDetails')}
      </button>
    </article>
  );
}
