export interface PersonalInfo {
  fullName: string;
  title: string;
  email: string;
  phone: string;
  location: string;
  summary: string;
  website: string;
}

export interface ExperienceEntry {
  id: string;
  role: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  bullets: string;
}

export interface EducationEntry {
  id: string;
  degree: string;
  school: string;
  location: string;
  startYear: string;
  endYear: string;
  highlights: string;
}

export interface SkillEntry {
  id: string;
  name: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';
}

export interface ResumeData {
  personal: PersonalInfo;
  experience: ExperienceEntry[];
  education: EducationEntry[];
  skills: SkillEntry[];
}

export interface RoleOption {
  id: string;
  label: string;
  icon: string;
  suggestedSections: string[];
  suggestedSkills: string[];
  summaryHint: string;
}

export interface Persona {
  id: string;
  name: string;
  tagline: string;
  description: string;
  role: string;
  data: ResumeData;
}

export type StepId = 'goal' | 'build' | 'review';
export type SectionTab = 'personal' | 'experience' | 'education' | 'skills';

export interface ChecklistItem {
  id: string;
  label: string;
  detail: string;
  status: 'pass' | 'warn' | 'fail';
}
