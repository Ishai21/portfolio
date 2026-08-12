import { profile } from "@/lib/content";

export function Footer() {
  return (
    <footer className="border-t border-line-soft bg-paper-alt">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p className="font-mono text-xs text-ink-faint">
          © {new Date().getFullYear()} {profile.name}. Built with Next.js, deployed on Vercel.
        </p>
        <div className="flex gap-5 font-mono text-xs uppercase tracking-wide text-ink-faint">
          <a href={`mailto:${profile.email}`} className="transition-colors hover:text-accent">
            Email
          </a>
          <a href={profile.github} target="_blank" rel="noreferrer" className="transition-colors hover:text-accent">
            GitHub
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="transition-colors hover:text-accent">
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
