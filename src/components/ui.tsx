import type { ReactNode } from 'react';

interface IconBadgeProps {
  children: ReactNode;
  active?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export function IconBadge({ children, active, size = 'md' }: IconBadgeProps) {
  const dims =
    size === 'lg' ? 'h-12 w-12' : size === 'sm' ? 'h-9 w-9' : 'h-11 w-11';
  return (
    <span
      className={`inline-flex ${dims} items-center justify-center rounded-xl border transition-colors duration-200 ${
        active
          ? 'bg-brand-500 border-brand-500 text-white shadow-sm shadow-brand-500/30'
          : 'bg-white border-ink-200 text-ink-500 group-hover:border-brand-300 group-hover:text-brand-500'
      }`}
    >
      {children}
    </span>
  );
}

interface SectionCardProps {
  children: ReactNode;
  className?: string;
}

export function SectionCard({ children, className = '' }: SectionCardProps) {
  return (
    <div
      className={`rounded-2xl border border-ink-200 bg-white shadow-sm ${className}`}
    >
      {children}
    </div>
  );
}

interface PillProps {
  children: ReactNode;
  tone?: 'neutral' | 'brand' | 'success' | 'warning' | 'error';
  className?: string;
}

export function Pill({ children, tone = 'neutral', className = '' }: PillProps) {
  const tones: Record<string, string> = {
    neutral: 'bg-ink-100 text-ink-600 border-ink-200',
    brand: 'bg-brand-50 text-brand-700 border-brand-200',
    success: 'bg-emerald-50 text-success-600 border-emerald-200',
    warning: 'bg-amber-50 text-warning-600 border-amber-200',
    error: 'bg-rose-50 text-error-600 border-rose-200',
  };
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-sm font-medium ${tones[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
