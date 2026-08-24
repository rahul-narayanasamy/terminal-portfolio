"use client";

import { useEffect, useRef } from "react";
import { OutputBlock } from "@/components/OutputBlock";
import { Prompt, TerminalInput } from "@/components/TerminalInput";
import { QuickCommands } from "@/components/QuickCommands";
import { useTerminal } from "@/store/useTerminal";

export function Terminal() {
  const entries = useTerminal((s) => s.entries);
  const run = useTerminal((s) => s.run);
  const boot = useTerminal((s) => s.boot);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    boot();
  }, [boot]);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const frame = requestAnimationFrame(() => {
      el.scrollTo({ top: el.scrollHeight });
    });
    return () => cancelAnimationFrame(frame);
  }, [entries]);

  return (
    <main className="flex min-h-dvh items-center justify-center bg-[radial-gradient(ellipse_at_top,#111827_0%,#09090b_60%)] p-3 sm:p-6">
      <div className="flex h-[min(85dvh,56rem)] w-full max-w-3xl flex-col overflow-hidden rounded-xl border border-white/10 shadow-2xl shadow-black/60">
        <header className="flex shrink-0 items-center gap-2 border-b border-white/10 bg-white/5 px-4 py-3">
          <span aria-hidden className="h-3 w-3 rounded-full bg-red-500/80" />
          <span aria-hidden className="h-3 w-3 rounded-full bg-yellow-500/80" />
          <span aria-hidden className="h-3 w-3 rounded-full bg-green-500/80" />
          <p className="ml-3 font-mono text-xs text-zinc-500">
            rahul@portfolio: ~
          </p>
        </header>

        <div
          ref={scrollRef}
          role="log"
          aria-label="Terminal output"
          onClick={() => inputRef.current?.focus()}
          className="scroll-area min-h-0 flex-1 cursor-text space-y-2 overflow-y-auto px-4 py-4 font-mono text-sm leading-relaxed sm:text-base"
        >
          {entries.map((entry) =>
            entry.kind === "command" ? (
              <p key={entry.id} className="flex flex-wrap">
                <Prompt />
                <span className="text-zinc-100">{entry.text}</span>
              </p>
            ) : (
              <div key={entry.id} className="space-y-1.5">
                {entry.blocks.map((block, index) => (
                  <div
                    key={`${entry.id}-${index}`}
                    className="animate-reveal"
                    style={{ animationDelay: `${Math.min(index * 45, 400)}ms` }}
                  >
                    <OutputBlock block={block} />
                  </div>
                ))}
              </div>
            )
          )}
        </div>

        <div className="shrink-0 border-t border-white/10 px-4 py-2 font-mono text-sm sm:text-base">
          <TerminalInput inputRef={inputRef} />
        </div>

        <QuickCommands
          onRun={(command) => {
            run(command);
            inputRef.current?.focus();
          }}
        />
      </div>
    </main>
  );
}
