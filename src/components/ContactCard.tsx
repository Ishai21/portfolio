"use client";

import { useState, type ReactNode } from "react";

export function ContactCard({
  icon,
  label,
  value,
  href,
  copyValue,
}: {
  icon: ReactNode;
  label: string;
  value: string;
  href?: string;
  copyValue?: string;
}) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    const text = copyValue ?? value;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
      return;
    } catch {
      // Clipboard API unavailable or denied — fall back below.
    }
    try {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // No copy mechanism available — leave button state unchanged.
    }
  }

  return (
    <div className="group flex items-center justify-between gap-4 rounded-xl border border-line bg-card p-5 transition-colors hover:border-accent/50">
      <div className="flex min-w-0 items-center gap-4">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent-tint text-accent">
          {icon}
        </div>
        <div className="min-w-0">
          <p className="mb-0.5 font-mono text-[0.65rem] uppercase tracking-wide text-ink-faint">
            {label}
          </p>
          {href ? (
            <a
              href={href}
              target="_blank"
              rel="noreferrer"
              className="block truncate text-sm text-ink transition-colors hover:text-accent"
            >
              {value}
            </a>
          ) : (
            <p className="truncate text-sm text-ink">{value}</p>
          )}
        </div>
      </div>
      <button
        onClick={handleCopy}
        aria-label={`Copy ${label}`}
        className="shrink-0 rounded-full border border-line px-3 py-1.5 font-mono text-[0.62rem] uppercase tracking-wide text-ink-faint transition-colors hover:border-accent hover:text-accent cursor-pointer"
      >
        {copied ? "Copied ✓" : "Copy"}
      </button>
    </div>
  );
}
