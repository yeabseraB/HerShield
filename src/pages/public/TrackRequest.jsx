import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, ShieldCheck } from 'lucide-react';
import { reportService } from '../../services/reportService';
import ReferralTimeline from '../../components/survivor/ReferralTimeline';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import Reveal from '../../components/common/Reveal';
import { useLanguage } from '../../context/LanguageContext';

export default function TrackRequest() {
  const { t } = useLanguage();
  const [params] = useSearchParams();
  const [code, setCode] = useState(params.get('ref') || '');
  const [result, setResult] = useState(undefined); // undefined = not searched
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const ref = params.get('ref');
    if (ref) {
      setCode(ref);
      lookup(ref);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const lookup = async (value = code) => {
    if (!value.trim()) return;
    setLoading(true);
    const found = await reportService.track(value);
    setResult(found);
    setLoading(false);
  };

  return (
    <div className="bg-cream py-14 lg:py-24">
      <div className="mx-auto max-w-2xl px-4 sm:px-6">
        <Reveal className="text-center">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-terracotta/15 text-terracotta">
            <ShieldCheck size={26} aria-hidden="true" />
          </span>
          <h1 className="section-title mt-5">{t('track.title')}</h1>
          <p className="mx-auto mt-4 max-w-md text-ink/70">{t('track.subtitle')}</p>
        </Reveal>

        <Reveal delay={80} className="card mt-10 p-6">
          <form
            className="flex gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              lookup();
            }}
          >
            <label htmlFor="track-code" className="sr-only">{t('track.placeholder')}</label>
            <input
              id="track-code"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder={t('track.placeholder')}
              className="input flex-1 font-mono uppercase"
              autoComplete="off"
            />
            <button type="submit" disabled={loading} className="btn-primary !px-5 !py-2.5 text-xs">
              <Search size={14} aria-hidden="true" /> {t('track.submit')}
            </button>
          </form>
        </Reveal>

        {loading && <LoadingSpinner />}

        {result === null && (
          <div className="card mt-6 border-l-4 !border-l-terracotta p-5">
            <p className="text-sm font-semibold text-burnt">{t('track.notFound')}</p>
          </div>
        )}

        {result && (
          <Reveal className="card mt-6 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-mono text-sm font-bold text-burnt">{result.ref}</p>
                <p className="mt-1 text-xs text-ink/50">{new Date(result.submittedAt).toLocaleDateString()}</p>
              </div>
              <span className="rounded-full bg-terracotta/15 px-3 py-1 text-xs font-bold text-burnt">
                {t(`status.${result.status}`)}
              </span>
            </div>
            <div className="mt-6">
              <ReferralTimeline report={{ submittedAt: result.submittedAt }} />
            </div>
            <p className="mt-6 rounded-xl bg-ivory/70 p-3 text-xs leading-relaxed text-ink/60">
              {t('track.privacyNote')}
            </p>
          </Reveal>
        )}
      </div>
    </div>
  );
}
