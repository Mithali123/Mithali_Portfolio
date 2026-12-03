export interface ExperienceEntry {
  company: string;
  period: string;
  role: string;
  highlights: string[];
  projects?: string;
}

export interface EducationEntry {
  degree: string;
  institution: string;
  period: string;
}

export const EXPERIENCE_LIST: ExperienceEntry[] = [
  {
    company: "Ethereal Design",
    period: "June 2026 – November 2026",
    role: "Frontend Developer & UI/UX — Full-Time",
    highlights: [
      "Zevro CRM testing",
      "CRM workflow validation",
      "Functional testing",
      "Bug documentation",
      "Regression testing",
      "Marketplace frontend support",
      "UI/UX audits",
      "Usability recommendations",
    ],
    projects: "Zevro CRM, Vasiyam Homes, Fleekart, Hanu Homes, Askel and other websites.",
  },
  {
    company: "Udupi Web Solutions",
    period: "February 2025 – August 2025",
    role: "Web Developer Intern",
    highlights: [
      "Web application development",
      "Dashboard and form development",
      "Workflow-based modules",
      "Frontend development",
      "Debugging",
      "Database integration",
      "Functional testing",
    ],
  },
];

export const EDUCATION_LIST: EducationEntry[] = [
  {
    degree: "Master of Computer Applications (MCA)",
    institution: "Manipal Institute of Technology, Manipal",
    period: "2023–2025",
  },
  {
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "Mahatma Gandhi Memorial College, Udupi",
    period: "2020–2023",
  },
];

export const CERTIFICATIONS: string[] = [
  "Google Project Management Certification",
  "IBM Big Data / Data Analytics",
  "Figma UI/UX Design Bootcamp",
];
