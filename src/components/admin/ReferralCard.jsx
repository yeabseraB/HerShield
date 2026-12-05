import { useState } from 'react';
import { ArrowRight, MessageSquarePlus } from 'lucide-react';
import StatusBadge from '../common/StatusBadge';
import { STATUS_LABELS } from '../../data/mockReports';
import { useLanguage } from '../../context/LanguageContext';

const REFERRAL_STATUSES = ['assigned', 'responded', 'progress', 'completed'];

export default function ReferralCard({ referral, providers, onAssign, onStatus, onNote }) {
  const { t } = useLanguage();
  const [note, setNote] = useState('');
  const [providerId, setProviderId] = useState('');

  return (
    <article className="card p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="font-mono text-sm font-bold text-burnt">{referral.reportRef}</p>
          <p className="mt-0.5 text-xs text-ink/55">
            {t(`cat.${referral.category}`)} · {new Date(referral.assignedAt).toLocaleDateString()}
          </p>
        </div>
        <StatusBadge status={referral.status} label={t(`status.${referral.status}`)} />
      </div>

      <p className="mt-3 text-sm font-semibold text-charcoal">{referral.providerName}</p>

      {/* Status update */}
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <label htmlFor={`status-${referral.id}`} className="text-xs font-semibold text-ink/60">{/* status */}</label>
        <select
          id={`status-${referral.id}`}
          value={referral.status}
          onChange={(e) => onStatus?.(referral.id, e.target.value)}
          className="input !w-auto !py-1.5 !text-xs"
        >
          {REFERRAL_STATUSES.map((s) => (
            <option key={s} value={s}>{t(`status.${s}`)}</option>
          ))}
        </select>
        <ArrowRight size={13} className="text-ink/30" aria-hidden="true" />
        <span className="text-[11px] text-ink/40">{t('ref.updated')} {new Date(referral.updatedAt).toLocaleString()}</span>
      </div>

      {/* Reassign */}
      <div className="mt-3 flex gap-2">
        <select value={providerId} onChange={(e) => setProviderId(e.target.value)} className="input !flex-1 !py-1.5 !text-xs" aria-label="Select provider">
          <option value="">{t('ref.reassign')}</option>
          {providers.map((p) => (
            <option key={p.id} value={p.id}>{p.name}</option>
          ))}
        </select>
        <button
          type="button"
          disabled={!providerId}
          onClick={() => {
            const p = providers.find((x) => x.id === providerId);
            if (p) onAssign?.(referral.reportRef, p);
            setProviderId('');
          }}
          className="btn-secondary !px-3 !py-1.5 !text-xs disabled:opacity-40"
        >
          {t('ref.assign')}
        </button>
      </div>

      {/* Timeline */}
      <details className="mt-4">
        <summary className="cursor-pointer text-xs font-bold uppercase tracking-wider text-ink/50 hover:text-charcoal">
          {t('ref.timeline')} ({referral.timeline?.length || 0})
        </summary>
        <ul className="mt-3 space-y-2 border-l-2 border-line pl-4">
          {(referral.timeline || []).map((e, i) => (
            <li key={i} className="text-xs">
              <span className="font-semibold text-charcoal">{e.label}</span>
              <span className="block text-ink/45">{new Date(e.at).toLocaleString()} · {e.by}</span>
            </li>
          ))}
        </ul>
      </details>

      {/* Internal notes */}
      <div className="mt-4 border-t border-line/60 pt-4">
        <p className="text-xs font-bold uppercase tracking-wider text-ink/50">{t('ref.internalNotes')}</p>
        <ul className="mt-2 space-y-2">
          {(referral.notes || []).map((n, i) => (
            <li key={i} className="rounded-lg bg-ivory/70 px-3 py-2 text-xs text-ink/75">
              {n.text}
              <span className="mt-0.5 block text-[10px] text-ink/40">{new Date(n.at).toLocaleString()} · {n.by}</span>
            </li>
          ))}
          {!referral.notes?.length && <li className="text-xs text-ink/40">{t('ref.noNotes')}</li>}
        </ul>
        <form
          className="mt-3 flex gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            if (note.trim()) {
              onNote?.(referral.id, note.trim());
              setNote('');
            }
          }}
        >
          <label htmlFor={`note-${referral.id}`} className="sr-only">{t('ref.addNote')}</label>
          <input
            id={`note-${referral.id}`}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder={t('ref.notePlaceholder')}
            className="input !flex-1 !py-1.5 !text-xs"
          />
          <button type="submit" className="btn-secondary !px-3 !py-1.5 !text-xs">
            <MessageSquarePlus size={13} aria-hidden="true" />
          </button>
        </form>
      </div>
    </article>
  );
}
