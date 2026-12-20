'use client';

import Link from 'next/link';
import { ArrowUp } from 'lucide-react';
import { UI_DICT } from '@/lib/i18n';
import { Locale, SiteSetting, tLoc } from '@/lib/types';

interface Props {
  locale: Locale;
  settings: SiteSetting;
}

export function Footer({ locale, settings }: Props) {
  const dict = UI_DICT[locale];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      className="border-t py-12"
      style={{ borderColor: 'var(--border-subtle)' }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <p className="font-heading text-lg font-bold">
              {settings.brandName || "No'monjon"} Alisherov
            </p>
            <p className="mt-1 text-sm" style={{ color: 'var(--text-secondary)' }}>
              Web Developer
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm">
            <Link href={`/${locale}#home`} className="footer-link-hover">
              {dict.nav.home}
            </Link>
            <Link href={`/${locale}#technologies`} className="footer-link-hover">
              {dict.nav.tech}
            </Link>
            <Link href={`/${locale}#projects`} className="footer-link-hover">
              {dict.nav.projects}
            </Link>
            <Link href={`/${locale}#services`} className="footer-link-hover">
              {dict.nav.services}
            </Link>
            <Link href={`/${locale}#contact`} className="footer-link-hover">
              {dict.nav.contact}
            </Link>
          </div>
        </div>

        {/* Contact links row — STRICTLY NO Admin link anywhere */}
        <div
          className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t pt-6 text-xs"
          style={{
            borderColor: 'var(--border-subtle)',
            color: 'var(--text-muted)',
          }}
        >
          <p>{tLoc(settings.footerText, locale)}</p>
          <div className="flex flex-wrap items-center gap-5">
            {settings.telegramUrl && (
              <a
                href={settings.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--accent-link)]"
              >
                Telegram
              </a>
            )}
            {settings.githubUrl && (
              <a
                href={settings.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--accent-link)]"
              >
                GitHub
              </a>
            )}
            {settings.linkedinUrl && (
              <a
                href={settings.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--accent-link)]"
              >
                LinkedIn
              </a>
            )}
            {settings.phone && (
              <a href={`tel:${settings.phone.replace(/\s+/g, '')}`} className="hover:text-[var(--accent-link)]">
                {settings.phone}
              </a>
            )}
            {settings.email && (
              <a href={`mailto:${settings.email}`} className="hover:text-[var(--accent-link)]">
                {settings.email}
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Floating Scroll-to-Top Blue Pill Button (Stitch 1-to-1) */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Scroll to top"
        className="btn-primary-pill fixed bottom-6 right-6 z-40 flex h-12 w-12 items-center justify-center"
      >
        <ArrowUp className="h-5 w-5" />
      </button>
    </footer>
  );
}
