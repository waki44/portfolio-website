import Reveal, { SectionHeading } from "./Reveal";
import { experience } from "@/data/profile";

export default function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-heading" className="scroll-mt-20 overflow-hidden bg-black">
      <div className="relative mx-auto max-w-7xl 2xl:max-w-[1600px] px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
        <Reveal>
          <SectionHeading id="experience-heading" eyebrow="Experience" title="Experience" />
        </Reveal>
        <div className="grid gap-6 md:grid-cols-2">
          {experience.map((item, i) => (
            <Reveal key={`${item.role}-${item.organisation}`} className="h-full">
              <article className="glass-card glass-card-hover relative h-full overflow-hidden rounded-[2rem] p-7 sm:p-9">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-2 -top-6 select-none text-[7rem] font-black leading-none text-transparent opacity-70 [-webkit-text-stroke:1px_rgba(201,178,153,0.22)]"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="relative max-w-[85%] text-2xl font-black tracking-tight text-white">{item.role}</h3>
                <p className="relative mt-2 text-sm font-bold uppercase tracking-wide text-teal-300">
                  {item.organisation}
                  {item.handle ? <span className="font-semibold normal-case tracking-normal text-zinc-400"> · {item.handle}</span> : null}
                </p>
                <ul className="relative mt-5 space-y-3 text-sm leading-relaxed text-zinc-300">
                  {item.points.map((point) => (
                    <li key={point} className="flex gap-3">
                      <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-400" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
