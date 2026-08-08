import {
  BarChart3,
  Code2,
  Compass,
  Megaphone,
  PenTool,
  Users,
  ArrowRight,
  CheckCircle2,
  Lightbulb,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { RoleOption } from '@/types';
import { ROLES } from '@/data';
import { Pill, SectionCard } from './ui';

const ICONS: Record<string, LucideIcon> = {
  PenTool,
  Code2,
  Compass,
  BarChart3,
  Megaphone,
  Users,
};

interface GoalStepProps {
  selectedRoleId: string | null;
  onSelect: (role: RoleOption) => void;
  onContinue: () => void;
}

export function GoalStep({ selectedRoleId, onSelect, onContinue }: GoalStepProps) {
  const selected = ROLES.find((r) => r.id === selectedRoleId) ?? null;

  return (
    <div className="mx-auto max-w-5xl">
      <header className="mb-8 text-center">
        <Pill tone="brand" className="mb-3">
          <Lightbulb className="h-3.5 w-3.5" /> Step 1 — Goal First
        </Pill>
        <h1 className="text-2xl font-bold text-ink-900 sm:text-3xl">
          What role are you targeting?
        </h1>
        <p className="mx-auto mt-2 max-w-xl text-base text-ink-500">
          Choosing a goal first lets us suggest the right sections and skills — so you
          never start from a blank page.
        </p>
      </header>

      <div
        role="radiogroup"
        aria-label="Target role"
        className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3"
      >
        {ROLES.map((role) => {
          const Icon = ICONS[role.icon] ?? PenTool;
          const isSelected = role.id === selectedRoleId;
          return (
            <button
              key={role.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              onClick={() => onSelect(role)}
              className={`group relative flex min-h-[44px] flex-col gap-3 rounded-2xl border-2 p-5 text-left transition-all duration-200 ${
                isSelected
                  ? 'border-brand-500 bg-brand-50 shadow-md shadow-brand-500/10'
                  : 'border-ink-200 bg-white hover:border-brand-300 hover:bg-ink-50'
              }`}
            >
              <div className="flex items-center justify-between">
                <span
                  className={`flex h-12 w-12 items-center justify-center rounded-xl transition-colors duration-200 ${
                    isSelected
                      ? 'bg-brand-500 text-white'
                      : 'bg-ink-100 text-ink-500 group-hover:bg-brand-100 group-hover:text-brand-600'
                  }`}
                >
                  <Icon className="h-6 w-6" />
                </span>
                {isSelected && (
                  <CheckCircle2 className="h-5 w-5 text-brand-500" fill="currentColor" stroke="white" />
                )}
              </div>
              <div>
                <p className="text-lg font-semibold text-ink-900">{role.label}</p>
                <p className="mt-1 text-sm text-ink-500">{role.summaryHint}</p>
              </div>
            </button>
          );
        })}
      </div>

      {selected && (
        <SectionCard className="cz-anim-fade-up mt-6 p-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="min-w-0">
              <p className="text-sm font-semibold text-brand-700">
                Suggested sections for {selected.label}
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {selected.suggestedSections.map((s) => (
                  <Pill key={s} tone="brand">
                    {s}
                  </Pill>
                ))}
              </div>
              <p className="mt-4 text-sm font-semibold text-brand-700">Suggested skills</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {selected.suggestedSkills.map((s) => (
                  <Pill key={s} tone="neutral">
                    {s}
                  </Pill>
                ))}
              </div>
            </div>
          </div>
        </SectionCard>
      )}

      <div className="mt-8 flex justify-end">
        <button
          type="button"
          onClick={onContinue}
          disabled={!selected}
          className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl px-6 text-sm font-semibold transition-colors duration-200 ${
            selected
              ? 'bg-brand-500 text-white shadow-sm shadow-brand-500/30 hover:bg-brand-600'
              : 'cursor-not-allowed bg-ink-200 text-ink-400'
          }`}
        >
          Continue to Build <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
