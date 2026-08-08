import { Plus, Trash2, Sparkles, X } from 'lucide-react';
import type { SkillEntry } from '@/types';
import { makeId } from '@/data';
import { Field, Select, TextInput } from '../Field';

interface SkillsFormProps {
  value: SkillEntry[];
  onChange: (next: SkillEntry[]) => void;
  suggestions?: string[];
}

const LEVELS: SkillEntry['level'][] = ['Beginner', 'Intermediate', 'Advanced', 'Expert'];

export function SkillsForm({ value, onChange, suggestions = [] }: SkillsFormProps) {
  const add = (name = '') =>
    onChange([
      ...value,
      { id: makeId('skill'), name, level: 'Intermediate' },
    ]);

  const update = (id: string, patch: Partial<SkillEntry>) =>
    onChange(value.map((s) => (s.id === id ? { ...s, ...patch } : s)));

  const remove = (id: string) => onChange(value.filter((s) => s.id !== id));

  const usedNames = new Set(value.map((s) => s.name.toLowerCase()));
  const remainingSuggestions = suggestions.filter((s) => !usedNames.has(s.toLowerCase()));

  return (
    <div className="space-y-4">
      {suggestions.length > 0 && remainingSuggestions.length > 0 && (
        <div className="rounded-xl border border-brand-200 bg-brand-50/60 p-4">
          <p className="flex items-center gap-1.5 text-sm font-semibold text-brand-700">
            <Sparkles className="h-4 w-4" /> Suggested for your role — tap to add
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            {remainingSuggestions.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => add(s)}
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-brand-300 bg-white px-3 text-sm font-medium text-brand-700 transition-colors duration-150 hover:bg-brand-500 hover:text-white"
              >
                <Plus className="h-3.5 w-3.5" /> {s}
              </button>
            ))}
          </div>
        </div>
      )}

      {value.length === 0 && (
        <p className="rounded-xl bg-ink-50 px-4 py-6 text-center text-sm text-ink-500">
          No skills yet. Add a skill or tap a suggestion above.
        </p>
      )}

      <div className="space-y-3">
        {value.map((skill) => (
          <div
            key={skill.id}
            className="cz-anim-fade-up flex flex-col gap-3 rounded-xl border border-ink-200 bg-ink-50/60 p-3 sm:flex-row sm:items-center"
          >
            <div className="flex-1">
              <Field label="Skill" htmlFor={`skill-n-${skill.id}`}>
                <TextInput
                  id={`skill-n-${skill.id}`}
                  value={skill.name}
                  onChange={(e) => update(skill.id, { name: e.target.value })}
                  placeholder="e.g. Figma"
                />
              </Field>
            </div>
            <div className="sm:w-44">
              <Field label="Level" htmlFor={`skill-l-${skill.id}`}>
                <Select
                  id={`skill-l-${skill.id}`}
                  value={skill.level}
                  onChange={(e) => update(skill.id, { level: e.target.value as SkillEntry['level'] })}
                >
                  {LEVELS.map((l) => (
                    <option key={l} value={l}>
                      {l}
                    </option>
                  ))}
                </Select>
              </Field>
            </div>
            <button
              type="button"
              onClick={() => remove(skill.id)}
              aria-label={`Remove ${skill.name || 'skill'}`}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center self-end rounded-lg text-ink-500 transition-colors duration-150 hover:bg-rose-50 hover:text-error-600 sm:self-center"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={() => add()}
        className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border-2 border-dashed border-brand-300 bg-brand-50/50 px-4 text-sm font-semibold text-brand-700 transition-colors duration-150 hover:border-brand-500 hover:bg-brand-50"
      >
        <Plus className="h-4 w-4" /> Add Skill
      </button>

      {value.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {value.map((s) => (
            <span
              key={s.id}
              className="inline-flex items-center gap-1.5 rounded-full border border-ink-200 bg-white px-3 py-1.5 text-sm text-ink-700"
            >
              {s.name || 'Untitled'}
              <span className="text-xs text-ink-400">· {s.level}</span>
              <button
                type="button"
                onClick={() => remove(s.id)}
                aria-label={`Remove ${s.name}`}
                className="ml-0.5 text-ink-400 hover:text-error-600"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
