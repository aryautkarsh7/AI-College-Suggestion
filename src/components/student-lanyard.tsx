"use client";

import Link from "next/link";
import TeamLanyardRail from "@/components/ui/team-lanyard-rail";
import type { LanyardMember } from "@/components/ui/team-lanyard-rail";

const STUDENTS: LanyardMember[] = [
  {
    id: "CAI-2026-0471",
    name: "Ira Menon",
    role: "B.Tech · Computer Science",
    team: "ID: CAI-2026-0471",
    tone: 1,
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=256&h=256&fit=crop&crop=face",
    bio: "Exploring AI/ML programs across Germany and Canada. Scored 95% in 12th and cleared JEE Main.",
    tags: ["JEE Main", "AI/ML", "Abroad"],
    links: [{ label: "Email", href: "#" }, { label: "Profile", href: "#" }],
  },
  {
    id: "CAI-2026-0582",
    name: "Kabir Shah",
    role: "B.Tech · Electronics",
    team: "ID: CAI-2026-0582",
    tone: 2,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=256&h=256&fit=crop&crop=face",
    bio: "Targeting BITS Pilani and IIT Hyderabad. Passionate about embedded systems and robotics.",
    tags: ["BITSAT", "Robotics", "Since 2024"],
    links: [{ label: "Email", href: "#" }, { label: "Portfolio", href: "#" }],
  },
  {
    id: "CAI-2026-0693",
    name: "Ananya Das",
    role: "MBBS · Medicine",
    team: "ID: CAI-2026-0693",
    tone: 3,
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=256&h=256&fit=crop&crop=face",
    bio: "NEET qualifier aiming for AIIMS Delhi. Interested in neurology research.",
    tags: ["NEET-UG", "AIIMS", "Research"],
    links: [{ label: "Email", href: "#" }, { label: "Notes", href: "#" }],
  },
  {
    id: "CAI-2026-0714",
    name: "Rohan Patel",
    role: "B.Des · Interaction Design",
    team: "ID: CAI-2026-0714",
    tone: 4,
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=256&h=256&fit=crop&crop=face",
    bio: "Design portfolio builder exploring NID, UCEED and international design schools.",
    tags: ["UCEED", "NID DAT", "UX Design"],
    links: [{ label: "Email", href: "#" }, { label: "Portfolio", href: "#" }],
  },
  {
    id: "CAI-2026-0825",
    name: "Meera Krishnan",
    role: "B.Com · Finance",
    team: "ID: CAI-2026-0825",
    tone: 5,
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=256&h=256&fit=crop&crop=face",
    bio: "Commerce topper researching SRCC, Christ University, and Symbiosis for finance programs.",
    tags: ["CUET", "CA Prep", "Finance"],
    links: [{ label: "Email", href: "#" }, { label: "Calendar", href: "#" }],
  },
  {
    id: "CAI-2026-0936",
    name: "Arjun Nair",
    role: "B.Tech · Data Science",
    team: "ID: CAI-2026-0936",
    tone: 2,
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=256&h=256&fit=crop&crop=face",
    bio: "Comparing data science programs in Canada and Australia. Budget-conscious researcher.",
    tags: ["Study Abroad", "Data Science"],
    links: [{ label: "Email", href: "#" }, { label: "Profile", href: "#" }],
  },
  {
    id: "CAI-2026-1047",
    name: "Priya Sharma",
    role: "B.Arch · Architecture",
    team: "ID: CAI-2026-1047",
    tone: 1,
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=256&h=256&fit=crop&crop=face",
    bio: "NATA and JEE Paper 2 cleared. Exploring SPA Delhi, CEPT, and IIT Roorkee.",
    tags: ["NATA", "JEE Paper 2", "Architecture"],
    links: [{ label: "Email", href: "#" }, { label: "Portfolio", href: "#" }],
  },
  {
    id: "CAI-2026-1158",
    name: "Dev Kapoor",
    role: "LLB · Law",
    team: "ID: CAI-2026-1158",
    tone: 3,
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=256&h=256&fit=crop&crop=face",
    bio: "CLAT aspirant targeting NLU Bangalore and NLSIU. Moot court enthusiast.",
    tags: ["CLAT", "NLU", "Moot Court"],
    links: [{ label: "Email", href: "#" }, { label: "Calendar", href: "#" }],
  },
];

export default function StudentLanyardSection() {
  return (
    <TeamLanyardRail
      items={STUDENTS}
      eyebrow="Student Directory · Class of 2026"
      heading="The students behind every search."
      caption="Hover to meet a student, drag to sway, or click to flip their ID badge."
      autoplay
      className="rounded-3xl border border-[var(--border)] bg-[var(--surface-1)] shadow-2xl py-6 my-8"
      action={
        <Link
          href="/chat"
          className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-black shadow-sm outline-none transition-[transform,box-shadow] hover:-translate-y-px hover:shadow-md focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background motion-reduce:transition-none"
        >
          <span aria-hidden="true" className="size-2 rounded-full bg-[var(--success)] animate-pulse" />
          Ask the counselor
        </Link>
      }
    />
  );
}
