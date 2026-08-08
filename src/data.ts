import type { Persona, ResumeData, RoleOption } from './types';

export const ROLES: RoleOption[] = [
  {
    id: 'ux',
    label: 'UX Designer',
    icon: 'PenTool',
    suggestedSections: ['Personal Info', 'Experience', 'Education', 'Skills', 'Portfolio'],
    suggestedSkills: ['Figma', 'User Research', 'Prototyping', 'Wireframing', 'Usability Testing'],
    summaryHint:
      'UX designer focused on turning research insights into accessible, inclusive product experiences.',
  },
  {
    id: 'swe',
    label: 'Software Engineer',
    icon: 'Code2',
    suggestedSections: ['Personal Info', 'Experience', 'Education', 'Skills', 'Projects'],
    suggestedSkills: ['JavaScript', 'React', 'TypeScript', 'Node.js', 'Git', 'REST APIs'],
    summaryHint:
      'Full-stack engineer who builds reliable, well-tested web applications with a focus on performance.',
  },
  {
    id: 'pm',
    label: 'Product Manager',
    icon: 'Compass',
    suggestedSections: ['Personal Info', 'Experience', 'Education', 'Skills', 'Outcomes'],
    suggestedSkills: ['Roadmapping', 'Analytics', 'Stakeholder Mgmt', 'A/B Testing', 'SQL'],
    summaryHint:
      'Product manager pairing customer empathy with data to ship outcomes that move the business.',
  },
  {
    id: 'data',
    label: 'Data Analyst',
    icon: 'BarChart3',
    suggestedSections: ['Personal Info', 'Experience', 'Education', 'Skills', 'Projects'],
    suggestedSkills: ['SQL', 'Python', 'Tableau', 'Excel', 'Statistics', 'Data Viz'],
    summaryHint:
      'Data analyst translating messy datasets into clear recommendations for non-technical teams.',
  },
  {
    id: 'mktg',
    label: 'Marketing Lead',
    icon: 'Megaphone',
    suggestedSections: ['Personal Info', 'Experience', 'Education', 'Skills', 'Campaigns'],
    suggestedSkills: ['SEO', 'Content Strategy', 'Copywriting', 'Google Analytics', 'Email'],
    summaryHint:
      'Marketing lead growing brand and pipeline through evidence-based content and lifecycle campaigns.',
  },
  {
    id: 'rec',
    label: 'Recruiter',
    icon: 'Users',
    suggestedSections: ['Personal Info', 'Experience', 'Education', 'Skills', 'Placements'],
    suggestedSkills: ['Sourcing', 'Interviewing', 'ATS', 'Boolean Search', 'Candidate Experience'],
    summaryHint:
      'Recruiter connecting high-intent candidates with roles where they can do their best work.',
  },
];

export const PERSONAS: Persona[] = [
  {
    id: 'emily',
    name: 'Emily',
    tagline: 'Early Career UX',
    description: 'Recent bootcamp grad, first product role, strong portfolio.',
    role: 'ux',
    data: {
      personal: {
        fullName: 'Emily Carter',
        title: 'Junior UX Designer',
        email: 'emily.carter@example.com',
        phone: '(415) 555-0142',
        location: 'San Francisco, CA',
        website: 'emilycarter.design',
        summary:
          'Recent UX bootcamp graduate with a background in psychology. I love turning user interviews into accessible, inclusive product decisions. Shipped 3 capstone projects focused on reducing friction for first-time users.',
      },
      experience: [
        {
          id: 'exp1',
          role: 'UX Design Intern',
          company: 'Brightpath Apps',
          location: 'Remote',
          startDate: '2025-01',
          endDate: '2025-06',
          current: false,
          bullets:
            'Conducted 12 usability tests that surfaced 3 critical onboarding friction points.\nRedesigned the signup flow, increasing completion from 54% to 78%.\nBuilt a Figma component library adopted by the full product team.',
        },
        {
          id: 'exp2',
          role: 'Design Capstone Lead',
          company: 'Springboard UX Program',
          location: 'Remote',
          startDate: '2024-06',
          endDate: '2024-12',
          current: false,
          bullets:
            'Led a 4-person team designing an accessible budgeting app for low-income users.\nRan weekly user interviews and synthesized findings into journey maps.\nDelivered a high-fidelity prototype that passed WCAG AA review.',
        },
      ],
      education: [
        {
          id: 'edu1',
          degree: 'UX Design Certificate',
          school: 'Springboard',
          location: 'Remote',
          startYear: '2024',
          endYear: '2024',
          highlights: 'Capstone: accessible personal finance app for underserved users.',
        },
        {
          id: 'edu2',
          degree: 'B.A. Psychology',
          school: 'UC Davis',
          location: 'Davis, CA',
          startYear: '2019',
          endYear: '2023',
          highlights: 'Coursework in cognitive science and human perception.',
        },
      ],
      skills: [
        { id: 's1', name: 'Figma', level: 'Advanced' },
        { id: 's2', name: 'User Research', level: 'Intermediate' },
        { id: 's3', name: 'Prototyping', level: 'Advanced' },
        { id: 's4', name: 'Usability Testing', level: 'Intermediate' },
        { id: 's5', name: 'Accessibility', level: 'Intermediate' },
      ],
    },
  },
  {
    id: 'ravi',
    name: 'Ravi',
    tagline: 'Mid Career Tech',
    description: '5 years in backend, pivoting toward full-stack and team lead.',
    role: 'swe',
    data: {
      personal: {
        fullName: 'Ravi Patel',
        title: 'Software Engineer',
        email: 'ravi.patel@example.com',
        phone: '(206) 555-0188',
        location: 'Seattle, WA',
        website: 'github.com/ravipatel',
        summary:
          'Software engineer with 5 years building reliable backend services and APIs. Recently expanded into React and TypeScript on the frontend. I care about clean code reviews, mentoring juniors, and shipping software that is observable in production.',
      },
      experience: [
        {
          id: 'exp1',
          role: 'Software Engineer II',
          company: 'Northwind Cloud',
          location: 'Seattle, WA',
          startDate: '2022-03',
          endDate: '',
          current: true,
          bullets:
            'Designed a multi-tenant billing service handling 4M+ monthly events with 99.95% uptime.\nMentored 3 junior engineers; introduced pair-programming sessions that cut review cycles by 30%.\nLed migration from REST to gRPC for internal services, reducing p95 latency by 40%.',
        },
        {
          id: 'exp2',
          role: 'Backend Developer',
          company: 'Lumen Logistics',
          location: 'Portland, OR',
          startDate: '2020-01',
          endDate: '2022-02',
          current: false,
          bullets:
            'Built shipment tracking APIs consumed by the mobile app and 2 external partners.\nIntroduced structured logging and dashboards, reducing incident triage time by half.\nOwned the Postgres schema and query optimization for the core orders domain.',
        },
      ],
      education: [
        {
          id: 'edu1',
          degree: 'B.S. Computer Science',
          school: 'University of Washington',
          location: 'Seattle, WA',
          startYear: '2016',
          endYear: '2020',
          highlights: 'Senior project: real-time collaborative editor (WebSockets + CRDTs).',
        },
      ],
      skills: [
        { id: 's1', name: 'TypeScript', level: 'Advanced' },
        { id: 's2', name: 'React', level: 'Intermediate' },
        { id: 's3', name: 'Node.js', level: 'Advanced' },
        { id: 's4', name: 'PostgreSQL', level: 'Advanced' },
        { id: 's5', name: 'Go', level: 'Intermediate' },
        { id: 's6', name: 'AWS', level: 'Intermediate' },
      ],
    },
  },
  {
    id: 'sara',
    name: 'Sara',
    tagline: 'Career Changer',
    description: 'Teacher moving into EdTech product. Transferable skills story.',
    role: 'pm',
    data: {
      personal: {
        fullName: 'Sara Nguyen',
        title: 'Associate Product Manager',
        email: 'sara.nguyen@example.com',
        phone: '(312) 555-0173',
        location: 'Chicago, IL',
        website: 'saranguyen.work',
        summary:
          'Former 4th-grade teacher transitioning into EdTech product management. I bring deep empathy for learners, experience running classroom experiments, and a track record of translating feedback into improvements. Looking to build tools that make teachers lives easier at scale.',
      },
      experience: [
        {
          id: 'exp1',
          role: '4th Grade Teacher',
          company: 'Lincoln Elementary',
          location: 'Chicago, IL',
          startDate: '2019-08',
          endDate: '2025-06',
          current: false,
          bullets:
            'Designed and iterated a differentiated reading program serving 28 students per class.\nLed grade-level data reviews that moved reading proficiency up 18% over two years.\nPiloted two classroom EdTech tools and became the go-to feedback contact for vendors.',
        },
        {
          id: 'exp2',
          role: 'Product Management Fellow',
          company: 'EdTech Catalyst Program',
          location: 'Remote',
          startDate: '2025-01',
          endDate: '2025-06',
          current: false,
          bullets:
            'Shipped a teacher onboarding redesign with a 3-engineer team over 8 weeks.\nRan 15 user interviews with educators and turned them into a prioritized roadmap.\nDefined success metrics that increased week-1 activation from 31% to 49%.',
        },
      ],
      education: [
        {
          id: 'edu1',
          degree: 'M.Ed. Curriculum & Instruction',
          school: 'DePaul University',
          location: 'Chicago, IL',
          startYear: '2018',
          endYear: '2019',
          highlights: 'Thesis: measuring engagement in blended-learning classrooms.',
        },
        {
          id: 'edu2',
          degree: 'B.A. English',
          school: 'University of Illinois',
          location: 'Urbana, IL',
          startYear: '2014',
          endYear: '2018',
          highlights: 'Minor in Information Sciences.',
        },
      ],
      skills: [
        { id: 's1', name: 'User Research', level: 'Advanced' },
        { id: 's2', name: 'Roadmapping', level: 'Intermediate' },
        { id: 's3', name: 'Stakeholder Mgmt', level: 'Advanced' },
        { id: 's4', name: 'A/B Testing', level: 'Intermediate' },
        { id: 's5', name: 'SQL', level: 'Beginner' },
      ],
    },
  },
];

export const EMPTY_RESUME: ResumeData = {
  personal: {
    fullName: '',
    title: '',
    email: '',
    phone: '',
    location: '',
    website: '',
    summary: '',
  },
  experience: [],
  education: [],
  skills: [],
};

export function cloneResume(data: ResumeData): ResumeData {
  return JSON.parse(JSON.stringify(data));
}

let idCounter = 0;
export function makeId(prefix = 'id'): string {
  idCounter += 1;
  return `${prefix}-${Date.now().toString(36)}-${idCounter}`;
}
