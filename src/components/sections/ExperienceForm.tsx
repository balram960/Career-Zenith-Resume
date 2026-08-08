import { Plus, Trash2, Briefcase } from 'lucide-react';
import type { ExperienceEntry } from '@/types';
import { makeId } from '@/data';
import { Field, TextArea, TextInput } from '../Field';

interface ExperienceFormProps {
  value: ExperienceEntry[];
  onChange: (next: ExperienceEntry[]) => void;
}

const EXAMPLE_BULLETS =
  'Led redesign of the onboarding flow, lifting week-1 activation from 31% to 49%.\nRan 12 user interviews and turned findings into a prioritized roadmap.';

export function ExperienceForm({ value, onChange }: ExperienceFormProps) {
  const add = () =>
    onChange([
      ...value,
      {
        id: makeId('exp'),
        role: '',
        company: '',
        location: '',
        startDate: '',
        endDate: '',
        current: false,
        bullets: '',
      },
    ]);

  const update = (id: string, patch: Partial<ExperienceEntry>) =>
    onChange(value.map((e) => (e.id === id ? { ...e, ...patch } : e)));

  const remove = (id: string) => onChange(value.filter((e) => e.id !== id));

  return (
    <div className="space-y-4">
      {value.length === 0 && (
        <p className="rounded-xl bg-ink-50 px-4 py-6 text-center text-sm text-ink-500">
          No experience yet. Add your first role below — it only takes a few clicks.
        </p>
      )}

      {value.map((entry, i) => (
        <div
          key={entry.id}
          className="cz-anim-fade-up rounded-2xl border border-ink-200 bg-ink-50/60 p-4"
        >
          <div className="mb-3 flex items-center justify-between">
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-ink-700">
              <Briefcase className="h-4 w-4 text-brand-500" />
              Role {i + 1}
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
            <Field label="Job title" htmlFor={`exp-role-${entry.id}`}>
              <TextInput
                id={`exp-role-${entry.id}`}
                value={entry.role}
                onChange={(e) => update(entry.id, { role: e.target.value })}
                placeholder="e.g. UX Design Intern"
              />
            </Field>
            <Field label="Company" htmlFor={`exp-co-${entry.id}`}>
              <TextInput
                id={`exp-co-${entry.id}`}
                value={entry.company}
                onChange={(e) => update(entry.id, { company: e.target.value })}
                placeholder="e.g. Brightpath Apps"
              />
            </Field>
            <Field label="Location" htmlFor={`exp-loc-${entry.id}`} optional>
              <TextInput
                id={`exp-loc-${entry.id}`}
                value={entry.location}
                onChange={(e) => update(entry.id, { location: e.target.value })}
                placeholder="e.g. Remote"
              />
            </Field>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Start" htmlFor={`exp-s-${entry.id}`}>
                <TextInput
                  id={`exp-s-${entry.id}`}
                  type="month"
                  value={entry.startDate}
                  onChange={(e) => update(entry.id, { startDate: e.target.value })}
                />
              </Field>
              <Field label="End" htmlFor={`exp-e-${entry.id}`}>
                <TextInput
                  id={`exp-e-${entry.id}`}
                  type="month"
                  value={entry.endDate}
                  disabled={entry.current}
                  onChange={(e) => update(entry.id, { endDate: e.target.value })}
                  placeholder="Present"
                />
              </Field>
            </div>
          </div>

          <label className="mt-3 flex min-h-[44px] items-center gap-2.5 rounded-lg px-1 text-sm text-ink-600">
            <input
              type="checkbox"
              checked={entry.current}
              onChange={(e) => update(entry.id, { current: e.target.checked, endDate: e.target.checked ? '' : entry.endDate })}
              className="h-5 w-5 rounded border-ink-300 text-brand-500 focus-visible:outline-brand-500"
            />
            I currently work here
          </label>

          <div className="mt-4">
            <Field
              label="Key achievements"
              htmlFor={`exp-bullets-${entry.id}`}
              hint="One bullet per line. Start with an action verb and include an outcome."
            >
              <TextArea
                id={`exp-bullets-${entry.id}`}
                rows={4}
                value={entry.bullets}
                onChange={(e) => update(entry.id, { bullets: e.target.value })}
                placeholder={EXAMPLE_BULLETS}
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
        <Plus className="h-4 w-4" /> Add Experience
      </button>
    </div>
  );
}
