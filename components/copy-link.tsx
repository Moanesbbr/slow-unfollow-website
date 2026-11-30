"use client";

import { Check, Link2 } from "lucide-react";
import { useState } from "react";

/** One button that copies a link (no share widgets: they load other sites' scripts). */
export function CopyLink({ url, label = "Copy the link" }: { url: string; label?: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button type="button" onClick={copy} className="btn btn-secondary h-10 px-4 text-[14px]" aria-live="polite">
      {copied ? <Check className="size-4 text-green" /> : <Link2 className="size-4" />}
      {copied ? "Copied" : label}
    </button>
  );
}
