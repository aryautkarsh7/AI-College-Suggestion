import Link from "next/link";
export function Footer() {
  return <footer><div className="frame footer-grid"><strong>CollegeAI</strong><Link href="/explore">University directory</Link><Link href="/chat">AI counselor</Link><a href="https://collegescorecard.ed.gov/">College Scorecard ↗</a></div></footer>;
}
