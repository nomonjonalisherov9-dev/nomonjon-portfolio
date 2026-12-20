import { Briefcase, Calendar } from 'lucide-react';
import { UI_DICT } from '@/lib/i18n';
import { Experience, Locale, tLoc } from '@/lib/types';

interface Props {
  locale: Locale;
  experiences: Experience[];
}

function formatMonthYear(dateStr: string) {
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return dateStr;
  return `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}`;
}

export function ExperienceSection({ locale, experiences }: Props) {
  if (!experiences.length) return null;
  const dict = UI_DICT[locale];

  return (
    <section id="experience" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <span
            className="font-mono-code inline-block rounded-full px-3.5 py-1 text-xs font-semibold"
            style={{
              backgroundColor: 'var(--accent-tint)',
              color: 'var(--accent-link)',
            }}
          >
            {dict.sections.expBadge}
          </span>
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight sm:text-4xl">
            {dict.sections.expTitle}
          </h2>
          <p className="mt-2 text-sm sm:text-base" style={{ color: 'var(--text-secondary)' }}>
            {dict.sections.expSubtitle}
          </p>
        </div>

        <div className="space-y-6">
          {experiences.map((exp) => (
            <div key={exp.id} className="stitch-card stitch-card-hover p-6 sm:p-7">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div className="flex items-start gap-4">
                  <div
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border"
                    style={{
                      backgroundColor: 'var(--accent-tint)',
                      borderColor: 'var(--border-subtle)',
                    }}
                  >
                    {exp.companyLogoUrl ? (
                      <img
                        src={exp.companyLogoUrl}
                        alt={exp.company}
                        className="h-8 w-8 rounded-lg object-contain"
                      />
                    ) : (
                      <Briefcase className="h-5 w-5" style={{ color: 'var(--accent-link)' }} />
                    )}
                  </div>
                  <div>
                    <h3 className="font-heading text-xl font-bold">
                      {tLoc(exp.role, locale)}
                    </h3>
                    <p
                      className="mt-0.5 text-sm font-semibold"
                      style={{ color: 'var(--accent-link)' }}
                    >
                      {exp.company}
                    </p>
                  </div>
                </div>

                <span
                  className="inline-flex items-center gap-2 self-start rounded-full border px-3.5 py-1.5 font-mono-code text-xs"
                  style={{
                    backgroundColor: 'var(--bg-secondary-btn)',
                    borderColor: 'var(--border-button)',
                    color: 'var(--text-secondary)',
                  }}
                >
                  <Calendar className="h-3.5 w-3.5" />
                  {formatMonthYear(exp.startDate)} —{' '}
                  {exp.isCurrent || !exp.endDate
                    ? dict.sections.present
                    : formatMonthYear(exp.endDate)}
                </span>
              </div>

              <p
                className="mt-4 text-sm leading-relaxed sm:text-base"
                style={{ color: 'var(--text-secondary)' }}
              >
                {tLoc(exp.description, locale)}
              </p>

              {exp.techStack?.length > 0 && (
                <div className="mt-5 flex flex-wrap gap-2">
                  {exp.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono-code rounded-full border px-3 py-1 text-xs"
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
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
