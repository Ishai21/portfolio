"use client";

import { useEffect, useRef, useState } from "react";
import { profile, type Project } from "@/lib/content";
import { Reveal } from "@/components/Reveal";

const CARD_TAGS = 4;

function repoHref(project: Project) {
  return (
    project.repoUrl ??
    (project.githubRepo ? `${profile.github}/${project.githubRepo}` : undefined)
  );
}

export function ProjectCards({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState<Project | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (active && !dialog.open) dialog.showModal();
    if (!active && dialog.open) dialog.close();
    document.documentElement.style.overflow = active ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [active]);

  const href = active ? repoHref(active) : undefined;

  return (
    <>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, i) => (
          <Reveal key={project.slug} delay={i * 100} className="h-full">
            <button
              type="button"
              onClick={() => setActive(project)}
              aria-haspopup="dialog"
              className="group flex h-full w-full cursor-pointer flex-col rounded-2xl border border-line bg-card p-6 text-left transition-colors hover:border-accent/50"
            >
              <span className="mb-3 font-mono text-[0.68rem] uppercase tracking-wide text-ink-faint">
                {project.period}
              </span>
              <h3 className="font-serif text-xl font-semibold leading-snug text-ink transition-colors group-hover:text-accent">
                {project.name}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">{project.summary}</p>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {project.stack.slice(0, CARD_TAGS).map((s) => (
                  <span
                    key={s}
                    className="rounded-full border border-line px-2 py-0.5 font-mono text-[0.64rem] uppercase tracking-wide text-ink-faint"
                  >
                    {s}
                  </span>
                ))}
                {project.stack.length > CARD_TAGS && (
                  <span className="px-1 py-0.5 font-mono text-[0.64rem] uppercase tracking-wide text-ink-faint">
                    +{project.stack.length - CARD_TAGS}
                  </span>
                )}
              </div>

              <span className="mt-auto inline-flex items-center gap-1.5 pt-6 font-mono text-xs uppercase tracking-wide text-ink-soft transition-colors group-hover:text-accent">
                View details
                <span aria-hidden className="transition-transform group-hover:translate-x-0.5">
                  →
                </span>
              </span>
            </button>
          </Reveal>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        onClose={() => setActive(null)}
        onClick={(e) => {
          // A click on the backdrop lands on the <dialog> itself, not its content.
          if (e.target === dialogRef.current) setActive(null);
        }}
        aria-labelledby="project-dialog-title"
        className="project-dialog m-auto max-h-[88vh] w-[min(92vw,42rem)] overflow-hidden rounded-2xl border border-line bg-card p-0 text-ink shadow-2xl backdrop:bg-black/55"
      >
        {active && (
          <div className="flex max-h-[88vh] flex-col">
            <div className="flex items-start justify-between gap-4 border-b border-line-soft px-6 py-5 sm:px-8">
              <div>
                <p className="mb-2 font-mono text-[0.68rem] uppercase tracking-wide text-ink-faint">
                  {active.period}
                </p>
                <h3
                  id="project-dialog-title"
                  className="font-serif text-2xl font-semibold leading-snug text-ink"
                >
                  {active.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActive(null)}
                aria-label="Close"
                className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-line text-ink-soft transition-colors hover:border-accent hover:text-accent"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
                </svg>
              </button>
            </div>

            <div className="overflow-y-auto px-6 py-6 sm:px-8">
              <p className="text-[0.95rem] leading-relaxed text-ink-soft">{active.description}</p>

              {active.metrics && (
                <dl className="mt-6 grid gap-5 rounded-xl border border-line-soft bg-paper-alt px-5 py-4 sm:grid-cols-3">
                  {active.metrics.map((m) => (
                    <div key={m.label}>
                      <dt className="font-serif text-2xl font-semibold text-accent">{m.value}</dt>
                      <dd className="mt-0.5 font-mono text-[0.64rem] uppercase leading-snug tracking-wide text-ink-faint">
                        {m.label}
                      </dd>
                    </div>
                  ))}
                </dl>
              )}

              <ul className="mt-6 flex flex-col gap-3">
                {active.bullets.map((b, idx) => (
                  <li key={idx} className="flex gap-3 text-[0.9rem] leading-relaxed text-ink-soft">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-2">
                {active.stack.map((s) => (
                  <span
                    key={s}
                    className="rounded-full border border-line px-2.5 py-1 font-mono text-[0.68rem] uppercase tracking-wide text-ink-faint"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>

            {(href || active.demoUrl) && (
              <div className="flex flex-wrap items-center gap-3 border-t border-line-soft px-6 py-4 sm:px-8">
                {href && (
                  <a
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full bg-ink px-5 py-2.5 font-mono text-xs uppercase tracking-wide text-paper transition-opacity hover:opacity-85"
                  >
                    View on GitHub ↗
                  </a>
                )}
                {active.demoUrl && (
                  <a
                    href={active.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full border border-line px-5 py-2.5 font-mono text-xs uppercase tracking-wide text-ink-soft transition-colors hover:border-accent hover:text-accent"
                  >
                    Watch demo ↗
                  </a>
                )}
              </div>
            )}
          </div>
        )}
      </dialog>
    </>
  );
}
