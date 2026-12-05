import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, CalendarDays } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

// Discreet landing page: looks like an ordinary calendar so visitors can
// reach the platform without the page itself revealing its purpose.
// The discreet entry link is intentionally subtle.

const SAMPLE_EVENTS = {
  '2026-12-05': 'cal.ev1',
  '2026-12-10': 'cal.ev2',
  '2026-12-15': 'cal.ev3',
  '2026-12-20': 'cal.ev4',
};

const LOCALES = { en: 'en-US', am: 'am-ET', om: 'om-ET', ti: 'ti-ET' };

export default function CalendarHome() {
  const { t, lang } = useLanguage();
  const today = useMemo(() => new Date(), []);
  const [view, setView] = useState({ year: today.getFullYear(), month: today.getMonth() });

  const days = useMemo(() => {
    const first = new Date(view.year, view.month, 1);
    const startOffset = (first.getDay() + 6) % 7; // Monday-first
    const total = new Date(view.year, view.month + 1, 0).getDate();
    const cells = [];
    for (let i = 0; i < startOffset; i++) cells.push(null);
    for (let d = 1; d <= total; d++) cells.push(d);
    return cells;
  }, [view]);

  const monthName = new Date(view.year, view.month, 1).toLocaleDateString(LOCALES[lang] || 'en-US', {
    month: 'long',
    year: 'numeric',
  });
  const dayNames = [1, 2, 3, 4, 5, 6, 7].map((d) => t(`cal.d${d}`));
  const isToday = (d) =>
    d && view.year === today.getFullYear() && view.month === today.getMonth() && d === today.getDate();

  const shift = (dir) =>
    setView((v) => {
      const d = new Date(v.year, v.month + dir, 1);
      return { year: d.getFullYear(), month: d.getMonth() };
    });

  return (
    <div className="flex min-h-screen flex-col bg-cream">
      <header className="border-b border-line/70 bg-soft/60">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2 text-charcoal">
            <CalendarDays size={18} className="text-copper" aria-hidden="true" />
            <span className="font-serif text-lg font-semibold tracking-wide">{t('cal.brand')}</span>
          </div>
          <nav className="flex items-center gap-4 text-xs text-ink/60">
            <a href="#" className="hover:text-charcoal">{t('cal.home')}</a>
            <a href="#" className="hover:text-charcoal">{t('cal.events')}</a>
            <Link to="/enter" className="font-semibold text-terracotta hover:text-burnt">{t('cal.openApp')}</Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-10">
        <div className="card overflow-hidden">
          <div className="flex items-center justify-between border-b border-line bg-ivory/50 px-6 py-4">
            <h1 className="font-serif text-2xl font-semibold text-charcoal">{monthName}</h1>
            <div className="flex gap-1">
              <button type="button" onClick={() => shift(-1)} aria-label={t('cal.prev')} className="rounded-full p-2 text-ink/60 hover:bg-ivory hover:text-charcoal focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta">
                <ChevronLeft size={18} />
              </button>
              <button type="button" onClick={() => shift(1)} aria-label={t('cal.next')} className="rounded-full p-2 text-ink/60 hover:bg-ivory hover:text-charcoal focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta">
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-7 border-b border-line bg-soft">
            {dayNames.map((d, i) => (
              <div key={i} className="px-2 py-2.5 text-center text-[11px] font-bold uppercase tracking-widest text-ink/50">
                {d}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7">
            {days.map((d, i) => {
              const key = d ? `${view.year}-${String(view.month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}` : null;
              const eventKey = key ? SAMPLE_EVENTS[key] : null;
              return (
                <div
                  key={i}
                  className={`min-h-[84px] border-b border-r border-line/60 p-2 [&:nth-child(7n)]:border-r-0 ${d ? 'bg-soft' : 'bg-ivory/30'}`}
                >
                  {d && (
                    <>
                      <span
                        className={`inline-flex h-7 w-7 items-center justify-center rounded-full text-sm ${
                          isToday(d) ? 'bg-terracotta font-bold text-soft' : 'text-charcoal'
                        }`}
                      >
                        {d}
                      </span>
                      {eventKey && <p className="mt-1 truncate text-[10px] font-medium text-ink/55">{t(eventKey)}</p>}
                    </>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-ink/40">
          {t('cal.footer')}{' '}
          <Link to="/enter" className="font-semibold text-copper hover:underline">{t('cal.continue')}</Link>
        </p>
      </main>

      <footer className="border-t border-line/70 py-4 text-center text-[11px] text-ink/40">
        {t('cal.disclaimer')}
      </footer>
    </div>
  );
}
