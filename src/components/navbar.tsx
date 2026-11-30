"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function Navbar() {
  const path = usePathname();
  return <header className="site-nav"><nav className="frame">
    <Link className="brand" href="/">CollegeAI</Link>
    <div className="nav-links">{[["Discover", "/explore"], ["Counselor", "/chat"]].map(([label, href]) =>
      <Link key={href} aria-current={path === href ? "page" : undefined} href={href}>{label}</Link>)}</div>
    <div className="nav-cta flex items-center gap-3">
      <Link className="action primary" href="/chat">Ask the counselor</Link>
    </div>
  </nav></header>;
}
