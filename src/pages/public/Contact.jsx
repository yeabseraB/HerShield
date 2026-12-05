import { Mail, Phone, MapPin, ShieldCheck, Clock } from 'lucide-react';
import Reveal from '../../components/common/Reveal';
import { useLanguage } from '../../context/LanguageContext';

export default function Contact() {
  const { t } = useLanguage();
  const items = [
    { icon: Mail, title: t('contact.email'), value: 'support@tila.org' },
    { icon: Phone, title: t('contact.phone'), value: t('contact.phoneVal') },
    { icon: MapPin, title: t('contact.location'), value: t('contact.locationVal') },
  ];
  return (
    <div className="bg-cream py-14 lg:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center">
          <p className="eyebrow">{t('footer.contact')}</p>
          <h1 className="section-title mt-3">{t('footer.contact')}</h1>
          <p className="mx-auto mt-4 max-w-xl text-ink/70">{t('contact.intro')}</p>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-3">
          {items.map(({ icon: Icon, title, value }, i) => (
            <Reveal key={title} delay={i * 70}>
              <div className="card flex items-start gap-4 p-6">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-terracotta/10 text-terracotta">
                  <Icon size={19} aria-hidden="true" />
                </span>
                <div>
                  <h2 className="text-sm font-bold text-charcoal">{title}</h2>
                  <p className="mt-1 text-sm text-ink/65">{value}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={150} className="card mt-8 flex flex-col items-start gap-4 border-l-4 !border-l-copper p-6 sm:flex-row sm:items-center">
          <ShieldCheck size={22} className="shrink-0 text-copper" aria-hidden="true" />
          <div>
            <h2 className="text-sm font-bold text-charcoal">{t('contact.privacyTitle')}</h2>
            <p className="mt-1 text-sm leading-relaxed text-ink/65">{t('contact.privacyBody')}</p>
          </div>
          <Clock size={18} className="ml-auto hidden shrink-0 text-ink/30 sm:block" aria-hidden="true" />
        </Reveal>
      </div>
    </div>
  );
}
