import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Badge, SourceDialog, Skeleton, Notice } from "@/components/ui/modules";
import { GlowCard } from "@/components/ui/spotlight-card";
const colors = ["bg","surface-1","surface-2","surface-3","border","border-strong","text","text-secondary","text-tertiary","accent","accent-deep","accent-glow","success","warning","danger"];
export default function DesignSystem(){
  return <><Navbar/><main className="frame"><section className="section"><p className="eyebrow">CollegeAI / Interface reference</p><h1>Design system</h1></section>
    <section className="section module"><h2>Color</h2><div className="modules">{colors.map(name=><div key={name}><span className="swatch" style={{background:'var(--'+name+')'}}/>{name}</div>)}</div></section>
    <section className="section"><p className="eyebrow">Typography</p><h2>Section heading</h2><h3>Module heading</h3><p>Body text uses Geist Sans. Labels use Geist Mono.</p><small>Small text</small></section>
    <section className="section"><h2>Controls and states</h2><div className="modules"><div className="module"><h3>Actions</h3><div className="actions"><button className="action primary">Primary</button><button className="action">Secondary</button><button className="action accent">Accent</button><button className="action" disabled>Disabled</button></div><p>Hover or focus a control to inspect its state.</p><SourceDialog/></div><GlowCard><h3>Spotlight module</h3><p>Move the pointer across the surface.</p><Badge state="verified">Verified</Badge> <Badge state="estimated">Estimated</Badge> <Badge>Unavailable</Badge></GlowCard><div className="module"><label htmlFor="example">Institution name</label><input id="example" className="block rounded-xl bg-secondary p-3" placeholder="Search by name"/><p>Loading</p><Skeleton/></div><div className="module"><Notice>No records found.</Notice><Notice error>Directory unavailable. Try again later.</Notice></div></div></section></main><Footer/></>;
}
