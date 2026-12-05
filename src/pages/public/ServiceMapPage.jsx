import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, MapPin, Phone, Clock } from 'lucide-react';
import ServiceMap from '../../components/survivor/ServiceMap';
import StatusBadge from '../../components/common/StatusBadge';
import Reveal from '../../components/common/Reveal';
import { providerService } from '../../services/providerService';
import { CATEGORIES } from '../../data/mockProviders';
import { useLanguage } from '../../context/LanguageContext';

const AVAIL_KEYS = {
  Weekdays: 'avail.weekdays',
  'Mon–Fri': 'avail.monFri',
  'By appointment': 'avail.byAppointment',
  '24/7 intake': 'avail.intake247',
  'Mon–Sat': 'avail.monSat',
};

export default function ServiceMapPage() {
  const { t } = useLanguage();
  const availLabel = (a) => (AVAIL_KEYS[a] ? t(AVAIL_KEYS[a]) : a);
  const [params] = useSearchParams();
  const [category, setCategory] = useState(params.get('category') || '');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(null);

  const [all, setAll] = useState(null);
  useEffect(() => {
    providerService.list().then(setAll);
  }, []);

  const filtered = useMemo(() => {
    if (!all) return [];
    let list = all;
    if (category) list = list.filter((p) => p.categories.includes(category));
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter((p) => p.name.toLowerCase().includes(q) || p.location.toLowerCase().includes(q));
    }
    return list;
  }, [all, category, query]);

  return (
    <div className="bg-cream py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow">{t('map.title')}</p>
              <h1 className="section-title mt-3">{t('map.title')}</h1>
              <p className="mt-3 max-w-2xl text-ink/70">{t('map.subtitle')}</p>
            </div>
            <StatusBadge status="demo" label={t('map.demo')} />
          </div>
        </Reveal>

        <Reveal delay={80} className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setCategory('')}
              className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors ${!category ? 'border-terracotta bg-terracotta text-soft' : 'border-line bg-soft text-ink/70 hover:border-copper/50'}`}
            >
              {t('map.filterAll')}
            </button>
            {CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCategory(c)}
                className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors ${category === c ? 'border-terracotta bg-terracotta text-soft' : 'border-line bg-soft text-ink/70 hover:border-copper/50'}`}
              >
                {t(`cat.${c}`)}
              </button>
            ))}
          </div>
          <div className="relative lg:w-80">
            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink/40" aria-hidden="true" />
            <label htmlFor="map-search" className="sr-only">{t('common.search')}</label>
            <input
              id="map-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t('dir.search')}
              className="input !pl-9"
            />
          </div>
        </Reveal>

        <Reveal delay={140} className="mt-8 grid gap-8 lg:grid-cols-[1fr_380px]">
          <ServiceMap providers={filtered} selectedId={selected?.id} onSelect={setSelected} height="h-[560px]" />
          <div className="space-y-3 lg:max-h-[560px] lg:overflow-y-auto lg:pr-1">
            {filtered.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setSelected(p)}
                className={`w-full rounded-2xl border p-4 text-left transition-colors ${selected?.id === p.id ? 'border-terracotta bg-terracotta/5' : 'border-line bg-soft hover:border-copper/50'}`}
              >
                <div className="flex items-start justify-between gap-2">
                  <p className="text-sm font-bold text-charcoal">{p.name}</p>
                  {p.verified ? <StatusBadge status="verified" label={t('dir.verified')} /> : <StatusBadge status="demo" label={t('common.demo')} />}
                </div>
                <p className="mt-1.5 flex items-center gap-1.5 text-xs text-ink/60">
                  <MapPin size={12} className="text-copper" aria-hidden="true" /> {p.location}
                </p>
                <p className="mt-1 flex items-center gap-1.5 text-xs text-ink/60">
                  <Clock size={12} className="text-copper" aria-hidden="true" /> {availLabel(p.availability)} · {p.categories.map((c) => t(`cat.${c}`)).join(', ')}
                </p>
                {p.contact && (
                  <p className="mt-1 flex items-center gap-1.5 text-xs text-ink/50">
                    <Phone size={12} className="text-copper" aria-hidden="true" /> {p.contact?.startsWith('Demo listing') ? t('dir.demoContact') : p.contact}
                  </p>
                )}
              </button>
            ))}
            {!filtered.length && <p className="py-10 text-center text-sm text-ink/50">{t('map.noResults')}</p>}
          </div>
        </Reveal>
      </div>
    </div>
  );
}
