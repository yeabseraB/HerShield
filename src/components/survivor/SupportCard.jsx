import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export default function SupportCard({ icon: Icon, title, description, to = '/services', accent = 'terracotta' }) {
  const { t } = useLanguage();
  const accents = {
    terracotta: 'bg-terracotta/10 text-terracotta group-hover:bg-terracotta group-hover:text-soft',
    copper: 'bg-copper/15 text-copper group-hover:bg-copper group-hover:text-soft',
    sand: 'bg-sand/25 text-burnt group-hover:bg-sand group-hover:text-charcoal',
    ribbon: 'bg-ribbon/10 text-ribbon group-hover:bg-ribbon group-hover:text-soft',
  };
  return (
    <article className="card group flex flex-col p-7 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_28px_55px_-30px_rgba(36,23,25,0.55)]">
      <div className={`mb-5 flex h-12 w-12 items-center justify-center rounded-2xl transition-colors duration-300 ${accents[accent]}`}>
        <Icon size={22} aria-hidden="true" />
      </div>
      <h3 className="font-serif text-xl font-semibold text-charcoal">{title}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/70">{description}</p>
      <Link
        to={to}
        className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-terracotta transition-colors hover:text-burnt focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta rounded-full"
      >
        {t('services.explore')}
        <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
      </Link>
    </article>
  );
}
