import { Link } from 'react-router-dom';
import { ArrowRight, HeartHandshake, Network, Eye, MessagesSquare, ShieldCheck } from 'lucide-react';
import heroPortrait from '../../assets/images/hero-portrait.jpg';
import communityImg from '../../assets/images/community-awareness.jpg';
import ethiopianGirl from '../../assets/images/ethiopian-girl.jpg';
import Reveal from '../../components/common/Reveal';
import { useLanguage } from '../../context/LanguageContext';

const POINTS = [
  { icon: HeartHandshake, key: 'point1' },
  { icon: Network, key: 'point2' },
  { icon: MessagesSquare, key: 'point3' },
  { icon: Eye, key: 'point4' },
  { icon: ShieldCheck, key: 'point5' },
];

export default function About() {
  const { t } = useLanguage();
  return (
    <div className="bg-cream">
      <section className="mx-auto max-w-7xl px-4 pb-16 pt-16 sm:px-6 lg:px-8 lg:pt-24">
        <Reveal className="max-w-3xl">
          <p className="eyebrow">TILA</p>
          <h1 className="section-title mt-4">{t('about.title')}</h1>
          <p className="mt-6 text-lg leading-relaxed text-ink/75">{t('about.p1')}</p>
          <p className="mt-4 leading-relaxed text-ink/70">{t('about.p2')}</p>
        </Reveal>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {POINTS.map(({ icon: Icon, key }, i) => (
            <Reveal key={key} delay={i * 70}>
              <div className="card flex h-full items-start gap-4 p-6">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-terracotta/10 text-terracotta">
                  <Icon size={20} aria-hidden="true" />
                </span>
                <p className="pt-1.5 text-sm font-semibold leading-relaxed text-charcoal">{t(`about.${key}`)}</p>
              </div>
            </Reveal>
          ))}
          <Reveal delay={POINTS.length * 70}>
            <Link to="/report" className="card flex h-full flex-col justify-between bg-charcoal p-6 text-soft transition-transform hover:-translate-y-1">
              <p className="font-serif text-xl font-semibold">{t('cta.title')}</p>
              <span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-sand">
                {t('cta.primary')} <ArrowRight size={15} aria-hidden="true" />
              </span>
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-3">
          <Reveal>
            <div className="overflow-hidden rounded-[2rem] rounded-tr-[5rem] border-4 border-ivory shadow-card">
              <img src={heroPortrait} alt="Portrait representing dignity, strength, and identity" className="aspect-[4/3] w-full object-cover" />
            </div>
          </Reveal>
          <Reveal delay={100}>
            <figure>
              <div className="overflow-hidden rounded-[2rem] border-4 border-soft shadow-card">
                <img src={ethiopianGirl} alt="Young Ethiopian girl in traditional dress, representing hope and dignity" className="aspect-[4/5] w-full object-cover" />
              </div>
              <figcaption className="mt-2 text-center text-[10px] text-ink/45">
                Photo: Rod Waddington · CC BY-SA 2.0 · Wikimedia Commons
              </figcaption>
            </figure>
          </Reveal>
          <Reveal delay={200}>
            <div className="overflow-hidden rounded-[2rem] rounded-bl-[5rem] border-4 border-soft shadow-card">
              <img src={communityImg} alt="Community awareness and solidarity" className="aspect-[4/3] w-full object-cover" />
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
