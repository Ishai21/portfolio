import { contact, profile } from "@/lib/content";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { ContactCard } from "@/components/ContactCard";

const ICONS = {
  mail: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m4 6.5 8 6 8-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  phone: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M6.5 3.5h3l1.5 4.5-2.3 1.7a11 11 0 0 0 5.6 5.6l1.7-2.3 4.5 1.5v3a1.5 1.5 0 0 1-1.6 1.5A16.5 16.5 0 0 1 5 5.1a1.5 1.5 0 0 1 1.5-1.6Z" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  linkedin: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M8 10.5v6M8 7.8v.1M12.5 16.5v-3.5c0-1.4 1-2.3 2.2-2.3s2.1 1 2.1 2.3v3.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  github: (
    <svg width="18" height="18" viewBox="0 0 16 16" fill="currentColor">
      <path d="M8 0C3.58 0 0 3.58 0 8a8 8 0 0 0 5.47 7.59c.4.07.55-.17.55-.38v-1.49c-2.23.48-2.7-1.07-2.7-1.07-.36-.93-.89-1.17-.89-1.17-.72-.5.06-.49.06-.49.8.06 1.22.82 1.22.82.71 1.22 1.87.87 2.33.66.07-.52.28-.87.5-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.01.08-2.11 0 0 .67-.22 2.2.82a7.65 7.65 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.91.08 2.11.51.56.82 1.28.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48v2.2c0 .21.15.46.55.38A8 8 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
    </svg>
  ),
};

export function Connect() {
  return (
    <section id="connect" className="scroll-mt-20 bg-paper-alt">
      <div className="mx-auto max-w-5xl px-5 py-20 sm:px-8 sm:py-24">
        <Reveal>
          <SectionHeading
            eyebrow="Get in touch"
            title="Let's connect"
            description={contact.availability}
          />
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2">
          <Reveal delay={80}>
            <ContactCard icon={ICONS.mail} label="Email" value={contact.email} href={`mailto:${contact.email}`} />
          </Reveal>
          <Reveal delay={130}>
            <ContactCard icon={ICONS.phone} label="Phone" value={contact.phone} copyValue={contact.phone} />
          </Reveal>
          <Reveal delay={180}>
            <ContactCard
              icon={ICONS.linkedin}
              label="LinkedIn"
              value={contact.linkedinDisplay}
              href={profile.linkedin}
            />
          </Reveal>
          <Reveal delay={230}>
            <ContactCard icon={ICONS.github} label="GitHub" value={`@${profile.githubHandle}`} href={profile.github} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
