import { profile } from "@/lib/content";
import { Reveal } from "@/components/Reveal";

export function Hero() {
  return (
    <section id="about" className="scroll-mt-20 border-b border-line-soft">
      <div className="mx-auto max-w-5xl px-5 py-20 sm:px-8 sm:py-28">
        <Reveal>
          <p className="mb-5 font-mono text-xs uppercase tracking-[0.18em] text-accent">
            {profile.location} · Available for opportunities
          </p>
        </Reveal>
        <Reveal delay={80}>
          <h1 className="max-w-3xl font-serif text-[2.4rem] font-semibold leading-[1.12] tracking-tight text-ink sm:text-[3.4rem]">
            {profile.name}, software engineer building{" "}
            <span className="italic text-accent">backend systems</span> and
            distributed data pipelines.
          </h1>
        </Reveal>
        <Reveal delay={160}>
          <p className="mt-7 max-w-xl text-[1.02rem] leading-relaxed text-ink-soft">
            {profile.summary}
          </p>
        </Reveal>
        <Reveal delay={220}>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="rounded-full bg-ink px-5 py-2.5 font-mono text-xs uppercase tracking-wide text-paper transition-opacity hover:opacity-85"
            >
              {profile.email}
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-line px-5 py-2.5 font-mono text-xs uppercase tracking-wide text-ink-soft transition-colors hover:border-accent hover:text-accent"
            >
              GitHub ↗
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-line px-5 py-2.5 font-mono text-xs uppercase tracking-wide text-ink-soft transition-colors hover:border-accent hover:text-accent"
            >
              LinkedIn ↗
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
