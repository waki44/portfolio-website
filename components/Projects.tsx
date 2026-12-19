import Reveal, { SectionHeading } from "./Reveal";
import ProjectCard from "./ProjectCard";
import { projects } from "@/data/projects";

export default function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-heading" className="scroll-mt-20 overflow-hidden bg-black">
      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
        <Reveal>
          <SectionHeading
            id="projects-heading"
            eyebrow="Projects"
            title="Selected work"
            description="AI applications, automation tools, and full-stack software I have designed and built."
          />
        </Reveal>
        <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-6 overflow-x-auto px-4 pb-6 pt-2 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
          {projects.map((project) => (
            <Reveal key={project.slug} className="h-full w-[86vw] shrink-0 snap-start sm:w-[460px]">
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
        <p aria-hidden="true" className="mt-2 text-[11px] font-semibold uppercase tracking-[0.3em] text-zinc-500">
          Scroll <span className="text-teal-400">→</span>
        </p>
      </div>
    </section>
  );
}
