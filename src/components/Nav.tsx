"use client";

import { useEffect, useRef, useState } from "react";
import { NAV_SECTIONS } from "@/lib/sections";
import { ThemeToggle } from "@/components/ThemeToggle";

export function Nav() {
  const [active, setActive] = useState("about");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const clickLockRef = useRef<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_SECTIONS.map((s) => document.getElementById(s.id)).filter(
      (el): el is HTMLElement => el !== null
    );

    const observer = new IntersectionObserver(
      (entries) => {
        if (clickLockRef.current) return;
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          setActive(visible[0].target.id);
        }
      },
      { rootMargin: "-15% 0px -55% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  function handleNavClick(id: string) {
    setMenuOpen(false);
    setActive(id);
    clickLockRef.current = id;
    window.setTimeout(() => {
      clickLockRef.current = null;
    }, 900);
  }

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors ${
        scrolled ? "border-line bg-paper/90 backdrop-blur-sm" : "border-transparent bg-paper/0"
      }`}
    >
      <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-3.5 sm:px-8">
        <a
          href="#about"
          onClick={() => handleNavClick("about")}
          className="whitespace-nowrap font-serif text-[1.05rem] font-semibold tracking-tight text-ink"
        >
          Irfan Shaik
        </a>

        <nav className="hidden items-center gap-1 lg:flex">
          {NAV_SECTIONS.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              onClick={() => handleNavClick(section.id)}
              className={`relative rounded-full px-2 py-1.5 font-mono text-[0.72rem] uppercase tracking-wide transition-colors ${
                active === section.id
                  ? "text-accent"
                  : "text-ink-faint hover:text-ink"
              }`}
            >
              {section.label}
              {active === section.id && (
                <span className="absolute inset-x-2 -bottom-[1px] h-[1.5px] bg-accent" />
              )}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href="https://github.com/Ishai21"
            target="_blank"
            rel="noreferrer"
            className="hidden h-8 w-8 items-center justify-center rounded-full border border-line text-ink-soft transition-colors hover:border-accent hover:text-accent sm:flex"
            aria-label="GitHub profile"
          >
            <svg width="15" height="15" viewBox="0 0 16 16" fill="currentColor">
              <path d="M8 0C3.58 0 0 3.58 0 8a8 8 0 0 0 5.47 7.59c.4.07.55-.17.55-.38v-1.49c-2.23.48-2.7-1.07-2.7-1.07-.36-.93-.89-1.17-.89-1.17-.72-.5.06-.49.06-.49.8.06 1.22.82 1.22.82.71 1.22 1.87.87 2.33.66.07-.52.28-.87.5-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.01.08-2.11 0 0 .67-.22 2.2.82a7.65 7.65 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.91.08 2.11.51.56.82 1.28.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48v2.2c0 .21.15.46.55.38A8 8 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
            </svg>
          </a>
          <ThemeToggle />
          <button
            className="flex h-8 w-8 items-center justify-center rounded-full border border-line text-ink-soft lg:hidden"
            aria-label="Toggle menu"
            onClick={() => setMenuOpen((v) => !v)}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              {menuOpen ? (
                <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
              ) : (
                <path d="M3 6h18M3 12h18M3 18h18" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="border-t border-line bg-paper px-5 py-3 lg:hidden">
          <div className="flex flex-col gap-0.5">
            {NAV_SECTIONS.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                onClick={() => handleNavClick(section.id)}
                className={`rounded px-2 py-2 font-mono text-xs uppercase tracking-wide ${
                  active === section.id ? "text-accent" : "text-ink-soft"
                }`}
              >
                {section.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
