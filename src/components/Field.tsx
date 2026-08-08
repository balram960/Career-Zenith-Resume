import type { ReactNode } from 'react';
import { AlertCircle } from 'lucide-react';

interface FieldProps {
  label: string;
  htmlFor: string;
  children: ReactNode;
  hint?: string;
  error?: string;
  optional?: boolean;
}

export function Field({ label, htmlFor, children, hint, error, optional }: FieldProps) {
  return (
    <div>
      <div className="mb-1.5 flex items-baseline justify-between gap-2">
        <label htmlFor={htmlFor} className="text-sm font-semibold text-ink-700">
          {label}
          {optional && <span className="ml-1 font-normal text-ink-400">(optional)</span>}
        </label>
      </div>
      {children}
      {hint && !error && <p className="mt-1.5 text-xs text-ink-400">{hint}</p>}
      {error && (
        <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-error-600">
          <AlertCircle className="h-3.5 w-3.5" /> {error}
        </p>
      )}
    </div>
  );
}

interface TextInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  invalid?: boolean;
}

export function TextInput({ invalid, className = '', ...props }: TextInputProps) {
  return (
    <input
      {...props}
      className={`min-h-[44px] w-full rounded-xl border bg-white px-3.5 text-base text-ink-900 placeholder:text-ink-300 transition-colors duration-150 ${
        invalid
          ? 'border-error-500 focus:border-error-500'
          : 'border-ink-200 hover:border-ink-300 focus:border-brand-500'
      } ${className}`}
    />
  );
}

interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  invalid?: boolean;
}

export function TextArea({ invalid, className = '', ...props }: TextAreaProps) {
  return (
    <textarea
      {...props}
      className={`min-h-[44px] w-full rounded-xl border bg-white px-3.5 py-2.5 text-base leading-relaxed text-ink-900 placeholder:text-ink-300 transition-colors duration-150 ${
        invalid
          ? 'border-error-500 focus:border-error-500'
          : 'border-ink-200 hover:border-ink-300 focus:border-brand-500'
      } ${className}`}
    />
  );
}

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  invalid?: boolean;
}

export function Select({ invalid, className = '', children, ...props }: SelectProps) {
  return (
    <select
      {...props}
      className={`min-h-[44px] w-full rounded-xl border bg-white px-3 text-base text-ink-900 transition-colors duration-150 ${
        invalid
          ? 'border-error-500 focus:border-error-500'
          : 'border-ink-200 hover:border-ink-300 focus:border-brand-500'
      } ${className}`}
    >
      {children}
    </select>
  );
}
