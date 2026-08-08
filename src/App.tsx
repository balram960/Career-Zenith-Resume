import { useState } from 'react';
import type { Persona, ResumeData, RoleOption, StepId } from './types';
import { EMPTY_RESUME, ROLES, cloneResume } from './data';
import { Stepper } from './components/Stepper';
import { PersonaLoader } from './components/PersonaLoader';
import { GoalStep } from './components/GoalStep';
import { BuildStep } from './components/BuildStep';
import { ReviewStep } from './components/ReviewStep';
import { LivePreview } from './components/LivePreview';

function App() {
  const [step, setStep] = useState<StepId>('goal');
  const [reached, setReached] = useState<Set<StepId>>(new Set(['goal']));
  const [role, setRole] = useState<RoleOption | null>(null);
  const [data, setData] = useState<ResumeData>(EMPTY_RESUME);

  const markReached = (s: StepId) =>
    setReached((prev) => {
      const next = new Set(prev);
      next.add(s);
      return next;
    });

  const handleRoleSelect = (r: RoleOption) => {
    setRole(r);
    setData((prev) => ({
      ...prev,
      personal: { ...prev.personal, title: prev.personal.title || r.label, summary: prev.personal.summary || r.summaryHint },
    }));
  };

  const handlePersona = (persona: Persona) => {
    const roleMatch = ROLES.find((r) => r.id === persona.role) ?? null;
    setRole(roleMatch);
    setData(cloneResume(persona.data));
    setStep('build');
    markReached('build');
  };

  const goGoal = () => {
    setStep('goal');
    markReached('goal');
  };
  const goBuild = () => {
    setStep('build');
    markReached('build');
  };
  const goReview = () => {
    setStep('review');
    markReached('review');
  };

  const showSplit = step === 'build';

  return (
    <div className="min-h-screen bg-ink-50 text-ink-800">
      {/* Top bar */}
      <header className="sticky top-0 z-20 border-b border-ink-200 bg-white/85 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-500 text-white shadow-sm shadow-brand-500/30">
              <span className="text-base font-bold">C</span>
            </span>
            <div className="leading-tight">
              <p className="text-sm font-bold text-ink-900">CareerZenith</p>
              <p className="hidden text-xs text-ink-500 sm:block">Resume Builder · UX Case Study</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Stepper current={step} onJump={(s) => setStep(s)} reached={reached} />
            <PersonaLoader onLoad={handlePersona} />
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="mx-auto max-w-7xl px-4 py-6">
        {showSplit ? (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="lg:h-[calc(100vh-9.5rem)]">
              <BuildStep
                data={data}
                role={role}
                onChange={setData}
                onBack={goGoal}
                onContinue={goReview}
              />
            </div>
            <div className="lg:h-[calc(100vh-9.5rem)]">
              <LivePreview data={data} />
            </div>
          </div>
        ) : step === 'goal' ? (
          <GoalStep
            selectedRoleId={role?.id ?? null}
            onSelect={handleRoleSelect}
            onContinue={goBuild}
          />
        ) : (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <ReviewStep data={data} onBack={goBuild} onExport={() => {}} />
            <div className="hidden lg:block">
              <LivePreview data={data} />
            </div>
          </div>
        )}
      </main>

      <footer className="mx-auto max-w-7xl px-4 pb-8 pt-2 text-center text-xs text-ink-400">
        CareerZenith prototype — a redesign of the resume-building journey focused on
        accessibility and clarity.
      </footer>
    </div>
  );
}

export default App;
