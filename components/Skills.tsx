import Reveal, { SectionHeading } from "./Reveal";
import SkillsGraph from "./SkillsGraph";
import { skillGroups } from "@/data/profile";

export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="scroll-mt-20 overflow-hidden bg-black">
      <div className="relative mx-auto max-w-7xl 2xl:max-w-[1600px] px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
        <Reveal>
          <SectionHeading
            id="skills-heading"
            eyebrow="Skills"
            title="Technical skills"
            description="An interactive map of the tools I work with — hover a node to see what connects to it, click it for details."
          />
        </Reveal>
        <Reveal>
          <SkillsGraph />
        </Reveal>
        {/* Full skill list, kept compact below the graph so nothing a
            recruiter might search for is lost. */}
        <Reveal className="mt-14">
          <p className="mb-6 text-xs font-bold uppercase tracking-[0.3em] text-teal-300">Full skill set</p>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {skillGroups.map((group, i) => (
              <div key={group.title} className="glass-card glass-card-hover rounded-[1.75rem] p-6">
                <p className="flex items-baseline gap-3">
                  <span aria-hidden="true" className="text-sm font-black text-teal-400">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-base font-bold text-white">{group.title}</span>
                </p>
                <ul className="mt-4 flex flex-wrap gap-2" aria-label={`${group.title} skills`}>
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className="glass-pill rounded-full px-3 py-1.5 text-xs font-semibold text-zinc-100 transition hover:border-teal-300/50 hover:text-teal-200"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
