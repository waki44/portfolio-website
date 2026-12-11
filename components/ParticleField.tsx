"use client";
import { useEffect, useRef } from "react";

/** Swirling teal/green particle field (MSA-style hero background).
 * Lightweight canvas, no deps. Capped counts, DPR cap, pauses off-screen,
 * static dots under prefers-reduced-motion, pointer-transparent. */
export default function ParticleField() {
  const ref = useRef<HTMLCanvasElement | null>(null);
  useEffect(() => {
    const canvas = ref.current; if (!canvas) return;
    const ctx = canvas.getContext("2d"); if (!ctx) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let w = 0, h = 0, raf = 0, running = true, t = 0;
    const mouse = { x: -9999, y: -9999 };
    type P = { x: number; y: number; vx: number; vy: number; r: number; hue: number; a: number };
    let ps: P[] = [];
    const COLORS = ["94,234,212", "153,246,228", "45,212,191", "52,211,153"]; // teal-300, teal-200, teal-400, emerald-400
    function resize() {
      const rect = canvas!.parentElement!.getBoundingClientRect();
      w = rect.width; h = rect.height;
      canvas!.width = w * dpr; canvas!.height = h * dpr;
      canvas!.style.width = w + "px"; canvas!.style.height = h + "px";
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      const cap = w < 640 ? 70 : 150;
      const n = Math.min(cap, Math.floor((w * h) / 9000));
      ps = Array.from({ length: n }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - .5) * .4, vy: (Math.random() - .5) * .4,
        r: .8 + Math.random() * 2.2, hue: Math.floor(Math.random() * COLORS.length),
        a: .35 + Math.random() * .6,
      }));
      if (reduced) drawStatic();
    }
    function drawStatic() {
      ctx!.clearRect(0, 0, w, h);
      for (const p of ps) { ctx!.beginPath(); ctx!.arc(p.x, p.y, p.r, 0, 7); ctx!.fillStyle = `rgba(${COLORS[p.hue]},${p.a * .7})`; ctx!.fill(); }
    }
    function frame() {
      if (!running) return;
      t += 0.008;
      ctx!.clearRect(0, 0, w, h);
      const cx = w * 0.72, cy = h * 0.42; // swirl centre, right of headline
      for (const p of ps) {
        // flow-field swirl around centre + gentle noise drift
        const dx = p.x - cx, dy = p.y - cy;
        const dist = Math.hypot(dx, dy) + 1;
        const swirl = 28 / dist;
        p.vx += (-dy / dist) * swirl * 0.012 + Math.sin(p.y * 0.01 + t * 2) * 0.004;
        p.vy += (dx / dist) * swirl * 0.012 + Math.cos(p.x * 0.01 + t * 2) * 0.004;
        // mouse repel
        const mx = p.x - mouse.x, my = p.y - mouse.y, md = Math.hypot(mx, my);
        if (md < 130 && md > 0) { p.vx += (mx / md) * 0.06; p.vy += (my / md) * 0.06; }
        p.vx *= 0.96; p.vy *= 0.96;
        p.x += p.vx; p.y += p.vy;
        if (p.x < -10) p.x = w + 10; if (p.x > w + 10) p.x = -10;
        if (p.y < -10) p.y = h + 10; if (p.y > h + 10) p.y = -10;
        const tw = 0.75 + 0.25 * Math.sin(t * 3 + p.x * 0.02);
        ctx!.beginPath(); ctx!.arc(p.x, p.y, p.r, 0, 7);
        ctx!.fillStyle = `rgba(${COLORS[p.hue]},${(p.a * tw).toFixed(3)})`; ctx!.fill();
      }
      // faint connecting lines for nearby particles (capped work)
      ctx!.lineWidth = 1;
      for (let i = 0; i < ps.length; i++) for (let j = i + 1; j < ps.length; j++) {
        const dx = ps[i].x - ps[j].x, dy = ps[i].y - ps[j].y, d2 = dx * dx + dy * dy;
        if (d2 < 8100) { ctx!.strokeStyle = `rgba(45,212,191,${(0.10 * (1 - d2 / 8100)).toFixed(3)})`; ctx!.beginPath(); ctx!.moveTo(ps[i].x, ps[i].y); ctx!.lineTo(ps[j].x, ps[j].y); ctx!.stroke(); }
      }
      raf = requestAnimationFrame(frame);
    }
    resize();
    const io = new IntersectionObserver(([e]) => {
      const was = running; running = e.isIntersecting && !reduced;
      if (running && !was) raf = requestAnimationFrame(frame);
      if (!running) cancelAnimationFrame(raf);
    });
    io.observe(canvas);
    const onResize = () => resize();
    const onMove = (e: PointerEvent) => { const r = canvas!.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; };
    const onLeave = () => { mouse.x = -9999; mouse.y = -9999; };
    window.addEventListener("resize", onResize);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerleave", onLeave);
    if (!reduced) raf = requestAnimationFrame(frame);
    return () => { cancelAnimationFrame(raf); io.disconnect(); window.removeEventListener("resize", onResize); window.removeEventListener("pointermove", onMove); window.removeEventListener("pointerleave", onLeave); };
  }, []);
  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0" />;
}
