"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Search, MessageCircle } from "lucide-react";
import { motion, MotionConfig } from "framer-motion";
import { Navbar } from "@/components/navbar";
import StudentLanyardSection from "@/components/student-lanyard";
import JournalSpreadCarousel, { type JournalSpread } from "@/components/ui/journal-spread-carousel";
import { StudentCrowd } from "@/components/ui/student-crowd";
import { Footer } from "@/components/footer";
import GatewayFlow from "@/components/ui/gateway-flow";
import { GlowCard } from "@/components/ui/spotlight-card";
import { AIChatBox } from "@/components/ai-chat-box";
import { SourceDialog } from "@/components/ui/modules";

const UNIVERSITIES = [
  { name: "IIT Bombay", domain: "iitb.ac.in", logo: "https://www.math.iitb.ac.in/assets/images/image.jpg" },
  { name: "BITS Pilani", domain: "bits-pilani.ac.in" },
  { name: "Manipal", domain: "manipal.edu", logo: "https://i.pinimg.com/736x/68/bc/d4/68bcd4a9fa77238289e05678d88b2f22.jpg" },
  { name: "D. Y. Patil University", domain: "dypatil.edu" },
  { name: "Symbiosis International", domain: "siu.edu.in", logo: "/logos/symbiosis.png" },
  { name: "NMIMS", domain: "nmims.edu" },
  { name: "XLRI Jamshedpur", domain: "xlri.ac.in" },
];

const MARQUEE_SET = [...UNIVERSITIES, ...UNIVERSITIES];
const MARQUEE_ITEMS = [...MARQUEE_SET, ...MARQUEE_SET];

const STUDENT_PAGES: JournalSpread[] = [
  { id: "piyush", name: "Piyush", college: "IIT Delhi", year: "2024", field: "Engineering", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=720&h=900&fit=crop&crop=face" },
  { id: "ira", name: "Ira Menon", college: "Manipal Academy of Higher Education", year: "2024", field: "Computer Science", image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=720&h=900&fit=crop&crop=face" },
  { id: "ananya", name: "Ananya Das", college: "IIT Bombay", year: "2025", field: "Engineering", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=720&h=900&fit=crop&crop=face" },
  { id: "rohan", name: "Rohan Patel", college: "Symbiosis International University", year: "2023", field: "Design", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=720&h=900&fit=crop&crop=face" },
  { id: "meera", name: "Meera Krishnan", college: "NMIMS", year: "2024", field: "Commerce", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=720&h=900&fit=crop&crop=face" },
  { id: "arjun", name: "Arjun Nair", college: "BITS Pilani", year: "2025", field: "Data Science", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=720&h=900&fit=crop&crop=face" },
];

export default function HomePage() {
  const router = useRouter();
  const [directory, setDirectory] = useState(true);
  const chat = (q:string) => router.push('/chat?q='+encodeURIComponent(q));
  return <MotionConfig reducedMotion="user"><Navbar/><main>
    <section className="hero"><GatewayFlow density={.5} speed={.5}/>
      <div className="hero-inner"><h1><span className="sm:whitespace-nowrap">Somewhere out there,</span><br/><span className="tone sm:whitespace-nowrap">your future is waiting.</span></h1>
      <AIChatBox onSubmit={chat} placeholder="Ask about a university…"/>
      <div className="suggestions">{["University of Michigan","University of Washington","University of Chicago"].map(q=><button key={q} onClick={()=>chat(q)}>{q}</button>)}</div>
      <div className="actions mb-8 sm:mb-12"><Link className="action navy" href="/explore">Explore universities</Link><Link className="action" href="/chat">Ask the counselor</Link></div></div>
      <StudentCrowd/>
    </section>
    <div className="university-marquee-container" aria-label="University websites">
      <div className="university-marquee-track">
        {MARQUEE_ITEMS.map((item, index) => (
          <a
            key={`${item.domain}-${index}`}
            href={`https://${item.domain}`}
            target="_blank"
            rel="noreferrer"
            className="university-strip-item"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={item.logo ?? `https://www.google.com/s2/favicons?domain=${item.domain}&sz=128`}
              alt=""
              width={44}
              height={44}
              onError={(event) => {
                event.currentTarget.src = `https://www.google.com/s2/favicons?domain=${item.domain}&sz=128`;
              }}
            />
            <span>{item.name}</span>
          </a>
        ))}
      </div>
    </div>
    <div className="frame">
    <section className="section journal-section" aria-labelledby="journal-heading">
      <div className="journal-intro"><div><p className="eyebrow">Student journal / Vol. 01</p><h2 id="journal-heading">The pages<br/><span className="tone">we opened.</span></h2></div><div><p>Every new chapter starts with a name, a campus, and a year worth remembering.</p><span>Illustrative student profiles and stock portraits. These are not verified admissions or testimonials.</span></div></div>
      <JournalSpreadCarousel spreads={STUDENT_PAGES} title="The pages we opened"/>
    </section>
    <section className="section">
      <StudentLanyardSection/>
    </section>
    <section className="section split"><div><p className="eyebrow">Problem</p><h2>Which information<br/><span className="tone">can you trust?</span></h2></div><div className="module"><h3>Start with the source.</h3><p>A university listing can confirm a campus location. It takes a program’s own admissions page to confirm its requirements.</p><SourceDialog/></div></section>
    <section className="section"><p className="eyebrow">How it works</p><h2>From a name to a record.</h2><div className="modules">{[["01","Find an institution","Search the U.S. directory by university name.","/explore"],["02","Read the evidence","Ask the counselor about the record and open its source.","/chat"]].map(([n,title,body,href])=><motion.div key={n} initial={{y:8}} whileInView={{y:0}} viewport={{once:true}} transition={{duration:.6,delay:n==="02"?.08:0}}><GlowCard><p className="eyebrow">{n}</p><h3>{title}</h3><p>{body}</p><Link href={href}>Open {n==="01"?"directory":"counselor"} →</Link></GlowCard></motion.div>)}</div></section>
    <section className="section"><p className="eyebrow">Features</p><div className="modules bento"><GlowCard><h3>Follow the institution record.</h3><p>Each retrieved result includes its location, source link and retrieval date.</p><Link href="/explore">Search records →</Link></GlowCard><GlowCard><h3>See what’s missing.</h3><p>Fees and eligibility carry an unavailable label until verified.</p><Link href="/chat">Ask a question →</Link></GlowCard></div></section>
    <section className="section"><p className="eyebrow">Use cases</p><h2>Choose your starting point.</h2><div className="tabs"><button aria-pressed={directory} onClick={()=>setDirectory(true)}><Search size={16}/>Directory</button><button aria-pressed={!directory} onClick={()=>setDirectory(false)}><MessageCircle size={16}/>Counselor</button></div><div className="module"><h3>{directory?"Search the university directory":"Ask about an institution"}</h3><p>{directory?"Enter an institution name to open its search results.":"Send your question directly to the counselor."}</p><AIChatBox key={String(directory)} onSubmit={directory?q=>router.push('/explore?q='+encodeURIComponent(q)):chat} placeholder={directory?"Institution name":"Your question"}/></div></section>
    <section className="section"><p className="eyebrow">Comparison</p><h2>Three ways to research.</h2><div className="module table-wrap"><table><thead><tr><th>Approach</th><th>Starting point</th><th>Source checks</th></tr></thead><tbody>{[["CollegeAI","Institution directory","Open the linked Scorecard record"],["Generic chat","Your question","Check the sources in the answer"],["Manual research","University website","Find the relevant admissions page"]].map(([a,b,c])=><tr key={a}><th>{a}</th><td>{b}</td><td>{c}</td></tr>)}</tbody></table></div></section>
    <section className="section split"><div className="module"><p className="eyebrow">Coverage</p><h3>United States</h3><p>Institution names and locations from College Scorecard. Search requires a configured directory connection.</p><Link href="/explore">Open directory →</Link></div><div><h2>Check what’s covered.</h2><p>Indian institute links open their official websites. Searchable program and admissions records for India are still in development.</p></div></section>
    <section className="section"><p className="eyebrow">FAQ</p><h2>Before you apply.</h2><details><summary>Can I check my eligibility?</summary><p>Eligibility requires verified program rules. CollegeAI currently provides institution records.</p></details><details><summary>Where do I verify fees?</summary><p>Check the program’s published fee schedule for your intake and applicant category.</p></details></section>
    </div><section className="hero section"><GatewayFlow density={.3}/><div className="hero-inner"><h2>Start with a university.</h2><br/><Link className="action primary" href="/explore">Explore the directory</Link></div></section>
  </main><Footer/></MotionConfig>;
}
