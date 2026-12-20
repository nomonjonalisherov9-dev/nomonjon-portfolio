'use client';

import { FormEvent, useEffect, useState } from 'react';
import { Pencil, Plus, Trash2, X } from 'lucide-react';
import { ImageUploadField } from '@/components/admin/ImageUploadField';
import { LangTabs } from '@/components/admin/LangTabs';
import { SortableList } from '@/components/admin/SortableList';
import { apiFetch } from '@/lib/api';
import { Experience, Locale, LocalizedText } from '@/lib/types';

const EMPTY_LOC: LocalizedText = { uz: '', ru: '', en: '' };

export default function AdminExperiencesPage() {
  const [items, setItems] = useState<Experience[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Experience | null>(null);
  const [lang, setLang] = useState<Locale>('uz');
  const [company, setCompany] = useState('');
  const [companyLogoUrl, setCompanyLogoUrl] = useState('');
  const [role, setRole] = useState<LocalizedText>(EMPTY_LOC);
  const [description, setDescription] = useState<LocalizedText>(EMPTY_LOC);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [isCurrent, setIsCurrent] = useState(false);
  const [techStackText, setTechStackText] = useState('');
  const [isActive, setIsActive] = useState(true);
  const [saving, setSaving] = useState(false);

  const load = async () => {
    setItems(await apiFetch<Experience[]>('/experiences/admin'));
  };

  useEffect(() => {
    void load();
  }, []);

  const openNew = () => {
    setEditing(null);
    setCompany('');
    setCompanyLogoUrl('');
    setRole({ ...EMPTY_LOC });
    setDescription({ ...EMPTY_LOC });
    setStartDate(new Date().toISOString().slice(0, 10));
    setEndDate('');
    setIsCurrent(true);
    setTechStackText('');
    setIsActive(true);
    setShowForm(true);
  };

  const openEdit = (item: Experience) => {
    setEditing(item);
    setCompany(item.company);
    setCompanyLogoUrl(item.companyLogoUrl || '');
    setRole(item.role);
    setDescription(item.description);
    setStartDate(item.startDate.slice(0, 10));
    setEndDate(item.endDate ? item.endDate.slice(0, 10) : '');
    setIsCurrent(item.isCurrent);
    setTechStackText(item.techStack.join(', '));
    setIsActive(item.isActive);
    setShowForm(true);
  };

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        company,
        companyLogoUrl: companyLogoUrl || null,
        role,
        description,
        startDate,
        endDate: isCurrent || !endDate ? null : endDate,
        isCurrent,
        techStack: techStackText
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
        isActive,
      };
      if (editing) {
        await apiFetch(`/experiences/${editing.id}`, {
          method: 'PATCH',
          body: JSON.stringify(payload),
        });
      } else {
        await apiFetch('/experiences', {
          method: 'POST',
          body: JSON.stringify(payload),
        });
      }
      setShowForm(false);
      await load();
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Rostdan ham o'chirmoqchimisiz?")) return;
    await apiFetch(`/experiences/${id}`, { method: 'DELETE' });
    await load();
  };

  const handleReorder = async (next: Experience[]) => {
    setItems(next);
    await apiFetch('/experiences/reorder', {
      method: 'PATCH',
      body: JSON.stringify({
        items: next.map((item, idx) => ({ id: item.id, order: idx + 1 })),
      }),
    });
  };

  const inputStyle = {
    backgroundColor: 'var(--bg-card-elevated)',
    borderColor: 'var(--border-button)',
  };

  return (
    <div className="max-w-4xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-bold">Ish joylari</h1>
          <p className="mt-1 text-sm" style={{ color: 'var(--text-secondary)' }}>
            Ish tajribangizni 3 tilda boshqaring va Drag &amp; Drop bilan tartiblang
          </p>
        </div>
        <button
          type="button"
          onClick={openNew}
          className="btn-primary-pill inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold"
        >
          <Plus className="h-4 w-4" />
          Yangi ish joyi
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSave} className="stitch-card space-y-4 p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-heading text-base font-bold">
              {editing ? 'Ish joyini tahrirlash' : "Yangi ish joyi qo'shish"}
            </h2>
            <div className="flex items-center gap-3">
              <LangTabs active={lang} onChange={setLang} />
              <button type="button" onClick={() => setShowForm(false)}>
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold">Kompaniya nomi *</label>
              <input
                type="text"
                required
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none focus:border-[var(--accent)]"
                style={inputStyle}
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold">
                Lavozim ({lang.toUpperCase()}) *
              </label>
              <input
                type="text"
                required
                value={role[lang]}
                onChange={(e) => setRole({ ...role, [lang]: e.target.value })}
                className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none focus:border-[var(--accent)]"
                style={inputStyle}
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold">
              Tavsif ({lang.toUpperCase()}) *
            </label>
            <textarea
              rows={3}
              required
              value={description[lang]}
              onChange={(e) => setDescription({ ...description, [lang]: e.target.value })}
              className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none focus:border-[var(--accent)]"
              style={inputStyle}
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1.5 block text-xs font-semibold">Boshlanish sanasi *</label>
              <input
                type="date"
                required
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none focus:border-[var(--accent)]"
                style={inputStyle}
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold">Tugash sanasi</label>
              <input
                type="date"
                disabled={isCurrent}
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none disabled:opacity-50"
                style={inputStyle}
              />
            </div>
            <div className="flex items-end pb-2">
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={isCurrent}
                  onChange={(e) => setIsCurrent(e.target.checked)}
                  className="h-4 w-4 accent-[var(--accent)]"
                />
                <span>Hozirgacha ishlayman</span>
              </label>
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold">
              Texnologiyalar (vergul bilan)
            </label>
            <input
              type="text"
              value={techStackText}
              onChange={(e) => setTechStackText(e.target.value)}
              placeholder="Next.js, NestJS, PostgreSQL"
              className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none focus:border-[var(--accent)]"
              style={inputStyle}
            />
          </div>

          <ImageUploadField
            label="Kompaniya logotipi (ixtiyoriy)"
            value={companyLogoUrl}
            onChange={setCompanyLogoUrl}
            folder="experiences"
          />

          <button
            type="submit"
            disabled={saving}
            className="btn-primary-pill px-6 py-2.5 text-xs font-semibold"
          >
            {saving ? 'Saqlanmoqda...' : 'Saqlash'}
          </button>
        </form>
      )}

      {items.length === 0 ? (
        <div className="stitch-card p-8 text-center text-sm" style={{ color: 'var(--text-muted)' }}>
          Hozircha ish joyi kiritilmagan. Yuqoridagi &ldquo;Yangi ish joyi&rdquo; tugmasini bosing.
        </div>
      ) : (
        <SortableList
          items={items}
          onReorder={handleReorder}
          renderItem={(item) => (
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="font-semibold text-sm">
                  {item.role.uz || item.role.en} —{' '}
                  <span style={{ color: 'var(--accent-link)' }}>{item.company}</span>
                </p>
                <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                  {item.startDate.slice(0, 10)} → {item.isCurrent ? 'Hozirgacha' : item.endDate?.slice(0, 10)}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => openEdit(item)}
                  className="rounded-lg border p-2 hover:border-[var(--accent)]"
                  style={{ borderColor: 'var(--border-button)' }}
                >
                  <Pencil className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => void handleDelete(item.id)}
                  className="rounded-lg border p-2"
                  style={{ borderColor: 'var(--border-button)', color: 'var(--danger-text)' }}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          )}
        />
      )}
    </div>
  );
}
