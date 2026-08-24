import { create } from "zustand";
import { findCommand } from "@/lib/commands";
import { profile } from "@/data/portfolio";
import type { Block, Entry } from "@/lib/types";

let nextId = 1;
const HISTORY_KEY = "terminal-portfolio:history";

function loadHistory(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = sessionStorage.getItem(HISTORY_KEY);
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    return [];
  }
}

function saveHistory(commands: string[]) {
  if (typeof window === "undefined") return;
  try {
    sessionStorage.setItem(HISTORY_KEY, JSON.stringify(commands.slice(-50)));
  } catch {
    // Ignore storage failures in private mode or quota limits.
  }
}

function getWelcomeBlocks(): Block[] {
  return [
    {
      type: "text",
      content: `Last login: ${new Date().toUTCString()} on ttys001`,
      className: "text-zinc-500",
    },
    { type: "spacer" },
    { type: "header", content: `${profile.name}` },
    {
      type: "text",
      content: `${profile.role} · ${profile.tagline} · ${profile.location}`,
      className: "text-emerald-300",
    },
    { type: "spacer" },
    {
      type: "text",
      content: "Welcome to my interactive portfolio. This site works like your shell.",
    },
    {
      type: "text",
      content: "Type 'help' to list commands, 'neofetch' for a quick summary, or click a chip below.",
      className: "text-zinc-400",
    },
    {
      type: "text",
      content: "Psst: try 'sudo hire-me'",
      className: "text-zinc-600",
    },
  ];
}

function getInitialCommand(): string | null {
  if (typeof window === "undefined") return null;
  const cmd = new URLSearchParams(window.location.search).get("cmd")?.trim();
  return cmd || null;
}

interface TerminalState {
  entries: Entry[];
  pastCommands: string[];
  booted: boolean;
  boot: () => void;
  run: (raw: string) => void;
  clear: () => void;
}

export const useTerminal = create<TerminalState>((set, get) => ({
  entries: [],
  pastCommands: loadHistory(),
  booted: false,
  boot: () => {
    const state = get();
    if (state.booted) return;

    const initialCommand = getInitialCommand();
    set({
      booted: true,
      entries: [{ kind: "response", id: nextId++, blocks: getWelcomeBlocks() }],
    });

    if (initialCommand) {
      get().run(initialCommand);
    }
  },
  clear: () => set({ entries: [] }),
  run: (raw) => {
    const trimmed = raw.trim();
    if (!trimmed) return;

    const [name, ...args] = trimmed.split(/\s+/);
    const lowerName = name.toLowerCase();

    if (lowerName === "clear") {
      set((state) => {
        const pastCommands =
          state.pastCommands[state.pastCommands.length - 1] === trimmed
            ? state.pastCommands
            : [...state.pastCommands, trimmed];
        saveHistory(pastCommands);
        return { entries: [], pastCommands };
      });
      return;
    }

    const command = findCommand(lowerName);
    const blocks: Block[] = command
      ? command.execute(args)
      : [
          {
            type: "text",
            content: `zsh: command not found: ${name}`,
            className: "text-red-400",
          },
          {
            type: "text",
            content: "Type 'help' to see available commands.",
            className: "text-zinc-500",
          },
        ];

    set((state) => {
      const pastCommands =
        state.pastCommands[state.pastCommands.length - 1] === trimmed
          ? state.pastCommands
          : [...state.pastCommands, trimmed];
      saveHistory(pastCommands);

      return {
        entries: [
          ...state.entries,
          { kind: "command", id: nextId++, text: trimmed },
          { kind: "response", id: nextId++, blocks },
        ],
        pastCommands,
      };
    });
  },
}));
