import { Loader2 } from 'lucide-react';

export default function LoadingSpinner({ label = 'Loading…', className = '' }) {
  return (
    <div className={`flex items-center justify-center gap-2 py-10 text-ink/60 ${className}`} role="status">
      <Loader2 className="animate-spin" size={18} aria-hidden="true" />
      <span className="text-sm">{label}</span>
    </div>
  );
}
