"use client";

import {
  useEffect,
  useState,
  type KeyboardEvent,
  type RefObject,
} from "react";
import { getVisibleCommandNames } from "@/lib/commands";
import { profile } from "@/data/portfolio";
import { useTerminal } from "@/store/useTerminal";

export function Prompt() {
  return (
    <span aria-hidden className="select-none whitespace-pre">
      <span className="font-bold text-emerald-400">
        {profile.username}@{profile.hostname}
      </span>{" "}
      <span className="text-sky-300">~</span>{" "}
      <span className="text-zinc-500">%</span>{" "}
    </span>
  );
}

export function TerminalInput({
  inputRef,
}: {
  inputRef: RefObject<HTMLInputElement | null>;
}) {
  const [value, setValue] = useState("");
  const [draft, setDraft] = useState("");
  const [historyIndex, setHistoryIndex] = useState<number | null>(null);
  const [completions, setCompletions] = useState<string[]>([]);
  const pastCommands = useTerminal((s) => s.pastCommands);
  const run = useTerminal((s) => s.run);
  const clear = useTerminal((s) => s.clear);

  const resetHistoryNav = () => setHistoryIndex(null);

  const submit = () => {
    run(value);
    setValue("");
    setDraft("");
    setCompletions([]);
    resetHistoryNav();
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.ctrlKey && e.key.toLowerCase() === "l") {
      e.preventDefault();
      clear();
      return;
    }

    switch (e.key) {
      case "Enter":
        submit();
        break;

      case "ArrowUp": {
        e.preventDefault();
        if (pastCommands.length === 0) break;
        const nextIndex =
          historyIndex === null
            ? pastCommands.length - 1
            : Math.max(0, historyIndex - 1);
        if (historyIndex === null) setDraft(value);
        setHistoryIndex(nextIndex);
        setValue(pastCommands[nextIndex]);
        setCompletions([]);
        break;
      }

      case "ArrowDown": {
        e.preventDefault();
        if (historyIndex === null) break;
        const nextIndex = historyIndex + 1;
        if (nextIndex >= pastCommands.length) {
          setHistoryIndex(null);
          setValue(draft);
        } else {
          setHistoryIndex(nextIndex);
          setValue(pastCommands[nextIndex]);
        }
        setCompletions([]);
        break;
      }

      case "Tab": {
        e.preventDefault();
        const query = value.trim().toLowerCase();
        if (!query) break;
        const matches = getVisibleCommandNames().filter((name) =>
          name.startsWith(query)
        );
        if (matches.length === 1) {
          setValue(`${matches[0]} `);
          setCompletions([]);
        } else {
          setCompletions(matches);
        }
        break;
      }

      case "Escape":
        setCompletions([]);
        break;
    }
  };

  useEffect(() => {
    inputRef.current?.focus();
  }, [inputRef]);

  return (
    <div>
      {completions.length > 0 && (
        <p className="pb-2 text-zinc-500" aria-live="polite">
          {completions.join("   ")}
        </p>
      )}
      <label className="relative flex min-h-[1.75rem] cursor-text items-center">
        <span className="sr-only">Type a command and press Enter</span>
        <Prompt />
        <input
          ref={inputRef}
          value={value}
          onChange={(e) => {
            setValue(e.target.value);
            setCompletions([]);
            resetHistoryNav();
          }}
          onKeyDown={handleKeyDown}
          autoComplete="off"
          autoCapitalize="off"
          autoCorrect="off"
          spellCheck={false}
          className="absolute inset-0 h-full w-full cursor-text opacity-0"
          aria-label="Terminal command input"
        />
        <span aria-hidden className="whitespace-pre text-zinc-100">
          {value}
        </span>
        <span
          aria-hidden
          className="ml-[1px] inline-block h-[1.15em] w-[0.6em] translate-y-[0.2em] animate-blink bg-emerald-400"
        />
      </label>
    </div>
  );
}
