export type LinkItem = {
  label: string;
  href: string;
};

export type ProjectItem = {
  name: string;
  tech: string[];
  description: string;
  href?: string;
};

export type EducationItem = {
  degree: string;
  school: string;
  period: string;
  note?: string;
};

export type BlogItem = {
  title: string;
  date: string;
  readTime: string;
  href: string;
};

export type ExperienceItem = {
  role: string;
  company: string;
  period: string;
  highlights: string[];
};

export type Block =
  | { type: "text"; content: string; className?: string }
  | { type: "header"; content: string }
  | { type: "spacer" }
  | { type: "keyvalue"; items: [string, string][] }
  | { type: "list"; items: string[] }
  | { type: "projects"; items: ProjectItem[] }
  | { type: "experience"; items: ExperienceItem[] }
  | { type: "education"; items: EducationItem[] }
  | { type: "blog"; items: BlogItem[] }
  | { type: "links"; items: LinkItem[] };

export type Entry =
  | { kind: "command"; id: number; text: string }
  | { kind: "response"; id: number; blocks: Block[] };
