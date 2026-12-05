import { HeartPulse, Scale, Brain, Home, ArrowRight, ShieldCheck, Globe, HeartHandshake } from 'lucide-react';
import Reveal from '../../components/common/Reveal';
import { useLanguage } from '../../context/LanguageContext';
import { Link } from 'react-router-dom';

const SERVICES = [
  { id: 'healthcare', icon: HeartPulse, accent: 'bg-terracotta/10 text-terracotta' },
  { id: 'legal', icon: Scale, accent: 'bg-copper/15 text-copper' },
  { id: 'psychological', icon: Brain, accent: 'bg-ribbon/10 text-ribbon' },
  { id: 'protection', icon: Home, accent: 'bg-sand/25 text-burnt' },
];

const EXTRA = [
  { icon: ShieldCheck, titleKey: 'svc.extra1.title', descKey: 'svc.extra1.desc' },
  { icon: Globe, titleKey: 'svc.extra2.title', descKey: 'svc.extra2.desc' },
  { icon: HeartHandshake, titleKey: 'svc.extra3.title', descKey: 'svc.extra3.desc' },
];

export default function Services() {
  const { t } = useLanguage();
  return (
    <div className="bg-cream">
      <section className="mx-auto max-w-7xl px-4 pb-16 pt-16 sm:px-6 lg:px-8 lg:pt-24">
        <Reveal className="max-w-2xl">
          <p className="eyebrow">{t('services.title')}</p>
          <h1 className="section-title mt-4">{t('services.title')}</h1>
          <p className="mt-4 text-lg text-ink/70">{t('services.subtitle')}</p>
        </Reveal>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="grid gap-6 sm:grid-cols-2">
          {SERVICES.map(({ id, icon: Icon, accent }, i) => (
            <Reveal key={id} id={id} delay={i * 80}>
              <article className="card group flex h-full flex-col p-8 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_28px_55px_-30px_rgba(36,23,25,0.55)]">
                <span className={`flex h-14 w-14 items-center justify-center rounded-2xl ${accent}`}>
                  <Icon size={26} aria-hidden="true" />
                </span>
                <h2 className="mt-6 font-serif text-2xl font-semibold text-charcoal">{t(`services.${id}`)}</h2>
                <p className="mt-3 flex-1 leading-relaxed text-ink/70">{t(`services.${id}Desc`)}</p>
                <div className="mt-6 flex gap-3">
                  <Link to={`/directory?category=${id}`} className="btn-outline !px-5 !py-2 text-xs">
                    {t('dir.title')} <ArrowRight size={13} aria-hidden="true" />
                  </Link>
                  <Link to={`/map?category=${id}`} className="btn-secondary !px-5 !py-2 text-xs">
                    {t('map.title')}
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-soft py-16">
        <div className="mx-auto grid max-w-7xl gap-5 px-4 sm:grid-cols-3 sm:px-6 lg:px-8">
          {EXTRA.map(({ icon: Icon, titleKey, descKey }, i) => (
            <Reveal key={titleKey} delay={i * 70}>
              <div className="flex items-start gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-ivory text-burnt">
                  <Icon size={18} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-sm font-bold text-charcoal">{t(titleKey)}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink/65">{t(descKey)}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 text-center sm:px-6">
        <Reveal>
          <h2 className="section-title">{t('cta.title')}</h2>
          <div className="mt-8 flex justify-center gap-3">
            <Link to="/report" className="btn-primary">{t('cta.primary')}</Link>
            <Link to="/find-help" className="btn-secondary">{t('nav.findHelp')}</Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
