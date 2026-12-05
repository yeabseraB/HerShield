export default function KPICard({ label, value, icon: Icon, accent = 'text-terracotta bg-terracotta/10' }) {
  return (
    <div className="card flex items-center gap-4 p-5">
      <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${accent}`}>
        <Icon size={22} aria-hidden="true" />
      </span>
      <div className="min-w-0">
        <p className="truncate text-xs font-semibold uppercase tracking-wide text-ink/55">{label}</p>
        <p className="font-serif text-2xl font-semibold text-charcoal">{value}</p>
      </div>
    </div>
  );
}
