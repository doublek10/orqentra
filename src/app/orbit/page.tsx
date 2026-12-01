import type { Metadata } from "next";
import Image from "next/image";
import type { LucideIcon } from "lucide-react";
import {
  Lock, EyeOff, SlidersHorizontal, DatabaseZap, ArrowDown, ArrowRight, Radar, Cpu, FileText, Brain,
  BarChart3, History, Boxes, Banknote, Users, Truck, ClipboardCheck, CheckCircle2, AlertTriangle, Siren,
  Landmark, Server, ShieldCheck, Ban,
} from "lucide-react";
import Container from "@/components/shared/Container";
import Section from "@/components/shared/Section";
import Button from "@/components/shared/Button";

export const metadata: Metadata = {
  title: "Orbit",
  description:
    "Orbit by Orqentra Technologies: your never-sleeping operational and financial watchdog. Read-only, zero raw data stored, and alerts only when something matters.",
  openGraph: { url: "/orbit" },
};

type Item = { title: string; description: string; icon: LucideIcon };

const PROBLEMS = [
  "Blind spots when you step away from daily operations",
  "Silent revenue leakages, unapproved payouts and stock discrepancies",
  "Disconnected records across HR, logistics, POS and banking systems",
  "Delayed management reports that arrive after damage is done",
  "Fear of third-party software altering or exposing sensitive company data",
  "Alert fatigue from noisy tools that flag every minor routine change",
];

const SECURITY: Item[] = [
  { title: "Strictly read-only access", icon: Lock, description: "Orbit only observes. It can never alter records, delete entries or initiate unauthorised transactions in your systems." },
  { title: "Client-controlled visibility", icon: SlidersHorizontal, description: "You decide exactly which tables, departments or data points Orbit is allowed to see." },
  { title: "Zero raw data saved", icon: EyeOff, description: "Orbit analyses your data in transit and never stores your raw financial or employee records. It converts insights into proprietary encoded reports that only Orbit can interpret." },
  { title: "Adaptive database learning", icon: DatabaseZap, description: "Whether you run modern cloud software or a custom legacy database, Orbit maps and learns where your data lives through a single access point." },
];

const TIERS = [
  { n: "1", name: "Usual operations", icon: CheckCircle2, text: "Quiet confirmation that daily cash flow, attendance and workflows are running within normal company rules.", box: "border-emerald-400/30 bg-emerald-400/5", color: "text-emerald-400", tag: "All clear" },
  { n: "2", name: "Emerging concerns", icon: AlertTriangle, text: "Patterns that are not emergencies on their own but have repeated enough times to warrant a closer look, such as recurring late-night overrides or gradual margin dips.", box: "border-amber-400/30 bg-amber-400/5", color: "text-amber-400", tag: "Take a closer look" },
  { n: "3", name: "Immediate attention", icon: Siren, text: "High-priority red flags such as unauthorised disbursements, sudden stock-to-sales mismatches or critical rule violations, requiring instant action.", box: "border-red-400/30 bg-red-400/5", color: "text-red-400", tag: "Act now" },
];

const CAPABILITIES: Item[] = [
  { title: "Adaptive Data Observer", icon: Radar, description: "Connects to any database access point, modern or legacy, to automatically learn your data structure and map operational activity." },
  { title: "Orbit Kernel", icon: Cpu, description: "The central intelligence engine that evaluates every event against your company rules, weights its severity and filters out routine noise." },
  { title: "Company Blueprints", icon: FileText, description: "Define your exact operational boundaries, approval thresholds and custom monitoring rules for hiring, logistics and cash flow." },
  { title: "Pattern Memory & AI Intelligence", icon: Brain, description: "Tracks minor irregularities over days or weeks to catch slow leakages and behavioural shifts that single-day reports miss." },
  { title: "Orbit Lens", icon: BarChart3, description: "Clean executive visibility into cross-departmental performance, cash movement and operational health." },
  { title: "Orbit Replay", icon: History, description: "A tamper-proof, step-by-step audit trail showing exactly what happened, when it happened and which rules were triggered." },
];

const SCENARIOS: Item[] = [
  { title: "Cash & POS integrity", icon: Banknote, description: "Spot when daily till or mobile money collections fail to match recorded sales or bank deposits." },
  { title: "HR & payroll oversight", icon: Users, description: "Flag overtime payouts or allowances issued to staff with no matching attendance or shift logs." },
  { title: "Logistics & inventory control", icon: Truck, description: "Alert management when goods leave the warehouse or fuel is logged without a corresponding dispatch order." },
  { title: "Decision & rule governance", icon: ClipboardCheck, description: "Catch unusual off-hours approvals, supplier price changes or bypassed sign-off limits immediately." },
];

const INDUSTRIES = [
  "Retail & multi-branch wholesale", "Logistics, fleet & transportation", "Manufacturing & warehousing",
  "Healthcare & hospitals", "Hospitality & restaurants", "Education & institutions", "Growing SMEs & enterprises",
];

function Cards({ items, cols }: { items: Item[]; cols: string }) {
  return (
    <div className={`grid gap-5 ${cols}`}>
      {items.map(({ title, description, icon: Icon }) => (
        <article key={title} className="card">
          <Icon className="mb-4 h-7 w-7 text-orbit" aria-hidden />
          <h3 className="text-lg font-semibold">{title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-400">{description}</p>
        </article>
      ))}
    </div>
  );
}

function Connector({ label }: { label: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-1 py-1 text-orbit" aria-hidden>
      <ArrowDown className="h-6 w-6" />
      <span className="text-xs font-medium uppercase tracking-widest text-slate-500">{label}</span>
    </div>
  );
}

function ArchitectureDiagram() {
  const sources = [
    { label: "Banks & mobile money", icon: Landmark },
    { label: "Accounting & payroll", icon: FileText },
    { label: "ERP, POS & logistics databases", icon: Server },
  ];
  const kernel = ["Schema learning", "Company Blueprints", "Magnitude & pattern weighting", "Encoded reporting (no raw data stored)"];
  const outputs = ["3-tier smart alerts", "Orbit Lens executive view", "Orbit Replay audit trail"];
  return (
    <div
      className="mx-auto max-w-4xl"
      role="img"
      aria-label="Diagram: your existing systems connect read-only to the Orbit Kernel, which analyses data in transit and produces three-tier smart alerts, the Orbit Lens executive view and the Orbit Replay audit trail."
    >
      <div className="card hover:border-white/10">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-500">1 · Your existing systems</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {sources.map(({ label, icon: Icon }) => (
            <div key={label} className="flex items-center gap-3 rounded-xl border border-white/10 bg-ink-700/60 p-3 text-sm">
              <Icon className="h-5 w-5 shrink-0 text-slate-400" aria-hidden />{label}
            </div>
          ))}
        </div>
      </div>

      <Connector label="Read-only connection" />

      <div className="card border-orbit/50 bg-orbit/5 hover:border-orbit/50">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-orbit">2 · Orbit Kernel · in-transit analysis</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {kernel.map((k) => (
            <div key={k} className="rounded-xl border border-orbit/30 bg-ink/60 p-3 text-sm text-white">{k}</div>
          ))}
        </div>
      </div>

      <Connector label="Insights only" />

      <div className="card hover:border-white/10">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-500">3 · Actionable oversight</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {outputs.map((o) => (
            <div key={o} className="flex items-center gap-3 rounded-xl border border-white/10 bg-ink-700/60 p-3 text-sm text-white">
              <ShieldCheck className="h-5 w-5 shrink-0 text-orbit" aria-hidden />{o}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function OrbitPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-[radial-gradient(ellipse_at_top,rgba(34,211,238,0.15),transparent_60%)] py-24">
        <Container className="grid items-center gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-orbit">An Orqentra Technologies product</p>
            <h1 className="mt-4 text-5xl font-bold sm:text-7xl">ORBIT</h1>
            <p className="mt-3 text-xl text-orbit">Your Never-Sleeping Operational &amp; Financial Watchdog</p>
            <p className="mt-6 max-w-2xl text-slate-400">
              Continuous oversight across your cash flow, hiring, logistics and daily decisions, without replacing your existing systems.
            </p>
            <p className="mt-4 max-w-2xl text-slate-400">
              Orbit connects directly to your company&rsquo;s existing databases to monitor every action, payment and operational shift in real time. Built with strict read-only permissions and zero raw data storage, Orbit learns your business patterns and alerts you only when something matters.
            </p>
            <Button href="/contact?type=demo" variant="orbit" className="mt-8">Request a Demonstration</Button>
          </div>
          <Image src="/branding/logo.png" alt="Orqentra sphere and orbit ring emblem" width={420} height={420} className="mx-auto rounded-3xl" />
        </Container>
      </section>

      {/* Overview */}
      <Section eyebrow="Overview" title="The problems Orbit solves">
        <div className="grid gap-8 md:grid-cols-2">
          <ul className="space-y-3">
            {PROBLEMS.map((p) => <li key={p} className="card !p-4 text-sm">{p}</li>)}
          </ul>
          <div className="card h-fit border-orbit/30">
            <h3 className="font-semibold text-white">What Orbit is, and is not</h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">
              Orbit is not a bank, a payment processor or an accounting software, and it never touches or holds your funds. It sits quietly on top of your existing ERP, HR, POS, payroll and banking databases as a read-only observer, protecting your business without disrupting how your team already works.
            </p>
            <div className="mt-5 grid gap-2 text-sm sm:grid-cols-2">
              <span className="flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2"><Ban className="h-4 w-4 text-slate-500" aria-hidden />Never holds your funds</span>
              <span className="flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2"><Ban className="h-4 w-4 text-slate-500" aria-hidden />Never replaces your systems</span>
            </div>
          </div>
        </div>
      </Section>

      {/* Security */}
      <Section eyebrow="Security & trust" title="Security and trust by design">
        <Cards items={SECURITY} cols="sm:grid-cols-2 lg:grid-cols-4" />
      </Section>

      {/* Alerts */}
      <Section
        eyebrow="Zero alert fatigue"
        title="How Orbit reports to you"
        description="Orbit weighs the magnitude of every event and remembers small anomalies over time, organising everything into three clear notification tiers."
      >
        <div className="grid gap-5 md:grid-cols-3">
          {TIERS.map(({ n, name, icon: Icon, text, box, color, tag }) => (
            <article key={n} className={`rounded-2xl border p-6 ${box}`}>
              <div className="flex items-center justify-between">
                <span className={`text-sm font-semibold uppercase tracking-widest ${color}`}>Tier {n}</span>
                <Icon className={`h-6 w-6 ${color}`} aria-hidden />
              </div>
              <h3 className="mt-4 text-lg font-semibold">{name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{text}</p>
              <p className={`mt-4 text-xs font-semibold uppercase tracking-widest ${color}`}>{tag}</p>
            </article>
          ))}
        </div>
        <div className="mt-6 hidden items-center justify-center gap-3 text-xs uppercase tracking-widest text-slate-500 md:flex" aria-hidden>
          <span>Routine</span><ArrowRight className="h-4 w-4" /><span>Repeated</span><ArrowRight className="h-4 w-4" /><span>Critical</span>
        </div>
      </Section>

      {/* Capabilities */}
      <Section eyebrow="Core capabilities" title="Built to watch, learn and report">
        <Cards items={CAPABILITIES} cols="sm:grid-cols-2 lg:grid-cols-3" />
        <div className="card mt-6 flex flex-col gap-4 border-orbit/30 sm:flex-row sm:items-center">
          <Boxes className="h-8 w-8 shrink-0 text-orbit" aria-hidden />
          <div>
            <h3 className="text-lg font-semibold">Modular packages</h3>
            <p className="mt-1 text-sm leading-relaxed text-slate-400">
              Pay only for what your business needs, whether you want to monitor branch POS sales, fleet logistics, payroll integrity or full company operations.
            </p>
          </div>
        </div>
      </Section>

      {/* Architecture */}
      <Section eyebrow="Architecture" title="How Orbit fits around your systems">
        <ArchitectureDiagram />
      </Section>

      {/* Scenarios */}
      <Section eyebrow="In practice" title="Example watchdog scenarios">
        <Cards items={SCENARIOS} cols="sm:grid-cols-2 lg:grid-cols-4" />
      </Section>

      {/* Industries */}
      <Section eyebrow="Who it is for" title="Target industries">
        <ul className="flex flex-wrap gap-3">
          {INDUSTRIES.map((i) => (
            <li key={i} className="rounded-full border border-orbit/30 bg-orbit/5 px-4 py-2 text-sm text-white">{i}</li>
          ))}
        </ul>
      </Section>

      {/* CTA */}
      <Section title="See Orbit in action" description="Protect your operations without changing how you work. Tailor a monitoring package to your exact business needs.">
        <Button href="/contact?type=demo" variant="orbit">Request a Demonstration</Button>
      </Section>
    </>
  );
   }
