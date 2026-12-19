"use client";

import Image from "next/image";
import { profile } from "@/data/profile";

export function openChat() {
  window.dispatchEvent(new CustomEvent("open-chat"));
}

const tags = [
  { label: "BillMind", className: "left-0 top-10 sm:left-2", color: "bg-teal-400 text-black", delay: "0s" },
  { label: "Clockwrk", className: "right-0 top-16 sm:right-2", color: "bg-amber-300 text-black", delay: "0.6s" },
  { label: "RAG", className: "left-0 top-1/3 sm:left-6", color: "bg-sky-300 text-black", delay: "1.1s" },
  { label: "Python", className: "right-0 top-1/3 sm:right-6", color: "bg-emerald-300 text-black", delay: "0.3s" },
  { label: "LLM Agents", className: "bottom-24 left-0 hidden sm:left-4 sm:block", color: "bg-rose-300 text-black", delay: "0.9s" },
  { label: "FastAPI", className: "bottom-32 right-0 hidden sm:right-4 sm:block", color: "bg-lime-300 text-black", delay: "1.4s" },
];

export default function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="relative overflow-hidden bg-black">
      {/* Teal glow behind the stage */}
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-24 h-96 w-96 -translate-x-1/2 rounded-full bg-teal-500/20 blur-[120px]" />
      <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-6 sm:pt-16 lg:px-8">
        <div className="animate-fade-up flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-teal-300">{profile.location}</p>
          <p className="flex items-center gap-2 text-sm font-medium text-zinc-200">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-emerald-400" />
            Open to AI/ML roles &amp; internships
          </p>
        </div>

        {/* Stage: PORTFOLIO backdrop, suit photo center, floating tags */}
        <div className="relative mx-auto mt-6 max-w-4xl">
          <p
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-6 z-0 -translate-x-1/2 select-none whitespace-nowrap text-[17.5vw] font-black leading-none tracking-tight text-transparent sm:top-10 lg:text-[10.5rem] [-webkit-text-stroke:2px_rgba(94,234,212,0.45)]"
          >
            PORTFOLIO
          </p>
          <div className="animate-fade-up relative z-10 mx-auto w-[min(76vw,320px)] pt-16 sm:w-[360px] sm:pt-24">
            <Image
              src="/hero-suit.jpg"
              alt="Portrait of Syed Waqar Raza Zaidi in a suit"
              width={667}
              height={1120}
              priority
              className="h-[440px] w-full rounded-b-3xl rounded-t-[10rem] object-cover object-top shadow-[0_24px_80px_rgba(20,184,166,0.25)] ring-2 ring-teal-400/50 sm:h-[520px]"
            />
          </div>
          {tags.map((tag) => (
            <span
              key={tag.label}
              style={{ animationDelay: tag.delay }}
              className={`animate-hero-float absolute z-20 rounded-full px-3.5 py-1.5 text-xs font-bold shadow-lg sm:px-4 sm:text-sm ${tag.color} ${tag.className}`}
            >
              {tag.label}
            </span>
          ))}
        </div>

        <div className="relative z-10 text-center">
          <h1 id="hero-heading" className="animate-fade-up mt-10 text-5xl font-black leading-[0.95] tracking-tight text-white sm:text-7xl">
            Syed Waqar Raza Zaidi<span className="text-teal-400">.</span>
          </h1>
          <p className="animate-fade-up mt-4 text-xl font-extrabold tracking-tight text-zinc-100 sm:text-3xl">
            AI Engineer <span className="text-teal-400">|</span> Software Engineer
          </p>
          <p className="animate-fade-up mx-auto mt-5 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg">
            {profile.displayTitle}. I build AI-powered applications, LLM/RAG integrations and Python
            automation — alongside full-stack software that is practical and maintainable.
          </p>
          <div className="animate-fade-up mt-9 flex flex-wrap justify-center gap-3">
            <a href="#projects" className="rounded-full bg-white px-7 py-3.5 text-sm font-bold text-black transition hover:bg-teal-200">View My Projects</a>
            <a href={profile.cvPath} download className="rounded-full border border-zinc-600 px-7 py-3.5 text-sm font-semibold text-white transition hover:border-teal-300 hover:text-teal-200">Download CV</a>
            <button type="button" onClick={openChat} className="rounded-full border border-teal-400/70 px-7 py-3.5 text-sm font-semibold text-teal-200 transition hover:bg-teal-950">Chat With My AI Assistant</button>
          </div>
        </div>
      </div>
    </section>
  );
}
