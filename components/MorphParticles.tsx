"use client";
import { useEffect, useRef, useState } from "react";

const SHAPES = ["AI / LLMs", "Data Analytics", "RAG / Global", "Full-Stack Code"] as const;
type Pt = { x: number; y: number };
function shapePoints(kind: number, n: number): Pt[] {
  const pts: Pt[] = [];
  if (kind === 0) { // sparkle star
    for (let i = 0; i < n; i++) { const a = Math.random() * Math.PI * 2; const r = Math.pow(Math.abs(Math.cos(2 * a)), 3) * (0.25 + Math.random() * 0.75); pts.push({ x: Math.cos(a) * r, y: Math.sin(a) * r }); }
  } else if (kind === 1) { // bar chart
    const bars = [0.35, 0.55, 0.45, 0.75, 0.95];
    for (let i = 0; i < n; i++) { const b = i % bars.length; pts.push({ x: -0.8 + b * 0.4 + (Math.random() - .5) * 0.22, y: 0.85 - Math.random() * bars[b] * 1.7 }); }
  } else if (kind === 2) { // globe: circle + lat/long ellipses
    for (let i = 0; i < n; i++) { const a = Math.random() * Math.PI * 2; const mode = i % 3;
      if (mode === 0) pts.push({ x: Math.cos(a) * .85, y: Math.sin(a) * .85 });
      else if (mode === 1) pts.push({ x: Math.cos(a) * .85 * Math.cos((i % 5) * .5), y: Math.sin(a) * .85 });
      else pts.push({ x: Math.cos(a) * .85, y: Math.sin(a) * .85 * Math.cos((i % 5) * .5) }); }
  } else { // </> brackets + slash
    for (let i = 0; i < n; i++) { const s = i % 3, u = Math.random();
      if (s === 0) pts.push({ x: -0.85 + Math.abs(u - .5) * .7, y: -0.8 + u * 1.6 });
      else if (s === 1) pts.push({ x: 0.85 - Math.abs(u - .5) * .7, y: -0.8 + u * 1.6 });
      else pts.push({ x: 0.25 - u * .5, y: -0.85 + u * 1.7 }); }
  }
  return pts;
}

/** Scroll/click morphing particle artwork, MSA services-style. */
export default function MorphParticles() {
  const ref = useRef<HTMLCanvasElement | null>(null);
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);
  useEffect(() => { activeRef.current = active; }, [active]);
  useEffect(() => {
    const canvas = ref.current; if (!canvas) return;
    const ctx = canvas.getContext("2d"); if (!ctx) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const S = 340; canvas.width = S * dpr; canvas.height = S * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const N = window.innerWidth < 640 ? 220 : 380;
    let targets = shapePoints(0, N), curKind = 0, raf = 0, running = false, t = 0;
    const ps = targets.map(p => ({ x: p.x, y: p.y, r: .8 + Math.random() * 1.8 }));
    function frame() {
      if (!running) return; t += 0.016;
      if (activeRef.current !== curKind) { curKind = activeRef.current; targets = shapePoints(curKind, N); }
      ctx!.clearRect(0, 0, S, S);
      ps.forEach((p, i) => {
        p.x += (targets[i].x - p.x) * 0.045; p.y += (targets[i].y - p.y) * 0.045;
        const jx = Math.sin(t * 2 + i) * 0.006, jy = Math.cos(t * 1.7 + i * .7) * 0.006;
        ctx!.beginPath(); ctx!.arc(S/2 + (p.x + jx) * S * .42, S/2 + (p.y + jy) * S * .42, p.r, 0, 7);
        ctx!.fillStyle = i % 5 === 0 ? "rgba(226,218,202,.95)" : "rgba(165,140,118,.85)"; ctx!.fill();
      });
      raf = requestAnimationFrame(frame);
    }
    const io = new IntersectionObserver(([e]) => { const was = running; running = e.isIntersecting; if (running && !was) raf = requestAnimationFrame(frame); if (!running) cancelAnimationFrame(raf); }, { threshold: .2 });
    io.observe(canvas);
    // auto-cycle while visible; buttons/scroll position can also switch
    const timer = reduced ? 0 : window.setInterval(() => { if (running) setActive(a => (a + 1) % SHAPES.length); }, 3600);
    if (reduced) { running = true; frame(); running = false; }
    return () => { cancelAnimationFrame(raf); io.disconnect(); if (timer) clearInterval(timer); };
  }, []);
  return (
    <div className="mx-auto mb-10 flex max-w-md flex-col items-center">
      <canvas ref={ref} aria-hidden="true" style={{ width: 340, height: 340, maxWidth: "85vw", aspectRatio: "1" }} />
      <div className="mt-2 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Particle artwork">
        {SHAPES.map((s, i) => (
          <button key={s} type="button" onClick={() => setActive(i)} aria-pressed={active === i}
            className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${active === i ? "bg-teal-300 text-black" : "border border-zinc-700 text-zinc-300 hover:border-teal-400 hover:text-teal-200"}`}>{s}</button>
        ))}
      </div>
    </div>
  );
}
