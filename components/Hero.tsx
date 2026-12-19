"use client";

import Image from "next/image";
import { profile } from "@/data/profile";

export function openChat() {
  window.dispatchEvent(new CustomEvent("open-chat"));
}

/* Glass tags floating around the photo, positioned like the approved
   mockup: BillMind/Clockwrk at shoulder height, RAG/Python mid-body,
   LLM Agents/FastAPI near the bottom. On mobile they hug the photo. */
const tags = [
  { label: "BillMind", icon: "▤", delay: "0s", className: "left-2 top-[30%] lg:left-[48%] lg:top-[31%]" },
  { label: "Clockwrk", icon: "◷", delay: "0.6s", className: "right-2 top-[30%] lg:right-[5%] lg:top-[32%]" },
  { label: "RAG", icon: "⛃", delay: "1.1s", className: "left-2 top-[52%] lg:left-[46%] lg:top-[54%]" },
  { label: "Python", icon: "🐍", delay: "0.3s", className: "right-2 top-[52%] lg:right-[7%] lg:top-[55%]" },
  { label: "LLM Agents", icon: "✦", delay: "0.9s", className: "bottom-[26%] left-2 lg:bottom-[19%] lg:left-[47%]" },
  { label: "FastAPI", icon: "⚡", delay: "1.4s", className: "bottom-[26%] right-2 lg:bottom-[17%] lg:right-[9%]" },
];

export default function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-black lg:min-h-[calc(100svh-4.5rem)]"
    >
      {/* Teal glow behind the photo, like the mockup's light sweep */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[4%] top-1/4 h-[34rem] w-[34rem] rounded-full bg-teal-500/20 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-teal-600/10 blur-[110px]"
      />

      {/* Huge PORTFOLIO backdrop spanning the full width:
          PORT solid white, FOLIO outlined — exactly like the mockup. */}
      <p
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-10 z-[15] -translate-x-1/2 select-none whitespace-nowrap text-[16.5vw] font-black leading-none tracking-[-0.03em] lg:top-8 lg:text-[17vw]"
      >
        <span className="text-zinc-100">PORT</span>
        <span className="text-transparent [-webkit-text-stroke:2px_rgba(204,251,241,0.75)]">FOLIO</span>
      </p>

      {/* Large suit photo, right of centre on desktop, edges faded into
          the black background so it reads as a cutout like the mockup. */}
      <div className="animate-fade-up relative z-10 mx-auto mt-24 h-[54svh] w-[min(88vw,430px)] sm:mt-32 lg:absolute lg:bottom-0 lg:right-[10%] lg:mt-0 lg:h-[86%] lg:w-[min(31vw,540px)]">
        <Image
          src="/hero-suit.jpg"
          alt="Portrait of Syed Waqar Raza Zaidi in a suit"
          fill
          priority
          sizes="(min-width: 1024px) 540px, 88vw"
          className="object-cover object-top [mask-image:radial-gradient(ellipse_72%_68%_at_50%_42%,black_58%,transparent_98%)] lg:[mask-image:radial-gradient(ellipse_70%_64%_at_50%_44%,black_52%,transparent_97%)]"
        />
      </div>

      {/* Floating glass tags */}
      {tags.map((tag) => (
        <span
          key={tag.label}
          style={{ animationDelay: tag.delay }}
          className={`animate-hero-float absolute z-20 flex items-center gap-2 rounded-2xl border border-white/15 bg-white/[0.06] px-3.5 py-2 text-xs font-semibold text-zinc-100 shadow-[0_10px_36px_rgba(0,0,0,0.55)] backdrop-blur-md sm:px-5 sm:py-3 sm:text-base ${tag.className}`}
        >
          <span aria-hidden="true" className="text-teal-300">{tag.icon}</span>
          {tag.label}
        </span>
      ))}

      {/* Left column: availability, title, copy, CTAs */}
      <div className="relative z-20 px-4 pb-16 pt-6 sm:px-6 lg:absolute lg:bottom-14 lg:left-0 lg:max-w-[44rem] lg:px-14 lg:pb-0 lg:pt-0 xl:px-20">
        <p className="animate-fade-up inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-sm text-zinc-200 backdrop-blur">
          <span aria-hidden="true" className="h-2 w-2 rounded-full bg-teal-300 shadow-[0_0_10px_rgba(94,234,212,0.9)]" />
          Available for new projects
        </p>

        <h1 id="hero-heading" className="animate-fade-up mt-6 font-black leading-[1.04] tracking-tight">
          <span className="mb-3 block text-sm font-bold uppercase tracking-[0.32em] text-teal-300">
            Syed Waqar Raza Zaidi
          </span>
          <span className="block text-5xl text-white sm:text-6xl xl:text-7xl">
            AI Engineer <span className="font-light text-teal-300">|</span>
          </span>
          <span className="block whitespace-nowrap bg-gradient-to-r from-teal-300 to-emerald-400 bg-clip-text text-5xl text-transparent sm:text-6xl xl:text-[4.35rem]">
            Software Engineer
          </span>
        </h1>

        <p className="animate-fade-up mt-6 max-w-md text-base leading-relaxed text-zinc-300 sm:text-lg">
          Building intelligent systems, scalable backends &amp; real-world AI products.
        </p>
        <p className="animate-fade-up mt-3 text-sm font-medium uppercase tracking-[0.22em] text-zinc-400">
          {profile.location} · Open to AI/ML roles &amp; internships
        </p>

        <div className="animate-fade-up mt-9 flex flex-wrap gap-3.5">
          <a
            href="#projects"
            className="rounded-full bg-teal-400 px-8 py-4 text-sm font-bold text-black shadow-[0_12px_40px_rgba(45,212,191,0.35)] transition hover:bg-teal-300"
          >
            View My Work →
          </a>
          <a
            href={profile.cvPath}
            download
            className="rounded-full border border-zinc-500 px-8 py-4 text-sm font-semibold text-white transition hover:border-teal-300 hover:text-teal-200"
          >
            Download CV
          </a>
          <button
            type="button"
            onClick={openChat}
            className="rounded-full border border-teal-400/70 px-8 py-4 text-sm font-semibold text-teal-200 transition hover:bg-teal-950"
          >
            Chat With My AI Assistant
          </button>
        </div>
      </div>

      {/* Bottom strip, desktop only, like the mockup */}
      <div
        aria-hidden="true"
        className="absolute bottom-6 left-14 z-10 hidden items-center gap-10 text-[11px] font-semibold uppercase tracking-[0.3em] text-zinc-500 xl:left-20 lg:flex"
      >
        <span><span className="mr-2 text-teal-400">•</span>Based in Pakistan</span>
        <span className="h-px w-16 bg-zinc-700" />
        <span>Working globally</span>
      </div>
      <p
        aria-hidden="true"
        className="absolute bottom-6 right-32 z-10 hidden text-[11px] font-semibold uppercase tracking-[0.3em] text-zinc-500 lg:block"
      >
        Scroll <span className="text-teal-400">↓</span>
      </p>
    </section>
  );
}
