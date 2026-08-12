"use client";

import { useState, type ReactNode } from "react";

export function ExpandableText({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="mt-4">
      <button
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="font-mono text-xs uppercase tracking-wide text-ink-faint underline decoration-dotted underline-offset-4 transition-colors hover:text-accent cursor-pointer"
      >
        {open ? "Show less" : label}
      </button>
      <div
        className={`grid transition-all duration-300 ease-out ${
          open ? "mt-3 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <p className="max-w-xl text-[0.95rem] leading-relaxed text-ink-soft">
            {children}
          </p>
        </div>
      </div>
    </div>
  );
}
