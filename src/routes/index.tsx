import { createFileRoute } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import {
  Activity, Bell, Bot, Camera, Check, ChevronRight, CircleDollarSign, CircuitBoard,
  Cpu, Gauge, GraduationCap, Headphones, Home, Leaf, Lightbulb, LocateFixed,
  MapPin, MessageSquare, Microscope, PackageCheck, QrCode, Recycle, Search,
  ShieldCheck, ShoppingCart, SlidersHorizontal, Sparkles, Star, Stethoscope,
  Truck, Users, Wrench, Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import logoAsset from "@/assets/recircuit-logo.png.asset.json";
import liamAsset from "@/assets/liam-patel.png.asset.json";
import motherboard from "@/assets/laptop-motherboard.jpg";

type Screen = "portal" | "diagnose" | "technicians" | "impact";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ReCircuit AI — Repair, Reuse, Recycle" },
      { name: "description", content: "AI-powered electronics diagnostics, trusted repair technicians, and circular impact tracking." },
      { property: "og:title", content: "ReCircuit AI — Repair, Reuse, Recycle" },
      { property: "og:description", content: "Diagnose electronics, book verified repair specialists, and track your circular impact." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ReCircuitApp,
});

const navItems = [
  { id: "portal" as const, label: "Portal", icon: Home },
  { id: "diagnose" as const, label: "AI Diagnose", icon: Microscope },
  { id: "technicians" as const, label: "Technicians", icon: Users },
  { id: "impact" as const, label: "Eco Impact", icon: Recycle },
];

function ReCircuitApp() {
  const [screen, setScreen] = useState<Screen>("portal");
  const [notice, setNotice] = useState("");
  const act = (message: string) => {
    setNotice(message);
    window.setTimeout(() => setNotice(""), 2400);
  };
  return (
    <div className="min-h-screen bg-canvas font-sans text-foreground">
      <main className="relative mx-auto min-h-screen w-full max-w-app bg-background shadow-app">
        <Header screen={screen} />
        {notice && <div role="status" className="fixed left-1/2 top-20 z-50 -translate-x-1/2 rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-lg">{notice}</div>}
        <div className="px-4 pb-28 pt-4 sm:px-5">
          {screen === "portal" && <Portal go={setScreen} act={act} />}
          {screen === "diagnose" && <Diagnostics go={setScreen} act={act} />}
          {screen === "technicians" && <Technicians act={act} />}
          {screen === "impact" && <Impact act={act} />}
        </div>
        <BottomNav screen={screen} setScreen={setScreen} />
      </main>
    </div>
  );
}

function Header({ screen }: { screen: Screen }) {
  const title = screen === "portal" ? "Portal" : screen === "diagnose" ? "Diagnostics" : screen === "technicians" ? "Technicians" : "Eco Dashboard";
  return (
    <header className="sticky top-0 z-40 flex h-18 items-center justify-between border-b border-border/70 bg-background/95 px-4 backdrop-blur">
      <img src={logoAsset.url} alt="ReCircuit AI" className="h-9 w-36 object-contain object-left" />
      <div className="text-center leading-none"><p className="text-lg font-bold">ReCircuit AI</p><p className="mt-1 text-xs font-semibold text-muted-foreground">{title}</p></div>
      <div className="flex items-center gap-2"><Bell className="size-5" aria-label="Notifications" /><span className="relative"><img src={liamAsset.url} alt="Liam Patel" className="size-10 rounded-full border-2 border-primary object-cover" /><span className="absolute -right-0.5 -top-0.5 size-2.5 rounded-full bg-primary ring-2 ring-background" /></span></div>
    </header>
  );
}

function BottomNav({ screen, setScreen }: { screen: Screen; setScreen: (screen: Screen) => void }) {
  return <nav className="fixed bottom-0 left-1/2 z-40 grid h-20 w-full max-w-app -translate-x-1/2 grid-cols-4 border-t border-border bg-background/98 px-2 pb-2 pt-2 shadow-nav">{navItems.map(({ id, label, icon: Icon }) => <Button key={id} variant="ghost" onClick={() => { setScreen(id); window.scrollTo({ top: 0, behavior: "smooth" }); }} className={`h-full flex-col gap-1 rounded-sm px-1 text-[11px] ${screen === id ? "text-primary" : "text-muted-foreground"}`}><Icon className="size-5" strokeWidth={screen === id ? 2.5 : 2} /><span>{label}</span></Button>)}</nav>;
}

function Portal({ go, act }: { go: (s: Screen) => void; act: (m: string) => void }) {
  const [query, setQuery] = useState("");
  const startDiagnosis = () => { go("diagnose"); act(query ? `Analyzing “${query}”` : "Camera diagnostics opened"); window.scrollTo(0, 0); };
  return <div className="space-y-5">
    <section className="rounded-lg bg-surface p-4 shadow-card">
      <div className="flex items-start justify-between gap-3"><div><h1 className="text-2xl font-bold">Hello Alex 👋</h1><p className="mt-1 text-sm text-muted-foreground">AI-powered electronics lifecycle & repair platform</p></div><span className="whitespace-nowrap rounded-full bg-mint px-3 py-1 text-xs font-semibold text-mint-foreground">● Campus Hub Active</span></div>
      <div className="mt-3 flex justify-between rounded-md bg-tint px-3 py-2 text-xs font-semibold text-primary"><span>♧ Repair • Reuse • Recycle</span><span>Good for Planet 🌿</span></div>
      <form onSubmit={(e) => { e.preventDefault(); startDiagnosis(); }} className="mt-4 flex items-center gap-2 rounded-md bg-background p-2 shadow-sm"><Search className="ml-1 size-5" /><input value={query} onChange={e => setQuery(e.target.value)} aria-label="Describe device symptom" placeholder="Describe symptom or model..." className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground" /><Button size="icon" type="submit" aria-label="Start camera diagnosis"><Camera /></Button></form>
    </section>
    <SectionTitle icon={<Zap />} title="Quick Lifecycle Actions" aside="AI Powered" />
    <div className="grid grid-cols-2 gap-3">
      <ActionCard icon={<CircuitBoard />} tone="mint" tag="PCB Scan" title="AI Image Diagnostic" text="Fault detection & component analysis" onClick={startDiagnosis} />
      <ActionCard icon={<Activity />} tone="cyan" tag="Smart Text" title="Symptom Analyzer" text="Text and sound telemetry classification" onClick={startDiagnosis} />
      <ActionCard icon={<Users />} tone="green" tag="Verified" title="Book Tech" text="Skill-matched vetted local electronics experts" onClick={() => go("technicians")} />
      <ActionCard icon={<Recycle />} tone="lilac" tag="Earn Cash" title="E-Waste Drop" text="Doorstep pickup or campus collection drop" onClick={() => go("impact")} />
    </div>
    <section className="rounded-lg bg-surface p-4 shadow-card">
      <div className="flex items-center justify-between text-xs font-semibold"><span className="flex items-center gap-2"><CircuitBoard className="size-4" /> ACTIVE TRIAGE DIAGNOSTICS</span><span className="rounded-full bg-mint px-3 py-1">85% Resolved</span></div>
      <div className="mt-4 flex gap-3"><img src={motherboard} alt="MacBook logic board" loading="lazy" width={1280} height={768} className="h-16 w-20 rounded-md object-cover" /><div className="min-w-0"><h3 className="font-bold">MacBook Pro M1 (14&quot;)</h3><p className="truncate text-sm text-muted-foreground">Logic Board • Blown C9102 Capacitor</p><div className="mt-2 flex gap-2 text-xs"><span className="rounded bg-cyan px-2 py-1">3 Techs Ready</span><b>Est. $45–$60</b></div></div></div>
      <div className="mt-4 rounded-md bg-tint p-3 text-xs"><div className="flex justify-between"><span>Circular Lifecycle Score</span><b className="text-primary">+3.2 Years Extended</b></div><div className="mt-2 h-2 overflow-hidden rounded-full bg-muted"><div className="h-full w-4/5 rounded-full bg-primary" /></div></div>
      <div className="mt-4 grid grid-cols-[1fr_auto] gap-2"><Button className="h-11" onClick={() => go("technicians")}><MapPin /> Assign Technician</Button><Button variant="secondary" size="icon" className="h-11 w-11" onClick={() => act("Repair QR code ready")}><QrCode /></Button></div>
    </section>
    <SectionTitle icon={<Recycle />} title="Ecosystem Circularity Impact" aside="Live Network Data" />
    <div className="grid grid-cols-3 gap-2"><Metric icon={<PackageCheck />} value="14,820" label="kg Diverted" /><Metric icon={<Gauge />} value="94.2%" label="Repair Success" /><Metric icon={<Users />} value="1,280+" label="Active Techs" /></div>
    <SectionTitle icon={<LocateFixed />} title="Top Technicians & Campus Hubs" aside="View All ›" />
    <div className="flex gap-3 overflow-x-auto pb-1"><TechMini name="Liam Patel" skill="Micro-soldering" rate="$32/hr" /><TechMini name="Elena Vance" skill="Apple Logic" rate="$28/hr" /></div>
    <div className="flex gap-3 rounded-lg bg-cyan/45 p-4"><Lightbulb className="mt-1 size-6 shrink-0 text-primary" /><div><h3 className="font-semibold">Did you know?</h3><p className="mt-1 text-sm text-muted-foreground">Resoldering a single blown capacitor diverts up to 1.8kg of toxic lithium and heavy metal extraction.</p><button type="button" className="mt-2 text-xs font-semibold text-primary" onClick={() => act("Learning guide opened")}>Learn Circular Soldering Principles ↗</button></div></div>
  </div>;
}

function Diagnostics({ go, act }: { go: (s: Screen) => void; act: (m: string) => void }) {
  const [passed, setPassed] = useState(false);
  return <div className="space-y-4">
    <div className="flex gap-2 overflow-x-auto rounded-lg bg-tint p-1"><Pill active icon={<CircuitBoard />} text="Vision AI" /><Pill icon={<Gauge />} text="Multimeter" /><Pill icon={<Stethoscope />} text="Symptoms" /></div>
    <section className="overflow-hidden rounded-lg bg-surface shadow-card">
      <div className="relative aspect-[1.32] overflow-hidden"><img src={motherboard} alt="AI scan of laptop motherboard" width={1280} height={768} className="h-full w-full object-cover" /><div className="absolute left-5 top-16 rounded-full bg-primary/95 px-4 py-2 text-xs font-bold text-primary-foreground">✓ RT8206B PWM Controller</div><div className="absolute right-6 top-1/2 rounded-md bg-destructive px-4 py-3 text-sm font-bold text-destructive-foreground shadow-lg">⚠ Scorch Mark<br />Detected</div><span className="absolute bottom-14 right-8 rounded bg-destructive-soft px-2 py-1 text-xs font-semibold text-destructive">Pin 14 (VOUT1 Rail)</span><div className="absolute inset-x-3 bottom-3 flex justify-between"><Button variant="secondary" size="sm" onClick={() => act("Camera ready for a new scan")}><Camera /> Retake Photo</Button><span className="rounded-full bg-background px-3 py-2 text-xs font-semibold"><Cpu className="mr-1 inline size-4" /> PCB Rev 2.4</span></div></div>
      <div className="flex justify-between bg-tint px-3 py-3 text-xs"><b className="text-primary">● AI Neural Engine Active (v3.2)</b><b>Intake ID: #RC-99824</b></div>
    </section>
    <section className="rounded-lg bg-surface p-4 shadow-card"><div className="flex justify-between"><span className="rounded-full bg-mint px-3 py-1 text-sm font-semibold text-primary">◷ REPAIR RECOMMENDED</span><b className="rounded-full bg-tint px-3 py-1 text-xl">⚙ 91/100</b></div><p className="mt-4 text-[17px] leading-6">The short circuit is isolated to a surface-mount filter capacitor and primary PWM voltage regulator. Core CPU and logic arrays remain fully intact.</p><div className="mt-4 grid grid-cols-2 gap-2"><InfoBox icon={<CircleDollarSign />} label="EST. REPAIR COST" value="$24 – $38" sub="vs $850 replacement" /><InfoBox icon={<Leaf />} label="PLANET IMPACT" value="1.8 kg" sub="E-waste diverted" /></div></section>
    <section className="rounded-lg bg-surface p-4 shadow-card"><SectionTitle icon={<Gauge />} title="Multimeter Verification Guide" aside="Step 2 of 3" /><Step n="1" title="Set Dial to DC Voltage" text="Switch digital multimeter to 20V DC mode. Ensure COM leads are secure." /><div className="mt-3 rounded-lg bg-tint-strong p-3"><div className="flex gap-3"><span className="grid size-7 shrink-0 place-items-center rounded-full bg-primary text-sm text-primary-foreground">2</span><div><h3 className="text-lg font-semibold">Probe Pin 14 vs Ground</h3><p className="text-sm text-muted-foreground">Place black probe on screw chassis (GND). Place red needle probe on capacitor C4211.</p></div></div><div className="mt-3 flex justify-between rounded-md bg-background p-3"><div><small>EXPECTED READING</small><p className="text-xl font-semibold">3.3V DC <span className="text-xs">±5%</span></p></div><div className="text-right text-destructive"><small>DETECTED VALUE</small><p className="text-xl font-semibold">0.42V</p></div></div><div className="mt-3 grid grid-cols-2 gap-2"><Button variant={passed ? "secondary" : "destructive"} onClick={() => setPassed(false)}>ⓘ Fault Confirmed</Button><Button variant={passed ? "default" : "secondary"} onClick={() => { setPassed(true); act("Test marked as passed"); }}><Check /> Test Passed</Button></div></div></section>
    <Button className="h-14 w-full text-base" onClick={() => { go("technicians"); window.scrollTo(0, 0); }}><Wrench /> Match Certified Technician <span className="ml-auto">~$29 Est ›</span></Button>
    <Button variant="secondary" className="h-13 w-full bg-mint text-primary" onClick={() => act("SMD capacitor added to cart")}><ShoppingCart /> Order SMD Cap C4211 <span className="ml-auto text-lg">$2.40</span></Button>
    <div className="flex items-center justify-between rounded-md bg-tint p-3 text-sm"><span><Recycle className="mr-2 inline size-4" />Device unrecoverable?</span><button type="button" className="font-semibold underline" onClick={() => go("impact")}>Route to Recycler ↗</button></div>
  </div>;
}

function Technicians({ act }: { act: (m: string) => void }) {
  const [filter, setFilter] = useState("Top Match");
  return <div className="space-y-5">
    <section className="rounded-lg bg-tint p-5"><div className="flex justify-between text-sm font-semibold text-primary"><span className="flex gap-2"><Sparkles className="size-5" /> AI SKILL–TASK MATCH</span><span className="rounded-full bg-background px-3 py-1 text-foreground">● Live Match</span></div><h1 className="mt-4 text-2xl font-bold">MacBook Pro M1 (A2338)</h1><p className="mt-1 text-muted-foreground">Diagnosed: Blown capacitor & 3.3V power rail short circuit</p><div className="mt-4 flex items-center gap-3"><span className="rounded-full bg-mint px-3 py-2 font-semibold">⚙ 3 Specialists Matched</span><span className="text-sm">within 5 km</span></div></section>
    <div className="flex gap-2 overflow-x-auto">{["Top Match", "Distance < 5km", "Rating 4.8+"].map(item => <Button key={item} size="sm" variant={filter === item ? "default" : "secondary"} onClick={() => setFilter(item)}>{item === "Top Match" && <SlidersHorizontal />}{item}</Button>)}</div>
    <section className="relative rounded-lg bg-surface p-5 shadow-card"><span className="absolute right-0 top-0 rounded-bl-lg bg-mint px-4 py-2 text-xs font-semibold text-primary">⚡ 98% AI SKILL MATCH</span><div className="mt-2 flex gap-4"><img src={liamAsset.url} alt="Liam Patel" className="size-20 rounded-lg object-cover" /><div><h2 className="text-xl font-bold">Liam Patel</h2><p className="text-muted-foreground">Master Tech • EEE Alum</p><p className="mt-2 flex gap-3"><span><Star className="inline size-4 fill-current text-warning" /> 4.96</span><b>142 repairs</b><span className="text-primary">1.2 km</span></p></div></div><div className="mt-4 flex flex-wrap gap-2"><Tag>Micro-soldering Pro</Tag><Tag>Apple & ThinkPad Cert</Tag><Tag tone="cyan">Same-Day Available</Tag></div><div className="mt-5 flex items-center justify-between rounded-md bg-tint p-3"><span><small className="block font-semibold">EST. COMPONENT REPAIR</small><b className="text-2xl">$35.00</b> base quote</span><span className="rounded bg-mint px-3 py-2 text-sm text-primary">♧ Saves ~2.1kg e-waste</span></div><div className="mt-5 grid grid-cols-2 gap-2"><Button variant="secondary" className="h-11" onClick={() => act("Message thread opened")}><MessageSquare /> Message</Button><Button className="h-11" onClick={() => act("Repair request sent to Liam")}><Wrench /> Request Repair</Button></div></section>
    <SectionTitle title="Other Verified Specialists" aside="FILTERED BY PCB SKILLS" />
    <Specialist name="Elena Rostova" skill="Micro-soldering & GPU Reballing" rating="4.90" repairs="98 repairs" distance="2.4 km away" price="$40.00" match="94% Match" act={act} />
    <Specialist name="Campus Circuit Lab" skill="University Partner Hub • Room EE-204" rating="4.82" repairs="Student Lab" distance="0.4 km away" price="$25.00" match="91% Match" act={act} />
    <section className="rounded-lg bg-tint p-5"><h2 className="flex items-center gap-2 text-xl font-bold"><ShieldCheck className="text-primary" /> ReCircuit Guarantee & Eco Trust</h2><Trust icon={<ShieldCheck />} title="Escrow Protection" text="Payment released only after you test and verify repair success." /><Trust icon={<ShieldCheck />} title="90-Day Component Warranty" text="Complete parts & rework coverage honored by all verified technicians." /><Trust icon={<Recycle />} title="Zero E-Waste Diverted Stream" text="Faulty capacitors & chips are channeled into partner recycling streams." /></section>
  </div>;
}

function Impact({ act }: { act: (m: string) => void }) {
  return <div className="space-y-5">
    <section className="rounded-lg bg-hero p-5 text-hero-foreground shadow-card"><div className="flex justify-between text-xs"><span className="rounded-full bg-mint px-3 py-1 text-primary">♧ Verified Circular Contributor</span><span>⚙ Tier 2 EcoHero</span></div><h1 className="mt-4 text-2xl font-bold leading-tight">Your Sustainable Circular Impact</h1><p className="text-sm text-hero-muted">Keeping electronics alive and critical minerals out of toxic landfills.</p><div className="mt-4 grid grid-cols-2 gap-2"><HeroMetric icon={<Wrench />} value="4" label="Devices Repaired" note="+2 this mo" /><HeroMetric icon={<PackageCheck />} value="18.4 kg" label="E-Waste Diverted" note="Top 8%" /><HeroMetric icon={<Leaf />} value="142 kg" label="CO₂ Footprint Saved" note="-72% avg" /><HeroMetric icon={<Cpu />} value="480" label="Eco-Tokens Balance" note="Ready" /></div></section>
    <SectionTitle icon={<Activity />} title="Active Lifecycle Orders" aside="2 Ongoing" />
    <section className="rounded-lg bg-surface p-4 shadow-card"><div className="flex gap-3"><span className="grid size-10 place-items-center rounded-md bg-tint"><Headphones /></span><div className="flex-1"><div className="flex justify-between"><Tag>Active Repair</Tag><small className="text-primary">ETA 4:30 PM</small></div><h3 className="mt-1 text-lg">Sony WH-1000XM4</h3><p className="text-xs text-muted-foreground">Jack Soldering & Audio Diagnostic</p></div></div><div className="mt-4 flex justify-between text-[10px]"><span className="text-primary">Received</span><span className="text-primary">Diagnosed</span><b>Soldering</b><span className="text-muted-foreground">Testing</span><span className="text-muted-foreground">Ready</span></div><div className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted"><div className="h-full w-3/5 bg-primary" /></div><div className="mt-3 flex items-center justify-between"><span className="flex items-center gap-2 text-xs"><img src={liamAsset.url} alt="Liam" className="size-7 rounded-full object-cover" /> Tech: Liam P.<br />Micro-soldering Lead</span><Button size="sm" variant="secondary" onClick={() => act("Message sent to Liam")}><MessageSquare /> Message</Button></div></section>
    <section className="rounded-lg bg-surface p-4 shadow-card"><div className="flex gap-3"><span className="grid size-10 place-items-center rounded-md bg-cyan text-primary"><Truck /></span><div><Tag tone="lilac">Scheduled Pickup</Tag><h3 className="mt-1 text-lg">2 Laptops & 5 Li-ion Packs</h3><p className="text-xs text-muted-foreground">Tomorrow, 10:00 AM • EcoVan #12</p></div></div><div className="mt-3 flex items-center justify-between rounded-md bg-tint p-3 text-sm"><span><QrCode className="mr-2 inline size-4" /> Drop-off Code: <b>REC-9081</b></span><Button size="sm" onClick={() => act("Pickup code displayed")}>View Code</Button></div></section>
    <div className="grid grid-cols-2 gap-2"><Button className="h-24 flex-col items-start px-4" onClick={() => act("Pickup scheduler opened")}><Truck /><span className="text-base">Schedule Pickup</span><small>Home or campus courier</small></Button><Button variant="secondary" className="h-24 flex-col items-start bg-tint px-4" onClick={() => act("Nearest bin located")}><MapPin /><span className="text-base">Nearest Drop Bin</span><small>3 smart bins within 1.2 mi</small></Button></div>
    <section className="rounded-lg bg-surface p-4 shadow-card"><div className="flex justify-between"><div><h3 className="text-lg">Hub Spotlight: Engineering Hall</h3><p className="text-xs text-muted-foreground">Smart Bin #4B • 82% Capacity Remaining</p></div><Tag>Open 24/7</Tag></div><div className="relative mt-3 h-40 overflow-hidden rounded-md bg-map"><div className="absolute inset-0 opacity-40 map-grid" /><MapPin className="absolute left-2/3 top-1/3 size-8 text-primary" /><span className="absolute bottom-3 left-3 rounded bg-background px-2 py-1 text-xs">((•)) Self-sorting sensor active</span></div></section>
    <section className="rounded-lg bg-surface p-4 shadow-card"><div className="flex justify-between"><h2 className="flex gap-2 text-lg"><PackageCheck className="text-primary" /> Circular Rewards</h2><span className="text-xs text-primary">480 pts available</span></div><Reward icon={<QrCode />} title="$15 Off Repair Voucher" text="Unlock at 500 tokens (Need 20 more)" action="96%" onClick={() => act("20 more tokens needed")} /><Reward icon={<Wrench />} title="Free Pro ESD Wristband" text="Redeem with 300 Eco-Tokens" action="Claim" onClick={() => act("Wristband reward claimed")} /></section>
    <section className="rounded-lg bg-surface p-4 shadow-card"><div className="flex justify-between"><h2 className="flex gap-2 text-lg"><GraduationCap className="text-primary" /> Campus Eco-Challenge</h2><small>June 2024</small></div><div className="mt-3 rounded-md bg-mint p-3"><b>🏅 Electrical Engineering #1</b><p className="text-xs text-muted-foreground">Leading all campus departments with 312 kg recovered components this term!</p></div>{[["1", "EE & Circuit Labs", "312.4 kg"], ["2", "Computer Science Union", "245.1 kg"], ["3", "Robotics Club", "189.0 kg"]].map(row => <div key={row[0]} className="mt-3 grid grid-cols-[20px_1fr_auto] text-xs"><b className="text-primary">{row[0]}</b><span>{row[1]}</span><b>{row[2]}</b></div>)}</section>
  </div>;
}

function SectionTitle({ icon, title, aside }: { icon?: ReactNode; title: string; aside?: string }) { return <div className="flex items-center justify-between gap-2"><h2 className="flex min-w-0 items-center gap-2 text-lg font-semibold">{icon && <span className="text-primary [&>svg]:size-5">{icon}</span>}{title}</h2>{aside && <span className="whitespace-nowrap rounded-full bg-tint px-2 py-1 text-[10px] font-semibold text-primary">{aside}</span>}</div>; }
function ActionCard({ icon, tone, tag, title, text, onClick }: { icon: ReactNode; tone: string; tag: string; title: string; text: string; onClick: () => void }) { return <button type="button" onClick={onClick} className="min-h-40 rounded-lg bg-surface p-4 text-left shadow-card transition-transform active:scale-[.98]"><div className="flex justify-between"><span className={`grid size-11 place-items-center rounded-md bg-${tone} text-primary [&>svg]:size-6`}>{icon}</span><span className="self-center rounded bg-tint px-2 py-1 text-[10px] font-semibold text-primary">{tag}</span></div><h3 className="mt-3 text-lg font-semibold leading-5">{title}</h3><p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{text}</p></button>; }
function Metric({ icon, value, label }: { icon: ReactNode; value: string; label: string }) { return <div className="rounded-lg bg-surface p-3 text-center shadow-card"><span className="mx-auto grid size-8 place-items-center rounded-full bg-mint text-primary [&>svg]:size-4">{icon}</span><b className="mt-2 block text-lg">{value}</b><small>{label}</small></div>; }
function TechMini({ name, skill, rate }: { name: string; skill: string; rate: string }) { return <div className="min-w-60 rounded-lg bg-surface p-4 shadow-card"><div className="flex gap-3"><img src={liamAsset.url} alt={name} className="size-12 rounded-full object-cover" /><div><b>{name}</b><p className="text-xs text-muted-foreground"><MapPin className="inline size-3" /> 0.8 km • Eng. Quad Hub</p></div></div><div className="mt-3 flex gap-1"><Tag>{skill}</Tag><Tag tone="lilac">Verified</Tag></div><p className="mt-10 text-xs">Rate<br /><span className="text-lg">{rate}</span></p></div>; }
function Pill({ icon, text, active }: { icon: ReactNode; text: string; active?: boolean }) { return <span className={`flex shrink-0 items-center gap-2 rounded-md px-4 py-3 text-sm font-medium [&>svg]:size-4 ${active ? "bg-background shadow-sm" : ""}`}>{icon}{text}</span>; }
function InfoBox({ icon, label, value, sub }: { icon: ReactNode; label: string; value: string; sub: string }) { return <div className="rounded-lg bg-tint p-3"><b className="flex gap-2 text-xs text-primary [&>svg]:size-4">{icon}{label}</b><p className="mt-4 text-2xl font-bold text-primary">{value}</p><small>{sub}</small></div>; }
function Step({ n, title, text }: { n: string; title: string; text: string }) { return <div className="mt-3 flex gap-3 rounded-lg bg-tint p-3"><span className="grid size-7 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground">{n}</span><div><h3 className="text-lg font-semibold">{title}</h3><p className="text-sm text-muted-foreground">{text}</p></div></div>; }
function Tag({ children, tone = "mint" }: { children: ReactNode; tone?: string }) { return <span className={`rounded-md bg-${tone} px-2 py-1 text-xs font-medium text-primary`}>{children}</span>; }
function Specialist({ name, skill, rating, repairs, distance, price, match, act }: { name: string; skill: string; rating: string; repairs: string; distance: string; price: string; match: string; act: (m: string) => void }) { return <section className="rounded-lg bg-surface p-5 shadow-card"><div className="flex gap-3"><img src={name.startsWith("Elena") ? liamAsset.url : motherboard} alt={name} className="size-16 rounded-lg object-cover" /><div className="flex-1"><div className="flex justify-between"><h3 className="text-lg font-semibold">{name}</h3><Tag>{match}</Tag></div><p className="text-sm text-muted-foreground">{skill}</p><p className="mt-2 flex gap-3 text-sm"><span><Star className="inline size-4 text-warning" /> {rating}</span><span>{repairs}</span><span className="text-primary">{distance}</span></p></div></div><div className="mt-4 flex items-center justify-between"><span><b className="text-2xl">{price}</b> <small>fixed rate</small></span><Button variant="secondary" onClick={() => act(`${name} profile opened`)}>View Profile <ChevronRight /></Button></div></section>; }
function Trust({ icon, title, text }: { icon: ReactNode; title: string; text: string }) { return <div className="mt-4 flex gap-3"><span className="text-primary [&>svg]:size-5">{icon}</span><div><b>{title}</b><p className="text-sm text-muted-foreground">{text}</p></div></div>; }
function HeroMetric({ icon, value, label, note }: { icon: ReactNode; value: string; label: string; note: string }) { return <div className="rounded-md bg-hero-panel p-3"><div className="flex justify-between text-xs text-hero-muted"><span className="[&>svg]:size-4">{icon}</span><span>{note}</span></div><b className="mt-2 block text-2xl">{value}</b><small className="text-hero-muted">{label}</small></div>; }
function Reward({ icon, title, text, action, onClick }: { icon: ReactNode; title: string; text: string; action: string; onClick: () => void }) { return <div className="mt-3 flex items-center gap-3 rounded-md bg-tint p-2"><span className="grid size-10 place-items-center rounded-md bg-tint-strong text-primary [&>svg]:size-5">{icon}</span><div className="flex-1"><b>{title}</b><p className="text-xs text-muted-foreground">{text}</p></div><Button size="sm" variant={action === "Claim" ? "default" : "ghost"} onClick={onClick}>{action}</Button></div>; }
