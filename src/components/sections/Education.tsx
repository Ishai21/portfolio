import { education } from "@/lib/content";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";

export function Education() {
  return (
    <section id="education" className="scroll-mt-20 border-b border-line-soft bg-paper-alt">
      <div className="mx-auto max-w-5xl px-5 py-20 sm:px-8 sm:py-24">
        <Reveal>
          <SectionHeading eyebrow="Academics" title="Education" />
        </Reveal>

        <div className="flex flex-col divide-y divide-line-soft border-y border-line-soft">
          {education.map((ed, i) => (
            <Reveal key={ed.school} delay={i * 100}>
              <div className="grid gap-2 py-7 sm:grid-cols-[1fr_auto] sm:items-start sm:gap-6">
                <div>
                  <h3 className="font-serif text-lg font-semibold text-ink">
                    {ed.school}
                  </h3>
                  <p className="mt-1 text-sm text-ink-soft">
                    {ed.degree} · {ed.detail}
                  </p>
                  <p className="mt-1 text-sm text-ink-faint">{ed.location}</p>
                  {ed.coursework && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {ed.coursework.map((c) => (
                        <span
                          key={c}
                          className="rounded-full border border-line px-2.5 py-1 font-mono text-[0.68rem] uppercase tracking-wide text-ink-faint"
                        >
                          {c}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
                <span className="font-mono text-xs uppercase tracking-wide text-ink-faint sm:text-right">
                  {ed.start} — {ed.end}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
