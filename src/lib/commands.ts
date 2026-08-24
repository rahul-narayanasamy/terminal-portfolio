import {
  aboutParagraphs,
  blogPosts,
  contactLinks,
  education,
  experience,
  profile,
  projects,
  skillGroups,
} from "@/data/portfolio";
import type { Block } from "@/lib/types";

export interface Command {
  name: string;
  args?: string;
  description: string;
  hidden?: boolean;
  execute: (args: string[]) => Block[];
}

const aboutBlocks = (): Block[] => [
  { type: "header", content: "About" },
  ...aboutParagraphs.map(
    (p): Block => ({ type: "text", content: p, className: "text-zinc-300" })
  ),
];

const skillsBlocks = (): Block[] => [
  { type: "header", content: "Skills" },
  { type: "keyvalue", items: skillGroups },
];

const experienceBlocks = (): Block[] => [
  { type: "header", content: "Experience" },
  { type: "experience", items: experience },
];

const contactBlocks = (): Block[] => [
  { type: "header", content: "Contact" },
  { type: "text", content: "Find me here:", className: "text-zinc-300" },
  { type: "links", items: contactLinks },
];

const educationBlocks = (): Block[] => [
  { type: "header", content: "Education" },
  { type: "education", items: education },
];

const blogBlocks = (): Block[] => [
  { type: "header", content: "Writing" },
  { type: "blog", items: blogPosts },
];

const neofetchBlocks = (): Block[] => [
  {
    type: "text",
    content: [
      "       ./o.",
      "      //\\\\       rahul@portfolio",
      "     //  \\\\      ─────────────────",
      "    //    \\\\     Role: Software Engineer",
      "   //      \\\\    Location: Bengaluru, IN",
      "  //________\\\\   Experience: 8+ years",
      "                 Stack: React · TypeScript · Next.js",
      "                 Shell: zsh (simulated)",
      "                 Theme: emerald on zinc",
    ].join("\n"),
    className: "text-emerald-300 whitespace-pre font-mono text-[0.9em] leading-snug",
  },
  { type: "spacer" },
  {
    type: "text",
    content: `${profile.name} · ${profile.tagline}`,
    className: "text-zinc-300",
  },
  {
    type: "text",
    content: "Try: about · projects · experience · blog · contact",
    className: "text-zinc-500",
  },
];

function helpItems(): [string, string][] {
  const visible = commands
    .filter((c) => !c.hidden)
    .map((c): [string, string] => [
      c.args ? `${c.name} ${c.args}` : c.name,
      c.description,
    ]);
  return [...visible, ["clear", "Clear the terminal"]];
}

export const commands: Command[] = [
  {
    name: "about",
    description: "Who I am",
    execute: () => aboutBlocks(),
  },
  {
    name: "projects",
    description: "Things I have built",
    execute: () => [
      { type: "header", content: "Projects" },
      { type: "projects", items: projects },
    ],
  },
  {
    name: "skills",
    description: "My tech stack",
    execute: () => skillsBlocks(),
  },
  {
    name: "experience",
    description: "Where I have worked",
    execute: () => experienceBlocks(),
  },
  {
    name: "contact",
    description: "How to reach me",
    execute: () => contactBlocks(),
  },
  {
    name: "education",
    description: "Where I studied",
    execute: () => educationBlocks(),
  },
  {
    name: "blog",
    description: "Articles and writing",
    execute: () => blogBlocks(),
  },
  {
    name: "neofetch",
    description: "System summary at a glance",
    execute: () => neofetchBlocks(),
  },
  {
    name: "whoami",
    description: "",
    hidden: true,
    execute: () => [
      {
        type: "text",
        content: `${profile.name} - ${profile.role} (${profile.experienceYears})`,
        className: "text-emerald-300",
      },
    ],
  },
  {
    name: "pwd",
    description: "",
    hidden: true,
    execute: () => [{ type: "text", content: "/home/rahul/portfolio" }],
  },
  {
    name: "ls",
    description: "",
    hidden: true,
    execute: () => [
      {
        type: "text",
        content: "about.txt   blog/   contact.txt   experience.log   skills.txt   projects/",
        className: "text-sky-300",
      },
    ],
  },
  {
    name: "cat",
    args: "<file>",
    description: "",
    hidden: true,
    execute: (args) => {
      switch (args[0]?.toLowerCase()) {
        case "about.txt":
          return aboutBlocks();
        case "skills.txt":
          return skillsBlocks();
        case "experience.log":
          return experienceBlocks();
        case "contact.txt":
          return contactBlocks();
        case "education.txt":
          return educationBlocks();
        default:
          if (args[0]?.toLowerCase().startsWith("blog/")) {
            return blogBlocks();
          }
          return [
            {
              type: "text",
              content: `cat: ${args[0] ?? ""}: No such file or directory`,
              className: "text-red-400",
            },
          ];
      }
    },
  },
  {
    name: "echo",
    args: "<text>",
    description: "",
    hidden: true,
    execute: (args) => [
      { type: "text", content: args.join(" "), className: "text-zinc-300" },
    ],
  },
  {
    name: "date",
    description: "",
    hidden: true,
    execute: () => [
      {
        type: "text",
        content: new Date().toString(),
        className: "text-zinc-400",
      },
    ],
  },
  {
    name: "hire-me",
    description: "",
    hidden: true,
    execute: () => [
      {
        type: "text",
        content: "Great choice. Here is everything you need:",
        className: "text-emerald-300",
      },
      { type: "links", items: contactLinks },
    ],
  },
  {
    name: "sudo",
    args: "<command>",
    description: "",
    hidden: true,
    execute: (args) => {
      if (args.join(" ").toLowerCase() === "hire-me") {
        return [
          {
            type: "text",
            content: "[sudo] password for visitor: ............",
            className: "text-zinc-500",
          },
          {
            type: "text",
            content: "Access granted. Excellent decision.",
            className: "text-emerald-400",
          },
          { type: "links", items: contactLinks },
        ];
      }
      return [
        {
          type: "text",
          content:
            "visitor is not in the sudoers file. This incident will be reported.",
          className: "text-red-400",
        },
      ];
    },
  },
  {
    name: "help",
    description: "List available commands",
    execute: () => [
      { type: "header", content: "Available commands" },
      { type: "keyvalue", items: helpItems() },
      {
        type: "text",
        content: "Tip: ↑/↓ for history · Tab to autocomplete · Ctrl+L to clear · ?cmd=about in URL",
        className: "text-zinc-500 mt-1",
      },
      {
        type: "text",
        content: "Psst: try 'sudo hire-me'",
        className: "text-zinc-600",
      },
    ],
  },
];

export function findCommand(name: string): Command | undefined {
  return commands.find((c) => c.name === name.toLowerCase());
}

export function getVisibleCommandNames(): string[] {
  return [
    ...commands.filter((c) => !c.hidden).map((c) => c.name),
    "clear",
  ].sort();
}
