"use client";
import { useRef, type CSSProperties, type ReactNode, type PointerEvent } from "react";
import { cn } from "@/lib/utils";

// Adapted from the supplied GlowCard: local pointer tracking, keyboard focus, no global listeners.
export function GlowCard({ children, className, color = "57,120,255", size = "normal" }: { children: ReactNode; className?: string; color?: string; size?: "normal" | "large" }) {
  const ref = useRef<HTMLDivElement>(null);
  const move = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "touch") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    ref.current?.style.setProperty("--glow-x", `${event.clientX - bounds.left}px`);
    ref.current?.style.setProperty("--glow-y", `${event.clientY - bounds.top}px`);
  };
  return <div ref={ref} tabIndex={0} onPointerMove={move} style={{ "--glow-color": color } as CSSProperties} className={cn("glow-card relative overflow-hidden rounded-2xl border border-white/10 bg-background p-6 outline-none focus-visible:ring-2 focus-visible:ring-accent", size === "large" && "p-8", className)}><div className="relative z-10">{children}</div></div>;
}
