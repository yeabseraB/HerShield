import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, LayoutGrid, Map as MapIcon } from 'lucide-react';
import ProviderCard from '../../components/survivor/ProviderCard';
import ServiceMap from '../../components/survivor/ServiceMap';
import StatusBadge from '../../components/common/StatusBadge';
import LoadingSpinner from '../../components/common/LoadingSpinner';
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

export default function ProviderDirectory() {
  const { t } = useLanguage();
  const availLabel = (a) => (AVAIL_KEYS[a] ? t(AVAIL_KEYS[a]) : a);
  const [params, setParams] = useSearchParams();
  const [providers, setProviders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');
  const [view, setView] = useState('list');
  const [selected, setSelected] = useState(null);

  const category = params.get('category') || '';

  useEffect(() => {
    let alive = true;
    setLoading(true);
    providerService.list({ category: category || undefined }).then((data) => {
      if (alive) {
        setProviders(data);
        setLoading(false);
      }
    });
    return () => {
      alive = false;
    };
  }, [category]);

  const filtered = useMemo(() => {
    if (!query.trim()) return providers;
    const q = query.toLowerCase();
    return providers.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q) ||
        p.categories.some((c) => t(`cat.${c}`).toLowerCase().includes(q))
    );
  }, [providers, query]);

  const setCategory = (c) => {
    if (c) params.set('category', c);
    else params.delete('category');
    setParams(params);
  };

  return (
    <div className="bg-cream py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow">{t('dir.title')}</p>
              <h1 className="section-title mt-3">{t('dir.title')}</h1>
              <p className="mt-3 max-w-2xl text-ink/70">{t('dir.subtitle')}</p>
            </div>
            <StatusBadge status="demo" label={t('common.demo')} />
          </div>
        </Reveal>

        {/* Controls */}
        <Reveal delay={80} className="mt-10">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setCategory('')}
                className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors ${!category ? 'border-terracotta bg-terracotta text-soft' : 'border-line bg-soft text-ink/70 hover:border-copper/50'}`}
              >
                {t('dir.all')}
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
            <div className="flex gap-2">
              <div className="relative flex-1 lg:w-72">
                <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink/40" aria-hidden="true" />
                <label htmlFor="dir-search" className="sr-only">{t('dir.search')}</label>
                <input
                  id="dir-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={t('dir.search')}
                  className="input !pl-9"
                />
              </div>
              <div className="flex rounded-xl border border-line bg-soft p-1" role="group" aria-label="View">
                <button type="button" onClick={() => setView('list')} aria-pressed={view === 'list'} className={`rounded-lg p-2 ${view === 'list' ? 'bg-terracotta text-soft' : 'text-ink/50'}`}>
                  <LayoutGrid size={15} aria-hidden="true" />
                </button>
                <button type="button" onClick={() => setView('map')} aria-pressed={view === 'map'} className={`rounded-lg p-2 ${view === 'map' ? 'bg-terracotta text-soft' : 'text-ink/50'}`}>
                  <MapIcon size={15} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </Reveal>

        {loading ? (
          <LoadingSpinner />
        ) : view === 'map' ? (
          <Reveal delay={100} className="mt-10 grid gap-8 lg:grid-cols-[1fr_380px]">
            <ServiceMap providers={filtered} selectedId={selected?.id} onSelect={setSelected} height="h-[520px]" />
            <div className="space-y-3">
              {filtered.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setSelected(p)}
                  className={`w-full rounded-2xl border p-4 text-left transition-colors ${selected?.id === p.id ? 'border-terracotta bg-terracotta/5' : 'border-line bg-soft hover:border-copper/50'}`}
                >
                  <p className="text-sm font-bold text-charcoal">{p.name}</p>
                  <p className="mt-1 text-xs text-ink/60">{p.location} · {p.categories.map((c) => t(`cat.${c}`)).join(', ')}</p>
                </button>
              ))}
              {!filtered.length && <p className="text-sm text-ink/50">{t('dir.noResults')}</p>}
            </div>
          </Reveal>
        ) : (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((p, i) => (
              <Reveal key={p.id} delay={(i % 3) * 60}>
                <ProviderCard provider={p} onSelect={setSelected} />
              </Reveal>
            ))}
          </div>
        )}

        {!loading && !filtered.length && (
          <p className="mt-10 text-center text-sm text-ink/50">{t('dir.noResults')}</p>
        )}

        {/* Detail modal */}
        {selected && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/50 p-4" role="dialog" aria-modal="true" aria-label={selected.name} onClick={() => setSelected(null)}>
            <div className="card max-h-[85vh] w-full max-w-lg overflow-y-auto p-7" onClick={(e) => e.stopPropagation()}>
              <div className="flex items-start justify-between gap-4">
                <h2 className="font-serif text-2xl font-semibold text-charcoal">{selected.name}</h2>
                <button type="button" onClick={() => setSelected(null)} className="rounded-full p-1.5 text-ink/50 hover:bg-ivory" aria-label={t('common.close')}>✕</button>
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {selected.categories.map((c) => (
                  <span key={c} className="rounded-full bg-ivory px-2.5 py-1 text-[11px] font-semibold text-burnt">{t(`cat.${c}`)}</span>
                ))}
                {selected.verified ? <StatusBadge status="verified" label={t('dir.verified')} /> : <StatusBadge status="demo" label={t('common.demo')} />}
              </div>
              <dl className="mt-5 space-y-3 text-sm">
                <div><dt className="font-semibold text-ink/50">{t('dir.location')}</dt><dd className="mt-0.5 text-charcoal">{selected.location}</dd></div>
                <div><dt className="font-semibold text-ink/50">{t('dir.contact')}</dt><dd className="mt-0.5 text-charcoal">{selected.contact?.startsWith('Demo listing') ? t('dir.demoContact') : selected.contact}</dd></div>
                <div><dt className="font-semibold text-ink/50">{t('dir.availability')}</dt><dd className="mt-0.5 text-charcoal">{availLabel(selected.availability)}</dd></div>
                <div><dt className="font-semibold text-ink/50">{t('dir.languages')}</dt><dd className="mt-0.5 uppercase text-charcoal">{selected.languages.join(', ')}</dd></div>
              </dl>
              <p className="mt-4 text-sm leading-relaxed text-ink/70">{selected.description}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
