"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Reveal, { SectionHeading } from "./Reveal";
import { projects } from "@/data/projects";

/**
 * Projects — premium 3D floating gallery.
 * One featured project in the centre on a holographic platform, neighbours
 * floating around it at different sizes / angles / depths. Clicking a side
 * card (or using prev/next, dots, thumbnails, arrow keys, or swipe) brings
 * it smoothly into the featured position. Pure CSS transforms, so it stays
 * performance-friendly; animations stop for prefers-reduced-motion.
 * Identity stays black + teal/green with a touch of blue ambient light.
 */

type Slot = {
  x: number; // vw-ish offset in px at desktop scale (scaled down on mobile via CSS var)
  y: number;
  scale: number;
  rotateY: number;
  rotateX: number;
  z: number;
  opacity: number;
  depth: number; // parallax factor
};

/** Position for a card by its circular distance from the featured card. */
const SLOTS: Record<number, Slot> = {
  0: { x: 0, y: 0, scale: 1, rotateY: 0, rotateX: 0, z: 60, opacity: 1, depth: 6 },
  1: { x: 430, y: -46, scale: 0.62, rotateY: -26, rotateX: 4, z: 20, opacity: 0.92, depth: 14 },
  [-1]: { x: -430, y: 34, scale: 0.62, rotateY: 26, rotateX: -3, z: 20, opacity: 0.92, depth: 14 },
  2: { x: 660, y: 66, scale: 0.44, rotateY: -38, rotateX: -5, z: -30, opacity: 0.62, depth: 24 },
  [-2]: { x: -660, y: -78, scale: 0.44, rotateY: 38, rotateX: 5, z: -30, opacity: 0.62, depth: 24 },
  3: { x: 820, y: -120, scale: 0.32, rotateY: -48, rotateX: 8, z: -90, opacity: 0.34, depth: 34 },
  [-3]: { x: -820, y: 110, scale: 0.32, rotateY: 48, rotateX: -8, z: -90, opacity: 0.34, depth: 34 },
};

function circularOffset(index: number, active: number, total: number) {
  let offset = index - active;
  if (offset > total / 2) offset -= total;
  if (offset < -total / 2) offset += total;
  return offset;
}

export default function Projects() {
  const total = projects.length;
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState<number | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const parallaxRef = useRef({ x: 0, y: 0 });
  const rafRef = useRef<number | null>(null);
  const touchX = useRef<number | null>(null);
  const reducedMotion = useRef(false);

  useEffect(() => {
    reducedMotion.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  const go = useCallback(
    (dir: number) => setActive((a) => (a + dir + total) % total),
    [total],
  );

  function onMouseMove(e: React.MouseEvent) {
    const stage = stageRef.current;
    if (!stage || reducedMotion.current) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const r = stage.getBoundingClientRect();
    parallaxRef.current = {
      x: (e.clientX - r.left) / r.width - 0.5,
      y: (e.clientY - r.top) / r.height - 0.5,
    };
    if (rafRef.current) return;
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = null;
      const el = stageRef.current;
      if (!el) return;
      el.style.setProperty("--mx", parallaxRef.current.x.toFixed(3));
      el.style.setProperty("--my", parallaxRef.current.y.toFixed(3));
    });
  }

  function onMouseLeave() {
    const stage = stageRef.current;
    if (!stage) return;
    stage.style.setProperty("--mx", "0");
    stage.style.setProperty("--my", "0");
    setHovered(null);
  }

  const featured = projects[active];

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="scroll-mt-20 overflow-hidden bg-black"
    >
      <style>{`
        .p3d-stage { --mx: 0; --my: 0; --spread: 1; perspective: 1600px; }
        @media (max-width: 1100px) { .p3d-stage { --spread: 0.72; } }
        @media (max-width: 767px) { .p3d-stage { --spread: 0.34; } }
        .p3d-card {
          transition: transform 0.85s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.6s ease, filter 0.6s ease;
          will-change: transform, opacity;
          transform-style: preserve-3d;
        }
        .p3d-float { animation: p3d-float 6s ease-in-out infinite; }
        @keyframes p3d-float {
          0%, 100% { translate: 0 0; }
          50% { translate: 0 -12px; }
        }
        .p3d-ring { animation: p3d-spin 26s linear infinite; }
        .p3d-ring-rev { animation: p3d-spin-rev 38s linear infinite; }
        @keyframes p3d-spin { to { transform: rotateX(72deg) rotateZ(360deg); } }
        @keyframes p3d-spin-rev { to { transform: rotateX(72deg) rotateZ(-360deg); } }
        .p3d-pulse { animation: p3d-pulse 3.6s ease-in-out infinite; }
        @keyframes p3d-pulse {
          0%, 100% { opacity: 0.55; scale: 1; }
          50% { opacity: 0.95; scale: 1.05; }
        }
        @media (prefers-reduced-motion: reduce) {
          .p3d-card { transition: none; }
          .p3d-float, .p3d-ring, .p3d-ring-rev, .p3d-pulse { animation: none; }
        }
      `}</style>

      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
        {/* Ambient teal / blue light */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute left-1/2 top-[38%] h-[520px] w-[820px] max-w-[110vw] -translate-x-1/2 rounded-full bg-teal-500/12 blur-[130px]" />
          <div className="absolute left-[8%] top-[55%] h-72 w-72 rounded-full bg-sky-500/10 blur-[110px]" />
          <div className="absolute right-[6%] top-[30%] h-72 w-72 rounded-full bg-emerald-400/10 blur-[110px]" />
        </div>

        <Reveal>
          <SectionHeading
            id="projects-heading"
            eyebrow="Projects"
            title="Selected work"
            description="AI applications, automation tools, and full-stack software I have designed and built. Click a floating project to bring it forward."
          />
        </Reveal>

        {/* 3D stage */}
        <div
          ref={stageRef}
          role="region"
          aria-roledescription="carousel"
          aria-label="Project gallery"
          tabIndex={0}
          onMouseMove={onMouseMove}
          onMouseLeave={onMouseLeave}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") go(1);
            if (e.key === "ArrowLeft") go(-1);
          }}
          onTouchStart={(e) => {
            touchX.current = e.touches[0].clientX;
          }}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            if (Math.abs(dx) > 48) go(dx < 0 ? 1 : -1);
            touchX.current = null;
          }}
          className="p3d-stage relative mx-auto h-[660px] w-full max-w-6xl outline-none focus-visible:ring-2 focus-visible:ring-teal-400/60 sm:h-[760px]"
        >
          {/* Holographic platform under the featured project */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-[46px] left-1/2 h-[210px] w-[min(620px,88vw)] -translate-x-1/2 sm:bottom-[38px]"
            style={{ transformStyle: "preserve-3d" }}
          >
            <div className="p3d-pulse absolute inset-0 rounded-[50%] bg-[radial-gradient(ellipse_at_center,rgba(45,212,191,0.32),rgba(14,165,233,0.10)_55%,transparent_72%)] blur-md" />
            <div className="p3d-ring absolute inset-0 rounded-[50%] border-2 border-dashed border-teal-300/50 shadow-[0_0_36px_rgba(45,212,191,0.35),inset_0_0_36px_rgba(45,212,191,0.18)]" />
            <div className="p3d-ring-rev absolute inset-[13%] rounded-[50%] border border-sky-300/40" />
            <div className="absolute inset-[27%] rounded-[50%] border border-teal-200/30 bg-teal-400/5" />
            <div className="absolute inset-[42%] rounded-[50%] bg-teal-300/15 blur-sm" />
          </div>

          {projects.map((project, index) => {
            const offset = circularOffset(index, active, total);
            const slot = SLOTS[offset];
            const isFeatured = offset === 0;
            const isHovered = hovered === index && !isFeatured;
            if (!slot) return null; // far cards wait in navigation, keeping the stage clean

            const scale = slot.scale * (isHovered ? 1.07 : 1);
            const z = slot.z + (isHovered ? 70 : 0);
            const transform = [
              `translate(-50%, -50%)`,
              `translate3d(calc(${slot.x}px * var(--spread) + var(--mx) * ${-slot.depth}px), calc(${slot.y}px + var(--my) * ${-slot.depth * 0.6}px), ${z}px)`,
              `rotateY(calc(${slot.rotateY}deg + var(--mx) * ${isFeatured ? 7 : 3}deg))`,
              `rotateX(calc(${slot.rotateX}deg + var(--my) * ${isFeatured ? -5 : -2}deg))`,
              `scale(${scale})`,
            ].join(" ");

            return (
              <article
                key={project.slug}
                aria-hidden={!isFeatured}
                className="p3d-card absolute left-1/2 top-[44%] w-[min(560px,88vw)]"
                style={{
                  transform,
                  opacity: slot.opacity,
                  zIndex: isFeatured ? 30 : 20 - Math.abs(offset),
                  filter: isFeatured || isHovered ? "none" : "saturate(0.82) brightness(0.82)",
                  pointerEvents: "auto",
                }}
                onMouseEnter={() => setHovered(index)}
                onMouseLeave={() => setHovered(null)}
                onClick={() => {
                  if (!isFeatured) setActive(index);
                }}
              >
                <div
                  className={`p3d-float glass-card relative overflow-hidden rounded-[1.8rem] ${
                    isFeatured
                      ? "border-teal-300/45 shadow-[0_36px_90px_rgba(0,0,0,0.65),0_0_0_1px_rgba(94,234,212,0.18),0_24px_70px_rgba(20,184,166,0.28)]"
                      : "cursor-pointer hover:border-teal-300/50 hover:shadow-[0_28px_70px_rgba(0,0,0,0.6),0_0_44px_rgba(45,212,191,0.35)]"
                  }`}
                  style={{ animationDelay: `${(index % 5) * 0.7}s` }}
                >
                  <div className="relative aspect-[2/1] overflow-hidden border-b border-white/10">
                    <Image
                      src={project.image}
                      alt={`${project.name} — project thumbnail`}
                      fill
                      sizes="(max-width: 768px) 88vw, 560px"
                      className="object-cover"
                      priority={index === 0}
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent"
                    />
                    {isFeatured ? (
                      <span className="glass-pill absolute left-4 top-4 rounded-full px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.22em] text-teal-200">
                        Featured · {active + 1}/{total}
                      </span>
                    ) : null}
                  </div>

                  <div className="p-6 sm:p-7">
                    <h3 className="text-xl font-black tracking-tight text-white sm:text-2xl">
                      {isFeatured ? (
                        <Link
                          href={`/projects/${project.slug}`}
                          className="rounded focus-visible:outline-2 focus-visible:outline-teal-400"
                        >
                          {project.name}
                        </Link>
                      ) : (
                        project.name
                      )}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-sm font-bold uppercase tracking-wide text-teal-300">
                      {project.tagline}
                    </p>

                    {isFeatured ? (
                      <>
                        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-zinc-300">
                          {project.description}
                        </p>
                        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies used">
                          {project.technologies.slice(0, 5).map((tech) => (
                            <li
                              key={tech}
                              className="glass-pill rounded-full px-3 py-1.5 text-xs font-semibold text-zinc-100"
                            >
                              {tech}
                            </li>
                          ))}
                        </ul>
                        <div className="mt-6 flex flex-wrap gap-2.5">
                          <Link
                            href={`/projects/${project.slug}`}
                            className="rounded-full bg-teal-400 px-5 py-2.5 text-sm font-black text-black shadow-[0_10px_34px_rgba(45,212,191,0.4)] transition hover:bg-teal-300 focus-visible:outline-2 focus-visible:outline-teal-200"
                          >
                            View case study →
                          </Link>
                          {project.github ? (
                            <a
                              href={project.github}
                              target="_blank"
                              rel="noreferrer"
                              className="glass-pill rounded-full px-5 py-2.5 text-sm font-bold text-zinc-100 transition hover:border-teal-300/50 hover:text-teal-200 focus-visible:outline-2 focus-visible:outline-teal-400"
                            >
                              GitHub
                            </a>
                          ) : null}
                          {project.demo ? (
                            <a
                              href={project.demo}
                              target="_blank"
                              rel="noreferrer"
                              className="glass-pill rounded-full px-5 py-2.5 text-sm font-bold text-zinc-100 transition hover:border-teal-300/50 hover:text-teal-200 focus-visible:outline-2 focus-visible:outline-teal-400"
                            >
                              Live demo
                            </a>
                          ) : null}
                        </div>
                      </>
                    ) : (
                      <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.26em] text-zinc-400">
                        Click to feature
                      </p>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Navigation: prev / next + dots */}
        <div className="relative z-40 mt-2 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label={`Previous project: ${projects[(active - 1 + total) % total].name}`}
            className="glass-pill flex h-11 w-11 items-center justify-center rounded-full text-lg font-black text-teal-200 transition hover:border-teal-300/60 hover:shadow-[0_0_26px_rgba(45,212,191,0.4)] focus-visible:outline-2 focus-visible:outline-teal-400"
          >
            ←
          </button>
          <div className="flex items-center gap-2" role="tablist" aria-label="Choose project">
            {projects.map((project, index) => (
              <button
                key={project.slug}
                type="button"
                role="tab"
                aria-selected={index === active}
                aria-label={`Show ${project.name}`}
                onClick={() => setActive(index)}
                className={`h-2.5 rounded-full transition-all duration-500 focus-visible:outline-2 focus-visible:outline-teal-400 ${
                  index === active
                    ? "w-9 bg-teal-300 shadow-[0_0_14px_rgba(94,234,212,0.9)]"
                    : "w-2.5 bg-zinc-600 hover:bg-teal-400/70"
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label={`Next project: ${projects[(active + 1) % total].name}`}
            className="glass-pill flex h-11 w-11 items-center justify-center rounded-full text-lg font-black text-teal-200 transition hover:border-teal-300/60 hover:shadow-[0_0_26px_rgba(45,212,191,0.4)] focus-visible:outline-2 focus-visible:outline-teal-400"
          >
            →
          </button>
        </div>

        <p aria-live="polite" className="relative z-40 mt-4 text-center text-sm text-zinc-400">
          <span className="font-bold text-teal-300">
            {active + 1} / {total}
          </span>{" "}
          — {featured.name}
        </p>

        {/* Thumbnail rail: every project reachable */}
        <div
          className="no-scrollbar relative z-40 mx-auto mt-5 flex max-w-4xl gap-3 overflow-x-auto px-2 pb-2"
          aria-label="All projects"
        >
          {projects.map((project, index) => (
            <button
              key={project.slug}
              type="button"
              onClick={() => setActive(index)}
              aria-label={`Feature ${project.name}`}
              aria-current={index === active}
              className={`group relative h-16 w-28 shrink-0 overflow-hidden rounded-xl border transition duration-300 focus-visible:outline-2 focus-visible:outline-teal-400 ${
                index === active
                  ? "border-teal-300 shadow-[0_0_24px_rgba(45,212,191,0.45)]"
                  : "border-white/10 opacity-55 hover:opacity-100 hover:border-teal-300/50"
              }`}
            >
              <Image
                src={project.image}
                alt=""
                fill
                sizes="112px"
                className="object-cover transition duration-300 group-hover:scale-105"
              />
              <span className="absolute inset-x-0 bottom-0 truncate bg-black/70 px-2 py-1 text-left text-[10px] font-bold text-zinc-100">
                {project.name.split(" — ")[0]}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
