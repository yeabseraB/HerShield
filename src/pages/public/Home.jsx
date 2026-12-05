import { Link } from 'react-router-dom';
import { HeartPulse, Scale, Brain, Home as HomeIcon, ArrowRight, ShieldCheck, Users, Globe, HandHeart } from 'lucide-react';
import heroPortrait from '../../assets/images/hero-portrait.jpg';
import communityImg from '../../assets/images/community-awareness.jpg';
import ethiopianGirl from '../../assets/images/ethiopian-girl.jpg';
import ChatWindow from '../../components/survivor/ChatWindow';
import ServiceMap from '../../components/survivor/ServiceMap';
import SupportCard from '../../components/survivor/SupportCard';
import Reveal from '../../components/common/Reveal';
import StatusBadge from '../../components/common/StatusBadge';
import { useLanguage } from '../../context/LanguageContext';
import { mockProviders } from '../../data/mockProviders';

const STATS = [
  { value: '24', labelKey: 'stats.services', icon: HandHeart },
  { value: '4', labelKey: 'stats.categories', icon: ShieldCheck },
  { value: '4', labelKey: 'stats.languages', icon: Globe },
  { value: '8', labelKey: 'stats.partners', icon: Users },
];

const SERVICE_ICONS = {
  healthcare: HeartPulse,
  legal: Scale,
  psychological: Brain,
  protection: HomeIcon,
};

export default function Home() {
  const { t } = useLanguage();

  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden bg-ivory">
        {/* organic decorative blobs */}
        <div className="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-sand/25 blur-3xl" aria-hidden="true" />
        <div className="pointer-events-none absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-terracotta/10 blur-3xl" aria-hidden="true" />
        <svg className="pointer-events-none absolute right-[8%] top-16 opacity-30" width="120" height="120" viewBox="0 0 120 120" aria-hidden="true">
          <circle cx="60" cy="60" r="55" fill="none" stroke="#B76B42" strokeWidth="1.5" strokeDasharray="4 6" />
        </svg>

        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 pb-20 pt-14 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:pb-28 lg:pt-20">
          <Reveal>
            <p className="eyebrow">{t('hero.eyebrow')}</p>
            <h1 className="mt-5 font-serif text-4xl font-semibold leading-[1.08] text-charcoal sm:text-5xl lg:text-[3.6rem]">
              {t('hero.title')}
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-ink/75 sm:text-lg">{t('hero.subtitle')}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link to="/report" className="btn-primary">
                {t('hero.ctaPrimary')} <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link to="/services" className="btn-secondary">
                {t('hero.ctaSecondary')}
              </Link>
            </div>
            <p className="mt-8 flex items-center gap-2 text-xs text-ink/50">
              <ShieldCheck size={14} className="text-copper" aria-hidden="true" />
              {t('stats.demoNote')}
            </p>
            <p className="mt-3 text-xs text-ink/55">
              {t('enter.newHere')}{' '}
              <Link to="/register" className="font-semibold text-terracotta hover:text-burnt">
                {t('nav.signup')}
              </Link>
              {' · '}
              {t('reg.haveCode')}{' '}
              <Link to="/enter" className="font-semibold text-terracotta hover:text-burnt">
                {t('nav.login')}
              </Link>
            </p>
          </Reveal>

          <Reveal delay={150}>
            <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
              <div className="absolute -inset-4 rounded-[2.5rem] bg-sand/30 blur-2xl" aria-hidden="true" />
              <div className="relative overflow-hidden rounded-[2.5rem] rounded-tr-[5rem] border-4 border-soft shadow-card">
                <img
                  src={heroPortrait}
                  alt="African woman wearing traditional headwrap and cultural jewelry, surrounded by African landscape artwork"
                  className="aspect-[4/5] w-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-charcoal/70 to-transparent p-6 pt-16">
                  <p className="font-serif text-lg text-soft">{t('hero.overlayQuote')}</p>
                </div>
              </div>
              <div className="absolute -left-4 top-8 rounded-2xl border border-line bg-soft px-4 py-3 shadow-card sm:-left-8">
                <p className="text-[10px] font-bold uppercase tracking-widest text-ink/50">TILA</p>
                <p className="mt-0.5 text-sm font-bold text-burnt">{t('hero.eyebrow')}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* STATS */}
      <section className="border-y border-line/70 bg-soft">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px overflow-hidden px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
          {STATS.map(({ value, labelKey, icon: Icon }, i) => (
            <Reveal key={labelKey} delay={i * 80} className="bg-soft">
              <div className="flex flex-col items-center px-4 py-10 text-center">
                <Icon size={20} className="mb-3 text-terracotta" aria-hidden="true" />
                <span className="font-serif text-4xl font-semibold text-charcoal">{value}</span>
                <span className="mt-2 text-xs font-semibold uppercase tracking-wider text-ink/55">{t(labelKey)}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section className="bg-cream py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <Reveal>
            <div className="relative">
              <div className="overflow-hidden rounded-[2rem] rounded-bl-[5rem] border-4 border-ivory shadow-card">
                <img
                  src={communityImg}
                  alt="Community awareness illustration supporting survivors of gender-based violence"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-4 rounded-2xl bg-terracotta px-6 py-4 text-soft shadow-card sm:-right-8">
                <p className="font-serif text-2xl font-semibold">{t('about.since')}</p>
                <p className="text-xs font-semibold uppercase tracking-widest text-soft/80">{t('about.sinceSub')}</p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <p className="eyebrow">{t('about.eyebrow')}</p>
            <h2 className="section-title mt-4">{t('about.title')}</h2>
            <p className="mt-6 leading-relaxed text-ink/75">{t('about.p1')}</p>
            <p className="mt-4 leading-relaxed text-ink/75">{t('about.p2')}</p>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {['point1', 'point2', 'point3', 'point4', 'point5'].map((k) => (
                <li key={k} className="flex items-start gap-2.5 text-sm text-ink/80">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-terracotta" aria-hidden="true" />
                  {t(`about.${k}`)}
                </li>
              ))}
            </ul>
            <Link to="/about" className="btn-outline mt-8 !px-5 !py-2.5 text-xs">
              {t('nav.about')} <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* SERVICES */}
      <section className="bg-soft py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">{t('services.title')}</p>
            <h2 className="section-title mt-4">{t('services.title')}</h2>
            <p className="mt-4 text-ink/70">{t('services.subtitle')}</p>
          </Reveal>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { id: 'healthcare', accent: 'terracotta' },
              { id: 'legal', accent: 'copper' },
              { id: 'psychological', accent: 'ribbon' },
              { id: 'protection', accent: 'sand' },
            ].map(({ id, accent }, i) => (
              <Reveal key={id} delay={i * 90}>
                <SupportCard
                  icon={SERVICE_ICONS[id]}
                  title={t(`services.${id}`)}
                  description={t(`services.${id}Desc`)}
                  to={`/services#${id}`}
                  accent={accent}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* AI ASSISTANT PREVIEW */}
      <section className="bg-ivory py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <Reveal>
            <p className="eyebrow">{t('ai.eyebrow')}</p>
            <h2 className="section-title mt-4">{t('ai.title')}</h2>
            <p className="mt-5 leading-relaxed text-ink/75">{t('ai.subtitle')}</p>
            <Link to="/assistant" className="btn-primary mt-8">
              {t('ai.cta')} <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <p className="mt-5 max-w-md text-xs leading-relaxed text-ink/50">{t('ai.disclaimer')}</p>
          </Reveal>
          <Reveal delay={120}>
            <ChatWindow compact />
          </Reveal>
        </div>
      </section>

      {/* SERVICE MAP PREVIEW */}
      <section className="bg-cream py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow">{t('map.title')}</p>
              <h2 className="section-title mt-4">{t('map.title')}</h2>
            </div>
            <StatusBadge status="demo" label={t('map.demo')} />
          </Reveal>
          <Reveal delay={120} className="mt-10">
            <ServiceMap providers={mockProviders.slice(0, 5)} height="h-[380px]" />
          </Reveal>
          <div className="mt-6 flex flex-wrap gap-2">
            {['healthcare', 'legal', 'psychological', 'protection'].map((c) => (
              <Link key={c} to={`/map?category=${c}`} className="rounded-full border border-line bg-soft px-4 py-1.5 text-xs font-semibold text-ink/70 transition-colors hover:border-terracotta/50 hover:text-burnt">
                {t(`services.${c}`)}
              </Link>
            ))}
            <Link to="/map" className="rounded-full bg-terracotta px-4 py-1.5 text-xs font-bold text-soft transition-colors hover:bg-burnt">
              {t('map.title')} →
            </Link>
          </div>
        </div>
      </section>

      {/* COMMUNITY */}
      <section className="bg-charcoal py-20 text-soft lg:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <Reveal>
            <p className="eyebrow !text-sand">{t('community.title')}</p>
            <h2 className="mt-4 font-serif text-3xl font-semibold leading-tight sm:text-4xl">{t('community.title')}</h2>
            <p className="mt-6 leading-relaxed text-soft/75">{t('community.p1')}</p>
            <p className="mt-4 leading-relaxed text-soft/75">{t('community.p2')}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/services" className="btn-primary">{t('hero.ctaSecondary')}</Link>
              <Link to="/assistant" className="btn !border border-soft/30 !text-soft hover:!bg-soft/10">{t('nav.ai')}</Link>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="relative">
              <div className="absolute -inset-3 rounded-[2.5rem] border border-sand/25" aria-hidden="true" />
              <img
                src={communityImg}
                alt="Community members coming together in awareness and support"
                className="relative aspect-[4/3] w-full rounded-[2rem] object-cover"
              />
              <figure className="absolute -bottom-8 -left-4 w-32 overflow-hidden rounded-2xl border-4 border-charcoal shadow-card sm:-left-10 sm:w-40">
                <img
                  src={ethiopianGirl}
                  alt="Young Ethiopian girl in traditional dress — hope for the next generation"
                  className="aspect-[4/5] w-full object-cover"
                />
              </figure>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-ivory py-20 lg:py-28">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <Reveal>
            <h2 className="section-title">{t('cta.title')}</h2>
            <p className="mx-auto mt-5 max-w-xl text-ink/70">{t('cta.subtitle')}</p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <Link to="/report" className="btn-primary">{t('cta.primary')}</Link>
              <Link to="/about" className="btn-secondary">{t('cta.secondary')}</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
