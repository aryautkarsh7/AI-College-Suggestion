"use client";

import { useEffect, useRef, useState } from "react";

export const STUDENT_PEEPS = [
  "/peeps/381d6479-f5b5-49ca-82f3-474c87c62996.svg",
  "/peeps/9df39fca-20db-4273-bf7e-488d04a13321.svg",
  "/peeps/3c8ee64a-67b3-4a2c-84d5-c665c725e7c5.svg",
  "/peeps/3ccafa92-f479-4885-a6fb-0af92993b7f6.svg",
  "/peeps/735686b6-9bd5-4ab1-9fe6-59c50b5e2eb0.svg",
  "/peeps/3f775475-8920-4f55-b7c1-16bf192a0b1f.svg",
  "/peeps/b56ceaf5-7fb3-40a2-bb1a-d41c547c71ca.svg",
  "/peeps/4bd0452d-b321-4488-b57a-0c52dc73ceb1.svg",
  "/peeps/5d3553c5-a46f-4238-bcb5-02ff60b0f907.svg",
  "/peeps/6669baf9-e6d8-476b-abd4-e3d52517aee8.svg",
  "/peeps/2a2fffcb-9e4e-4610-a2ec-c2c334e29001.svg",
  "/peeps/742a5c0b-c77f-4ab3-96eb-dbca387f5ff8.svg",
  "/peeps/da0b3073-d6fd-46d2-a1f6-747fbfedf2b1.svg",
  "/peeps/d9738cd5-9685-47c4-9eab-e004c4d83776.svg",
  "/peeps/706557e0-8408-4b07-bcab-2968cf4c493e.svg",
];

export interface WalkingStudentsProps {
  className?: string;
  count?: number;
}

export function WalkingStudents({ className = "", count = 48 }: WalkingStudentsProps) {
  const crowdRef = useRef<HTMLDivElement>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(media.matches);

    const updateMotion = () => setReducedMotion(media.matches);
    media.addEventListener("change", updateMotion);

    return () => media.removeEventListener("change", updateMotion);
  }, []);

  useEffect(() => {
    const crowd = crowdRef.current;
    if (!crowd) return;

    interface Person {
      wrapper: HTMLDivElement;
      element: HTMLDivElement;
      image: HTMLImageElement;
      t: number;
      dir: number;
      speed: number;
      x: number;
      depth: number;
    }

    const people: Person[] = [];
    let mx = 0;
    let tx = 0;
    let last = performance.now();
    let frame: number;

    const place = (person: Person, anywhere = false) => {
      person.t = 28 + Math.random() * 58;

      const width = 130 + (person.t - 28) * 2.2;

      person.dir = Math.random() < 0.5 ? 1 : -1;
      person.speed = 100 / (10 + Math.random() * 25);
      person.x = anywhere
        ? -5 + Math.random() * 110
        : person.dir > 0
          ? -6
          : 106;

      person.depth = (person.t - 28) / 58;

      person.wrapper.style.cssText = `
        top: ${person.t.toFixed(2)}%;
        width: ${width.toFixed(1)}px;
        height: ${(width * 1.35).toFixed(1)}px;
        z-index: ${Math.floor(person.t)};
      `;

      person.image.src = STUDENT_PEEPS[Math.floor(Math.random() * STUDENT_PEEPS.length)];

      person.image.style.filter = `blur(${Math.max(
        0,
        (80 - person.t) * 0.04
      ).toFixed(2)}px)`;

      person.image.style.transform = `scaleX(${person.dir})`;
    };

    for (let i = 0; i < count; i++) {
      const wrapper = document.createElement("div");
      wrapper.className = "absolute left-0 will-change-transform";

      const element = document.createElement("div");
      element.className =
        "h-full w-full will-change-transform [backface-visibility:hidden]";

      const img = document.createElement("img");
      img.alt = "Student";
      img.draggable = false;
      img.decoding = "async";
      img.className = "block h-full w-full select-none pointer-events-none drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)]";

      element.appendChild(img);
      wrapper.appendChild(element);
      crowd.appendChild(wrapper);

      const person: Person = { wrapper, element, image: img, t: 0, dir: 1, speed: 1, x: 0, depth: 0 };
      place(person, true);
      people.push(person);
    }

    const handlePointerMove = (event: PointerEvent) => {
      tx = event.clientX / window.innerWidth - 0.5;
    };

    window.addEventListener("pointermove", handlePointerMove);

    const animate = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      mx += (tx - mx) * 0.06;

      people.forEach((person) => {
        if (!reducedMotion) {
          person.x += person.dir * person.speed * dt;

          if (person.x > 106 || person.x < -6) {
            place(person);
          }
        }

        person.element.style.transform = `translate3d(calc(-50% + ${person.x.toFixed(2)}vw), -50%, 0)`;

        person.wrapper.style.transform = `translate3d(${(-mx * person.depth * 2.5).toFixed(2)}vw, 0, 0)`;
      });

      if (!reducedMotion) {
        frame = requestAnimationFrame(animate);
      }
    };

    if (!reducedMotion) {
      frame = requestAnimationFrame(animate);
    }

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", handlePointerMove);
      crowd.innerHTML = "";
    };
  }, [reducedMotion, count]);

  return (
    <div
      ref={crowdRef}
      className={`pointer-events-none absolute bottom-0 left-0 right-0 z-[2] overflow-hidden ${className}`}
      aria-hidden="true"
    />
  );
}

const ArrowIcon = () => (
  <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] shrink-0">
    <path
      d="M5 12h14M13 6l6 6-6 6"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const Component = () => {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(media.matches);

    const updateMotion = () => setReducedMotion(media.matches);
    media.addEventListener("change", updateMotion);

    return () => media.removeEventListener("change", updateMotion);
  }, []);

  return (
    <div className="relative isolate min-h-screen w-full overflow-hidden bg-[#000] font-sans text-[#ededef] antialiased">
      <div className="pointer-events-none absolute left-1/2 top-[-260px] -ml-[450px] h-[760px] w-[900px] rounded-full bg-[conic-gradient(from_0deg,#78b8f9,#5667ff,#4d2ff9,#78b8f9)] opacity-[0.28] blur-[150px]" />

      <main className="relative z-[5] px-5 pb-24 pt-[112px] text-center">
        <h1 className="text-[clamp(48px,6.4vw,82px)] font-bold leading-[0.98] tracking-[-3.6px] text-white">
          Where do you want
          <br />
          <span className="relative inline-block text-accent">to study?</span>
        </h1>

        <p className="mx-auto mt-[30px] max-w-[720px] text-[19px] leading-[1.55] text-gray-400">
          Find the right college for your future with AI-powered guidance.
        </p>

        <div className="mt-[30px] flex flex-col justify-center gap-3 sm:flex-row sm:gap-5">
          <a
            href="/explore"
            className="group relative inline-flex h-14 items-center justify-center gap-2.5 overflow-hidden rounded-xl bg-gradient-to-b from-[#6b7ef9] to-[#4c60ef] px-[34px] text-[17px] font-bold text-white shadow-lg"
          >
            <span>Explore universities</span>
            <span className="relative transition-transform group-hover:translate-x-[3px]">
              <ArrowIcon />
            </span>
          </a>
        </div>
      </main>

      <WalkingStudents className="h-[40vh]" />
    </div>
  );
};

export default Component;
