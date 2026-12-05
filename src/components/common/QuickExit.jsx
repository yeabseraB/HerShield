import { useNavigate } from 'react-router-dom';
import { ShieldAlert } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

// Quick-exit control: navigates away from the site to a neutral page.
// NOTE: this does not guarantee privacy or erase browser history.
export default function QuickExit({ className = '' }) {
  const navigate = useNavigate();
  const { t } = useLanguage();
  return (
    <button
      type="button"
      onClick={() => navigate('/calendar')}
      title={t('qe.title')}
      className={`inline-flex items-center gap-2 rounded-full bg-charcoal px-4 py-2 text-xs font-semibold text-soft transition-colors hover:bg-burnt focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta ${className}`}
    >
      <ShieldAlert size={14} aria-hidden="true" />
      {t('qe.label')}
    </button>
  );
}
