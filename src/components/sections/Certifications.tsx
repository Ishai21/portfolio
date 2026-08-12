import { certifications, skills } from "@/lib/content";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";

export function Certifications() {
  return (
    <section id="certifications" className="scroll-mt-20 border-b border-line-soft bg-paper-alt">
      <div className="mx-auto max-w-5xl px-5 py-20 sm:px-8 sm:py-24">
        <Reveal>
          <SectionHeading eyebrow="Credentials" title="Certifications & Skills" />
        </Reveal>

        <div className="grid gap-10 md:grid-cols-2">
          <Reveal>
            <div className="flex flex-col gap-4">
              {certifications.map((cert) => (
                <div
                  key={cert.name}
                  className="flex items-start justify-between gap-4 rounded-xl border border-line bg-card p-5"
                >
                  <div>
                    <h3 className="font-serif text-base font-semibold text-ink">
                      {cert.name}
                    </h3>
                    <p className="mt-1 text-sm text-ink-soft">{cert.issuer}</p>
                  </div>
                  <span className="shrink-0 font-mono text-xs uppercase tracking-wide text-ink-faint">
                    {cert.date}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="flex flex-col gap-5">
              {skills.map((group) => (
                <div key={group.category}>
                  <p className="mb-2 font-mono text-[0.7rem] uppercase tracking-wide text-ink-faint">
                    {group.category}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-line bg-card px-2.5 py-1 text-[0.82rem] text-ink-soft"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
