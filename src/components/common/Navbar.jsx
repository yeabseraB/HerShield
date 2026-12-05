import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, PhoneCall } from 'lucide-react';
import Logo from './Logo';
import LanguageSelector from './LanguageSelector';
import QuickExit from './QuickExit';
import { useLanguage } from '../../context/LanguageContext';

const LINKS = [
  { to: '/', labelKey: 'nav.home', end: true },
  { to: '/about', labelKey: 'nav.about' },
  { to: '/services', labelKey: 'nav.services' },
  { to: '/assistant', labelKey: 'nav.ai' },
  { to: '/find-help', labelKey: 'nav.findHelp' },
  { to: '/contact', labelKey: 'nav.contact' },
];

export default function Navbar() {
  const { t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled ? 'bg-cream/90 backdrop-blur-md shadow-[0_10px_30px_-24px_rgba(36,23,25,0.5)]' : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8" aria-label="Main">
        <Link to="/" aria-label="TILA home" className="shrink-0">
          <Logo />
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {LINKS.map((l) => (
            <li key={l.to}>
              <NavLink
                to={l.to}
                end={l.end}
                className={({ isActive }) =>
                  `rounded-full px-3.5 py-2 text-[13px] font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta ${
                    isActive ? 'text-terracotta' : 'text-charcoal/75 hover:text-charcoal hover:bg-ivory'
                  }`
                }
              >
                {t(l.labelKey)}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-2 lg:flex">
          <LanguageSelector />
          <Link to="/register" className="btn-outline !px-4 !py-1.5 text-xs">
            {t('nav.signup')}
          </Link>
          <Link to="/enter" className="btn-secondary !px-4 !py-1.5 text-xs">
            {t('nav.login')}
          </Link>
          <QuickExit />
          <Link to="/report" className="btn-primary !px-5 !py-2 text-xs">
            <PhoneCall size={14} aria-hidden="true" />
            {t('nav.discreet')}
          </Link>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <LanguageSelector />
          <Link
            to="/enter"
            className="rounded-full border border-charcoal/15 px-3 py-1.5 text-xs font-semibold text-charcoal/75"
          >
            {t('nav.login')}
          </Link>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-label={open ? t('nav.close') : t('nav.menu')}
            className="rounded-full border border-charcoal/15 p-2 text-charcoal focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-line bg-cream/95 backdrop-blur-md lg:hidden">
          <ul className="mx-auto max-w-7xl space-y-1 px-4 py-4 sm:px-6">
            {LINKS.map((l) => (
              <li key={l.to}>
                <NavLink
                  to={l.to}
                  end={l.end}
                  className={({ isActive }) =>
                    `block rounded-xl px-4 py-2.5 text-sm font-semibold ${
                      isActive ? 'bg-ivory text-terracotta' : 'text-charcoal/80'
                    }`
                  }
                >
                  {t(l.labelKey)}
                </NavLink>
              </li>
            ))}
            <li>
              <Link to="/register" className="flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-charcoal/80">
                {t('nav.signup')}
              </Link>
            </li>
            <li>
              <Link to="/enter" className="flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-charcoal/80">
                {t('nav.login')}
              </Link>
            </li>
            <li className="pt-2">
              <Link to="/report" className="btn-primary w-full">
                <PhoneCall size={14} aria-hidden="true" />
                {t('nav.discreet')}
              </Link>
            </li>
            <li className="pt-1">
              <QuickExit className="w-full" />
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
