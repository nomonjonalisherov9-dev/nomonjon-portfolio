'use client';

import { FormEvent, useEffect, useState } from 'react';
import { Pencil, Plus, Trash2, X } from 'lucide-react';
import { LangTabs } from '@/components/admin/LangTabs';
import { SortableList } from '@/components/admin/SortableList';
import { apiFetch } from '@/lib/api';
import { Locale, LocalizedText, ServiceItem } from '@/lib/types';

const EMPTY_LOC: LocalizedText = { uz: '', ru: '', en: '' };

export default function AdminServicesPage() {
  const [items, setItems] = useState<ServiceItem[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<ServiceItem | null>(null);
  const [lang, setLang] = useState<Locale>('uz');
  const [title, setTitle] = useState<LocalizedText>(EMPTY_LOC);
  const [description, setDescription] = useState<LocalizedText>(EMPTY_LOC);
  const [iconName, setIconName] = useState('Layout');
  const [isActive, setIsActive] = useState(true);
  const [saving, setSaving] = useState(false);

  const load = async () => {
    setItems(await apiFetch<ServiceItem[]>('/services/admin'));
  };

  useEffect(() => {
    void load();
  }, []);

  const openNew = () => {
    setEditing(null);
    setTitle({ ...EMPTY_LOC });
    setDescription({ ...EMPTY_LOC });
    setIconName('Layout');
    setIsActive(true);
    setShowForm(true);
  };

  const openEdit = (item: ServiceItem) => {
    setEditing(item);
    setTitle(item.title);
    setDescription(item.description);
    setIconName(item.iconName || 'Layout');
    setIsActive(item.isActive);
    setShowForm(true);
  };

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = { title, description, iconName: iconName || null, isActive };
      if (editing) {
        await apiFetch(`/services/${editing.id}`, {
          method: 'PATCH',
          body: JSON.stringify(payload),
        });
      } else {
        await apiFetch('/services', {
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
    if (!confirm("Rostdan ham xizmatni o'chirmoqchimisiz?")) return;
    await apiFetch(`/services/${id}`, { method: 'DELETE' });
    await load();
  };

  const handleReorder = async (next: ServiceItem[]) => {
    setItems(next);
    await apiFetch('/services/reorder', {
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
          <h1 className="font-heading text-2xl font-bold">Xizmatlar</h1>
          <p className="mt-1 text-sm" style={{ color: 'var(--text-secondary)' }}>
            Xizmat turlarini 3 tilda boshqaring va Drag &amp; Drop bilan tartiblang
          </p>
        </div>
        <button
          type="button"
          onClick={openNew}
          className="btn-primary-pill inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold"
        >
          <Plus className="h-4 w-4" />
          Yangi xizmat
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSave} className="stitch-card space-y-4 p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-heading text-base font-bold">
              {editing ? 'Xizmatni tahrirlash' : "Yangi xizmat qo'shish"}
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
              <label className="mb-1.5 block text-xs font-semibold">
                Nomi ({lang.toUpperCase()}) *
              </label>
              <input
                type="text"
                required
                value={title[lang]}
                onChange={(e) => setTitle({ ...title, [lang]: e.target.value })}
                className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none focus:border-[var(--accent)]"
                style={inputStyle}
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold">Ikonka nomi</label>
              <select
                value={iconName}
                onChange={(e) => setIconName(e.target.value)}
                className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none"
                style={inputStyle}
              >
                <option value="Layout">Layout</option>
                <option value="Briefcase">Briefcase</option>
                <option value="ShoppingBag">ShoppingBag</option>
                <option value="Layers">Layers</option>
                <option value="Figma">Figma</option>
                <option value="Globe">Globe</option>
                <option value="Code2">Code2</option>
              </select>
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

          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={isActive}
              onChange={(e) => setIsActive(e.target.checked)}
              className="h-4 w-4 accent-[var(--accent)]"
            />
            <span>Faol (saytda ko&apos;rsatish)</span>
          </label>

          <button
            type="submit"
            disabled={saving}
            className="btn-primary-pill px-6 py-2.5 text-xs font-semibold"
          >
            {saving ? 'Saqlanmoqda...' : 'Saqlash'}
          </button>
        </form>
      )}

      <SortableList
        items={items}
        onReorder={handleReorder}
        renderItem={(item) => (
          <div className="flex items-center justify-between gap-4">
            <div className="min-w-0">
              <p className="font-semibold text-sm">{item.title.uz || item.title.en}</p>
              <p className="truncate text-xs" style={{ color: 'var(--text-secondary)' }}>
                {item.description.uz || item.description.en}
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
    </div>
  );
}
