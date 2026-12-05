import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';

// Persistent language selector. Persists choice in localStorage via context.
export default function LanguageSelector({ dark = false }) {
  const { lang, setLang, languages } = useLanguage();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const current = languages.find((l) => l.code === lang);

  useEffect(() => {
    function onClick(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta ${
          dark
            ? 'border-soft/30 text-soft hover:bg-soft/10'
            : 'border-charcoal/15 text-charcoal hover:bg-ivory'
        }`}
      >
        <span className="uppercase tracking-wide">{lang}</span>
        <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">
          <path d="M2 3.5L5 6.5 8 3.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </button>
      {open && (
        <ul
          role="listbox"
          aria-label="Language"
          className="absolute right-0 z-50 mt-2 w-44 overflow-hidden rounded-2xl border border-line bg-soft shadow-card"
        >
          {languages.map((l) => (
            <li key={l.code}>
              <button
                type="button"
                role="option"
                aria-selected={l.code === lang}
                onClick={() => {
                  setLang(l.code);
                  setOpen(false);
                }}
                className={`flex w-full items-center justify-between px-4 py-2.5 text-left text-sm transition-colors hover:bg-ivory ${
                  l.code === lang ? 'font-bold text-terracotta' : 'text-charcoal'
                }`}
              >
                <span className={l.code === 'am' || l.code === 'ti' || l.code === 'om' ? 'font-ethiopic' : ''}>
                  {l.native}
                </span>
                <span className="text-[10px] uppercase tracking-wide text-ink/50">{l.label}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
