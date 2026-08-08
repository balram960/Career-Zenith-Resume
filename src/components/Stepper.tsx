import { Check } from 'lucide-react';
import type { StepId } from '@/types';

interface StepperProps {
  current: StepId;
  onJump: (step: StepId) => void;
  reached: Set<StepId>;
}

const STEPS: { id: StepId; label: string; n: number }[] = [
  { id: 'goal', label: 'Choose Goal', n: 1 },
  { id: 'build', label: 'Build Resume', n: 2 },
  { id: 'review', label: 'Review & QA', n: 3 },
];

export function Stepper({ current, onJump, reached }: StepperProps) {
  const currentN = STEPS.find((s) => s.id === current)?.n ?? 1;

  return (
    <nav aria-label="Progress" className="flex items-center">
      <ol className="flex items-center gap-1 sm:gap-2">
        {STEPS.map((step, i) => {
          const isCurrent = step.id === current;
          const isDone = reached.has(step.id) && !isCurrent;
          const canJump = reached.has(step.id);

          return (
            <li key={step.id} className="flex items-center">
              <button
                type="button"
                onClick={() => canJump && onJump(step.id)}
                disabled={!canJump}
                aria-current={isCurrent ? 'step' : undefined}
                className={`group flex items-center gap-2 rounded-xl px-2.5 py-2 transition-colors duration-200 sm:px-3 ${
                  canJump ? 'cursor-pointer hover:bg-ink-100' : 'cursor-not-allowed'
                }`}
              >
                <span
                  className={`flex h-9 w-9 items-center justify-center rounded-full border-2 text-sm font-semibold transition-colors duration-200 ${
                    isCurrent
                      ? 'border-brand-500 bg-brand-500 text-white shadow-sm shadow-brand-500/30'
                      : isDone
                        ? 'border-brand-500 bg-brand-50 text-brand-600'
                        : 'border-ink-200 bg-white text-ink-400'
                  }`}
                >
                  {isDone ? <Check className="h-4 w-4" strokeWidth={3} /> : step.n}
                </span>
                <span
                  className={`hidden text-sm font-medium sm:inline ${
                    isCurrent ? 'text-brand-700' : isDone ? 'text-ink-700' : 'text-ink-400'
                  }`}
                >
                  {step.label}
                </span>
              </button>
              {i < STEPS.length - 1 && (
                <span
                  aria-hidden="true"
                  className={`mx-1 h-0.5 w-6 rounded-full sm:w-10 ${
                    currentN > step.n ? 'bg-brand-400' : 'bg-ink-200'
                  }`}
                />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
