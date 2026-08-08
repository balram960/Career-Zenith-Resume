import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Sparkles, UserRound } from 'lucide-react';
import type { Persona } from '@/types';
import { PERSONAS } from '@/data';

interface PersonaLoaderProps {
  onLoad: (persona: Persona) => void;
}

export function PersonaLoader({ onLoad }: PersonaLoaderProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="menu"
        aria-expanded={open}
        className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-brand-500 px-4 text-sm font-semibold text-white shadow-sm shadow-brand-500/30 transition-colors duration-200 hover:bg-brand-600"
      >
        <Sparkles className="h-4 w-4" />
        <span className="hidden sm:inline">Load Persona Demo Data</span>
        <span className="sm:hidden">Demo Data</span>
        <ChevronDown
          className={`h-4 w-4 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {open && (
        <div
          role="menu"
          className="cz-anim-pop absolute right-0 z-30 mt-2 w-80 overflow-hidden rounded-2xl border border-ink-200 bg-white shadow-xl shadow-ink-900/10"
        >
          <div className="border-b border-ink-100 bg-ink-50 px-4 py-3">
            <p className="text-sm font-semibold text-ink-800">Choose a demo persona</p>
            <p className="mt-0.5 text-xs text-ink-500">
              Pre-fills the form with realistic resume text.
            </p>
          </div>
          <ul className="py-1">
            {PERSONAS.map((p) => (
              <li key={p.id}>
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    onLoad(p);
                    setOpen(false);
                  }}
                  className="group flex w-full items-start gap-3 px-4 py-3 text-left transition-colors duration-150 hover:bg-brand-50"
                >
                  <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-100 text-brand-600">
                    <UserRound className="h-5 w-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold text-ink-800">
                      {p.name}{' '}
                      <span className="font-normal text-ink-500">— {p.tagline}</span>
                    </span>
                    <span className="mt-0.5 block text-xs leading-snug text-ink-500">
                      {p.description}
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
