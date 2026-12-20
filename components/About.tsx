import Reveal, { SectionHeading } from "./Reveal";
import { profile, languages } from "@/data/profile";

export default function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="scroll-mt-20 overflow-hidden bg-black">
      <div className="relative mx-auto max-w-7xl 2xl:max-w-[1600px] px-4 py-10 sm:px-6 sm:py-28 lg:px-8">
        <Reveal>
          <SectionHeading id="about-heading" eyebrow="About" title="About me" />
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="glass-card glass-card-hover relative overflow-hidden rounded-[2rem] p-7 sm:p-10 lg:col-span-2">
              <span
                aria-hidden="true"
                className="animate-hero-float glass-pill absolute right-6 top-6 hidden rounded-2xl px-4 py-2 text-xs font-semibold text-zinc-100 sm:block"
              >
                AI Engineer
              </span>
              <div className="max-w-2xl space-y-4 text-[15px] font-normal leading-7 text-zinc-300 sm:text-base sm:leading-8">
                {profile.about.map((paragraph, index) => (
                  <p key={paragraph} className={index === 0 ? "sm:pr-32" : undefined}>
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
            <div className="glass-card glass-card-hover rounded-[2rem] p-7 sm:p-8">
              <h3 className="text-xs font-bold uppercase tracking-[0.3em] text-teal-300">Languages</h3>
              <ul className="mt-5 space-y-3">
                {languages.map((lang) => (
                  <li
                    key={lang.name}
                    className="glass-pill flex items-center justify-between rounded-2xl px-4 py-3 text-sm"
                  >
                    <span className="font-semibold text-white">{lang.name}</span>
                    <span className="text-zinc-300">{lang.level}</span>
                  </li>
                ))}
              </ul>
              <h3 className="mt-8 text-xs font-bold uppercase tracking-[0.3em] text-teal-300">Location</h3>
              <p className="mt-3 text-base font-medium text-zinc-100">{profile.location}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
