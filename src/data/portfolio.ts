import type {
  BlogItem,
  EducationItem,
  ExperienceItem,
  LinkItem,
  ProjectItem,
} from "@/lib/types";

export const profile = {
  username: "rahul",
  hostname: "portfolio",
  name: "Rahul",
  role: "Software Engineer",
  tagline: "React · TypeScript · Interface craft",
  experienceYears: "8+ years",
  location: "Bengaluru, IN",
};

export const aboutParagraphs: string[] = [
  `Hi, I'm ${profile.name}, a Software Engineer based in Bengaluru with ${profile.experienceYears} of experience building web products. I specialize in React, TypeScript, and interfaces that feel fast, precise, and cinematic — from enterprise data grids to motion-led product surfaces.`,
  "At Syncfusion, I spent four years inside a UI component platform used by thousands of teams — data grids, templates, editing models, and the unglamorous work that teaches you how interfaces actually behave at scale.",
  "These days at EPAM, I build production web products for global clients where performance, design fidelity, and maintainability have to coexist. I care about motion, craft, and products people actually want to open twice.",
  "Outside of work, I enjoy exploring new tools, refining side projects, and pushing the boundaries of what frontend engineering can feel like.",
];

export const skillGroups: [string, string][] = [
  ["Core", "TypeScript, JavaScript, React, Next.js, HTML/CSS"],
  ["UI & Motion", "Tailwind CSS, Framer Motion, Blazor, EJ2"],
  ["State & Data", "GraphQL, Redux, REST, Prisma, PostgreSQL"],
  ["Backend", "Node.js, C#, Python"],
  ["Tools", "Git, Figma, VS Code, Streamlit"],
  ["Practices", "Performance, accessibility, component architecture, CI/CD"],
];

export const projects: ProjectItem[] = [
  {
    name: "APOGEE",
    tech: ["GSAP", "ScrollTrigger", "Webflow Cloud", "TypeScript"],
    description:
      "Scroll-driven GSAP landing for the CodeTV × Webflow Cloud hackathon — atmosphere, pacing, and type as the product.",
    href: "https://github.com/Rahul-Narayanasamy/apogee-gsap-landing",
  },
  {
    name: "Vault",
    tech: ["Next.js", "Prisma", "Clerk", "Supabase"],
    description:
      "Full-stack expense tracker with auth, transactions, analytics, and budgets — a finance product that doesn't look like a CRUD app.",
    href: "https://github.com/Rahul-Narayanasamy/vault-expense-tracker",
  },
  {
    name: "Signal",
    tech: ["Python", "LLMs", "Streamlit", "RSS"],
    description:
      "Local-first pipeline that turns Hacker News and RSS into high-signal developer posts — Groq, Gemini, or Ollama, with review before anything ships.",
    href: "https://github.com/Rahul-Narayanasamy",
  },
  {
    name: "Atmosphere",
    tech: ["Next.js", "Weather API", "Tailwind CSS"],
    description:
      "Weather surface focused on hierarchy and calm — forecast as typography, not a widget dump.",
    href: "https://github.com/Rahul-Narayanasamy/weather-app-nextjs",
  },
  {
    name: "Grid Systems",
    tech: ["Blazor", "EJ2", "C#", "Data Grids"],
    description:
      "Years of grid, template, and editing work at Syncfusion — UI that has to be correct for millions of cells, not just a happy path.",
    href: "https://github.com/Rahul-Narayanasamy/blazor-wasm-gantt-grid-poc",
  },
];

export const education: EducationItem[] = [
  {
    degree: "Computer Science & Engineering",
    school: "Engineering",
    period: "2014 — 2018",
    note: "Foundation in algorithms, systems, and software design.",
  },
];

export const blogPosts: BlogItem[] = [
  {
    title: "Agentic Loops: The Core Execution Cycle Behind AI Agents",
    date: "August 21, 2026",
    readTime: "6 min read",
    href: "https://medium.com/@rahulkishore227/agentic-loops-the-core-execution-cycle-behind-ai-agents-0c1bf0cb159f",
  },
];

export const experience: ExperienceItem[] = [
  {
    role: "Software Engineer",
    company: "EPAM Systems",
    period: "May 2022 — Present",
    highlights: [
      "Build scalable web products for global clients with TypeScript-heavy React surfaces",
      "Own complex features from spec to ship — performance, accessibility, and design fidelity",
      "Partner with design and backend to keep interfaces honest — no fake states, no mystery loading",
    ],
  },
  {
    role: "Software Engineer",
    company: "Syncfusion",
    period: "Apr 2018 — May 2022",
    highlights: [
      "Shipped enterprise UI for grids, templates, and editing across JS and Blazor stacks",
      "Reasoned about virtualization, query pipelines, and API surfaces other developers depend on",
      "Built long-lived code: docs, edge cases, and features that cannot quietly break",
    ],
  },
];

export const contactLinks: LinkItem[] = [
  { label: "GitHub", href: "https://github.com/Rahul-Narayanasamy" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/rahul-narayanasamy-51ab41143",
  },
  { label: "Email", href: "mailto:rahulkishore227@gmail.com" },
];
