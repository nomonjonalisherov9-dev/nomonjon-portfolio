import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { fetchPublicPortfolioData } from '@/lib/api';
import { isValidLocale } from '@/lib/i18n';
import { tLoc } from '@/lib/types';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  const { settings } = await fetchPublicPortfolioData();

  return {
    title: tLoc(settings.seoTitle, locale) || "No'monjon Alisherov — Web Developer",
    description: tLoc(settings.seoDescription, locale),
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) {
    notFound();
  }
  return <>{children}</>;
}
