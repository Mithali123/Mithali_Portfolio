export interface ExpertiseBlock {
  index: string;
  title: string;
  summary: string;
  skills: string[];
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export const EXPERTISE_BLOCKS: ExpertiseBlock[] = [
  {
    index: "01",
    title: "Product Analysis",
    summary: "Translating business rules and product goals into structured, testable user workflows.",
    skills: [
      "Requirement Analysis",
      "CRM Workflow Analysis",
      "User Flow Evaluation",
      "Data Verification",
      "Product Documentation",
      "Feature Analysis",
    ],
  },
  {
    index: "02",
    title: "QA & Functional Testing",
    summary: "Structured test coverage, defect tracking, and regression cycles across web and mobile.",
    skills: [
      "Manual Testing",
      "Functional Testing",
      "Regression Testing",
      "Test Case Execution",
      "Defect Tracking",
      "Bug Retesting",
      "Web & Mobile Validation",
    ],
  },
  {
    index: "03",
    title: "UX Research & UI/UX",
    summary: "Evaluating usability, hierarchy, and competitor landscapes to guide clearer interfaces.",
    skills: [
      "UX Research",
      "Competitor Analysis",
      "User Journey Mapping",
      "Usability Review",
      "UI/UX Auditing",
      "Responsive Design Evaluation",
      "Design Recommendations",
    ],
  },
  {
    index: "04",
    title: "Frontend Development",
    summary: "Building responsive, accessible interfaces with semantic markup and modern JavaScript.",
    skills: ["HTML", "CSS", "JavaScript", "Bootstrap", "React"],
  },
];

export const TECHNICAL_SKILLS: SkillGroup[] = [
  {
    category: "QA & Testing",
    items: [
      "Manual Testing",
      "Functional Testing",
      "Regression Testing",
      "Test Case Execution",
      "Defect Tracking",
      "Bug Retesting",
    ],
  },
  {
    category: "Product Analysis",
    items: [
      "Requirement Analysis",
      "CRM Workflow Analysis",
      "User Flow Evaluation",
      "Data Verification",
      "Product Documentation",
    ],
  },
  {
    category: "UI/UX",
    items: ["Usability Review", "UI/UX Auditing", "Responsive Design Evaluation"],
  },
  {
    category: "Frontend",
    items: ["HTML", "CSS", "JavaScript", "Bootstrap", "React"],
  },
  {
    category: "Tools",
    items: ["Excel", "Git", "GitHub", "VS Code", "Power BI", "Figma"],
  },
];
