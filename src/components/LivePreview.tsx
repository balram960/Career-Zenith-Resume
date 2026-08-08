import { Mail, Phone, MapPin, Globe } from 'lucide-react';
import type { ResumeData } from '@/types';

interface LivePreviewProps {
  data: ResumeData;
}

function fmtMonth(value: string): string {
  if (!value) return '';
  const [y, m] = value.split('-');
  if (!y) return value;
  if (!m) return y;
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const idx = parseInt(m, 10) - 1;
  return `${months[idx] ?? m} ${y}`;
}

function PreviewText({ children }: { children: string }) {
  return <span className="text-ink-800">{children || '\u00A0'}</span>;
}

export function LivePreview({ data }: LivePreviewProps) {
  const { personal, experience, education, skills } = data;
  const hasContact = personal.email || personal.phone || personal.location || personal.website;

  return (
    <div className="cz-scroll h-full overflow-y-auto rounded-2xl border border-ink-200 bg-white shadow-sm">
      <article className="mx-auto max-w-[640px] px-7 py-8 text-base leading-relaxed">
        {/* Header */}
        <header className="border-b-2 border-brand-100 pb-4">
          <h1 className="text-2xl font-bold text-ink-900">
            <PreviewText>{personal.fullName}</PreviewText>
          </h1>
          <p className="mt-0.5 text-lg font-semibold text-brand-600">
            <PreviewText>{personal.title}</PreviewText>
          </p>
          {hasContact && (
            <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-sm text-ink-500">
              {personal.email && (
                <li className="inline-flex items-center gap-1.5">
                  <Mail className="h-3.5 w-3.5 text-brand-400" /> {personal.email}
                </li>
              )}
              {personal.phone && (
                <li className="inline-flex items-center gap-1.5">
                  <Phone className="h-3.5 w-3.5 text-brand-400" /> {personal.phone}
                </li>
              )}
              {personal.location && (
                <li className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-brand-400" /> {personal.location}
                </li>
              )}
              {personal.website && (
                <li className="inline-flex items-center gap-1.5">
                  <Globe className="h-3.5 w-3.5 text-brand-400" /> {personal.website}
                </li>
              )}
            </ul>
          )}
        </header>

        {/* Summary */}
        {personal.summary && (
          <section className="mt-4">
            <SectionHeading>Summary</SectionHeading>
            <p className="text-base leading-relaxed text-ink-700">{personal.summary}</p>
          </section>
        )}

        {/* Experience */}
        {experience.length > 0 && (
          <section className="mt-5">
            <SectionHeading>Experience</SectionHeading>
            <div className="space-y-4">
              {experience.map((e) => {
                const range = [fmtMonth(e.startDate), e.current ? 'Present' : fmtMonth(e.endDate)]
                  .filter(Boolean)
                  .join(' — ');
                return (
                  <div key={e.id}>
                    <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                      <p className="text-base font-semibold text-ink-900">
                        {e.role || 'Role'}
                      </p>
                      <p className="text-sm text-ink-500">{range}</p>
                    </div>
                    <p className="text-sm font-medium text-ink-600">
                      {[e.company, e.location].filter(Boolean).join(' · ') || '\u00A0'}
                    </p>
                    {e.bullets && (
                      <ul className="mt-1.5 list-disc space-y-1 pl-5 text-base text-ink-700 marker:text-brand-400">
                        {e.bullets
                          .split('\n')
                          .map((b) => b.trim())
                          .filter(Boolean)
                          .map((b, i) => (
                            <li key={i}>{b}</li>
                          ))}
                      </ul>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Education */}
        {education.length > 0 && (
          <section className="mt-5">
            <SectionHeading>Education</SectionHeading>
            <div className="space-y-3">
              {education.map((ed) => {
                const range = [ed.startYear, ed.endYear].filter(Boolean).join(' — ');
                return (
                  <div key={ed.id}>
                    <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                      <p className="text-base font-semibold text-ink-900">
                        {ed.degree || 'Degree'}
                      </p>
                      <p className="text-sm text-ink-500">{range}</p>
                    </div>
                    <p className="text-sm font-medium text-ink-600">
                      {[ed.school, ed.location].filter(Boolean).join(' · ') || '\u00A0'}
                    </p>
                    {ed.highlights && (
                      <p className="mt-0.5 text-base text-ink-700">{ed.highlights}</p>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Skills */}
        {skills.length > 0 && (
          <section className="mt-5">
            <SectionHeading>Skills</SectionHeading>
            <div className="flex flex-wrap gap-2">
              {skills.map((s) => (
                <span
                  key={s.id}
                  className="inline-flex items-center rounded-lg border border-ink-200 bg-ink-50 px-2.5 py-1 text-sm text-ink-700"
                >
                  {s.name || 'Skill'}
                  <span className="ml-1.5 text-xs text-ink-400">· {s.level}</span>
                </span>
              ))}
            </div>
          </section>
        )}

        {/* Empty state */}
        {!personal.fullName && !personal.summary && experience.length === 0 && (
          <p className="mt-8 text-center text-sm text-ink-400">
            Your resume preview will appear here as you add content.
          </p>
        )}
      </article>
    </div>
  );
}

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-2 text-sm font-bold uppercase tracking-wider text-brand-600">
      {children}
    </h2>
  );
}
