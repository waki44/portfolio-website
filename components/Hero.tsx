"use client";

import Image from "next/image";
import { profile } from "@/data/profile";

export function openChat() {
  window.dispatchEvent(new CustomEvent("open-chat"));
}

export default function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="relative overflow-hidden">
      <div className="relative mx-auto max-w-7xl px-4 pb-14 pt-16 sm:px-6 sm:pt-24 lg:px-8">
        <div className="animate-fade-up flex items-center gap-4">
          <Image src={profile.photo} alt="Portrait of Syed Waqar Raza Zaidi" width={112} height={112} priority className="h-16 w-16 rounded-full object-cover object-top ring-2 ring-teal-400/60 sm:h-20 sm:w-20" />
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-teal-300">{profile.location}</p>
            <p className="mt-1 text-sm font-medium text-zinc-200">Open to AI/ML roles &amp; internships</p>
          </div>
        </div>
        <h1 id="hero-heading" className="animate-fade-up mt-10 text-[13vw] font-black leading-[0.95] tracking-tight text-white sm:text-7xl lg:text-8xl">
          Syed Waqar<br />Raza Zaidi<span className="text-teal-400">.</span>
        </h1>
        <p className="animate-fade-up mt-6 max-w-3xl text-3xl font-extrabold leading-tight tracking-tight text-zinc-100 sm:text-5xl">
          Any idea. Any scale.{" "}
          <span className="bg-gradient-to-r from-white via-teal-200 to-teal-400 bg-clip-text text-transparent">I&apos;ll build it with AI.</span>
        </p>
        <p className="animate-fade-up mt-6 max-w-2xl text-lg leading-relaxed text-zinc-300">
          {profile.displayTitle}. I build AI-powered applications, LLM/RAG integrations and Python
          automation — alongside full-stack software that is practical and maintainable.
        </p>
        <div className="animate-fade-up mt-10 flex flex-wrap gap-3">
          <a href="#projects" className="rounded-full bg-white px-7 py-3.5 text-sm font-bold text-black transition hover:bg-teal-200">View My Projects</a>
          <a href={profile.cvPath} download className="rounded-full border border-zinc-600 px-7 py-3.5 text-sm font-semibold text-white transition hover:border-teal-300 hover:text-teal-200">Download CV</a>
          <button type="button" onClick={openChat} className="rounded-full border border-teal-400/70 px-7 py-3.5 text-sm font-semibold text-teal-200 transition hover:bg-teal-950">Chat With My AI Assistant</button>
        </div>
      </div>
    </section>
  );
}
