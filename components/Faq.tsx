import Reveal, { SectionHeading } from "./Reveal";
import { faqs } from "@/data/faq";

export default function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-heading" className="scroll-mt-20 overflow-hidden bg-black">
      <div className="relative mx-auto max-w-7xl 2xl:max-w-[1600px] px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
        <Reveal>
          <SectionHeading id="faq-heading" eyebrow="FAQ" title="Frequently Asked Questions" />
        </Reveal>
        <div className="mx-auto grid max-w-5xl gap-4">
          {faqs.map((faq) => (
            <Reveal key={faq.question}>
              <details className="glass-card group rounded-[1.75rem] px-6 py-2 transition hover:border-teal-300/40 sm:px-8">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-base font-bold text-white marker:hidden sm:text-lg [&::-webkit-details-marker]:hidden">
                  {faq.question}
                  <span
                    aria-hidden="true"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-teal-400 text-xl font-black leading-none text-black transition-transform duration-200 group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="pb-5 text-sm leading-relaxed text-zinc-300 sm:text-base">{faq.answer}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
