import { notFound } from 'next/navigation';
import { ContactSection } from '@/components/portfolio/ContactSection';
import { ExperienceSection } from '@/components/portfolio/ExperienceSection';
import { Footer } from '@/components/portfolio/Footer';
import { Header } from '@/components/portfolio/Header';
import { HeroSection } from '@/components/portfolio/HeroSection';
import { ProjectsSection } from '@/components/portfolio/ProjectsSection';
import { ServicesSection } from '@/components/portfolio/ServicesSection';
import { TechSliderSection } from '@/components/portfolio/TechSliderSection';
import { fetchPublicPortfolioData } from '@/lib/api';
import { isValidLocale } from '@/lib/i18n';

export default async function PortfolioHomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) {
    notFound();
  }

  const { settings, technologies, experiences, projects, services } =
    await fetchPublicPortfolioData();

  return (
    <div className="min-h-screen flex flex-col">
      <Header
        locale={locale}
        settings={settings}
        hasExperiences={experiences.length > 0}
      />
      <main className="flex-1">
        <HeroSection locale={locale} settings={settings} />
        <TechSliderSection locale={locale} technologies={technologies} />
        <ExperienceSection locale={locale} experiences={experiences} />
        <ProjectsSection locale={locale} projects={projects} />
        <ServicesSection locale={locale} services={services} />
        <ContactSection locale={locale} settings={settings} />
      </main>
      <Footer locale={locale} settings={settings} />
    </div>
  );
}
