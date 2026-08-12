import { habits, type Habit } from "@/lib/content";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";

const ICONS: Record<Habit["icon"], React.ReactNode> = {
  basketball: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 3v18M3 12h18M5.5 5.5c2 2.2 3 4.6 3 6.5s-1 4.3-3 6.5M18.5 5.5c-2 2.2-3 4.6-3 6.5s1 4.3 3 6.5" strokeLinecap="round" />
    </svg>
  ),
  volunteer: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M12 20.5s-7.5-4.6-9.5-9.2C1.2 8 2.7 4.8 5.8 4.1c1.9-.4 3.7.4 4.9 2 .3.4.9.4 1.2 0 1.2-1.6 3-2.4 4.9-2 3.1.7 4.6 3.9 3.3 7.2-2 4.6-8.1 9.2-8.1 9.2Z" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  code: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M8 8.5 3.5 12 8 15.5M16 8.5 20.5 12 16 15.5M13.5 5.5l-3 13" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  learning: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M4 5.5c1.8-.9 4-1 6-.3v13c-2-.7-4.2-.6-6 .3v-13ZM20 5.5c-1.8-.9-4-1-6-.3v13c2-.7 4.2-.6 6 .3v-13Z" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
};

export function Habits() {
  return (
    <section id="habits" className="scroll-mt-20">
      <div className="mx-auto max-w-5xl px-5 py-20 sm:px-8 sm:py-24">
        <Reveal>
          <SectionHeading
            eyebrow="Outside the editor"
            title="Habits"
            description="A few things I do consistently, on-repeat, that shape how I work."
          />
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2">
          {habits.map((habit, i) => (
            <Reveal key={habit.title} delay={i * 90}>
              <div className="flex gap-4 rounded-xl border border-line bg-card p-6">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent-tint text-accent">
                  {ICONS[habit.icon]}
                </div>
                <div>
                  <h3 className="mb-1.5 font-serif text-base font-semibold text-ink">
                    {habit.title}
                  </h3>
                  <p className="text-[0.9rem] leading-relaxed text-ink-soft">
                    {habit.detail}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
