import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, ShieldCheck, HeartPulse, Scale, Brain, Home, Copy, CheckCheck } from 'lucide-react';
import { reportService } from '../../services/reportService';
import { LANGUAGES } from '../../data/translations';
import { useLanguage } from '../../context/LanguageContext';
import LoadingSpinner from '../common/LoadingSpinner';

const CATEGORIES = [
  { id: 'healthcare', icon: HeartPulse, labelKey: 'services.healthcare' },
  { id: 'legal', icon: Scale, labelKey: 'services.legal' },
  { id: 'psychological', icon: Brain, labelKey: 'services.psychological' },
  { id: 'protection', icon: Home, labelKey: 'services.protection' },
];

const URGENCY = ['low', 'medium', 'high'];
const CONTACT_OPTS = ['none', 'phone', 'message'];

const STEPS = 6;

export default function ReportWizard() {
  const { t, lang } = useLanguage();
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);
  const [copied, setCopied] = useState(false);

  const [form, setForm] = useState({
    category: '',
    details: '',
    language: lang,
    urgency: 'low',
    contactPreference: 'none',
    contactValue: '',
    consent: false,
  });

  const set = (k, v) => {
    setForm((f) => ({ ...f, [k]: v }));
    setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const validate = () => {
    const e = {};
    if (step === 0 && !form.category) e.category = t('report.errCategory');
    if (step === 5 && !form.consent) e.consent = t('report.consentRequired');
    if (step === 3 && form.contactPreference !== 'none' && !form.contactValue.trim()) {
      e.contactValue = t('report.errContact');
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const next = () => {
    if (validate()) setStep((s) => Math.min(s + 1, STEPS - 1));
  };
  const back = () => setStep((s) => Math.max(s - 1, 0));

  const submit = async () => {
    if (!validate() || submitting) return;
    setSubmitting(true);
    try {
      const record = await reportService.submit({
        category: form.category,
        details: form.details || undefined,
        language: form.language,
        urgency: form.urgency,
        contactPreference: form.contactPreference,
        consent: form.consent,
      });
      setResult(record);
    } catch {
      setErrors({ submit: t('report.errSubmit') });
    } finally {
      setSubmitting(false);
    }
  };

  if (result) {
    return (
      <div className="card mx-auto max-w-xl p-8 text-center">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-terracotta/15 text-terracotta">
          <Check size={26} aria-hidden="true" />
        </span>
        <h2 className="mt-5 font-serif text-2xl font-semibold text-charcoal">{t('report.doneTitle')}</h2>
        <p className="mt-3 text-sm leading-relaxed text-ink/70">{t('report.doneBody')}</p>
        <div className="mt-6 rounded-2xl border-2 border-dashed border-terracotta/40 bg-ivory/60 p-5">
          <p className="text-xs font-bold uppercase tracking-widest text-ink/50">{t('report.refCode')}</p>
          <p className="mt-1 font-mono text-2xl font-bold tracking-wider text-burnt">{result.ref}</p>
          <button
            type="button"
            onClick={() => {
              navigator.clipboard?.writeText(result.ref).catch(() => {});
              setCopied(true);
              setTimeout(() => setCopied(false), 2000);
            }}
            className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-terracotta hover:text-burnt"
          >
            {copied ? <CheckCheck size={13} aria-hidden="true" /> : <Copy size={13} aria-hidden="true" />}
            {copied ? t('report.copied') : t('report.copyCode')}
          </button>
        </div>
        <p className="mt-4 text-xs text-ink/55">{t('report.doneNote')}</p>
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <Link to={`/track?ref=${encodeURIComponent(result.ref)}`} className="btn-primary">
            {t('track.title')}
          </Link>
          <Link to="/" className="btn-secondary">
            {t('nav.home')}
          </Link>
        </div>
      </div>
    );
  }

  const stepTitle = useMemo(
    () => [
      t('report.category'),
      t('report.details'),
      t('report.language'),
      t('report.contact'),
      t('report.consent'),
      t('report.review'),
    ],
    [t]
  );

  return (
    <div className="mx-auto max-w-2xl">
      {/* Progress */}
      <ol className="mb-8 flex items-center gap-2" aria-label="Progress">
        {Array.from({ length: STEPS }).map((_, i) => (
          <li key={i} className="flex flex-1 flex-col gap-1.5">
            <div className={`h-1.5 rounded-full transition-colors ${i <= step ? 'bg-terracotta' : 'bg-line'}`} />
            <span className={`text-[10px] font-semibold ${i === step ? 'text-burnt' : 'text-ink/40'}`}>
              {t('report.step')} {i + 1}
            </span>
          </li>
        ))}
      </ol>

      <div className="card p-6 sm:p-8">
        <h2 className="font-serif text-xl font-semibold text-charcoal">{stepTitle[step]}</h2>
        <p className="mt-1 text-xs text-ink/50">
          {t('report.step')} {step + 1} of {STEPS}
        </p>

        {/* Step 0 — category */}
        {step === 0 && (
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {CATEGORIES.map(({ id, icon: Icon, labelKey }) => (
              <button
                key={id}
                type="button"
                onClick={() => set('category', id)}
                aria-pressed={form.category === id}
                className={`flex items-center gap-3 rounded-2xl border-2 p-4 text-left transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta ${
                  form.category === id
                    ? 'border-terracotta bg-terracotta/5'
                    : 'border-line bg-soft hover:border-copper/50'
                }`}
              >
                <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${form.category === id ? 'bg-terracotta text-soft' : 'bg-ivory text-burnt'}`}>
                  <Icon size={19} aria-hidden="true" />
                </span>
                <span className="text-sm font-semibold text-charcoal">{t(labelKey)}</span>
              </button>
            ))}
            {errors.category && <p className="text-xs font-semibold text-burnt sm:col-span-2">{errors.category}</p>}
          </div>
        )}

        {/* Step 1 — details */}
        {step === 1 && (
          <div className="mt-6 space-y-5">
            <div>
              <label htmlFor="details" className="label">
                {t('report.details')} <span className="normal-case font-medium text-ink/40">({t('report.optional')})</span>
              </label>
              <textarea
                id="details"
                rows={5}
                value={form.details}
                onChange={(e) => set('details', e.target.value)}
                placeholder={t('report.detailsPlaceholder')}
                className="input resize-none"
                maxLength={1000}
              />
              <p className="mt-1 text-right text-[10px] text-ink/40">{form.details.length}/1000</p>
            </div>
            <div>
              <span className="label">{t('report.urgency')}</span>
              <div className="space-y-2">
                {URGENCY.map((u) => (
                  <label key={u} className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-sm transition-colors ${form.urgency === u ? 'border-terracotta bg-terracotta/5 font-semibold' : 'border-line bg-soft hover:border-copper/50'}`}>
                    <input
                      type="radio"
                      name="urgency"
                      checked={form.urgency === u}
                      onChange={() => set('urgency', u)}
                      className="accent-[#D65A24]"
                    />
                    {t(`report.urgency.${u}`)}
                  </label>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Step 2 — language */}
        {step === 2 && (
          <div className="mt-6">
            <label htmlFor="lang-select" className="label">{t('report.language')}</label>
            <select
              id="lang-select"
              value={form.language}
              onChange={(e) => set('language', e.target.value)}
              className="input"
            >
              {LANGUAGES.map((l) => (
                <option key={l.code} value={l.code}>
                  {l.native} — {l.label}
                </option>
              ))}
            </select>
            <p className="mt-3 text-xs text-ink/55">
              {t('report.langNote')}
            </p>
          </div>
        )}

        {/* Step 3 — contact preference */}
        {step === 3 && (
          <div className="mt-6 space-y-5">
            <p className="text-sm text-ink/70">{t('report.contact')}</p>
            <div className="space-y-2">
              {CONTACT_OPTS.map((c) => (
                <label key={c} className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-sm transition-colors ${form.contactPreference === c ? 'border-terracotta bg-terracotta/5 font-semibold' : 'border-line bg-soft hover:border-copper/50'}`}>
                  <input
                    type="radio"
                    name="contact"
                    checked={form.contactPreference === c}
                    onChange={() => set('contactPreference', c)}
                    className="accent-[#D65A24]"
                  />
                  {t(`report.contact.${c}`)}
                </label>
              ))}
            </div>
            {form.contactPreference !== 'none' && (
              <div>
                <label htmlFor="contact-value" className="label">
                  {form.contactPreference === 'phone' ? t('report.phoneLabel') : t('report.contactDetailLabel')}{' '}
                  <span className="normal-case font-medium text-ink/40">({t('report.optional')})</span>
                </label>
                <input
                  id="contact-value"
                  type="text"
                  value={form.contactValue}
                  onChange={(e) => set('contactValue', e.target.value)}
                  className="input"
                  autoComplete="off"
                />
                {errors.contactValue && <p className="mt-1 text-xs font-semibold text-burnt">{errors.contactValue}</p>}
              </div>
            )}
          </div>
        )}

        {/* Step 4 — consent */}
        {step === 4 && (
          <div className="mt-6 space-y-5">
            <div className="flex gap-3 rounded-2xl border border-copper/30 bg-ivory/60 p-4">
              <ShieldCheck size={20} className="mt-0.5 shrink-0 text-copper" aria-hidden="true" />
              <p className="text-sm leading-relaxed text-ink/80">{t('report.consent')}</p>
            </div>
            <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-line bg-soft p-4">
              <input
                type="checkbox"
                checked={form.consent}
                onChange={(e) => set('consent', e.target.checked)}
                className="mt-0.5 h-4 w-4 accent-[#D65A24]"
              />
              <span className="text-sm font-semibold text-charcoal">{t('report.confirmCheckbox')}</span>
            </label>
            {errors.consent && <p className="text-xs font-semibold text-burnt">{errors.consent}</p>}
          </div>
        )}

        {/* Step 5 — review */}
        {step === 5 && (
          <dl className="mt-6 space-y-3 text-sm">
            {[
              [t('report.category'), CATEGORIES.find((c) => c.id === form.category)?.labelKey ? t(CATEGORIES.find((c) => c.id === form.category).labelKey) : '—'],
              [t('report.urgency'), t(`report.urgency.${form.urgency}`)],
              [t('report.language'), LANGUAGES.find((l) => l.code === form.language)?.native || form.language],
              [t('report.contact'), t(`report.contact.${form.contactPreference}`)],
              [t('report.detailsLabel'), form.details ? t('report.provided') : t('report.noneVal')],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4 border-b border-line/60 pb-2.5">
                <dt className="font-semibold text-ink/60">{k}</dt>
                <dd className="text-right font-medium text-charcoal">{v}</dd>
              </div>
            ))}
            {errors.submit && <p className="text-xs font-semibold text-burnt">{errors.submit}</p>}
          </dl>
        )}

        {/* Controls */}
        <div className="mt-8 flex items-center justify-between">
          <button type="button" onClick={back} disabled={step === 0} className="btn-secondary !px-5 !py-2.5 text-xs disabled:opacity-40">
            <ArrowLeft size={14} aria-hidden="true" /> {t('report.back')}
          </button>
          {step < STEPS - 1 ? (
            <button type="button" onClick={next} className="btn-primary !px-6 !py-2.5 text-xs">
              {t('report.continue')} <ArrowRight size={14} aria-hidden="true" />
            </button>
          ) : (
            <button type="button" onClick={submit} disabled={submitting} className="btn-primary !px-6 !py-2.5 text-xs">
              {submitting ? <LoadingSpinner label="" className="!py-0" /> : t('report.submit')}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
