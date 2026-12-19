"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/projects";
import CountUp from "./CountUp";

/**
 * Project card as a "model card": 3D tilt following the mouse, a soft neon
 * glow behind it on hover, and metric counters that count up when the card
 * enters the screen. Tilt is desktop-only and disabled for reduced motion.
 * Metrics are honest counts from the project itself plus any real measured
 * metrics added to the project data later — never invented numbers.
 */
export default function ProjectCard({ project }: { project: Project }) {
  const cardRef = useRef<HTMLElement | null>(null);
  const tiltEnabled = useRef(false);

  useEffect(() => {
    tiltEnabled.current =
      window.matchMedia("(pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  function onMove(e: React.MouseEvent) {
    const card = cardRef.current;
    if (!card || !tiltEnabled.current) return;
    const r = card.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    card.style.transform = `perspective(900px) rotateX(${(-py * 8).toFixed(2)}deg) rotateY(${(px * 8).toFixed(2)}deg) translateY(-4px)`;
  }

  function onLeave() {
    const card = cardRef.current;
    if (card) card.style.transform = "";
  }

  const metrics = [
    ...(project.metrics ?? []),
    { label: "Features", value: project.features.length },
    { label: "Technologies", value: project.technologies.length },
  ];

  return (
    <div className="group relative h-full">
      {/* Soft neon glow behind the card, visible on hover. */}
      <div
        aria-hidden="true"
        className="absolute -inset-3 rounded-[2.2rem] bg-gradient-to-r from-teal-400/25 to-emerald-500/20 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
      />
      <article
        ref={cardRef}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        className="glass-card relative flex h-full flex-col overflow-hidden rounded-[2rem] transition-[border-color,box-shadow] duration-300 hover:border-teal-300/50"
      >
        <div className="relative aspect-[2/1] overflow-hidden border-b border-white/10">
          <Image
            src={project.image}
            alt={`${project.name} — project thumbnail`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition duration-500 group-hover:scale-105"
          />
        </div>
        <div className="flex flex-1 flex-col p-7 sm:p-8">
          <h3 className="text-2xl font-black tracking-tight text-white">
            <Link
              href={`/projects/${project.slug}`}
              className="rounded focus-visible:outline-2 focus-visible:outline-teal-400 after:absolute after:inset-0"
            >
              {project.name}
            </Link>
          </h3>
          <p className="mt-2 text-sm font-bold uppercase tracking-wide text-teal-300">{project.tagline}</p>
          <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-zinc-300">{project.description}</p>
          <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies used">
            {project.technologies.slice(0, 4).map((tech) => (
              <li
                key={tech}
                className="glass-pill rounded-full px-3 py-1.5 text-xs font-semibold text-zinc-100"
              >
                {tech}
              </li>
            ))}
          </ul>
          <div className="mt-6 grid grid-cols-2 gap-3 border-t border-white/10 pt-5">
            {metrics.map((m) => (
              <div key={m.label}>
                <p className="text-2xl font-black text-teal-300">
                  <CountUp value={m.value} />
                </p>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">{m.label}</p>
              </div>
            ))}
          </div>
          <div className="mt-auto pt-5">
            <span className="glass-pill inline-flex rounded-full px-4 py-2 text-sm font-bold text-teal-200" aria-hidden="true">
              View case study →
            </span>
          </div>
        </div>
      </article>
    </div>
  );
}
