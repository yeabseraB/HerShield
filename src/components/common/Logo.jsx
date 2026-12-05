// TILA emblem — circular badge inspired by the GBV awareness ribbon
// concept: a protected/empowered figure, subtle purple ribbon, terracotta tones.
export default function Logo({ dark = false, compact = false }) {
  const wordColor = dark ? '#FFFDFC' : '#241719';
  const subColor = dark ? 'rgba(255,253,252,0.65)' : 'rgba(36,23,25,0.6)';
  return (
    <span className="inline-flex items-center gap-3 select-none" aria-label="TILA">
      <svg width={compact ? 36 : 44} height={compact ? 36 : 44} viewBox="0 0 64 64" role="img" aria-hidden="true">
        <circle cx="32" cy="32" r="30" fill="#F2DFC7" />
        <circle cx="32" cy="32" r="30" fill="none" stroke="#B76B42" strokeWidth="2" />
        <circle cx="32" cy="32" r="24" fill="none" stroke="#D65A24" strokeWidth="1.5" strokeDasharray="3 4" />
        <circle cx="32" cy="23" r="4.5" fill="#241719" />
        <path d="M32 29c-5.5 0-9 3.4-9 8.5V42h18v-4.5c0-5.1-3.5-8.5-9-8.5z" fill="#D65A24" />
        <path d="M14 40c6-6 30-6 36 0" fill="none" stroke="#6B3FA0" strokeWidth="3" strokeLinecap="round" />
        <path d="M18 44.5c5-4 23-4 28 0" fill="none" stroke="#6B3FA0" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
      </svg>
      {!compact && (
        <span className="leading-none">
          <span className="block font-serif text-xl font-semibold tracking-[0.18em]" style={{ color: wordColor }}>
            TILA
          </span>
          <span className="block text-[9px] font-semibold uppercase tracking-[0.22em] mt-1" style={{ color: subColor }}>
            Support · Dignity · Empowerment
          </span>
        </span>
      )}
    </span>
  );
}
