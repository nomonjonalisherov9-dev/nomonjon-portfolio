'use client';

import { FormEvent, useState } from 'react';
import { CheckCircle2, Github, Linkedin, Mail, Phone, Send } from 'lucide-react';
import { UI_DICT } from '@/lib/i18n';
import { Locale, SiteSetting } from '@/lib/types';
import { PhoneInput } from './PhoneInput';

interface Props {
  locale: Locale;
  settings: SiteSetting;
}

export function ContactSection({ locale, settings }: Props) {
  const dict = UI_DICT[locale];
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [contact, setContact] = useState('');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState(''); // Honeypot
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus('idle');
    setErrorMsg('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          phone,
          contact,
          message,
          website: website || undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || dict.contactForm.error);
      }
      setStatus('success');
      setName('');
      setPhone('');
      setContact('');
      setMessage('');
    } catch (err) {
      setStatus('error');
      setErrorMsg(err instanceof Error ? err.message : dict.contactForm.error);
    } finally {
      setLoading(false);
    }
  };

  const labels = {
    uz: {
      directTitle: "To'g'ridan-to'g'ri aloqa",
      formTitle: 'Xabar yuborish',
      formSub: 'Savolingiz yoki loyiha tafsilotlarini qoldiring — tez orada javob beraman.',
      name: 'Ismingiz',
      namePh: 'Ismingizni kiriting',
      phone: 'Telefon raqamingiz',
      phonePh: '+998 90 123 45 67',
      contact: 'Telegram yoki Email',
      contactPh: '@username yoki email@example.com',
      message: 'Xabar yoki loyiha tafsilotlari',
      messagePh: 'Loyihangiz haqida qisqacha yozing...',
      profiles: 'PROFIL HAVOLALARI:',
    },
    ru: {
      directTitle: 'Прямая связь',
      formTitle: 'Отправить сообщение',
      formSub: 'Оставьте вопрос или детали проекта — скоро отвечу.',
      name: 'Ваше имя',
      namePh: 'Введите ваше имя',
      phone: 'Номер телефона',
      phonePh: '+998 90 123 45 67',
      contact: 'Telegram или Email',
      contactPh: '@username или email@example.com',
      message: 'Сообщение или детали проекта',
      messagePh: 'Кратко расскажите о вашем проекте...',
      profiles: 'ССЫЛКИ НА ПРОФИЛИ:',
    },
    en: {
      directTitle: 'Direct Contact',
      formTitle: 'Send a Message',
      formSub: 'Leave your question or project details — I will reply shortly.',
      name: 'Your Name',
      namePh: 'Enter your name',
      phone: 'Phone Number',
      phonePh: '+998 90 123 45 67',
      contact: 'Telegram or Email',
      contactPh: '@username or email@example.com',
      message: 'Message or Project Details',
      messagePh: 'Tell me briefly about your project...',
      profiles: 'PROFILE LINKS:',
    },
  }[locale];

  const inputStyle = {
    backgroundColor: 'var(--bg-card-elevated)',
    borderColor: 'var(--border-button)',
    color: 'var(--text-primary)',
  };

  return (
    <section id="contact" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Card: To'g'ridan-to'g'ri aloqa */}
          <div className="stitch-card flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
            <div>
              <h2 className="font-heading text-2xl font-bold">{labels.directTitle}</h2>

              <div className="mt-6 space-y-3.5">
                {settings.telegramUrl && (
                  <a
                    href={settings.telegramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-card-hover flex items-center gap-4 rounded-2xl p-4"
                  >
                    <div
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
                      style={{
                        backgroundColor: 'var(--accent-tint)',
                        color: 'var(--accent-link)',
                      }}
                    >
                      <Send className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-mono-code text-[11px] uppercase" style={{ color: 'var(--text-muted)' }}>
                        TELEGRAM
                      </p>
                      <p className="truncate font-semibold text-sm">
                        {settings.telegramUrl.replace('https://t.me/', '@')}
                      </p>
                    </div>
                  </a>
                )}

                {settings.email && (
                  <a
                    href={`mailto:${settings.email}`}
                    className="contact-card-hover flex items-center gap-4 rounded-2xl p-4"
                  >
                    <div
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
                      style={{
                        backgroundColor: 'var(--accent-tint)',
                        color: 'var(--accent-link)',
                      }}
                    >
                      <Mail className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-mono-code text-[11px] uppercase" style={{ color: 'var(--text-muted)' }}>
                        EMAIL
                      </p>
                      <p className="truncate font-semibold text-sm">{settings.email}</p>
                    </div>
                  </a>
                )}

                {settings.phone && (
                  <a
                    href={`tel:${settings.phone.replace(/\s+/g, '')}`}
                    className="contact-card-hover flex items-center gap-4 rounded-2xl p-4"
                  >
                    <div
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
                      style={{
                        backgroundColor: 'var(--accent-tint)',
                        color: 'var(--accent-link)',
                      }}
                    >
                      <Phone className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-mono-code text-[11px] uppercase" style={{ color: 'var(--text-muted)' }}>
                        TELEFON
                      </p>
                      <p className="truncate font-semibold text-sm">{settings.phone}</p>
                    </div>
                  </a>
                )}
              </div>
            </div>

            {(settings.githubUrl || settings.linkedinUrl) && (
              <div
                className="mt-8 border-t pt-5"
                style={{ borderColor: 'var(--border-subtle)' }}
              >
                <p
                  className="font-mono-code mb-3 text-[11px] font-semibold uppercase tracking-wider"
                  style={{ color: 'var(--text-muted)' }}
                >
                  {labels.profiles}
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {settings.githubUrl && (
                    <a
                      href={settings.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary-pill inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold"
                    >
                      <Github className="h-3.5 w-3.5" />
                      GitHub
                    </a>
                  )}
                  {settings.linkedinUrl && (
                    <a
                      href={settings.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary-pill inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold"
                    >
                      <Linkedin className="h-3.5 w-3.5" />
                      LinkedIn
                    </a>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Right Card: Xabar yuborish formasi */}
          <div className="stitch-card p-6 sm:p-8 lg:col-span-7">
            <h2 className="font-heading text-2xl font-bold">{labels.formTitle}</h2>
            <p className="mt-1.5 text-sm" style={{ color: 'var(--text-secondary)' }}>
              {labels.formSub}
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              {/* Hidden Honeypot */}
              <input
                type="text"
                name="website"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                className="hidden"
              />

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold">
                    {labels.name} *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={labels.namePh}
                    className="w-full rounded-2xl border px-4 py-3 text-sm outline-none transition-colors focus:border-[var(--accent)]"
                    style={inputStyle}
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold">
                    {labels.phone} *
                  </label>
                  <PhoneInput value={phone} onChange={setPhone} required />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold">
                  {labels.contact} *
                </label>
                <input
                  type="text"
                  required
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder={labels.contactPh}
                  className="w-full rounded-2xl border px-4 py-3 text-sm outline-none transition-colors focus:border-[var(--accent)]"
                  style={inputStyle}
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold">
                  {labels.message} *
                </label>
                <textarea
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={labels.messagePh}
                  className="w-full resize-none rounded-2xl border px-4 py-3 text-sm outline-none transition-colors focus:border-[var(--accent)]"
                  style={inputStyle}
                />
              </div>

              {status === 'success' && (
                <div
                  className="flex items-center gap-2 rounded-2xl border px-4 py-3 text-sm"
                  style={{
                    backgroundColor: 'rgba(34, 197, 94, 0.12)',
                    borderColor: 'rgba(34, 197, 94, 0.4)',
                    color: 'var(--status-open)',
                  }}
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  {dict.contactForm.success}
                </div>
              )}

              {status === 'error' && (
                <div
                  className="rounded-2xl border px-4 py-3 text-sm"
                  style={{
                    backgroundColor: 'var(--danger-bg)',
                    borderColor: 'var(--danger-text)',
                    color: 'var(--danger-text)',
                  }}
                >
                  {errorMsg || dict.contactForm.error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="btn-primary-pill inline-flex items-center gap-2 px-8 py-3.5 text-sm font-semibold disabled:opacity-60"
              >
                <Send className="h-4 w-4" />
                {loading ? dict.contactForm.sending : dict.contactForm.submit}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
