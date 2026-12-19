"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { profile } from "@/data/profile";

export function openChat() {
  window.dispatchEvent(new CustomEvent("open-chat"));
}

/* Glass tags floating around the photo, positioned like the approved
   mockup: BillMind/Clockwrk at shoulder height, RAG/Python mid-body,
   LLM Agents/FastAPI near the bottom. On mobile they hug the photo.
   Each tag flies in from its own direction on load (fromX/fromY),
   then floats gently and follows the mouse with its own depth. */
const tags = [
  { label: "BillMind", icon: "▤", delay: "0.85s", depth: 14, fromX: "-90px", fromY: "-50px", className: "left-[51%] top-[18.5rem] sm:left-2 sm:top-[29%] lg:left-[48%] lg:top-[31%]" },
  { label: "Clockwrk", icon: "◷", delay: "1s", depth: 20, fromX: "90px", fromY: "-50px", className: "right-1 top-[18.5rem] sm:right-2 sm:top-[29%] lg:right-[10%] lg:top-[32%]" },
  { label: "RAG", icon: "⛃", delay: "1.15s", depth: 24, fromX: "-110px", fromY: "10px", className: "left-[51%] top-[25rem] sm:left-2 sm:top-[41%] lg:left-[46%] lg:top-[54%]" },
  { label: "Python", icon: "🐍", delay: "1.3s", depth: 12, fromX: "110px", fromY: "10px", className: "right-1 top-[25rem] sm:right-2 sm:top-[41%] lg:right-[7%] lg:top-[55%]" },
  { label: "LLM Agents", icon: "✦", delay: "1.45s", depth: 18, fromX: "-80px", fromY: "70px", className: "left-[51%] top-[31.5rem] sm:left-2 sm:top-[53%] lg:bottom-[19%] lg:left-[47%] lg:top-auto" },
  { label: "FastAPI", icon: "⚡", delay: "1.6s", depth: 26, fromX: "80px", fromY: "70px", className: "right-1 top-[31.5rem] sm:right-2 sm:top-[53%] lg:bottom-[17%] lg:right-[9%] lg:top-auto" },
];

const backdrop = "PORTFOLIO".split("");

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  /* Mouse parallax: tags drift slightly with the pointer, each at its
     own depth. Values are eased in a rAF loop and written to CSS
     variables, so React never re-renders. Desktop fine pointers only,
     and never when the visitor prefers reduced motion. */
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let raf = 0;
    let running = false;

    const tick = () => {
      currentX += (targetX - currentX) * 0.06;
      currentY += (targetY - currentY) * 0.06;
      section.style.setProperty("--mx", currentX.toFixed(4));
      section.style.setProperty("--my", currentY.toFixed(4));
      if (Math.abs(targetX - currentX) > 0.001 || Math.abs(targetY - currentY) > 0.001) {
        raf = requestAnimationFrame(tick);
      } else {
        running = false;
      }
    };
    const start = () => {
      if (!running) {
        running = true;
        raf = requestAnimationFrame(tick);
      }
    };
    const onMove = (event: PointerEvent) => {
      const rect = section.getBoundingClientRect();
      targetX = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      targetY = ((event.clientY - rect.top) / rect.height) * 2 - 1;
      start();
    };
    const onLeave = () => {
      targetX = 0;
      targetY = 0;
      start();
    };

    section.addEventListener("pointermove", onMove);
    section.addEventListener("pointerleave", onLeave);
    return () => {
      section.removeEventListener("pointermove", onMove);
      section.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-black max-sm:grid max-sm:grid-cols-[54%_46%] max-sm:items-stretch max-sm:pt-[5.5rem] lg:min-h-[calc(100svh-4.5rem)]"
    >
      {/* Teal glow behind the photo, like the mockup's light sweep */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-16 h-56 w-56 rounded-full bg-teal-500/15 blur-[100px] sm:right-[4%] sm:top-1/4 sm:h-[34rem] sm:w-[34rem] sm:bg-teal-500/20 sm:blur-[130px]"
      />

      {/* Huge PORTFOLIO backdrop spanning the full width:
          PORT solid white, FOLIO outlined — exactly like the mockup.
          On load each letter builds in one by one. */}
      <p
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-6 z-[15] -translate-x-1/2 select-none whitespace-nowrap text-[13.8vw] sm:top-10 sm:text-[14.4vw] font-black leading-none tracking-normal lg:top-8 lg:text-[15.9vw]"
      >
        {backdrop.map((letter, index) => (
          <span
            key={index}
            style={{ animationDelay: `${0.08 + index * 0.07}s` }}
            className={
              index < 4
                ? "animate-hero-letter inline-block text-zinc-100"
                : "animate-hero-letter inline-block text-transparent [-webkit-text-stroke:1.5px_rgba(204,251,241,0.75)]"
            }
          >
            {letter}
          </span>
        ))}
      </p>

      {/* Large navy-suit photo, right of centre on desktop. The photo
          itself is untouched; a radial mask plus a black edge fade
          blend the light marble background into the black hero. */}
      <div className="animate-hero-photo relative z-10 mx-auto mt-14 h-[37svh] w-[min(82vw,380px)] max-sm:col-start-2 max-sm:row-start-1 max-sm:mx-0 max-sm:mt-0 max-sm:h-[34rem] max-sm:w-full sm:mt-32 sm:h-[54svh] sm:w-[min(88vw,430px)] lg:absolute lg:bottom-0 lg:right-[10%] lg:mt-0 lg:h-[86%] lg:w-[min(31vw,540px)] 2xl:w-[min(30vw,680px)]">
        <Image
          src="/hero-navy-suit.jpg"
          alt="Portrait of Syed Waqar Raza Zaidi in a navy suit"
          fill
          priority
          sizes="(min-width: 1536px) 680px, (min-width: 1024px) 540px, 88vw"
          quality={90}
          className="object-cover object-[50%_12%] [mask-image:radial-gradient(ellipse_64%_62%_at_50%_42%,black_40%,transparent_90%)] lg:[mask-image:radial-gradient(ellipse_62%_60%_at_50%_44%,black_36%,transparent_88%)]"
        />
        {/* Edge fade: darkens only the photo's outer marble edges so
            they melt into the black background. Face stays untouched. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_64%_62%_at_50%_42%,transparent_38%,rgba(0,0,0,0.65)_72%,#000_100%)] lg:bg-[radial-gradient(ellipse_62%_60%_at_50%_44%,transparent_34%,rgba(0,0,0,0.7)_70%,#000_100%)]"
        />
        {/* Mobile only: long soft fades so no hard rectangle edge
            shows at the photo bottom or sides. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,#000_0%,rgba(0,0,0,0.55)_18%,transparent_42%),linear-gradient(to_right,rgba(0,0,0,0.85)_0%,transparent_26%),linear-gradient(to_left,rgba(0,0,0,0.7)_0%,transparent_22%)] sm:hidden"
        />
      </div>

      {/* Floating glass tags: outer layer follows the mouse, middle
          layer flies in on load, inner layer floats forever. */}
      {tags.map((tag) => (
        <span
          key={tag.label}
          aria-hidden="true"
          style={
            {
              "--depth": tag.depth,
              transform:
                "translate3d(calc(var(--mx, 0) * var(--depth) * 1px), calc(var(--my, 0) * var(--depth) * 0.7px), 0)",
            } as React.CSSProperties
          }
          className={`pointer-events-none absolute z-20 will-change-transform ${tag.className}`}
        >
          <span
            style={
              {
                animationDelay: tag.delay,
                "--from-x": tag.fromX,
                "--from-y": tag.fromY,
              } as React.CSSProperties
            }
            className="animate-hero-tag-in block"
          >
            <span
              style={{ animationDelay: tag.delay }}
              className="animate-hero-float flex items-center gap-1.5 rounded-2xl border border-white/15 bg-white/[0.06] px-2.5 py-1 text-[10px] sm:gap-2 font-semibold text-zinc-100 shadow-[0_10px_36px_rgba(0,0,0,0.55)] backdrop-blur-md sm:px-5 sm:py-3 sm:text-base"
            >
              <span aria-hidden="true" className="text-teal-300">{tag.icon}</span>
              {tag.label}
            </span>
          </span>
        </span>
      ))}

      {/* Left column: availability, title, copy, CTAs — staggered in
          after the backdrop letters, like the design assembling. */}
      <div className="relative z-20 px-4 pb-10 pt-4 max-sm:col-start-1 max-sm:row-start-1 max-sm:flex max-sm:flex-col max-sm:px-3 max-sm:pb-4 max-sm:pt-1 sm:px-6 sm:pb-16 sm:pt-6 lg:absolute lg:bottom-14 lg:left-0 lg:max-w-[44rem] lg:px-14 lg:pb-0 lg:pt-0 xl:px-20">
        <p
          style={{ animationDelay: "0.55s" }}
          className="animate-fade-up inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-2.5 py-1.5 text-[10px] leading-snug text-zinc-200 backdrop-blur sm:gap-2.5 sm:px-4 sm:py-2 sm:text-sm"
        >
          <span aria-hidden="true" className="h-2 w-2 rounded-full bg-teal-300 shadow-[0_0_10px_rgba(94,234,212,0.9)]" />
          Available for new projects
        </p>

        <h1
          id="hero-heading"
          style={{ animationDelay: "0.7s" }}
          className="animate-fade-up mt-5 font-black sm:mt-6 leading-[1.08] tracking-tight"
        >
          <span className="mb-2 block text-[9px] font-bold uppercase leading-relaxed tracking-[0.16em] sm:mb-3 sm:text-sm sm:tracking-[0.32em] text-teal-300">
            Syed Waqar Raza Zaidi
          </span>
          <span className="block whitespace-nowrap text-[clamp(1rem,4.7vw,1.4rem)] text-white sm:text-6xl lg:text-[3.05rem] xl:text-[3.45rem] 2xl:text-[4rem]">
            AI Engineer <span className="font-light text-teal-300">|</span>
          </span>
          <span className="block whitespace-nowrap bg-gradient-to-r from-teal-300 to-emerald-400 bg-clip-text text-[clamp(1rem,4.7vw,1.4rem)] text-transparent sm:text-6xl lg:text-[3.05rem] xl:text-[3.45rem] 2xl:text-[4rem]">
            Software Engineer
          </span>
        </h1>

        <p
          style={{ animationDelay: "0.85s" }}
          className="animate-fade-up mt-5 max-w-xl text-[13px] leading-relaxed text-zinc-300 sm:mt-6 sm:text-lg"
        >
          I build AI that reads supplier invoices, checks the totals, and flags anything that doesn&rsquo;t add up for a human.
        </p>
        <p
          style={{ animationDelay: "0.95s" }}
          className="animate-fade-up mt-4 text-[10px] font-medium uppercase leading-relaxed tracking-[0.14em] text-zinc-400 sm:mt-3 sm:text-sm sm:tracking-[0.22em]"
        >
          {profile.location} · Open to AI/ML roles &amp; internships
        </p>

        <div
          style={{ animationDelay: "1.05s" }}
          className="animate-fade-up mt-5 flex flex-wrap gap-2 max-sm:mt-auto max-sm:pt-10 sm:mt-9 sm:gap-3.5"
        >
          <a
            href="#projects"
            className="rounded-full bg-teal-400 px-4 py-2.5 text-[11px] sm:px-8 sm:py-4 sm:text-sm font-bold text-black shadow-[0_12px_40px_rgba(45,212,191,0.35)] transition hover:bg-teal-300"
          >
            View My Work →
          </a>
          <a
            href={profile.cvPath}
            download
            className="rounded-full border border-zinc-500 px-4 py-2.5 text-[11px] sm:px-8 sm:py-4 sm:text-sm font-semibold text-white transition hover:border-teal-300 hover:text-teal-200"
          >
            Download CV
          </a>
          <button
            type="button"
            onClick={openChat}
            className="whitespace-nowrap rounded-full border border-teal-400/70 px-3 py-2.5 text-[10px] sm:px-8 sm:py-4 sm:text-sm font-semibold text-teal-200 transition hover:bg-teal-950"
          >
            Chat With My AI Assistant
          </button>
        </div>

        {/* Bottom strip scaled for mobile: same elements as desktop */}
        <div
          aria-hidden="true"
          className="mt-6 flex flex-col items-start gap-1.5 text-[9px] font-semibold uppercase tracking-[0.2em] text-zinc-500 sm:hidden"
        >
          <span><span className="mr-1.5 text-teal-400">•</span>Based in Pakistan</span>
          <span>Scroll <span className="text-teal-400">↓</span></span>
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
