import { Link } from 'react-router-dom';
import { Globe, Share2, AtSign, Mail, Phone, MapPin } from 'lucide-react';
import Logo from './Logo';
import { useLanguage } from '../../context/LanguageContext';

const SOCIALS = [
  { icon: Globe, label: 'Website', href: '#' },
  { icon: Share2, label: 'Share', href: '#' },
  { icon: AtSign, label: 'Social', href: '#' },
];

export default function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();
  return (
    <footer className="bg-charcoal text-soft">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo dark />
            <p className="mt-4 text-sm leading-relaxed text-soft/70">{t('footer.tagline')}</p>
            <div className="mt-5 flex gap-2">
              {SOCIALS.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="rounded-full border border-soft/20 p-2.5 text-soft/70 transition-colors hover:bg-terracotta hover:text-soft focus:outline-none focus-visible:ring-2 focus-visible:ring-sand"
                >
                  <Icon size={16} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Footer explore">
            <h3 className="eyebrow !text-sand">{t('footer.explore')}</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link className="text-soft/75 hover:text-soft" to="/about">{t('nav.about')}</Link></li>
              <li><Link className="text-soft/75 hover:text-soft" to="/services">{t('nav.services')}</Link></li>
              <li><Link className="text-soft/75 hover:text-soft" to="/assistant">{t('nav.ai')}</Link></li>
              <li><Link className="text-soft/75 hover:text-soft" to="/find-help">{t('nav.findHelp')}</Link></li>
              <li><Link className="text-soft/75 hover:text-soft" to="/directory">{t('dir.title')}</Link></li>
            </ul>
          </nav>

          <nav aria-label="Footer support">
            <h3 className="eyebrow !text-sand">{t('footer.support')}</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link className="text-soft/75 hover:text-soft" to="/report">{t('report.title')}</Link></li>
              <li><Link className="text-soft/75 hover:text-soft" to="/track">{t('track.title')}</Link></li>
              <li><Link className="text-soft/75 hover:text-soft" to="/map">{t('map.title')}</Link></li>
              <li><Link className="text-soft/75 hover:text-soft" to="/privacy">{t('footer.privacy')}</Link></li>
            </ul>
          </nav>

          <div>
            <h3 className="eyebrow !text-sand">{t('footer.contact')}</h3>
            <ul className="mt-4 space-y-3 text-sm text-soft/75">
              <li className="flex items-start gap-2.5">
                <Mail size={15} className="mt-0.5 shrink-0 text-sand" aria-hidden="true" />
                <span>support@tila.org</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone size={15} className="mt-0.5 shrink-0 text-sand" aria-hidden="true" />
                <span>Addis Ababa, Ethiopia</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin size={15} className="mt-0.5 shrink-0 text-sand" aria-hidden="true" />
                <span>Ethiopia</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-soft/15 pt-6 text-xs text-soft/55 sm:flex-row sm:items-center">
          <p>{t('footer.rights')} © {year}</p>
          <p>{t('footer.demoData')}</p>
        </div>
      </div>
    </footer>
  );
}
