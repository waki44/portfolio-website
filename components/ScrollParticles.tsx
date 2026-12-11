"use client";
import { useEffect, useRef } from "react";

type Pt = { x: number; y: number };
// Deterministic pseudo-random so shapes are stable between renders.
function rand(seed: number) { const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }

function shapePoints(kind: number, n: number): Pt[] {
  const pts: Pt[] = [];
  for (let i = 0; i < n; i++) {
    const u = rand(i * 3 + kind * 101), v = rand(i * 7 + kind * 57), a = u * Math.PI * 2;
    if (kind === 0) { // hero: swirling sparkle field
      const r = Math.pow(Math.abs(Math.cos(2 * a)), 2) * (0.2 + v * 0.85);
      pts.push({ x: Math.cos(a + v) * r, y: Math.sin(a + v) * r * 0.82 });
    } else if (kind === 1) { // about: ring
      const r = 0.72 + (v - 0.5) * 0.22;
      pts.push({ x: Math.cos(a) * r, y: Math.sin(a) * r * 0.82 });
    } else if (kind === 2) { // skills: bar chart
      const bars = [0.35, 0.6, 0.45, 0.8, 0.95], b = i % bars.length;
      pts.push({ x: -0.8 + b * 0.4 + (u - 0.5) * 0.24, y: 0.8 - v * bars[b] * 1.6 });
    } else if (kind === 3) { // projects: </> brackets
      const s = i % 3;
      if (s === 0) pts.push({ x: -0.85 + Math.abs(u - 0.5) * 0.7, y: -0.78 + u * 1.56 });
      else if (s === 1) pts.push({ x: 0.85 - Math.abs(u - 0.5) * 0.7, y: -0.78 + u * 1.56 });
      else pts.push({ x: 0.25 - u * 0.5, y: -0.85 + u * 1.7 });
    } else if (kind === 4) { // experience: grid
      const cols = 16, gx = i % cols, gy = Math.floor(i / cols) % 12;
      pts.push({ x: -0.9 + (gx / (cols - 1)) * 1.8 + (u - 0.5) * 0.03, y: -0.75 + (gy / 11) * 1.5 + (v - 0.5) * 0.03 });
    } else if (kind === 5) { // certifications: star / badge
      const r = (0.45 + 0.5 * Math.abs(Math.cos(2.5 * a))) * (0.35 + v * 0.65);
      pts.push({ x: Math.cos(a) * r, y: Math.sin(a) * r * 0.85 });
    } else { // contact: globe
      const mode = i % 3;
      if (mode === 0) pts.push({ x: Math.cos(a) * 0.85, y: Math.sin(a) * 0.72 });
      else if (mode === 1) pts.push({ x: Math.cos(a) * 0.85 * Math.cos((i % 5) * 0.5), y: Math.sin(a) * 0.72 });
      else pts.push({ x: Math.cos(a) * 0.85, y: Math.sin(a) * 0.72 * Math.cos((i % 5) * 0.5) });
    }
  }
  return pts;
}

const SECTION_IDS = ["hero-heading", "about", "skills", "projects", "experience", "certifications", "contact"];

/**
 * Fixed full-page background of small teal/green dots. As the user scrolls,
 * the formation morphs smoothly between a shape per section (sparkle → ring
 * → bar chart → </> → grid → star → globe), driven by scroll position.
 * Subtle, pointer-transparent, capped counts, pauses when tab hidden,
 * static under prefers-reduced-motion.
 */
export default function ScrollParticles() {
  const ref = useRef<HTMLCanvasElement | null>(null);
  useEffect(() => {
    const canvas = ref.current; if (!canvas) return;
    const ctx = canvas.getContext("2d"); if (!ctx) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let W = 0, H = 0;
    const N = window.innerWidth < 640 ? 320 : 720;
    const shapes = SECTION_IDS.map((_, k) => shapePoints(k, N));
    const ps = shapes[0].map((p, i) => ({ x: p.x, y: p.y, r: 0.9 + rand(i) * 1.9, tw: rand(i + 999) * Math.PI * 2 }));
    let raf = 0, running = true, t = 0;

    function resize() {
      W = window.innerWidth; H = window.innerHeight;
      canvas!.width = W * dpr; canvas!.height = H * dpr;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener("resize", resize);

    // Continuous shape index from scroll: interpolate between section anchors.
    function shapeIndex(): number {
      const mid = window.scrollY + H * 0.55;
      const tops = SECTION_IDS.map((id) => {
        const el = document.getElementById(id);
        if (!el) return Infinity;
        const sec = el.closest("section") ?? el;
        return sec.getBoundingClientRect().top + window.scrollY;
      });
      if (mid <= tops[1]) return Math.max(0, (mid - tops[0]) / Math.max(1, tops[1] - tops[0]));
      for (let k = 1; k < tops.length - 1; k++) {
        if (mid < tops[k + 1]) return k + (mid - tops[k]) / Math.max(1, tops[k + 1] - tops[k]);
      }
      return tops.length - 1;
    }

    function frame() {
      if (!running) return;
      t += 0.016;
      const idx = shapeIndex();
      const a = Math.min(Math.floor(idx), shapes.length - 1);
      const b = Math.min(a + 1, shapes.length - 1);
      const f = idx - a, ease = f * f * (3 - 2 * f);
      const cx = W < 640 ? W * 0.5 : W * 0.72, cy = H * 0.48;
      const R = Math.min(W, H) * (W < 640 ? 0.42 : 0.4);
      const rot = Math.sin(t * 0.12) * 0.05;
      ctx!.clearRect(0, 0, W, H);
      for (let i = 0; i < N; i++) {
        const tx = shapes[a][i].x + (shapes[b][i].x - shapes[a][i].x) * ease;
        const ty = shapes[a][i].y + (shapes[b][i].y - shapes[a][i].y) * ease;
        const p = ps[i];
        p.x += (tx - p.x) * 0.07; p.y += (ty - p.y) * 0.07;
        const jx = Math.sin(t * 1.6 + p.tw) * 0.008, jy = Math.cos(t * 1.3 + p.tw) * 0.008;
        const rx = (p.x + jx) * Math.cos(rot) - (p.y + jy) * Math.sin(rot);
        const ry = (p.x + jx) * Math.sin(rot) + (p.y + jy) * Math.cos(rot);
        const alpha = 0.45 + 0.4 * (0.5 + 0.5 * Math.sin(t * 2 + p.tw));
        ctx!.beginPath();
        ctx!.arc(cx + rx * R, cy + ry * R, p.r, 0, 7);
        ctx!.fillStyle = i % 6 === 0 ? `rgba(153,246,228,${alpha})` : `rgba(45,212,191,${alpha * 0.85})`;
        ctx!.fill();
      }
      if (!reduced) raf = requestAnimationFrame(frame);
    }
    frame();
    const onVis = () => {
      if (document.hidden) { running = false; cancelAnimationFrame(raf); }
      else if (!reduced) { running = true; raf = requestAnimationFrame(frame); }
    };
    document.addEventListener("visibilitychange", onVis);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); document.removeEventListener("visibilitychange", onVis); };
  }, []);
  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 -z-[5] h-full w-full" />;
}
