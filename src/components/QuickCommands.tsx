"use client";

const CHIPS = [
  "neofetch",
  "about",
  "projects",
  "experience",
  "blog",
  "contact",
] as const;

export function QuickCommands({ onRun }: { onRun: (command: string) => void }) {
  return (
    <nav
      aria-label="Quick commands"
      className="flex flex-wrap gap-2 border-t border-white/10 px-4 py-3"
    >
      {CHIPS.map((command) => (
        <button
          key={command}
          type="button"
          onClick={() => onRun(command)}
          className="rounded-md border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs text-emerald-300 transition-colors hover:bg-white/10 hover:text-emerald-200 focus-visible:outline focus-visible:outline-emerald-400"
        >
          {command}
        </button>
      ))}
    </nav>
  );
}
