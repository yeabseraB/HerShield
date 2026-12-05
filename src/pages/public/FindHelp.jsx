import { Link } from 'react-router-dom';
import { FilePlus2, MapPin, MessageCircle, Search, ArrowRight } from 'lucide-react';
import Reveal from '../../components/common/Reveal';
import { useLanguage } from '../../context/LanguageContext';

const OPTIONS = [
  { icon: FilePlus2, titleKey: 'fh.o1.title', descKey: 'fh.o1.desc', to: '/report', ctaKey: 'fh.o1.cta' },
  { icon: MessageCircle, titleKey: 'fh.o2.title', descKey: 'fh.o2.desc', to: '/assistant', ctaKey: 'fh.o2.cta' },
  { icon: Search, titleKey: 'fh.o3.title', descKey: 'fh.o3.desc', to: '/directory', ctaKey: 'fh.o3.cta' },
  { icon: MapPin, titleKey: 'fh.o4.title', descKey: 'fh.o4.desc', to: '/map', ctaKey: 'fh.o4.cta' },
];

export default function FindHelp() {
  const { t } = useLanguage();
  return (
    <div className="bg-cream py-14 lg:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center">
          <p className="eyebrow">{t('nav.findHelp')}</p>
          <h1 className="section-title mt-3">{t('nav.findHelp')}</h1>
          <p className="mx-auto mt-4 max-w-xl text-ink/70">{t('fh.subtitle')}</p>
        </Reveal>
        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {OPTIONS.map(({ icon: Icon, titleKey, descKey, to, ctaKey }, i) => (
            <Reveal key={to} delay={i * 70}>
              <Link to={to} className="card group flex h-full flex-col p-7 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_28px_55px_-30px_rgba(36,23,25,0.55)]">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-terracotta/10 text-terracotta">
                  <Icon size={22} aria-hidden="true" />
                </span>
                <h2 className="mt-5 font-serif text-xl font-semibold text-charcoal">{t(titleKey)}</h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/70">{t(descKey)}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-terracotta">
                  {t(ctaKey)} <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
        <Reveal delay={300} className="mt-10 rounded-2xl border border-copper/30 bg-ivory/60 p-5 text-center text-sm text-ink/70">
          {t('fh.emergency')}
        </Reveal>
      </div>
    </div>
  );
}
