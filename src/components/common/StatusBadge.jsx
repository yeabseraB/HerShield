const TONES = {
  received: 'bg-sand/25 text-burnt border-sand/50',
  assigned: 'bg-ivory text-ink border-line',
  responded: 'bg-copper/15 text-burnt border-copper/40',
  progress: 'bg-terracotta/15 text-burnt border-terracotta/40',
  completed: 'bg-charcoal/10 text-charcoal border-charcoal/20',
  verified: 'bg-terracotta/15 text-burnt border-terracotta/40',
  pending: 'bg-sand/25 text-burnt border-sand/50',
  active: 'bg-terracotta/15 text-burnt border-terracotta/40',
  inactive: 'bg-charcoal/10 text-ink/70 border-line',
  low: 'bg-ivory text-ink border-line',
  medium: 'bg-sand/25 text-burnt border-sand/50',
  high: 'bg-terracotta/20 text-burnt border-terracotta/50',
  demo: 'bg-ribbon/15 text-ribbon border-ribbon/30',
};

export default function StatusBadge({ status, label }) {
  const tone = TONES[status] || TONES.received;
  return (
    <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${tone}`}>
      {label || status}
    </span>
  );
}
