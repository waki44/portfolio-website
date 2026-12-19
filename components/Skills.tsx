import Reveal, { SectionHeading } from "./Reveal";
import dynamic from "next/dynamic";

// Lazy-loaded: interactive map is below the fold, plain list is default.
const SkillsGraph = dynamic(() => import("./SkillsGraph"));
import { skillGroups } from "@/data/profile";
import { projects } from "@/data/projects";

/* Short project names for the "used in" chips. Chips are derived only
   from each project's own technologies list in data/projects.ts (plus
   the RAG project, whose name states the technique), so a chip never
   claims a skill was used somewhere it was not. */
const SHORT_NAME: Record<string, string> = {
  billmind: "BillMind",
  "misbah-ul-huda": "Misbah-ul-Huda",
  "automated-database-code-audit-tool": "Code Audit Tool",
  gympro: "GymPro",
  "datanest-ai-assistant": "DataNest",
  "ai-content-detector": "AI Content Detector",
  "image-caption-generator": "Image Caption Generator",
  "rumicloud-share-space": "RumiCloud",
  "rag-portfolio-agent": "RAG Portfolio Agent",
  "ai-sentiment-analyzer": "AI Sentiment Analyzer",
  "fbr-taxengine": "FBR TaxEngine",
};

/* Skill labels that appear under a slightly different name in the
   project technology lists. */
const ALIASES: Record<string, string[]> = {
  "React.js": ["React.js", "React"],
  HTML5: ["HTML"],
  CSS3: ["CSS"],
  "scikit-learn": ["Scikit-Learn"],
  "conversational AI": ["conversational LLM APIs"],
};

function usedIn(skill: string): string[] {
  if (skill === "RAG") return ["RAG Portfolio Agent"];
  const names = (ALIASES[skill] ?? [skill]).map((n) => n.toLowerCase());
  return projects
    .filter((project) =>
      project.technologies.some((tech) => names.includes(tech.toLowerCase())),
    )
    .map((project) => SHORT_NAME[project.slug] ?? project.name)
    .slice(0, 3);
}

export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="scroll-mt-20 overflow-hidden bg-black">
      <div className="relative mx-auto max-w-7xl 2xl:max-w-[1600px] px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
        <Reveal>
          <SectionHeading
            id="skills-heading"
            eyebrow="Skills"
            title="Technical skills"
            description="Grouped by area, with the projects each skill was actually used in."
          />
        </Reveal>

        {/* Plain grouped list first: everything a recruiter needs is
            readable at a glance, no hover or click required. */}
        <Reveal>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {skillGroups.map((group, i) => (
              <div key={group.title} className="glass-card glass-card-hover rounded-[1.75rem] p-6">
                <p className="flex items-baseline gap-3">
                  <span aria-hidden="true" className="text-sm font-black text-teal-400">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-base font-bold text-white">{group.title}</span>
                </p>
                <ul className="mt-4 space-y-3" aria-label={`${group.title} skills`}>
                  {group.skills.map((skill) => {
                    const used = usedIn(skill);
                    return (
                      <li key={skill}>
                        <span className="text-sm font-semibold text-zinc-100">{skill}</span>
                        {used.length > 0 ? (
                          <span className="mt-1 flex flex-wrap items-center gap-1.5">
                            <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-zinc-500">
                              Used in
                            </span>
                            {used.map((name) => (
                              <span
                                key={name}
                                className="rounded-full border border-teal-400/30 px-2 py-0.5 text-[11px] font-medium text-teal-200"
                              >
                                {name}
                              </span>
                            ))}
                          </span>
                        ) : null}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>

        {/* The interactive node map stays as a smaller secondary visual
            below the list, for anyone who wants to explore connections. */}
        <Reveal className="mx-auto mt-14 max-w-3xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-teal-300">
            Skills map
          </p>
          <SkillsGraph />
        </Reveal>
      </div>
    </section>
  );
}
