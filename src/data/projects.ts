export interface CaseStudySection {
  number: string;
  title: string;
  detail: string;
}

export interface Project {
  index: string;
  slug: string;
  title: string;
  company?: string;
  period?: string;
  context?: string;
  categories: string[];
  description: string;
  contributions: string[];
  featured?: boolean;
  isLead?: boolean;
  caseStudy?: CaseStudySection[];
  researchAreas?: string[];
  competitors?: string[];
}

export const FEATURED_PROJECTS: Project[] = [
  {
    index: "01",
    slug: "zevro-crm",
    title: "Zevro CRM",
    company: "Ethereal Design",
    period: "June 2026 – November 2026",
    categories: ["Product Analysis", "QA", "Functional Testing", "UX Evaluation"],
    description:
      "Tested and evaluated a CRM platform across approximately 6–10 modules, validating business workflows, identifying functional issues and contributing to product quality through structured testing.",
    contributions: [
      "Created and executed 200+ test scenarios.",
      "Identified and documented 50+ bugs.",
      "Conducted functional testing.",
      "Performed regression testing and bug retesting.",
      "Validated business rules, forms, permissions and user flows.",
      "Evaluated web and mobile behaviour.",
    ],
    featured: true,
    isLead: true,
    caseStudy: [
      {
        number: "01",
        title: "Product Overview",
        detail: "Multi-module CRM platform evaluated across roughly 6–10 core operational modules.",
      },
      {
        number: "02",
        title: "My Role",
        detail: "Product analysis, manual QA, functional validation, regression testing, and UX evaluation.",
      },
      {
        number: "03",
        title: "Testing Scope",
        detail: "End-to-end validation across web and mobile viewports, permissions, forms, and business rules.",
      },
      {
        number: "04",
        title: "Modules and Workflows",
        detail: "Lead handling, customer records, pipeline stages, role permissions, and form validation flows.",
      },
      {
        number: "05",
        title: "Testing Approach",
        detail: "Structured authoring and execution of 200+ test scenarios paired with systematic defect tracking.",
      },
      {
        number: "06",
        title: "Representative Issues",
        detail: "50+ bugs identified, documented, and verified through bug retesting cycles. (Sanitised sample reports to be added.)",
      },
      {
        number: "07",
        title: "UX Observations",
        detail: "Reviewed friction points in form states, navigation clarity, and responsive layout behaviour.",
      },
      {
        number: "08",
        title: "Improvement Recommendations",
        detail: "Actionable usability and workflow refinements documented for product iteration.",
      },
      {
        number: "09",
        title: "Contributions and Results",
        detail: "200+ scenarios executed and 50+ defects documented across 6–10 modules on web and mobile.",
      },
    ],
  },
  {
    index: "02",
    slug: "vasiyam-homes",
    title: "Vasiyam Homes",
    company: "Ethereal Design",
    categories: ["CRM Testing", "Product Validation"],
    description:
      "Evaluated CRM workflows, verified data accuracy and documented functional issues to support reliable application behaviour.",
    contributions: [
      "Workflow validation.",
      "Data verification.",
      "Functional testing.",
      "Issue documentation.",
      "User journey observations.",
    ],
    featured: true,
  },
  {
    index: "03",
    slug: "fleekart",
    title: "Fleekart",
    company: "Ethereal Design",
    categories: ["Frontend Development", "Marketplace UX"],
    description:
      "Contributed to frontend development and validated marketplace user flows and responsive behaviour.",
    contributions: [
      "Frontend development support.",
      "Marketplace user-flow evaluation.",
      "Responsive behaviour validation.",
      "Functional observations.",
    ],
    featured: true,
  },
  {
    index: "04",
    slug: "ui-ux-audits",
    title: "UI/UX Audits",
    company: "Ethereal Design",
    context: "Hanu Homes, Askel and other websites",
    categories: ["UX Evaluation", "Interface Auditing"],
    description:
      "Evaluated website usability, layout and interface behaviour, identifying opportunities for clearer navigation and better user experiences.",
    contributions: [
      "Navigation evaluation.",
      "Layout and hierarchy review.",
      "Usability observations.",
      "Responsive behaviour evaluation.",
      "Design improvement recommendations.",
    ],
    featured: true,
  },
  {
    index: "05",
    slug: "hireflow-ai",
    title: "HireFlow AI",
    categories: ["UX Research", "Product Design"],
    description: "Research focused on recruiter needs and workflows for a recruitment platform.",
    contributions: [
      "Competitor analysis.",
      "Recruiter needs.",
      "Persona research.",
      "User journey mapping.",
      "Workflow mapping.",
      "Information architecture.",
    ],
    featured: true,
  },
];

export const SECONDARY_PROJECTS: Project[] = [
  {
    index: "06",
    slug: "work-process-manager",
    title: "Work Process Manager",
    categories: ["Web Application Development"],
    description:
      "Developed dashboards and task-tracking modules using Laravel, MySQL, HTML, CSS, Bootstrap and JavaScript.",
    contributions: ["Dashboard structure", "Task-tracking modules", "Workflow-based implementation"],
  },
  {
    index: "07",
    slug: "mood-food-app",
    title: "Mood Food App",
    categories: ["UX Research", "UI/UX Design"],
    description:
      "A mood-based food discovery concept exploring mood insights, filtering and personalized food recommendations.",
    contributions: ["Mood insights", "Filtering exploration", "Personalised recommendations"],
  },
  {
    index: "08",
    slug: "bare-muse-wellness",
    title: "Bare Muse Wellness",
    categories: ["UI Design", "Visual Branding"],
    description: "Website design and visual identity for a wellness brand.",
    contributions: ["Website layout", "Visual identity", "Branding materials"],
  },
  {
    index: "09",
    slug: "school-erp-research",
    title: "School ERP Research",
    context: "Arbor International School",
    categories: ["Product Research", "Competitor Analysis"],
    description: "Competitor and feature research for Arbor International School.",
    contributions: [],
    researchAreas: [
      "AI Agents",
      "WhatsApp Automation",
      "Finance Automation",
      "Transport Management",
      "School Marketplace",
    ],
    competitors: ["Schoolites", "MyClassboard"],
  },
];
