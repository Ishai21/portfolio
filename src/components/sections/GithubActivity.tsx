import { getGithubProfile, getGithubRepos, languageColor, timeAgo } from "@/lib/github";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { profile as siteProfile } from "@/lib/content";

export async function GithubActivity() {
  const [profile, repos] = await Promise.all([getGithubProfile(), getGithubRepos()]);

  const languageCounts = new Map<string, number>();
  repos.forEach((r) => {
    if (!r.language) return;
    languageCounts.set(r.language, (languageCounts.get(r.language) ?? 0) + 1);
  });
  const totalWithLanguage = Array.from(languageCounts.values()).reduce((a, b) => a + b, 0);
  const languageBreakdown = Array.from(languageCounts.entries())
    .map(([language, count]) => ({ language, count, pct: (count / totalWithLanguage) * 100 }))
    .sort((a, b) => b.count - a.count);

  return (
    <section id="github" className="scroll-mt-20 border-b border-line-soft bg-paper-alt">
      <div className="mx-auto max-w-5xl px-5 py-20 sm:px-8 sm:py-24">
        <Reveal>
          <SectionHeading
            eyebrow="Live"
            title="GitHub Activity"
            description="Pulled directly from the GitHub API — updates automatically as I push."
          />
        </Reveal>

        {!profile ? (
          <p className="text-sm text-ink-faint">
            Couldn&apos;t reach the GitHub API right now — see{" "}
            <a href={siteProfile.github} className="underline hover:text-accent">
              {siteProfile.github}
            </a>{" "}
            directly.
          </p>
        ) : (
          <>
            <Reveal delay={80}>
              <div className="mb-10 flex flex-col gap-6 rounded-2xl border border-line bg-card p-6 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-4">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={profile.avatarUrl}
                    alt={`${profile.login} avatar`}
                    width={56}
                    height={56}
                    className="rounded-full border border-line"
                  />
                  <div>
                    <p className="font-serif text-lg font-semibold text-ink">
                      @{profile.login}
                    </p>
                    <p className="text-sm text-ink-soft">{profile.bio}</p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <Stat label="Repos" value={profile.publicRepos} />
                  <Stat label="Followers" value={profile.followers} />
                  <Stat label="Repos shown" value={repos.length} />
                </div>
              </div>
            </Reveal>

            {languageBreakdown.length > 0 && (
              <Reveal delay={120}>
                <div className="mb-10">
                  <p className="mb-3 font-mono text-[0.7rem] uppercase tracking-wide text-ink-faint">
                    Language mix across repos
                  </p>
                  <div className="flex h-2.5 w-full overflow-hidden rounded-full border border-line">
                    {languageBreakdown.map((l) => (
                      <div
                        key={l.language}
                        style={{ width: `${l.pct}%`, backgroundColor: languageColor(l.language) }}
                        title={`${l.language}: ${l.count}`}
                      />
                    ))}
                  </div>
                  <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5">
                    {languageBreakdown.map((l) => (
                      <span key={l.language} className="flex items-center gap-1.5 text-xs text-ink-soft">
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: languageColor(l.language) }}
                        />
                        {l.language}
                        <span className="text-ink-faint">{l.count}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            )}

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {repos.map((repo, i) => (
                <Reveal key={repo.name} delay={(i % 6) * 60}>
                  <a
                    href={repo.htmlUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex h-full flex-col rounded-xl border border-line bg-card p-5 transition-colors hover:border-accent/50"
                  >
                    <div className="mb-2 flex items-start justify-between gap-2">
                      <h3 className="font-mono text-sm font-medium text-ink group-hover:text-accent">
                        {repo.name}
                      </h3>
                      {repo.stars > 0 && (
                        <span className="flex shrink-0 items-center gap-1 text-xs text-ink-faint">
                          ★ {repo.stars}
                        </span>
                      )}
                    </div>
                    <p className="mb-4 flex-1 text-[0.83rem] leading-relaxed text-ink-faint">
                      {repo.description || "No description yet."}
                    </p>
                    <div className="flex items-center justify-between text-xs text-ink-faint">
                      {repo.language ? (
                        <span className="flex items-center gap-1.5">
                          <span
                            className="h-2 w-2 rounded-full"
                            style={{ backgroundColor: languageColor(repo.language) }}
                          />
                          {repo.language}
                        </span>
                      ) : (
                        <span />
                      )}
                      <span>{timeAgo(repo.pushedAt)}</span>
                    </div>
                  </a>
                </Reveal>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="text-center">
      <p className="font-serif text-2xl font-semibold text-ink">{value}</p>
      <p className="font-mono text-[0.65rem] uppercase tracking-wide text-ink-faint">{label}</p>
    </div>
  );
}
