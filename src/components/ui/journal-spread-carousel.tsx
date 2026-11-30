"use client";

import * as React from "react";
import { BookOpen, ChevronLeft, ChevronRight, Grid2X2 } from "lucide-react";

export type JournalSpread = {
  id: string;
  name: string;
  college: string;
  year: string;
  image: string;
  field: string;
};

export interface JournalSpreadCarouselProps {
  spreads: JournalSpread[];
  title?: string;
  initialIndex?: number;
  autoPlay?: number | false;
  onIndexChange?: (index: number) => void;
  className?: string;
}

const OPEN = 5;
const SIDE = 80;
const FOLD = 174;
const clamp = (value: number, low: number, high: number) => Math.min(high, Math.max(low, value));

export function poseFor(distance: number, width: number) {
  const depth = Math.abs(distance);
  const step = Math.min(depth, 1);
  const direction = distance < 0 ? -1 : 1;
  const outward = Math.max(0, depth - 1);
  const fold = step * step;
  const left = distance > 0 ? OPEN + (FOLD - OPEN) * fold : OPEN + (SIDE - OPEN) * step;
  const right = distance < 0 ? -(OPEN + (FOLD - OPEN) * fold) : -(OPEN + (SIDE - OPEN) * step);
  return {
    x: direction * (step * width * .53 + outward * width * .055),
    z: -(step * width * .42 + outward * width * .06),
    left,
    right,
    shadeLeft: clamp((Math.abs(left) - OPEN) / 95, 0, .62),
    shadeRight: clamp((Math.abs(right) - OPEN) / 95, 0, .62),
    opacity: clamp(7.2 - depth, 0, 1),
    hidden: depth > 7.2,
  };
}

export default function JournalSpreadCarousel({
  spreads,
  title = "The pages we opened",
  initialIndex = 0,
  autoPlay = 4000,
  onIndexChange,
  className = "",
}: JournalSpreadCarouselProps) {
  const [index, setIndex] = React.useState(() => clamp(initialIndex, 0, Math.max(0, spreads.length - 1)));
  const [view, setView] = React.useState<"book" | "grid">("book");
  const [reduced, setReduced] = React.useState(false);
  const [visible, setVisible] = React.useState(true);
  const [dragging, setDragging] = React.useState(false);
  const root = React.useRef<HTMLDivElement>(null);
  const stage = React.useRef<HTMLDivElement>(null);
  const items = React.useRef<(HTMLDivElement | null)[]>([]);
  const pages = React.useRef<(HTMLDivElement | null)[]>([]);
  const width = React.useRef(0);
  const position = React.useRef(index);
  const target = React.useRef(index);
  const frame = React.useRef(0);
  const tween = React.useRef<{ from: number; to: number; start: number; duration: number } | null>(null);
  const pointer = React.useRef<{ id: number; x: number; from: number; lastX: number; lastTime: number; velocity: number; moved: boolean } | null>(null);
  const interacted = React.useRef(false);
  const indexCallback = React.useRef(onIndexChange);
  indexCallback.current = onIndexChange;

  const paint = React.useCallback(() => {
    if (!width.current) return;
    items.current.forEach((item, i) => {
      if (!item) return;
      const pose = poseFor(i - position.current, width.current);
      item.style.visibility = pose.hidden ? "hidden" : "visible";
      item.style.opacity = String(pose.opacity);
      item.style.transform = `translate3d(${pose.x.toFixed(2)}px,0,${pose.z.toFixed(2)}px)`;
      const left = pages.current[i * 2];
      const right = pages.current[i * 2 + 1];
      if (left) {
        left.style.transform = `rotateY(${pose.left.toFixed(2)}deg)`;
        left.style.setProperty("--journal-shade", pose.shadeLeft.toFixed(3));
      }
      if (right) {
        right.style.transform = `rotateY(${pose.right.toFixed(2)}deg)`;
        right.style.setProperty("--journal-shade", pose.shadeRight.toFixed(3));
      }
    });
  }, []);

  const animate = React.useCallback(function tick(now: number) {
    frame.current = 0;
    const active = tween.current;
    if (active) {
      const t = active.duration ? clamp((now - active.start) / active.duration, 0, 1) : 1;
      const eased = t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      position.current = active.from + (active.to - active.from) * eased;
      if (t === 1) tween.current = null;
    }
    paint();
    if (tween.current) frame.current = requestAnimationFrame(tick);
  }, [paint]);

  const kick = React.useCallback(() => {
    if (!frame.current) frame.current = requestAnimationFrame(animate);
  }, [animate]);

  const go = React.useCallback((to: number) => {
    const next = clamp(Math.round(to), 0, Math.max(0, spreads.length - 1));
    if (next !== target.current) {
      target.current = next;
      setIndex(next);
      indexCallback.current?.(next);
    }
    const distance = Math.abs(next - position.current);
    tween.current = { from: position.current, to: next, start: performance.now(), duration: reduced ? 0 : Math.round(560 * Math.sqrt(Math.min(distance, 12))) };
    kick();
  }, [spreads.length, reduced, kick]);

  React.useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  React.useEffect(() => {
    const element = stage.current;
    if (!element) return;
    const observer = new ResizeObserver(([entry]) => {
      const { width: stageWidth, height: stageHeight } = entry.contentRect;
      const aspect = stageWidth < 640 ? .92 : 1.45;
      const spreadWidth = Math.round(Math.min(stageWidth * (stageWidth < 640 ? .88 : .64), stageHeight * .88 * aspect, 920));
      width.current = spreadWidth;
      root.current?.style.setProperty("--journal-width", `${spreadWidth}px`);
      root.current?.style.setProperty("--journal-height", `${Math.round(spreadWidth / aspect)}px`);
      paint();
    });
    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame.current);
    };
  }, [paint]);

  React.useEffect(() => {
    if (!root.current) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(root.current);
    return () => observer.disconnect();
  }, []);

  React.useEffect(() => {
    if (!autoPlay || reduced || view !== "book" || spreads.length < 2) return;
    const timer = window.setInterval(() => {
      if (interacted.current || !visible || document.hidden || pointer.current) return;
      go(target.current === spreads.length - 1 ? 0 : target.current + 1);
    }, autoPlay);
    return () => window.clearInterval(timer);
  }, [autoPlay, reduced, view, visible, spreads.length, go]);

  React.useEffect(() => {
    if (target.current >= spreads.length && spreads.length) go(spreads.length - 1);
    else paint();
  }, [spreads.length, go, paint]);

  const select = (i: number) => {
    interacted.current = true;
    setView("book");
    go(i);
  };

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0 || !spreads.length) return;
    interacted.current = true;
    tween.current = null;
    pointer.current = { id: event.pointerId, x: event.clientX, from: position.current, lastX: event.clientX, lastTime: event.timeStamp, velocity: 0, moved: false };
  };

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const drag = pointer.current;
    if (!drag || drag.id !== event.pointerId || !width.current) return;
    const dx = event.clientX - drag.x;
    if (!drag.moved && Math.abs(dx) > 6) {
      drag.moved = true;
      setDragging(true);
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    if (!drag.moved) return;
    const seconds = Math.max(1, event.timeStamp - drag.lastTime) / 1000;
    drag.velocity = drag.velocity * .6 - ((event.clientX - drag.lastX) / (width.current * .42) / seconds) * .4;
    drag.lastX = event.clientX;
    drag.lastTime = event.timeStamp;
    position.current = clamp(drag.from - dx / (width.current * .42), -.3, spreads.length - .7);
    kick();
  };

  const onPointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    const drag = pointer.current;
    if (!drag || drag.id !== event.pointerId) return;
    pointer.current = null;
    setDragging(false);
    if (drag.moved) go(Math.round(position.current + clamp(drag.velocity * .18, -1.5, 1.5)));
    else {
      const selected = (event.target as HTMLElement).closest<HTMLElement>("[data-journal-index]");
      if (selected) go(Number(selected.dataset.journalIndex));
    }
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.target !== event.currentTarget || view !== "book") return;
    const offset = { ArrowRight: 1, ArrowDown: 1, PageDown: 1, ArrowLeft: -1, ArrowUp: -1, PageUp: -1 }[event.key];
    if (offset === undefined && event.key !== "Home" && event.key !== "End") return;
    event.preventDefault();
    select(event.key === "Home" ? 0 : event.key === "End" ? spreads.length - 1 : index + (offset ?? 0));
  };

  return <div ref={root} className={`journal-root ${className}`} role="region" aria-roledescription="carousel" aria-label={title} tabIndex={0} onKeyDown={onKeyDown}>
    <div className="journal-toolbar">
      <div className="journal-view-toggle" role="group" aria-label="Journal view">
        <button type="button" aria-pressed={view === "book"} onClick={() => { interacted.current = true; setView("book"); }} aria-label="Open book view"><BookOpen size={18}/></button>
        <button type="button" aria-pressed={view === "grid"} onClick={() => { interacted.current = true; setView("grid"); }} aria-label="Show all students in gallery"><Grid2X2 size={18}/></button>
      </div>
      <span className="journal-folio">{view === "grid" ? `${spreads.length} stories` : `${String(index * 2 + 1).padStart(2, "0")} — ${String(index * 2 + 2).padStart(2, "0")} / ${String(spreads.length * 2).padStart(2, "0")}`}</span>
    </div>

    {view === "book" ? <div ref={stage} className="journal-stage" data-dragging={dragging || undefined} onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={onPointerUp} onPointerCancel={onPointerUp}>
      <div className="journal-floor" aria-hidden="true" />
      <div className="journal-view"><div className="journal-scene">
        {spreads.map((spread, i) => <div key={spread.id} ref={element => { items.current[i] = element; }} className="journal-item" data-journal-index={i} role="group" aria-roledescription="spread" aria-label={`${spread.name}, ${i + 1} of ${spreads.length}`} aria-hidden={i !== index}>
          <div ref={element => { pages.current[i * 2] = element; }} className="journal-page journal-left">
            <div className="journal-photo-wrap"><span className="journal-photo-number">{String(i + 1).padStart(2, "0")} / STORIES</span>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={spread.image} alt="Illustrative student portrait" draggable={false} decoding="async" loading={i > 1 ? "lazy" : "eager"}/>
              <span className="journal-photo-caption">A new beginning, one page at a time.</span>
            </div><div className="journal-gutter"/><div className="journal-shade"/>
          </div>
          <div ref={element => { pages.current[i * 2 + 1] = element; }} className="journal-page journal-right">
            <div className="journal-page-content"><span className="journal-chapter">THE PAGES WE OPENED · {spread.year}</span><div><span className="journal-rule"/><h3>{spread.name}</h3><p>{spread.college}</p><span className="journal-field">{spread.field}</span></div><span className="journal-year">ILLUSTRATIVE INTAKE · {spread.year}</span></div>
            <div className="journal-gutter"/><div className="journal-shade"/>
          </div>
        </div>)}
      </div></div>
    </div> : <div className="journal-gallery" role="list" aria-label="All illustrative student profiles">
      {spreads.map((spread, i) => <button type="button" key={spread.id} role="listitem" onClick={() => select(i)} className="journal-gallery-card">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={spread.image} alt="Illustrative student portrait" loading="lazy"/><span><b>{spread.name}</b><small>{spread.college} · {spread.year}</small></span>
      </button>)}
    </div>}

    <div className="journal-controls"><button type="button" onClick={() => select(index - 1)} disabled={view !== "book" || index === 0} aria-label="Previous story"><ChevronLeft size={20}/></button><span aria-live="polite">{view === "book" && spreads[index] ? `${spreads[index].name} · ${spreads[index].college}` : "Select a story to open its pages"}</span><button type="button" onClick={() => select(index + 1)} disabled={view !== "book" || index >= spreads.length - 1} aria-label="Next story"><ChevronRight size={20}/></button></div>
  </div>;
}
