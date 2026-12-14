import { blogPosts, blogHome } from "@/lib/content";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";

export function Blog() {
  return (
    <section id="blog" className="scroll-mt-20 border-b border-line-soft bg-paper-alt">
      <div className="mx-auto max-w-5xl px-5 py-20 sm:px-8 sm:py-24">
        <Reveal>
          <SectionHeading
            eyebrow="Writing"
            title="Blog"
            description="Notes on engineering and the everyday systems I keep poking at."
          />
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2">
          {blogPosts.map((post, i) => (
            <Reveal key={post.url} delay={i * 100}>
              <a
                href={post.url}
                target="_blank"
                rel="noreferrer"
                className="group flex h-full flex-col rounded-2xl border border-line bg-card p-6 transition-colors hover:border-accent/50"
              >
                <div className="mb-4 flex items-center justify-between gap-3 font-mono text-[0.68rem] uppercase tracking-wide text-ink-faint">
                  <span>{post.platform}</span>
                  {post.date && <span>{post.date}</span>}
                </div>
                <h3 className="font-serif text-xl font-semibold leading-snug text-ink transition-colors group-hover:text-accent">
                  {post.title}
                </h3>
                {post.summary && (
                  <p className="mt-3 text-sm leading-relaxed text-ink-soft">{post.summary}</p>
                )}
                <span className="mt-auto inline-flex items-center gap-1.5 pt-6 font-mono text-xs uppercase tracking-wide text-ink-soft transition-colors group-hover:text-accent">
                  Read article
                  <span aria-hidden className="transition-transform group-hover:translate-x-0.5">↗</span>
                </span>
              </a>
            </Reveal>
          ))}
        </div>

        <Reveal delay={150}>
          <a
            href={blogHome}
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wide text-ink-faint transition-colors hover:text-accent"
          >
            All posts on Substack ↗
          </a>
        </Reveal>
      </div>
    </section>
  );
}
