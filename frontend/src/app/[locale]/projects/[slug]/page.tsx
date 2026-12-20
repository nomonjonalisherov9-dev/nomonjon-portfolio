import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, ExternalLink, Github } from 'lucide-react';
import { Footer } from '@/components/portfolio/Footer';
import { Header } from '@/components/portfolio/Header';
import { fetchProjectBySlug, fetchPublicPortfolioData } from '@/lib/api';
import { isValidLocale, UI_DICT } from '@/lib/i18n';
import { tLoc } from '@/lib/types';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isValidLocale(locale)) return {};
  const project = await fetchProjectBySlug(slug);
  if (!project) return { title: 'Not Found' };

  return {
    title: `${tLoc(project.title, locale)} — No'monjon Alisherov`,
    description: tLoc(project.shortDescription, locale),
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isValidLocale(locale)) {
    notFound();
  }

  const [{ settings, experiences }, project] = await Promise.all([
    fetchPublicPortfolioData(),
    fetchProjectBySlug(slug),
  ]);

  if (!project) {
    notFound();
  }

  const dict = UI_DICT[locale];

  return (
    <div className="min-h-screen flex flex-col">
      <Header
        locale={locale}
        settings={settings}
        hasExperiences={experiences.length > 0}
      />

      <main className="flex-1 py-12 sm:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          {/* Back Pill */}
          <Link
            href={`/${locale}#projects`}
            className="btn-secondary-pill inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold"
          >
            <ArrowLeft className="h-4 w-4" />
            {dict.projectDetail.backToProjects}
          </Link>

          {/* Header Info */}
          <div className="mt-8">
            <h1 className="font-heading text-3xl font-extrabold tracking-tight sm:text-5xl">
              {tLoc(project.title, locale)}
            </h1>
            <p
              className="mt-4 max-w-3xl text-base leading-relaxed sm:text-lg"
              style={{ color: 'var(--text-secondary)' }}
            >
              {tLoc(project.shortDescription, locale)}
            </p>

            {/* Tech Stack */}
            {project.techStack?.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono-code rounded-full border px-3.5 py-1 text-xs font-medium"
                    style={{
                      backgroundColor: 'var(--bg-card)',
                      borderColor: 'var(--border-subtle)',
                      color: 'var(--text-secondary)',
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            )}

            {/* Primary & Secondary Action Pills */}
            <div className="mt-7 flex flex-wrap items-center gap-4">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary-pill inline-flex items-center gap-2 px-7 py-3 text-sm font-semibold"
                >
                  {dict.projectDetail.visitLive}
                  <ExternalLink className="h-4 w-4" />
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary-pill inline-flex items-center gap-2 px-7 py-3 text-sm font-semibold"
                >
                  <Github className="h-4 w-4" />
                  {dict.projectDetail.viewGithub}
                </a>
              )}
            </div>
          </div>

          {/* 16:9 Cover Image */}
          {project.coverImageUrl && (
            <div className="stitch-card mt-10 overflow-hidden p-2">
              <div className="aspect-[16/9] overflow-hidden rounded-[18px]">
                <img
                  src={project.coverImageUrl}
                  alt={tLoc(project.title, locale)}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          )}

          {/* Rich Case Study Content */}
          <div className="stitch-card mt-10 p-6 sm:p-10">
            <div
              className="prose-portfolio"
              dangerouslySetInnerHTML={{
                __html: tLoc(project.fullDescription, locale),
              }}
            />
          </div>

          {/* Screenshot Gallery */}
          {project.galleryUrls && project.galleryUrls.length > 1 && (
            <div className="mt-12">
              <h2 className="font-heading text-2xl font-bold">
                {dict.projectDetail.gallery}
              </h2>
              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {project.galleryUrls.map((url, idx) => (
                  <div
                    key={`${url}-${idx}`}
                    className="stitch-card overflow-hidden p-2"
                  >
                    <div className="aspect-[16/10] overflow-hidden rounded-[16px]">
                      <img
                        src={url}
                        alt={`${tLoc(project.title, locale)} ${idx + 1}`}
                        className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Prev / Next Navigation */}
          {(project.prevProject || project.nextProject) && (
            <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {project.prevProject ? (
                <Link
                  href={`/${locale}/projects/${project.prevProject.slug}`}
                  className="stitch-card stitch-card-hover flex items-center gap-4 p-6"
                >
                  <ArrowLeft className="h-5 w-5 shrink-0" style={{ color: 'var(--accent-link)' }} />
                  <div>
                    <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                      {dict.projectDetail.prevProject}
                    </p>
                    <p className="mt-1 font-heading font-bold">
                      {tLoc(project.prevProject.title, locale)}
                    </p>
                  </div>
                </Link>
              ) : (
                <div />
              )}

              {project.nextProject && (
                <Link
                  href={`/${locale}/projects/${project.nextProject.slug}`}
                  className="stitch-card stitch-card-hover flex items-center justify-end gap-4 p-6 text-right"
                >
                  <div>
                    <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                      {dict.projectDetail.nextProject}
                    </p>
                    <p className="mt-1 font-heading font-bold">
                      {tLoc(project.nextProject.title, locale)}
                    </p>
                  </div>
                  <ArrowRight className="h-5 w-5 shrink-0" style={{ color: 'var(--accent-link)' }} />
                </Link>
              )}
            </div>
          )}
        </div>
      </main>

      <Footer locale={locale} settings={settings} />
    </div>
  );
}
