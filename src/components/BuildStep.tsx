import { useMemo, useState } from 'react';
import { Briefcase, GraduationCap, UserRound, Wrench, ArrowRight, ArrowLeft } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { ResumeData, RoleOption, SectionTab } from '@/types';
import { SectionCard, Pill } from './ui';
import { PersonalForm } from './sections/PersonalForm';
import { ExperienceForm } from './sections/ExperienceForm';
import { EducationForm } from './sections/EducationForm';
import { SkillsForm } from './sections/SkillsForm';

interface BuildStepProps {
  data: ResumeData;
  role: RoleOption | null;
  onChange: (next: ResumeData) => void;
  onBack: () => void;
  onContinue: () => void;
}

const TABS: { id: SectionTab; label: string; icon: LucideIcon }[] = [
  { id: 'personal', label: 'Personal', icon: UserRound },
  { id: 'experience', label: 'Experience', icon: Briefcase },
  { id: 'education', label: 'Education', icon: GraduationCap },
  { id: 'skills', label: 'Skills', icon: Wrench },
];

export function BuildStep({ data, role, onChange, onBack, onContinue }: BuildStepProps) {
  const [tab, setTab] = useState<SectionTab>('personal');

  const sectionLabel = useMemo(() => TABS.find((t) => t.id === tab)?.label ?? '', [tab]);

  return (
    <SectionCard className="flex h-full flex-col">
      <div className="flex gap-1 overflow-x-auto rounded-t-2xl border-b border-ink-100 bg-ink-50/60 p-2">
        {TABS.map((t) => {
          const Icon = t.icon;
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              aria-current={active ? 'page' : undefined}
              className={`inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-xl px-3 text-sm font-semibold transition-colors duration-200 ${
                active
                  ? 'bg-white text-brand-700 shadow-sm'
                  : 'text-ink-500 hover:bg-white/60 hover:text-ink-700'
              }`}
            >
              <Icon className="h-4 w-4" />
              <span className="hidden sm:inline">{t.label}</span>
            </button>
          );
        })}
      </div>

      <div className="cz-anim-fade-up flex-1 overflow-y-auto cz-scroll p-5">
        <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-brand-500">
          {sectionLabel}
        </p>
        {tab === 'personal' && (
          <PersonalForm
            value={data.personal}
            onChange={(personal) => onChange({ ...data, personal })}
            summaryHint={role?.summaryHint}
          />
        )}
        {tab === 'experience' && (
          <ExperienceForm
            value={data.experience}
            onChange={(experience) => onChange({ ...data, experience })}
          />
        )}
        {tab === 'education' && (
          <EducationForm
            value={data.education}
            onChange={(education) => onChange({ ...data, education })}
          />
        )}
        {tab === 'skills' && (
          <SkillsForm
            value={data.skills}
            onChange={(skills) => onChange({ ...data, skills })}
            suggestions={role?.suggestedSkills}
          />
        )}
      </div>

      <div className="flex items-center justify-between gap-2 border-t border-ink-100 bg-ink-50/40 p-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl px-3 text-sm font-semibold text-ink-600 transition-colors duration-150 hover:bg-ink-100"
        >
          <ArrowLeft className="h-4 w-4" /> Back
        </button>
        <Pill tone="brand">Step 2 — Guided Sections</Pill>
        <button
          type="button"
          onClick={onContinue}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-brand-500 px-4 text-sm font-semibold text-white shadow-sm shadow-brand-500/30 transition-colors duration-200 hover:bg-brand-600"
        >
          Review &amp; QA <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </SectionCard>
  );
}
