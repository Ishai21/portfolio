import { internships } from "@/lib/content";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { CertificateViewer } from "@/components/CertificateViewer";

export function Internships() {
  return (
    <section id="internships" className="scroll-mt-20 border-b border-line-soft">
      <div className="mx-auto max-w-5xl px-5 py-20 sm:px-8 sm:py-24">
        <Reveal>
          <SectionHeading eyebrow="Earlier" title="Internships" />
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2">
          {internships.map((intern, i) => (
            <Reveal key={intern.org} delay={i * 100} className="h-full">
              <div className="flex h-full flex-col rounded-xl border border-line bg-card p-6">
                <div className="mb-2 flex items-baseline justify-between gap-3">
                  <h3 className="font-serif text-lg font-semibold text-ink">
                    {intern.role}
                  </h3>
                  {intern.start && (
                    <span className="shrink-0 font-mono text-xs uppercase tracking-wide text-ink-faint">
                      {intern.start}
                      {intern.end ? ` — ${intern.end}` : ""}
                    </span>
                  )}
                </div>
                <p className="mb-3 text-sm text-ink-soft">
                  {intern.org}
                  {intern.location ? ` · ${intern.location}` : ""}
                </p>
                <ul className="flex flex-col gap-2">
                  {intern.bullets.map((b, idx) => (
                    <li
                      key={idx}
                      className={
                        intern.isPlaceholder
                          ? "text-[0.9rem] italic leading-relaxed text-ink-faint"
                          : "flex gap-3 text-[0.9rem] leading-relaxed text-ink-soft"
                      }
                    >
                      {!intern.isPlaceholder && (
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                      )}
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
                {intern.certificate && (
                  <div className="mt-auto pt-4">
                    <CertificateViewer
                      src={intern.certificate.src}
                      width={intern.certificate.width}
                      height={intern.certificate.height}
                      title={intern.org}
                      subtitle={intern.role}
                    />
                  </div>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
