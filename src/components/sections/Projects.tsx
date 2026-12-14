import { projects } from "@/lib/content";
import { profile } from "@/lib/content";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";

export function Projects() {
  return (
    <section id="projects" className="scroll-mt-20 border-b border-line-soft bg-paper-alt">
      <div className="mx-auto max-w-5xl px-5 py-20 sm:px-8 sm:py-24">
        <Reveal>
          <SectionHeading
            eyebrow="Selected work"
            title="Projects"
            description="The projects I've taken furthest end-to-end — the rest live on GitHub."
          />
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project, i) => {
            const repoHref =
              project.repoUrl ??
              (project.githubRepo ? `${profile.github}/${project.githubRepo}` : undefined);

            return (
              <Reveal
                key={project.slug}
                delay={i * 120}
                className={project.wide ? "md:col-span-2" : ""}
              >
                <article className="group flex h-full flex-col rounded-2xl border border-line bg-card p-7 transition-colors hover:border-accent/50">
                  <div className="mb-1 flex items-baseline justify-between gap-3">
                    <h3 className="font-serif text-xl font-semibold text-ink">
                      {project.name}
                    </h3>
                    <span className="shrink-0 font-mono text-[0.7rem] uppercase tracking-wide text-ink-faint">
                      {project.period}
                    </span>
                  </div>
                  <p className="mb-4 text-sm leading-relaxed text-ink-soft">
                    {project.description}
                  </p>

                  {project.metrics && (
                    <dl className="mb-5 grid gap-4 border-y border-line-soft py-4 sm:grid-cols-3">
                      {project.metrics.map((m) => (
                        <div key={m.label}>
                          <dt className="font-serif text-2xl font-semibold text-accent">
                            {m.value}
                          </dt>
                          <dd className="mt-0.5 font-mono text-[0.68rem] uppercase leading-snug tracking-wide text-ink-faint">
                            {m.label}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  )}

                  <ul className="mb-5 flex flex-col gap-2.5">
                    {project.bullets.map((b, idx) => (
                      <li key={idx} className="flex gap-3 text-[0.88rem] leading-relaxed text-ink-soft">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto flex flex-wrap gap-2 pt-2">
                    {project.stack.map((s) => (
                      <span
                        key={s}
                        className="rounded-full border border-line px-2.5 py-1 font-mono text-[0.68rem] uppercase tracking-wide text-ink-faint"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                  {(repoHref || project.demoUrl) && (
                    <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
                      {repoHref && (
                        <a
                          href={repoHref}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wide text-ink-soft transition-colors hover:text-accent"
                        >
                          View repository
                          <span aria-hidden>→</span>
                        </a>
                      )}
                      {project.demoUrl && (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wide text-ink-soft transition-colors hover:text-accent"
                        >
                          Watch demo
                          <span aria-hidden>↗</span>
                        </a>
                      )}
                    </div>
                  )}
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
