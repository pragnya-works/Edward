"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { copyTextToClipboard } from "@edward/ui/lib/clipboard";

const COPIED_MS = 2000;

interface CommandBlockProps {
  title: string;
  command: string;
}

export function CommandBlock({ title, command }: CommandBlockProps) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function copy(): Promise<void> {
    const hasCopied = await copyTextToClipboard(command);
    if (!hasCopied) {
      return;
    }
    setCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), COPIED_MS);
  }

  return (
    <div className="border-t border-(--lp-line) pt-4 pb-9">
      <div className="flex items-center justify-between gap-4">
        <h3 className="text-lg font-medium">{title}</h3>
        <button
          type="button"
          onClick={copy}
          aria-label={copied ? `Copied: ${title}` : `Copy commands: ${title}`}
          className="-mr-3 flex h-11 items-center gap-2 rounded-full px-3 text-[0.9375rem] text-(--lp-mute) transition-colors hover:text-(--lp-ink)"
        >
          {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre
        tabIndex={0}
        aria-label={title}
        className="no-scrollbar mt-2 overflow-x-auto font-mono text-sm leading-7 text-(--lp-mute)"
      >
        <code>{command}</code>
      </pre>
    </div>
  );
}
