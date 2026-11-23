"use client";
import { useEffect, useRef } from "react";

// Canvas adaptation of the supplied gateway's converging particle paths.
export default function GatewayFlow({ density = 1, speed = 1, className = "" }: { density?: number; speed?: number; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0, width = 0, height = 0, active = true, visible = true;
    const count = Math.min(120, Math.max(8, Math.round(72 * density)));
    const paths = Array.from({ length: count }, (_, i) => ({ side: i % 2 ? 1 : -1, y: (i / count) * 1.5 - .25, t: Math.random(), velocity: .00018 + Math.random() * .00022 }));
    function resize() {
      if (!canvas || !ctx) return;
      const box = canvas.getBoundingClientRect();
      width = box.width; height = box.height;
      const dpr = Math.min(devicePixelRatio || 1, 2);
      canvas.width = width * dpr; canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    const observer = new ResizeObserver(resize);
    observer.observe(canvas); resize();
    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !reduced.matches) { cancelAnimationFrame(frame); frame = requestAnimationFrame(render); }
      else cancelAnimationFrame(frame);
    });
    visibility.observe(canvas);
    let last = performance.now();
    function render(now: number) {
      if (!active || !ctx) return;
      const delta = Math.min(now - last, 40); last = now;
      ctx.clearRect(0, 0, width, height);
      paths.forEach((path, i) => {
        const y = path.y * height;
        const start = { x: path.side < 0 ? -width * .1 : width * 1.1, y };
        const end = { x: width * .5, y: height * .66 + (y - height * .5) * .09 };
        const control = { x: path.side < 0 ? width * .2 : width * .8, y: y * .9 + height * .1 };
        const point = (t: number) => ({ x: (1-t)*(1-t)*start.x + 2*(1-t)*t*control.x+t*t*end.x, y: (1-t)*(1-t)*start.y+2*(1-t)*t*control.y+t*t*end.y });
        ctx.beginPath(); ctx.moveTo(start.x, start.y); ctx.quadraticCurveTo(control.x, control.y, end.x, end.y);
        ctx.strokeStyle = i % 9 === 0 ? `rgba(62,103,150,${.07 + path.t * .11})` : `rgba(45,83,129,${.055 + (i % 5) * .014})`; ctx.lineWidth = i % 9 === 0 ? 1.2 : .8; ctx.stroke();
        const p = point(path.t);
        ctx.beginPath(); ctx.arc(p.x, p.y, i % 7 === 0 ? 1.7 : 1, 0, Math.PI * 2);
        ctx.fillStyle = i % 9 === 0 ? `rgba(62,103,150,${.3 + path.t * .6})` : `rgba(113,156,201,${.25 + path.t * .65})`; ctx.fill();
        if (!reduced.matches) path.t = (path.t + path.velocity * delta * speed) % 1;
      });
      if (!reduced.matches && visible) frame = requestAnimationFrame(render);
    }
    frame = requestAnimationFrame(render);
    const onMotion = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(render); };
    reduced.addEventListener("change", onMotion);
    return () => { active = false; cancelAnimationFrame(frame); observer.disconnect(); visibility.disconnect(); reduced.removeEventListener("change", onMotion); };
  }, [density, speed]);
  return <canvas ref={ref} aria-hidden="true" className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} />;
}
