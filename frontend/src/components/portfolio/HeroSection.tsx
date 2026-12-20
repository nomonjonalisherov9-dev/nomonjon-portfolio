import { ArrowRight, Mail, Phone, Send } from 'lucide-react';
import { UI_DICT } from '@/lib/i18n';
import { Locale, SiteSetting, tLoc } from '@/lib/types';

interface Props {
  locale: Locale;
  settings: SiteSetting;
}

export function HeroSection({ locale, settings }: Props) {
  const dict = UI_DICT[locale];
  const heroImg = settings.heroImageUrl || '/images/hero.png';

  return (
    <section id="home" className="relative overflow-hidden py-16 sm:py-24">
      {/* Subtle Ambient Blue Glow */}
      <div
        className="pointer-events-none absolute -top-24 right-0 h-[420px] w-[420px] rounded-full opacity-20 blur-[120px]"
        style={{ backgroundColor: 'var(--accent)' }}
      />

      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left Column */}
        <div className="lg:col-span-7">
          {settings.isAvailable && (
            <div
              className="mb-6 inline-flex items-center gap-2.5 rounded-full border px-4 py-1.5 text-xs font-semibold"
              style={{
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--border-button)',
                color: 'var(--text-primary)',
              }}
            >
              <span
                className="h-2.5 w-2.5 rounded-full animate-pulse"
                style={{
                  backgroundColor: 'var(--status-open)',
                  boxShadow: '0 0 10px var(--status-open)',
                }}
              />
              {tLoc(settings.availabilityText, locale)}
            </div>
          )}

          <h1 className="font-heading text-4xl font-extrabold leading-[1.12] tracking-tight sm:text-5xl lg:text-[56px]">
            {tLoc(settings.heroTitle, locale)}
          </h1>

          <p
            className="mt-4 font-heading text-lg font-semibold sm:text-xl"
            style={{ color: 'var(--accent-link)' }}
          >
            {tLoc(settings.heroSubtitle, locale)}
          </p>

          <p
            className="mt-4 max-w-xl text-base leading-relaxed sm:text-[17px]"
            style={{ color: 'var(--text-secondary)' }}
          >
            {tLoc(settings.heroDescription, locale)}
          </p>

          {/* Primary & Secondary Pill CTA Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="btn-primary-pill inline-flex items-center gap-2 px-7 py-3.5 text-sm font-semibold"
            >
              {dict.hero.viewProjects}
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#contact"
              className="btn-secondary-pill inline-flex items-center gap-2 px-7 py-3.5 text-sm font-semibold"
            >
              {dict.hero.contactMe}
            </a>
          </div>

          {/* Quick Contact Pills */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            {settings.telegramUrl && (
              <a
                href={settings.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-pill-hover inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium"
              >
                <Send className="h-3.5 w-3.5" style={{ color: 'var(--accent-link)' }} />
                {dict.hero.telegram}
              </a>
            )}
            {settings.phone && (
              <a
                href={`tel:${settings.phone.replace(/\s+/g, '')}`}
                className="contact-pill-hover inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium"
              >
                <Phone className="h-3.5 w-3.5" style={{ color: 'var(--accent-link)' }} />
                {settings.phone}
              </a>
            )}
            {settings.email && (
              <a
                href={`mailto:${settings.email}`}
                className="contact-pill-hover inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium"
              >
                <Mail className="h-3.5 w-3.5" style={{ color: 'var(--accent-link)' }} />
                {dict.hero.email}
              </a>
            )}
          </div>
        </div>

        {/* Right Column: Portrait Card with Floating Tech Badges */}
        <div className="relative mx-auto w-full max-w-md lg:col-span-5">
          <div
            className="stitch-card relative overflow-hidden p-3"
            style={{
              background:
                'linear-gradient(145deg, var(--bg-card-elevated) 0%, var(--bg-card) 100%)',
            }}
          >
            <div className="relative aspect-[4/4.5] overflow-hidden rounded-[18px]">
              <img
                src={heroImg}
                alt={settings.brandName}
                className="h-full w-full object-cover object-top"
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, transparent 60%, rgba(7, 10, 18, 0.72) 100%)',
                }}
              />
            </div>

            {/* Rotating Circular Badge */}
            <div
              className="animate-spin-slow absolute right-5 top-5 flex h-20 w-20 items-center justify-center rounded-full border text-center backdrop-blur-md"
              style={{
                backgroundColor: 'rgba(14, 20, 36, 0.85)',
                borderColor: 'rgba(47, 107, 255, 0.5)',
                boxShadow: 'var(--accent-glow)',
              }}
            >
              <span className="font-mono-code text-[9px] font-semibold leading-tight tracking-wider text-white">
                WEB DEV
                <br />
                &lt;/&gt;
              </span>
            </div>

            {/* Floating Tech Pills */}
            <div className="absolute bottom-6 left-6 right-6 flex flex-wrap gap-2">
              {['Next.js', 'NestJS', 'TypeScript'].map((badge) => (
                <span
                  key={badge}
                  className="font-mono-code rounded-full border px-3 py-1 text-xs font-medium text-white backdrop-blur-md"
                  style={{
                    backgroundColor: 'rgba(14, 20, 36, 0.82)',
                    borderColor: 'rgba(255, 255, 255, 0.14)',
                  }}
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
