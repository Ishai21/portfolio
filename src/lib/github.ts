// Server-side GitHub data fetching. Cached via Next's fetch revalidation so the
// site picks up new pushes without needing a rebuild on every commit.

const GITHUB_USER = "Ishai21";
const REVALIDATE_SECONDS = 3600; // 1 hour

export type GithubRepo = {
  name: string;
  description: string | null;
  htmlUrl: string;
  language: string | null;
  stars: number;
  forks: number;
  updatedAt: string;
  pushedAt: string;
  fork: boolean;
  topics: string[];
};

export type GithubProfile = {
  login: string;
  name: string | null;
  bio: string | null;
  avatarUrl: string;
  htmlUrl: string;
  publicRepos: number;
  followers: number;
  following: number;
  createdAt: string;
};

type FetchResult<T> = { ok: true; data: T } | { ok: false; error: string };

async function ghFetch<T>(path: string): Promise<FetchResult<T>> {
  try {
    const res = await fetch(`https://api.github.com${path}`, {
      headers: {
        Accept: "application/vnd.github+json",
        "User-Agent": "irfanshaik-portfolio",
      },
      next: { revalidate: REVALIDATE_SECONDS },
    });
    if (!res.ok) {
      return { ok: false, error: `GitHub API ${res.status}` };
    }
    const data = (await res.json()) as T;
    return { ok: true, data };
  } catch {
    return { ok: false, error: "network error" };
  }
}

export async function getGithubProfile(): Promise<GithubProfile | null> {
  const result = await ghFetch<{
    login: string;
    name: string | null;
    bio: string | null;
    avatar_url: string;
    html_url: string;
    public_repos: number;
    followers: number;
    following: number;
    created_at: string;
  }>(`/users/${GITHUB_USER}`);

  if (!result.ok) return null;
  const d = result.data;
  return {
    login: d.login,
    name: d.name,
    bio: d.bio,
    avatarUrl: d.avatar_url,
    htmlUrl: d.html_url,
    publicRepos: d.public_repos,
    followers: d.followers,
    following: d.following,
    createdAt: d.created_at,
  };
}

export async function getGithubRepos(): Promise<GithubRepo[]> {
  const result = await ghFetch<
    Array<{
      name: string;
      description: string | null;
      html_url: string;
      language: string | null;
      stargazers_count: number;
      forks_count: number;
      updated_at: string;
      pushed_at: string;
      fork: boolean;
      topics: string[];
    }>
  >(`/users/${GITHUB_USER}/repos?per_page=100&sort=pushed`);

  if (!result.ok) return [];

  return result.data
    .filter((r) => !r.fork)
    .map((r) => ({
      name: r.name,
      description: r.description,
      htmlUrl: r.html_url,
      language: r.language,
      stars: r.stargazers_count,
      forks: r.forks_count,
      updatedAt: r.updated_at,
      pushedAt: r.pushed_at,
      fork: r.fork,
      topics: r.topics ?? [],
    }))
    .sort((a, b) => new Date(b.pushedAt).getTime() - new Date(a.pushedAt).getTime());
}

const LANGUAGE_COLORS: Record<string, string> = {
  Java: "#b07219",
  JavaScript: "#e8c547",
  TypeScript: "#3178c6",
  Scala: "#c22d40",
  "C++": "#a06ba5",
  HTML: "#e34c26",
  Python: "#3572A5",
  CSS: "#563d7c",
  Shell: "#89e051",
};

export function languageColor(language: string | null): string {
  if (!language) return "var(--ink-faint)";
  return LANGUAGE_COLORS[language] ?? "var(--accent)";
}

export function timeAgo(dateStr: string): string {
  const date = new Date(dateStr);
  const seconds = Math.floor((Date.now() - date.getTime()) / 1000);
  const units: [number, string][] = [
    [60, "second"],
    [60, "minute"],
    [24, "hour"],
    [30, "day"],
    [12, "month"],
    [Number.POSITIVE_INFINITY, "year"],
  ];
  let value = seconds;
  let unit = "second";
  for (const [amount, name] of units) {
    if (value < amount) {
      unit = name;
      break;
    }
    value = Math.floor(value / amount);
    unit = name;
  }
  if (unit === "second") return "just now";
  return `${value} ${unit}${value !== 1 ? "s" : ""} ago`;
}
