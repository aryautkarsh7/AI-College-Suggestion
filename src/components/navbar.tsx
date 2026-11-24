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
      <Link
        href="/chat?auth=signup"
        className="text-sm font-medium text-[#3978FF] hover:text-[#6395FF] transition-colors px-2.5 py-1.5 rounded-lg hover:bg-[#3978FF]/10"
      >
        Sign up
      </Link>
      <Link className="action primary" href="/chat">Get started</Link>
    </div>
  </nav></header>;
}
