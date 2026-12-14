import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/sections/Hero";
import { Experience } from "@/components/sections/Experience";
import { Internships } from "@/components/sections/Internships";
import { Projects } from "@/components/sections/Projects";
import { Education } from "@/components/sections/Education";
import { Certifications } from "@/components/sections/Certifications";
import { GithubActivity } from "@/components/sections/GithubActivity";
import { Blog } from "@/components/sections/Blog";
import { Habits } from "@/components/sections/Habits";
import { Connect } from "@/components/sections/Connect";

export default function Home() {
  return (
    <>
      <Nav />
      <main className="flex-1">
        <Hero />
        <Experience />
        <Internships />
        <Projects />
        <Blog />
        <Education />
        <Certifications />
        <GithubActivity />
        <Habits />
        <Connect />
      </main>
      <Footer />
    </>
  );
}
