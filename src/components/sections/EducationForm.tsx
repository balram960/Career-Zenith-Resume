import { Plus, Trash2, GraduationCap } from 'lucide-react';
import type { EducationEntry } from '@/types';
import { makeId } from '@/data';
import { Field, TextArea, TextInput } from '../Field';

interface EducationFormProps {
  value: EducationEntry[];
  onChange: (next: EducationEntry[]) => void;
}

export function EducationForm({ value, onChange }: EducationFormProps) {
  const add = () =>
    onChange([
      ...value,
      {
        id: makeId('edu'),
        degree: '',
        school: '',
        location: '',
        startYear: '',
        endYear: '',
        highlights: '',
      },
    ]);

  const update = (id: string, patch: Partial<EducationEntry>) =>
    onChange(value.map((e) => (e.id === id ? { ...e, ...patch } : e)));

  const remove = (id: string) => onChange(value.filter((e) => e.id !== id));

  return (
    <div className="space-y-4">
      {value.length === 0 && (
        <p className="rounded-xl bg-ink-50 px-4 py-6 text-center text-sm text-ink-500">
          No education yet. Add a degree, bootcamp, or certification.
        </p>
      )}

      {value.map((entry, i) => (
        <div
          key={entry.id}
          className="cz-anim-fade-up rounded-2xl border border-ink-200 bg-ink-50/60 p-4"
        >
          <div className="mb-3 flex items-center justify-between">
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-ink-700">
              <GraduationCap className="h-4 w-4 text-brand-500" />
              Education {i + 1}
            </span>
            <button
              type="button"
              onClick={() => remove(entry.id)}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 rounded-lg px-2 text-sm font-medium text-ink-500 transition-colors duration-150 hover:bg-rose-50 hover:text-error-600"
            >
              <Trash2 className="h-4 w-4" />
              <span className="hidden sm:inline">Remove</span>
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field label="Degree / program" htmlFor={`edu-d-${entry.id}`}>
              <TextInput
                id={`edu-d-${entry.id}`}
                value={entry.degree}
                onChange={(e) => update(entry.id, { degree: e.target.value })}
                placeholder="e.g. B.S. Computer Science"
              />
            </Field>
            <Field label="School" htmlFor={`edu-s-${entry.id}`}>
              <TextInput
                id={`edu-s-${entry.id}`}
                value={entry.school}
                onChange={(e) => update(entry.id, { school: e.target.value })}
                placeholder="e.g. University of Washington"
              />
            </Field>
            <Field label="Location" htmlFor={`edu-l-${entry.id}`} optional>
              <TextInput
                id={`edu-l-${entry.id}`}
                value={entry.location}
                onChange={(e) => update(entry.id, { location: e.target.value })}
                placeholder="City, State"
              />
            </Field>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Start year" htmlFor={`edu-sy-${entry.id}`}>
                <TextInput
                  id={`edu-sy-${entry.id}`}
                  inputMode="numeric"
                  maxLength={4}
                  value={entry.startYear}
                  onChange={(e) => update(entry.id, { startYear: e.target.value })}
                  placeholder="2016"
                />
              </Field>
              <Field label="End year" htmlFor={`edu-ey-${entry.id}`}>
                <TextInput
                  id={`edu-ey-${entry.id}`}
                  inputMode="numeric"
                  maxLength={4}
                  value={entry.endYear}
                  onChange={(e) => update(entry.id, { endYear: e.target.value })}
                  placeholder="2020"
                />
              </Field>
            </div>
          </div>

          <div className="mt-4">
            <Field
              label="Highlights"
              htmlFor={`edu-h-${entry.id}`}
              hint="Optional: thesis, honors, relevant coursework."
            >
              <TextArea
                id={`edu-h-${entry.id}`}
                rows={2}
                value={entry.highlights}
                onChange={(e) => update(entry.id, { highlights: e.target.value })}
                placeholder="e.g. Senior project: real-time collaborative editor."
              />
            </Field>
          </div>
        </div>
      ))}

      <button
        type="button"
        onClick={add}
        className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border-2 border-dashed border-brand-300 bg-brand-50/50 px-4 text-sm font-semibold text-brand-700 transition-colors duration-150 hover:border-brand-500 hover:bg-brand-50"
      >
        <Plus className="h-4 w-4" /> Add Education
      </button>
    </div>
  );
}
