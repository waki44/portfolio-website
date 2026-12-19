import Reveal, { SectionHeading } from "./Reveal";
import { education } from "@/data/profile";

export default function Education() {
  return (
    <section id="education" aria-labelledby="education-heading" className="scroll-mt-20 overflow-hidden bg-black">
      <div className="relative mx-auto max-w-7xl 2xl:max-w-[1600px] px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
        <Reveal>
          <SectionHeading id="education-heading" eyebrow="Education" title="Education" />
        </Reveal>
        <div className="grid gap-6 md:grid-cols-2">
          {education.map((item, i) => (
            <Reveal key={item.qualification} className="h-full">
              <article className="glass-card glass-card-hover relative h-full overflow-hidden rounded-[2rem] p-7 sm:p-9">
                <span
                  aria-hidden="true"
                  className="animate-hero-float glass-pill absolute right-6 top-6 rounded-2xl px-3.5 py-2 text-xs font-black text-teal-300"
                  style={{ animationDelay: `${i * 0.7}s` }}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="max-w-[80%] text-2xl font-black tracking-tight text-white">{item.qualification}</h3>
                <p className="mt-3 text-base font-medium text-zinc-300">{item.institution}</p>
                {item.detail ? (
                  <p className="mt-5 inline-block rounded-full bg-teal-400 px-4 py-1.5 text-xs font-bold text-black">
                    {item.detail}
                  </p>
                ) : null}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
