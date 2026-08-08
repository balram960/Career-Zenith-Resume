import { Field, TextArea, TextInput } from '../Field';
import type { PersonalInfo } from '@/types';

interface PersonalFormProps {
  value: PersonalInfo;
  onChange: (next: PersonalInfo) => void;
  summaryHint?: string;
}

export function PersonalForm({ value, onChange, summaryHint }: PersonalFormProps) {
  const set = (patch: Partial<PersonalInfo>) => onChange({ ...value, ...patch });

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <Field label="Full name" htmlFor="p-name">
        <TextInput
          id="p-name"
          value={value.fullName}
          onChange={(e) => set({ fullName: e.target.value })}
          placeholder="e.g. Emily Carter"
        />
      </Field>
      <Field label="Target title" htmlFor="p-title">
        <TextInput
          id="p-title"
          value={value.title}
          onChange={(e) => set({ title: e.target.value })}
          placeholder="e.g. Junior UX Designer"
        />
      </Field>
      <Field label="Email" htmlFor="p-email">
        <TextInput
          id="p-email"
          type="email"
          value={value.email}
          onChange={(e) => set({ email: e.target.value })}
          placeholder="you@example.com"
        />
      </Field>
      <Field label="Phone" htmlFor="p-phone" optional>
        <TextInput
          id="p-phone"
          value={value.phone}
          onChange={(e) => set({ phone: e.target.value })}
          placeholder="(415) 555-0142"
        />
      </Field>
      <Field label="Location" htmlFor="p-loc">
        <TextInput
          id="p-loc"
          value={value.location}
          onChange={(e) => set({ location: e.target.value })}
          placeholder="City, State"
        />
      </Field>
      <Field label="Website / portfolio" htmlFor="p-web" optional>
        <TextInput
          id="p-web"
          value={value.website}
          onChange={(e) => set({ website: e.target.value })}
          placeholder="yoursite.design"
        />
      </Field>
      <div className="sm:col-span-2">
        <Field
          label="Professional summary"
          htmlFor="p-summary"
          hint={summaryHint ?? '2–3 sentences about who you are and what you do best.'}
        >
          <TextArea
            id="p-summary"
            rows={4}
            value={value.summary}
            onChange={(e) => set({ summary: e.target.value })}
            placeholder="Write a short, punchy summary recruiters can scan in seconds."
          />
        </Field>
      </div>
    </div>
  );
}
