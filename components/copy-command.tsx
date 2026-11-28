"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";

/** The install commands in a terminal-style panel, with one button that copies them all. */
export function CopyCommand({ lines }: { lines: string[] }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="relative w-full max-w-xl overflow-hidden rounded-2xl bg-surface text-left shadow-[inset_0_0_0_1px_rgb(255_255_255/0.08)]">
      <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
        <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-faint">PowerShell</span>
        <button
          type="button"
          onClick={copy}
          className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[12px] text-muted transition-colors hover:bg-white/[0.06] hover:text-ink"
          aria-label="Copy the install commands"
        >
          {copied ? <Check className="size-3.5 text-green" /> : <Copy className="size-3.5" />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre tabIndex={0} aria-label="Install commands"
           className="overflow-x-auto px-4 py-3.5 font-mono text-[13px] leading-[1.9] text-body">
        {lines.map((l) => (
          <div key={l}>
            <span className="select-none text-faint">&gt; </span>
            {l}
          </div>
        ))}
      </pre>
    </div>
  );
}
