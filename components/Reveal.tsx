"use client";

import { useEffect, useRef, type ReactNode } from "react";

export default function Reveal({
  children,
  className = "",
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "section" | "article" | "li";
}) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      el.classList.add("is-visible");
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    <Tag ref={ref as any} className={`reveal ${className}`}>
      {children}
    </Tag>
  );
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
}: {
  id?: string;
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="relative mb-12 sm:mb-16">
      <p
        aria-hidden="true"
        className="pointer-events-none absolute -top-8 left-0 select-none whitespace-nowrap text-[13vw] font-black uppercase leading-none tracking-tight text-transparent opacity-60 [-webkit-text-stroke:1px_rgba(94,234,212,0.16)] sm:-top-12 lg:text-[9rem]"
      >
        {eyebrow}
      </p>
      <div className="relative max-w-3xl pt-8 sm:pt-12">
        <p className="glass-pill inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-[11px] font-bold uppercase tracking-[0.3em] text-teal-300">
          <span aria-hidden="true" className="h-2 w-2 rounded-full bg-teal-300 shadow-[0_0_10px_rgba(94,234,212,0.9)]" />
          {eyebrow}
        </p>
        <h2
          id={id}
          className="mt-5 text-5xl font-black leading-[0.98] tracking-tight text-white sm:text-6xl lg:text-7xl 2xl:text-8xl"
        >
          {title}
          <span aria-hidden="true" className="text-teal-400">.</span>
        </h2>
        {description ? (
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg">{description}</p>
        ) : null}
      </div>
    </div>
  );
}
