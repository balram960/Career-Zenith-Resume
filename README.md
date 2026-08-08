# CareerZenith — Accessible Resume Builder

CareerZenith is a modern, accessible resume builder designed to make resume creation simpler, faster, and less overwhelming. It uses a guided workflow, role-based recommendations, progressive disclosure, live preview, accessibility-focused UI, and a Review & QA stage before export.

## 🚀 Overview

CareerZenith redesigns the traditional resume-building experience by reducing unnecessary complexity and guiding users through a clear, goal-driven process.

The project focuses on:

* Reducing user friction
* Improving information architecture
* Providing contextual guidance
* Improving accessibility
* Simplifying resume creation
* Making the final export process easier

## ✨ Key Features

### 🎯 Goal-Driven Resume Creation

Users begin by selecting their desired job type and target role. The selected role helps personalize the resume-building experience.

### 🧠 Smart Recommendations

CareerZenith provides contextual recommendations based on the selected role, helping users understand which sections, skills, and information are useful for their target position.

### 📝 Guided Resume Builder

The resume creation process is divided into clear steps:

1. **Choose Goal**
2. **Build Resume**
3. **Review & QA**

This progressive workflow reduces cognitive load and makes the process easier to follow.

### 👤 Persona-Based Guidance

The project considers different user needs, including:

* **Emily** — Early-career user who needs guidance about what employers value.
* **Ravi** — Mid-career user who needs a fast workflow and reliable export.
* **Sara** — Career changer who needs contextual guidance for transferable skills.

### 👀 Live Resume Preview

Users can preview their resume while entering information, helping them understand how the final document will look before exporting.

### ♿ Accessibility-Focused Design

Accessibility is an important part of the redesign, including:

* Clear focus indicators
* Larger interactive targets
* Semantic structure
* ARIA labels
* Keyboard-friendly interactions
* Improved visual hierarchy
* WCAG-oriented contrast considerations

The design system uses **#8061FF** as the primary accent color, with a clear typography hierarchy.

### ✅ Review & QA

Before exporting, users can review their resume and check important aspects of the final document, including readability, accessibility, completeness, and export readiness.

### 📄 Resume Export

The completed resume can be prepared for PDF export, allowing users to obtain a final shareable resume.

## 🧭 User Flow

```text
Choose Goal
     ↓
Select Target Role
     ↓
Build Resume
     ↓
Add Personal Information
     ↓
Add Experience
     ↓
Add Education
     ↓
Add Skills
     ↓
Smart Recommendations
     ↓
Review & QA
     ↓
Export Resume
```

## 🎨 Design System

CareerZenith follows a clean and accessible visual system focused on reducing visual clutter.

### Typography

* Heading: 18px
* Body: 16px
* Caption: 14px

### Primary Accent

```text
#8061FF
```

### UI Principles

* Clear visual hierarchy
* Consistent spacing
* Reusable components
* Visible interaction states
* Accessible form controls
* Progressive disclosure

## 🛠️ Tech Stack

* React
* TypeScript
* Vite
* Tailwind CSS
* Lucide React
* HTML5
* CSS3
* Responsive Design
* Accessibility / ARIA

## 📁 Project Structure

```text
src/
├── components/
│   ├── GoalStep
│   ├── LivePreview
│   ├── ReviewStep
│   └── ...
├── data/
├── App.tsx
├── main.tsx
└── ...
```

> The exact folder structure may vary depending on the project version.

## 💻 Getting Started

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the project

```bash
cd Resume-Builder
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open the local URL displayed by Vite in your browser.

## 🏗️ Build for Production

```bash
npm run build
```

To preview the production build:

```bash
npm run preview
```

## ♿ Accessibility

Accessibility was considered throughout the redesign, with particular attention to:

* Keyboard navigation
* Focus visibility
* Semantic HTML
* ARIA attributes
* Interactive target sizes
* Visual hierarchy
* Color contrast
* Screen-reader support

These decisions are aligned with the accessibility goals described in the CareerZenith case study.

## 📊 UX Case Study Goals

The CareerZenith redesign was created around several core UX challenges:

* Low usability
* Confusing step order
* Hidden actions
* High cognitive load
* Accessibility gaps
* Dense form groups
* Inconsistent spacing
* Competing visual priorities

The design goal is to streamline the workflow, improve accessibility, and reduce task friction.

## 🔮 Future Improvements

Possible future improvements include:

* More resume templates
* Job-description-based recommendations
* AI-assisted resume suggestions
* ATS optimization
* More detailed accessibility testing
* Resume export fidelity improvements
* A/B testing of the redesigned workflow
* Additional personalization based on career goals

## 📌 Project Highlights

* 🎯 Goal-driven resume creation
* 🧠 Role-based smart recommendations
* 📝 Progressive resume-building workflow
* 👀 Live resume preview
* ♿ Accessibility-focused interface
* ✅ Review & QA workflow
* 📄 PDF-ready resume export
* 📱 Responsive design
* 🧩 Reusable UI components

## 👨‍💻 Author

**Balram**

Frontend Developer focused on building modern, responsive, and user-friendly web applications.

## 📄 License

This project is available for educational and portfolio purposes. Add your preferred license before using or distributing the project commercially.
