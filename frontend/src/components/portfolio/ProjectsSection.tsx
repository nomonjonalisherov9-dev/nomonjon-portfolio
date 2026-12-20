import Link from 'next/link';
import { ArrowRight, ExternalLink, Github } from 'lucide-react';
import { UI_DICT } from '@/lib/i18n';
import { Locale, Project, tLoc } from '@/lib/types';

interface Props {
  locale: Locale;
  projects: Project[];
}

export function ProjectsSection({ locale, projects }: Props) {
  const dict = UI_DICT[locale];

  return (
    <section id="projects" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <span
            className="font-mono-code inline-block rounded-full px-3.5 py-1 text-xs font-semibold"
            style={{
              backgroundColor: 'var(--accent-tint)',
              color: 'var(--accent-link)',
            }}
          >
            {dict.sections.projectsBadge}
          </span>
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight sm:text-4xl">
            {dict.sections.projectsTitle}
          </h2>
          <p className="mt-2 text-sm sm:text-base" style={{ color: 'var(--text-secondary)' }}>
            {dict.sections.projectsSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.id}
              className="stitch-card stitch-card-hover flex flex-col overflow-hidden"
            >
              {/* Cover Image */}
              <Link
                href={`/${locale}/projects/${project.slug}`}
                className="relative block aspect-[16/10] overflow-hidden"
                style={{ backgroundColor: 'var(--bg-card-elevated)' }}
              >
                {project.coverImageUrl ? (
                  <img
                    src={project.coverImageUrl}
                    alt={tLoc(project.title, locale)}
                    className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center font-heading text-2xl font-bold opacity-30">
                    {tLoc(project.title, locale)}
                  </div>
                )}
              </Link>

              {/* Card Body */}
              <div className="flex flex-1 flex-col p-6">
                <Link href={`/${locale}/projects/${project.slug}`}>
                  <h3 className="font-heading text-xl font-bold transition-colors hover:text-[var(--accent-link)]">
                    {tLoc(project.title, locale)}
                  </h3>
                </Link>

                <p
                  className="mt-2 line-clamp-3 text-sm leading-relaxed"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {tLoc(project.shortDescription, locale)}
                </p>

                {/* Tech Stack Pills */}
                {project.techStack?.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.techStack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="font-mono-code rounded-full border px-2.5 py-0.5 text-[11px]"
                        style={{
                          backgroundColor: 'var(--bg-card-elevated)',
                          borderColor: 'var(--border-subtle)',
                          color: 'var(--text-secondary)',
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}

                {/* Bottom Action Row: Live Site, GitHub, Details */}
                <div
                  className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t pt-4"
                  style={{ borderColor: 'var(--border-subtle)' }}
                >
                  <div className="flex items-center gap-2">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary-pill inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold"
                      >
                        {dict.sections.liveSite}
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-secondary-pill inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold"
                      >
                        <Github className="h-3.5 w-3.5" />
                        {dict.sections.github}
                      </a>
                    )}
                  </div>

                  <Link
                    href={`/${locale}/projects/${project.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold transition-colors hover:underline"
                    style={{ color: 'var(--accent-link)' }}
                  >
                    {dict.sections.details}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
