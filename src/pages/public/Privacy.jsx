import Reveal from '../../components/common/Reveal';
import { ShieldCheck, EyeOff, Database, Users } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

// Plain-language privacy notice. Keep claims accurate — do not promise
// anonymity or guarantee browser-history erasure.
const SECTIONS = [
  { icon: EyeOff, titleKey: 'privacy.s1.title', bodyKey: 'privacy.s1.body' },
  { icon: Database, titleKey: 'privacy.s2.title', bodyKey: 'privacy.s2.body' },
  { icon: Users, titleKey: 'privacy.s3.title', bodyKey: 'privacy.s3.body' },
  { icon: ShieldCheck, titleKey: 'privacy.s4.title', bodyKey: 'privacy.s4.body' },
];

export default function Privacy() {
  const { t } = useLanguage();
  return (
    <div className="bg-cream py-14 lg:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <Reveal>
          <p className="eyebrow">{t('footer.privacy')}</p>
          <h1 className="section-title mt-3">{t('privacy.title')}</h1>
          <p className="mt-4 text-ink/70">{t('privacy.intro')}</p>
        </Reveal>
        <div className="mt-10 space-y-4">
          {SECTIONS.map(({ icon: Icon, titleKey, bodyKey }, i) => (
            <Reveal key={titleKey} delay={i * 60}>
              <div className="card flex items-start gap-4 p-6">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-ivory text-burnt">
                  <Icon size={19} aria-hidden="true" />
                </span>
                <div>
                  <h2 className="font-serif text-lg font-semibold text-charcoal">{t(titleKey)}</h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink/70">{t(bodyKey)}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
