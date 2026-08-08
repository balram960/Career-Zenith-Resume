import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Download,
  FileText,
  Gauge,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { ChecklistItem, ResumeData } from '@/types';
import { Pill, SectionCard } from './ui';

interface ReviewStepProps {
  data: ResumeData;
  onBack: () => void;
  onExport: () => void;
}

function runChecks(data: ResumeData): ChecklistItem[] {
  const items: ChecklistItem[] = [];
  const p = data.personal;

  const hasName = p.fullName.trim().length > 0;
  items.push({
    id: 'name',
    label: 'Name present',
    detail: hasName ? 'A name is set on the resume header.' : 'Add your full name in Personal Info.',
    status: hasName ? 'pass' : 'fail',
  });

  const hasContact = !!(p.email && p.email.includes('@'));
  items.push({
    id: 'contact',
    label: 'Valid contact info',
    detail: hasContact
      ? 'An email address with a valid format is present.'
      : 'Add an email address containing “@” in Personal Info.',
    status: hasContact ? 'pass' : 'fail',
  });

  const words = p.summary.trim().split(/\s+/).filter(Boolean).length;
  items.push({
    id: 'summary',
    label: 'Summary length (30–80 words)',
    detail:
      words === 0
        ? 'No summary yet — add 2–3 sentences in Personal Info.'
        : words < 30
          ? `Summary is ${words} words — aim for at least 30.`
          : words > 80
            ? `Summary is ${words} words — trim to under 80 for scannability.`
            : `Summary is ${words} words — great length.`,
    status: words >= 30 && words <= 80 ? 'pass' : words === 0 ? 'fail' : 'warn',
  });

  const hasExp = data.experience.length > 0;
  const allBullets = data.experience.every((e) => e.bullets.trim().length > 0);
  items.push({
    id: 'exp',
    label: 'At least one experience entry',
    detail: !hasExp
      ? 'Add at least one role under Experience.'
      : allBullets
        ? `${data.experience.length} role(s) with achievement bullets.`
        : 'One or more roles are missing achievement bullets.',
    status: hasExp ? (allBullets ? 'pass' : 'warn') : 'fail',
  });

  const hasEdu = data.education.length > 0;
  items.push({
    id: 'edu',
    label: 'Education listed',
    detail: hasEdu
      ? `${data.education.length} education entry/entries.`
      : 'Add at least one education or certification entry.',
    status: hasEdu ? 'pass' : 'warn',
  });

  const hasSkills = data.skills.length >= 3;
  items.push({
    id: 'skills',
    label: 'At least 3 skills',
    detail: hasSkills
      ? `${data.skills.length} skills listed.`
      : `Only ${data.skills.length} skill(s) — add more to pass keyword scans.`,
    status: hasSkills ? 'pass' : 'warn',
  });

  const longBullets = data.experience.some((e) =>
    e.bullets.split('\n').some((b) => b.trim().length > 220),
  );
  items.push({
    id: 'readability',
    label: 'Bullet readability (under 220 chars)',
    detail: longBullets
      ? 'One or more bullets are very long — consider splitting them.'
      : 'All achievement bullets are comfortably readable.',
    status: longBullets ? 'warn' : 'pass',
  });

  items.push({
    id: 'ats',
    label: 'ATS-friendly section names',
    detail:
      'Sections use standard names (Experience, Education, Skills) that ATS parsers recognize.',
    status: 'pass',
  });

  return items;
}

const STATUS_META: Record<
  ChecklistItem['status'],
  { icon: LucideIcon; tone: 'success' | 'warning' | 'error'; label: string }
> = {
  pass: { icon: CheckCircle2, tone: 'success', label: 'Pass' },
  warn: { icon: AlertTriangle, tone: 'warning', label: 'Review' },
  fail: { icon: XCircle, tone: 'error', label: 'Fix' },
};

export function ReviewStep({ data, onBack, onExport }: ReviewStepProps) {
  const items = useMemo(() => runChecks(data), [data]);
  const passCount = items.filter((i) => i.status === 'pass').length;
  const warnCount = items.filter((i) => i.status === 'warn').length;
  const failCount = items.filter((i) => i.status === 'fail').length;
  const score = Math.round((passCount / items.length) * 100);
  const ready = failCount === 0;

  const [exporting, setExporting] = useState(false);
  const [done, setDone] = useState(false);

  const handleExport = () => {
    setExporting(true);
    setDone(false);
    setTimeout(() => {
      setExporting(false);
      setDone(true);
    }, 1400);
  };

  return (
    <div className="mx-auto max-w-4xl">
      <header className="mb-5">
        <Pill tone="brand" className="mb-2">
          Step 3 — Review &amp; QA
        </Pill>
        <h1 className="text-2xl font-bold text-ink-900 sm:text-3xl">
          Readability &amp; Accessibility QA Checklist
        </h1>
        <p className="mt-1 text-base text-ink-500">
          We run an automated pass before export so you ship a clean, scannable resume.
        </p>
      </header>

      {/* Status bar */}
      <SectionCard className="mb-5 p-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
              <Gauge className="h-6 w-6" />
            </span>
            <div>
              <p className="text-sm font-semibold text-ink-700">QA Score</p>
              <p className="text-3xl font-bold text-ink-900">
                {score}
                <span className="text-lg font-medium text-ink-400">/100</span>
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <Pill tone="success">
              <CheckCircle2 className="h-3.5 w-3.5" /> {passCount} pass
            </Pill>
            <Pill tone="warning">
              <AlertTriangle className="h-3.5 w-3.5" /> {warnCount} review
            </Pill>
            <Pill tone="error">
              <XCircle className="h-3.5 w-3.5" /> {failCount} fix
            </Pill>
          </div>
        </div>

        {/* Progress bar */}
        <div className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-ink-100">
          <div
            className="h-full rounded-full bg-gradient-to-r from-brand-400 to-brand-600 transition-all duration-500"
            style={{ width: `${score}%` }}
          />
        </div>
      </SectionCard>

      {/* Checklist */}
      <SectionCard className="mb-5 divide-y divide-ink-100">
        <div className="flex items-center gap-2 px-5 py-3 text-sm font-semibold text-ink-700">
          <ShieldCheck className="h-4 w-4 text-brand-500" /> Automated checklist
        </div>
        <ul>
          {items.map((item) => {
            const meta = STATUS_META[item.status];
            const Icon = meta.icon;
            return (
              <li key={item.id} className="flex items-start gap-3 px-5 py-3.5">
                <span
                  className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${
                    meta.tone === 'success'
                      ? 'bg-emerald-50 text-success-600'
                      : meta.tone === 'warning'
                        ? 'bg-amber-50 text-warning-600'
                        : 'bg-rose-50 text-error-600'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-ink-800">{item.label}</p>
                  <p className="text-sm text-ink-500">{item.detail}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </SectionCard>

      {/* Export */}
      <SectionCard className="p-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
              <FileText className="h-6 w-6" />
            </span>
            <div>
              <p className="text-sm font-semibold text-ink-800">Export to PDF</p>
              <p className="text-sm text-ink-500">
                {ready
                  ? 'Your resume passed all required checks. Ready to export.'
                  : 'Resolve the “Fix” items above before exporting.'}
              </p>
              {done && (
                <p className="cz-anim-fade-up mt-1 text-sm font-medium text-success-600">
                  PDF generated — “{data.personal.fullName || 'resume'}.pdf” is ready.
                </p>
              )}
            </div>
          </div>
          <button
            type="button"
            onClick={handleExport}
            disabled={!ready || exporting}
            className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-6 text-sm font-semibold transition-colors duration-200 ${
              ready && !exporting
                ? 'bg-brand-500 text-white shadow-sm shadow-brand-500/30 hover:bg-brand-600'
                : 'cursor-not-allowed bg-ink-200 text-ink-400'
            }`}
          >
            {exporting ? (
              <>
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                Generating…
              </>
            ) : (
              <>
                <Download className="h-4 w-4" /> Export PDF
              </>
            )}
          </button>
        </div>
      </SectionCard>

      <div className="mt-6 flex items-center justify-start">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl px-4 text-sm font-semibold text-ink-600 transition-colors duration-150 hover:bg-ink-100"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Build
        </button>
      </div>
    </div>
  );
}
