import { profile, quote, heroRoles, bioShort } from "@/lib/content";
import { Reveal } from "@/components/Reveal";
import { RotatingWord } from "@/components/RotatingWord";
import { ExpandableText } from "@/components/ExpandableText";
import { LiveClock } from "@/components/LiveClock";

export function Hero() {
  return (
    <section id="about" className="scroll-mt-20 border-b border-line-soft">
      <div className="mx-auto max-w-5xl px-5 py-20 sm:px-8 sm:py-28">
        <Reveal>
          <blockquote className="mb-9 max-w-xl border-l-2 border-accent pl-5 font-serif text-lg italic leading-snug text-ink-soft sm:text-xl">
            &ldquo;{quote}&rdquo;
          </blockquote>
        </Reveal>

        <Reveal delay={70}>
          <p className="mb-5 font-mono text-xs uppercase tracking-[0.18em] text-accent">
            {profile.location} · Available for opportunities
          </p>
        </Reveal>

        <Reveal delay={130}>
          <h1 className="max-w-3xl font-serif text-[2.2rem] font-semibold leading-[1.15] tracking-tight text-ink sm:text-[3.1rem]">
            Hi, I&apos;m {profile.name.split(" ")[0]} — I&apos;m{" "}
            <RotatingWord words={heroRoles} />
          </h1>
        </Reveal>

        <Reveal delay={190}>
          <p className="mt-7 max-w-xl text-[1.02rem] leading-relaxed text-ink-soft">
            {bioShort}
          </p>
          <ExpandableText label="Read the longer version">
            {profile.summary}
          </ExpandableText>
        </Reveal>

        <Reveal delay={240}>
          <div className="mt-8">
            <LiveClock />
          </div>
        </Reveal>

        <Reveal delay={280}>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#connect"
              className="rounded-full bg-ink px-5 py-2.5 font-mono text-xs uppercase tracking-wide text-paper transition-opacity hover:opacity-85"
            >
              Let&apos;s connect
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
