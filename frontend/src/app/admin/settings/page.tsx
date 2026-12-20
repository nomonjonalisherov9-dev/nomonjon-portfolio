'use client';

import { FormEvent, useEffect, useState } from 'react';
import { Eye, EyeOff, Save, Send } from 'lucide-react';
import { ImageUploadField } from '@/components/admin/ImageUploadField';
import { LangTabs } from '@/components/admin/LangTabs';
import { useAdminAuth } from '@/components/admin/AdminAuthContext';
import { apiFetch } from '@/lib/api';
import { Locale, SiteSetting } from '@/lib/types';

export default function AdminSettingsPage() {
  const { user } = useAdminAuth();
  const isAdmin = user?.role === 'ADMIN';
  const [lang, setLang] = useState<Locale>('uz');
  const [form, setForm] = useState<SiteSetting | null>(null);
  const [showBotToken, setShowBotToken] = useState(false);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState('');

  useEffect(() => {
    const endpoint = isAdmin ? '/settings/admin' : '/settings';
    apiFetch<SiteSetting>(endpoint)
      .then(setForm)
      .catch((e) => setNotice(e.message));
  }, [isAdmin]);

  if (!form) {
    return <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>Yuklanmoqda...</p>;
  }

  const setLoc = (
    field:
      | 'availabilityText'
      | 'heroTitle'
      | 'heroSubtitle'
      | 'heroDescription'
      | 'aboutTitle'
      | 'aboutText'
      | 'footerText'
      | 'seoTitle'
      | 'seoDescription',
    val: string,
  ) => {
    setForm((prev) =>
      prev ? { ...prev, [field]: { ...prev[field], [lang]: val } } : prev,
    );
  };

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    if (!isAdmin) return;
    setSaving(true);
    setNotice('');
    try {
      const updated = await apiFetch<SiteSetting>('/settings', {
        method: 'PATCH',
        body: JSON.stringify({
          brandName: form.brandName,
          logoBadge: form.logoBadge,
          logoUrl: form.logoUrl,
          heroImageUrl: form.heroImageUrl,
          isAvailable: form.isAvailable,
          availabilityText: form.availabilityText,
          heroTitle: form.heroTitle,
          heroSubtitle: form.heroSubtitle,
          heroDescription: form.heroDescription,
          aboutTitle: form.aboutTitle,
          aboutText: form.aboutText,
          footerText: form.footerText,
          seoTitle: form.seoTitle,
          seoDescription: form.seoDescription,
          email: form.email || null,
          phone: form.phone || null,
          telegramUrl: form.telegramUrl || null,
          githubUrl: form.githubUrl || null,
          linkedinUrl: form.linkedinUrl || null,
          telegramBotToken: form.telegramBotToken || null,
          telegramChatId: form.telegramChatId || null,
        }),
      });
      setForm(updated);
      setNotice('Sozlamalar muvaffaqiyatli saqlandi!');
    } catch (err) {
      setNotice(err instanceof Error ? err.message : 'Xatolik yuz berdi');
    } finally {
      setSaving(false);
    }
  };

  const inputStyle = {
    backgroundColor: 'var(--bg-card-elevated)',
    borderColor: 'var(--border-button)',
  };

  return (
    <form onSubmit={handleSave} className="max-w-4xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-bold">Sayt va Hero sozlamalari</h1>
          <p className="mt-1 text-sm" style={{ color: 'var(--text-secondary)' }}>
            Brand, Hero matnlari, portret rasm, kontaktlar va SEO ma&apos;lumotlari
          </p>
        </div>
        <LangTabs active={lang} onChange={setLang} />
      </div>

      {!isAdmin && (
        <div
          className="rounded-2xl border p-4 text-xs"
          style={{
            backgroundColor: 'var(--amber-bg)',
            borderColor: 'var(--amber-border)',
            color: 'var(--amber-text)',
          }}
        >
          Sizda EDITOR roli bor — sozlamalarni faqat ko&apos;rishingiz mumkin, tahrirlash faqat ADMIN uchun.
        </div>
      )}

      {/* Brand & Hero Image */}
      <div className="stitch-card space-y-4 p-6">
        <h2 className="font-heading text-base font-bold">Brand va Rasm</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-semibold">Brand nomi</label>
            <input
              type="text"
              value={form.brandName}
              onChange={(e) => setForm({ ...form, brandName: e.target.value })}
              className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none focus:border-[var(--accent)]"
              style={inputStyle}
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold">Logo badge (2 harf)</label>
            <input
              type="text"
              value={form.logoBadge}
              onChange={(e) => setForm({ ...form, logoBadge: e.target.value })}
              className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none focus:border-[var(--accent)]"
              style={inputStyle}
            />
          </div>
        </div>

        <ImageUploadField
          label="Hero portret rasmi"
          value={form.heroImageUrl || ''}
          onChange={(url) => setForm({ ...form, heroImageUrl: url || null })}
          folder="hero"
        />

        <label className="flex items-center gap-2.5 text-sm">
          <input
            type="checkbox"
            checked={form.isAvailable}
            onChange={(e) => setForm({ ...form, isAvailable: e.target.checked })}
            className="h-4 w-4 accent-[var(--accent)]"
          />
          <span>Yangi loyihalar uchun ochiqman (yashil nishonni ko&apos;rsatish)</span>
        </label>
      </div>

      {/* Multilingual Texts */}
      <div className="stitch-card space-y-4 p-6">
        <h2 className="font-heading text-base font-bold">
          Ko&apos;p tilli matnlar ({lang.toUpperCase()})
        </h2>
        <div>
          <label className="mb-1.5 block text-xs font-semibold">Availability matni</label>
          <input
            type="text"
            value={form.availabilityText[lang] || ''}
            onChange={(e) => setLoc('availabilityText', e.target.value)}
            className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none focus:border-[var(--accent)]"
            style={inputStyle}
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold">Hero sarlavha (H1)</label>
          <input
            type="text"
            value={form.heroTitle[lang] || ''}
            onChange={(e) => setLoc('heroTitle', e.target.value)}
            className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none focus:border-[var(--accent)]"
            style={inputStyle}
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold">Hero sub-sarlavha</label>
          <input
            type="text"
            value={form.heroSubtitle[lang] || ''}
            onChange={(e) => setLoc('heroSubtitle', e.target.value)}
            className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none focus:border-[var(--accent)]"
            style={inputStyle}
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold">Hero qisqa tavsif</label>
          <textarea
            rows={3}
            value={form.heroDescription[lang] || ''}
            onChange={(e) => setLoc('heroDescription', e.target.value)}
            className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none focus:border-[var(--accent)]"
            style={inputStyle}
          />
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-semibold">SEO Title</label>
            <input
              type="text"
              value={form.seoTitle[lang] || ''}
              onChange={(e) => setLoc('seoTitle', e.target.value)}
              className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none focus:border-[var(--accent)]"
              style={inputStyle}
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold">Footer matni</label>
            <input
              type="text"
              value={form.footerText[lang] || ''}
              onChange={(e) => setLoc('footerText', e.target.value)}
              className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none focus:border-[var(--accent)]"
              style={inputStyle}
            />
          </div>
        </div>
      </div>

      {/* Contacts */}
      <div className="stitch-card space-y-4 p-6">
        <h2 className="font-heading text-base font-bold">Kontaktlar va ijtimoiy tarmoqlar</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-semibold">Email</label>
            <input
              type="email"
              value={form.email || ''}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none focus:border-[var(--accent)]"
              style={inputStyle}
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold">Telefon</label>
            <input
              type="text"
              value={form.phone || ''}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none focus:border-[var(--accent)]"
              style={inputStyle}
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold">Telegram URL</label>
            <input
              type="text"
              value={form.telegramUrl || ''}
              onChange={(e) => setForm({ ...form, telegramUrl: e.target.value })}
              className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none focus:border-[var(--accent)]"
              style={inputStyle}
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold">GitHub URL</label>
            <input
              type="text"
              value={form.githubUrl || ''}
              onChange={(e) => setForm({ ...form, githubUrl: e.target.value })}
              className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none focus:border-[var(--accent)]"
              style={inputStyle}
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold">LinkedIn URL</label>
            <input
              type="text"
              value={form.linkedinUrl || ''}
              onChange={(e) => setForm({ ...form, linkedinUrl: e.target.value })}
              className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none focus:border-[var(--accent)]"
              style={inputStyle}
            />
          </div>
        </div>
      </div>

      {/* Telegram Bot Settings (Faqat ADMIN uchun) */}
      {isAdmin && (
        <div className="stitch-card space-y-4 p-6">
          <div className="flex items-center gap-2.5">
            <div
              className="flex h-9 w-9 items-center justify-center rounded-xl"
              style={{
                backgroundColor: 'var(--accent-tint)',
                color: 'var(--accent-link)',
              }}
            >
              <Send className="h-4 w-4" />
            </div>
            <div>
              <h2 className="font-heading text-base font-bold">
                Telegram Bot xabarnomalari
              </h2>
              <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                Saytdagi &ldquo;Xabar yuborish&rdquo; formasidan kelgan xabarlar darhol shu botga boradi
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold">
                Telegram Bot Token (@BotFather)
              </label>
              <div className="relative">
                <input
                  type={showBotToken ? 'text' : 'password'}
                  value={form.telegramBotToken || ''}
                  onChange={(e) =>
                    setForm({ ...form, telegramBotToken: e.target.value })
                  }
                  placeholder="123456789:ABCdefGHI..."
                  className="w-full rounded-xl border px-3.5 py-2.5 pr-10 text-sm outline-none focus:border-[var(--accent)]"
                  style={inputStyle}
                />
                <button
                  type="button"
                  onClick={() => setShowBotToken((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2"
                  style={{ color: 'var(--text-muted)' }}
                  aria-label="Toggle token visibility"
                >
                  {showBotToken ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold">
                Telegram Chat ID (@userinfobot)
              </label>
              <input
                type="text"
                value={form.telegramChatId || ''}
                onChange={(e) =>
                  setForm({ ...form, telegramChatId: e.target.value })
                }
                placeholder="1234567890"
                className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none focus:border-[var(--accent)]"
                style={inputStyle}
              />
            </div>
          </div>

          <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
            Eslatma: Bot tokeni ommaviy saytga chiqarilmaydi (faqat backend va ADMIN ko&apos;radi). O&apos;z botingizga 1 marta <code>/start</code> bosishni unutmang.
          </p>
        </div>
      )}

      {notice && (
        <p className="text-sm font-medium" style={{ color: 'var(--accent-link)' }}>
          {notice}
        </p>
      )}

      {isAdmin && (
        <button
          type="submit"
          disabled={saving}
          className="btn-primary-pill inline-flex items-center gap-2 px-7 py-3 text-sm font-semibold disabled:opacity-60"
        >
          <Save className="h-4 w-4" />
          {saving ? 'Saqlanmoqda...' : 'Saqlash'}
        </button>
      )}
    </form>
  );
}
