import { experience } from "@/lib/content";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-20 border-b border-line-soft bg-paper-alt">
      <div className="mx-auto max-w-5xl px-5 py-20 sm:px-8 sm:py-24">
        <Reveal>
          <SectionHeading eyebrow="Work" title="Experience" />
        </Reveal>

        <div className="relative">
          <div className="absolute left-[7px] top-2 bottom-2 hidden w-px bg-line sm:block" />
          <div className="flex flex-col gap-12">
            {experience.map((job, i) => (
              <Reveal key={job.org} delay={i * 100}>
                <div className="relative sm:pl-10">
                  <span className="absolute left-0 top-1.5 hidden h-3.5 w-3.5 rounded-full border-2 border-accent bg-paper-alt sm:block" />
                  <div className="mb-2 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="font-serif text-xl font-semibold text-ink">
                      {job.role}
                    </h3>
                    <span className="font-mono text-xs uppercase tracking-wide text-ink-faint">
                      {job.start} — {job.end}
                    </span>
                  </div>
                  <p className="mb-4 text-sm text-ink-soft">
                    {job.org}
                    {job.org_detail ? `, ${job.org_detail}` : ""} · {job.location}
                  </p>
                  <ul className="flex flex-col gap-2.5">
                    {job.bullets.map((b, idx) => (
                      <li key={idx} className="flex gap-3 text-[0.95rem] leading-relaxed text-ink-soft">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                  {job.stack && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {job.stack.map((s) => (
                        <span
                          key={s}
                          className="rounded-full border border-line px-2.5 py-1 font-mono text-[0.68rem] uppercase tracking-wide text-ink-faint"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
