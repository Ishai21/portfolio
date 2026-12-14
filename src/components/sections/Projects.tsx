import { projects } from "@/lib/content";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { ProjectCards } from "@/components/ProjectCards";

export function Projects() {
  return (
    <section id="projects" className="scroll-mt-20 border-b border-line-soft bg-paper-alt">
      <div className="mx-auto max-w-5xl px-5 py-20 sm:px-8 sm:py-24">
        <Reveal>
          <SectionHeading
            eyebrow="Selected work"
            title="Projects"
            description="The projects I've taken furthest end-to-end. Open one for the details."
          />
        </Reveal>

        <ProjectCards projects={projects} />
      </div>
    </section>
  );
}
