import Reveal, { SectionHeading } from "./Reveal";

const highlights = [
  {
    title: "Tech Lead & Content Creator — Duo Byte AI",
    text: "Created educational technology content covering AI tools, developer utilities, productivity applications, and student resources, and produced practical tutorials demonstrating AI-assisted tools and software-development workflows.",
  },
  {
    title: "Academic Project Team Lead — FUUAST",
    text: "Led teams of 3–4 students, coordinating planning, task allocation, progress, and final delivery.",
  },
  {
    title: "Review, integration & delivery",
    text: "Reviewed and integrated team contributions, resolved implementation issues, and checked deliverables before final delivery.",
  },
  {
    title: "Project ownership",
    text: "Brings project ownership, team coordination, and a focus on practical, maintainable software to every build.",
  },
];

export default function Leadership() {
  return (
    <section id="leadership" aria-labelledby="leadership-heading" className="scroll-mt-20 overflow-hidden bg-black">
      <div className="relative mx-auto max-w-7xl 2xl:max-w-[1600px] px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
        <Reveal>
          <SectionHeading
            id="leadership-heading"
            eyebrow="Leadership"
            title="Leadership & achievements"
            description="Leading teams, teaching through content, and owning delivery end to end."
          />
        </Reveal>
        <ul className="grid gap-6 sm:grid-cols-2">
          {highlights.map((item, i) => (
            <Reveal key={item.title} as="li" className="h-full">
              <div className="glass-card glass-card-hover relative h-full overflow-hidden rounded-[2rem] p-7 sm:p-9">
                <span aria-hidden="true" className="text-sm font-black text-teal-400">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 text-xl font-black tracking-tight text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-300">{item.text}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
