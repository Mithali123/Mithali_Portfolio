export interface NavItem {
  id: string;
  label: string;
  index: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: "about", label: "About", index: "01" },
  { id: "expertise", label: "Expertise", index: "02" },
  { id: "work", label: "Work", index: "03" },
  { id: "research", label: "Research", index: "04" },
  { id: "experience", label: "Experience", index: "05" },
  { id: "toolkit", label: "Toolkit", index: "06" },
  { id: "contact", label: "Contact", index: "07" },
];

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const PROFILE = {
  monogram: "MK",
  name: "Mithali Kunder",
  displayFirst: "MITHALI",
  displayLast: "KUNDER",
  bgWord: "MITHALI",
  roleTitle: "Product Analyst | QA & Functional Testing | UX/UI Evaluation",
  heroIntro:
    "I'm a technology professional interested in understanding how digital products work, how people interact with them, and how thoughtful analysis, testing and design can make experiences better.",
  portraitSrc: `${BASE_PATH}/images/profile/profile.png`,
  portraitAlt: "Editorial portrait of Mithali Kunder",
  resumePath: `${BASE_PATH}/documents/Mithali_Kunder_Resume.pdf`,
  email: "mithali.kunder8@gmail.com",
  phone: "+91-7483959076",
  socials: {
    linkedin: "https://www.linkedin.com/in/mithali-kunder/",
    github: "https://github.com/Mithali123",
    behance: "https://www.behance.net/mithalikunder",
  },
  aboutParagraphs: [
    "I'm a technology professional interested in the intersection of people, products and technology.",
    "My experience spans product analysis, quality assurance, functional testing, UX evaluation and frontend development.",
    "I enjoy understanding how applications work, analysing user journeys, exploring usability problems and identifying opportunities to make digital experiences clearer and more intuitive.",
    "From testing complex CRM workflows to evaluating responsive interfaces and researching product features, I approach digital products with curiosity, attention to detail and a user-focused mindset.",
  ],
  highlights: [
    "Product Analysis",
    "QA & Functional Testing",
    "UX/UI Evaluation",
    "Frontend Development",
    "UX Research",
  ],
} as const;
