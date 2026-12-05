import { useEffect, useState } from 'react';
import { Plus, X } from 'lucide-react';
import ProviderTable from '../../components/admin/ProviderTable';
import { providerService } from '../../services/providerService';
import { mockProviders, CATEGORIES } from '../../data/mockProviders';
import { useLanguage } from '../../context/LanguageContext';

const emptyForm = { name: '', categories: [], location: '', availability: '', contact: '', languages: 'en', description: '' };

export default function Providers() {
  const { t } = useLanguage();
  const [providers, setProviders] = useState(mockProviders);
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    providerService.list().then(setProviders);
  }, []);

  const toggleCat = (c) =>
    setForm((f) => ({
      ...f,
      categories: f.categories.includes(c) ? f.categories.filter((x) => x !== c) : [...f.categories, c],
    }));

  const openNew = () => {
    setEditing(null);
    setForm(emptyForm);
    setFormOpen(true);
  };

  const openEdit = (p) => {
    setEditing(p);
    setForm({ name: p.name, categories: p.categories, location: p.location, availability: p.availability, contact: p.contact, languages: p.languages.join(', '), description: p.description });
    setFormOpen(true);
  };

  const save = async () => {
    if (!form.name.trim() || !form.categories.length) return;
    const payload = {
      ...form,
      languages: form.languages.split(',').map((s) => s.trim()).filter(Boolean),
      lat: 9.0,
      lng: 38.7,
    };
    if (editing) {
      const updated = await providerService.update(editing.id, payload);
      setProviders((ps) => ps.map((p) => (p.id === editing.id ? updated : p)));
    } else {
      const created = await providerService.create(payload);
      setProviders((ps) => [...ps, created]);
    }
    setFormOpen(false);
    setEditing(null);
  };

  const verify = async (id, verified) => {
    const updated = await providerService.setVerified(id, verified);
    setProviders((ps) => ps.map((p) => (p.id === id ? { ...p, ...updated } : p)));
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm text-ink/60">{t('admin.providers.subtitle')}</p>
        <button type="button" onClick={openNew} className="btn-primary !px-4 !py-2 text-xs">
          <Plus size={14} aria-hidden="true" /> {t('admin.providers.add')}
        </button>
      </div>

      <ProviderTable providers={providers} onVerify={verify} onEdit={openEdit} />

      {formOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/50 p-4" role="dialog" aria-modal="true" aria-label="Provider form" onClick={() => setFormOpen(false)}>
          <div className="card max-h-[90vh] w-full max-w-lg overflow-y-auto p-7" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-xl font-semibold text-charcoal">{editing ? t('admin.providers.edit') : t('admin.providers.add')}</h2>
              <button type="button" onClick={() => setFormOpen(false)} className="rounded-full p-1.5 text-ink/50 hover:bg-ivory" aria-label={t('common.close')}><X size={18} /></button>
            </div>
            <div className="mt-5 space-y-4">
              <div>
                <label htmlFor="pf-name" className="label">{t('admin.providers.orgName')}</label>
                <input id="pf-name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input" />
              </div>
              <div>
                <span className="label">{t('admin.providers.categories')}</span>
                <div className="flex flex-wrap gap-2">
                  {CATEGORIES.map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => toggleCat(c)}
                      aria-pressed={form.categories.includes(c)}
                      className={`rounded-full border px-3 py-1.5 text-xs font-semibold ${form.categories.includes(c) ? 'border-terracotta bg-terracotta text-soft' : 'border-line bg-soft text-ink/70'}`}
                    >
                      {t(`cat.${c}`)}
                    </button>
                  ))}
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="pf-loc" className="label">{t('admin.providers.location')}</label>
                  <input id="pf-loc" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} className="input" />
                </div>
                <div>
                  <label htmlFor="pf-avail" className="label">{t('dir.availability')}</label>
                  <input id="pf-avail" value={form.availability} onChange={(e) => setForm({ ...form, availability: e.target.value })} className="input" />
                </div>
              </div>
              <div>
                <label htmlFor="pf-contact" className="label">{t('dir.contact')}</label>
                <input id="pf-contact" value={form.contact} onChange={(e) => setForm({ ...form, contact: e.target.value })} className="input" />
              </div>
              <div>
                <label htmlFor="pf-lang" className="label">{t('adm.langsCsv')}</label>
                <input id="pf-lang" value={form.languages} onChange={(e) => setForm({ ...form, languages: e.target.value })} className="input" />
              </div>
              <div>
                <label htmlFor="pf-desc" className="label">{t('dir.description')}</label>
                <textarea id="pf-desc" rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="input resize-none" />
              </div>
              <button type="button" onClick={save} disabled={!form.name.trim() || !form.categories.length} className="btn-primary w-full disabled:opacity-50">
                {t('common.save')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
