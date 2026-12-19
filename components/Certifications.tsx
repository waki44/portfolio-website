import Reveal, { SectionHeading } from "./Reveal";
import { certifications } from "@/data/profile";

export default function Certifications() {
  return (
    <section id="certifications" aria-labelledby="certifications-heading" className="scroll-mt-20 overflow-hidden bg-black">
      <div className="relative mx-auto max-w-7xl 2xl:max-w-[1600px] px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
        <Reveal>
          <SectionHeading id="certifications-heading" eyebrow="Certifications" title="Certifications" />
        </Reveal>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert) => (
            <Reveal key={cert} as="li" className="h-full">
              <div className="glass-card glass-card-hover flex h-full items-start gap-4 rounded-[1.75rem] p-6">
                <span
                  aria-hidden="true"
                  className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-teal-400 text-black shadow-[0_10px_30px_rgba(45,212,191,0.35)]"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="8" r="6" />
                    <path d="M15.5 13 17 22l-5-3-5 3 1.5-9" />
                  </svg>
                </span>
                <p className="text-[15px] font-semibold leading-relaxed text-zinc-100">{cert}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
