import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight, Car, Home, HeartPulse, ShoppingBag, Briefcase, Store,
  Mic, MessageSquare, Smartphone, Globe, MapPin, Workflow, Building2,
  Users, Zap, Network, Sparkles, CheckCircle2, AlertCircle,
} from "lucide-react";
import { PageShell, SectionHeader } from "@/components/page-shell";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "JanaOne — Connected Communities. AI-Powered Everyday Life." },
      { name: "description", content: "JanaOne transforms disconnected city services into one intelligent community ecosystem. Powered by Jana AI and coordinated through local JanaOne Centers." },
      { property: "og:title", content: "JanaOne — The Community AI Platform for Everyday Life" },
      { property: "og:description", content: "One platform coordinating mobility, home, healthcare, workforce, deliveries and local commerce for connected communities." },
    ],
  }),
  component: HomePage,
});

const taglines = [
  "AI When You Want It. Human Support When You Need It.",
  "From Services to Outcomes.",
  "Work Less. Earn More. Live Better.",
  "Building Community Infrastructure for the AI Era.",
  "Connected Communities. Intelligent Everyday Life.",
];

const problems = [
  { text: "One app for rides." },
  { text: "Another for groceries." },
  { text: "Another for repairs." },
  { text: "Another for healthcare." },
  { text: "Another for deliveries." },
];

const problemMeanwhiles = [
  { text: "transportation costs keep rising" },
  { text: "workers waste hours crossing cities" },
  { text: "services remain fragmented" },
  { text: "local economies weaken" },
  { text: "communities lose coordination" },
  { text: "AI is replacing workers instead of empowering them" },
];

const solutionConnects = [
  { icon: Users, label: "people" },
  { icon: Car, label: "mobility" },
  { icon: Briefcase, label: "workforce networks" },
  { icon: Store, label: "local businesses" },
  { icon: Home, label: "service professionals" },
  { icon: Workflow, label: "recurring service programs" },
  { icon: Network, label: "AI coordination" },
  { icon: Building2, label: "physical community infrastructure" },
];

const outcomeQuestions = [
  "Need daily transportation?",
  "Weekly groceries?",
  "Healthcare support?",
  "Recurring home maintenance?",
  "Workforce coordination?",
];

const steps = [
  {
    n: "01",
    title: "1 — Share a Need",
    body: "Use voice, text, app, website, or visit a local JanaOne Center."
  },
  {
    n: "02",
    title: "2 — Jana AI Understands",
    body: "Jana AI analyzes the request and creates an intelligent workflow."
  },
  {
    n: "03",
    title: "3 — Services Are Coordinated",
    body: "Transportation, professionals, providers, schedules, and support systems work together seamlessly."
  },
  {
    n: "04",
    title: "4 — The Outcome Is Delivered",
    body: "Services, updates, follow-ups, and recurring needs are managed continuously."
  }
];

const everydayServices = [
  {
    icon: Car,
    title: "Smart Mobility",
    items: [
      "daily commuting",
      "school transportation",
      "airport rides",
      "carpool & vanpool",
      "first-mile & last-mile coordination"
    ]
  },
  {
    icon: Home,
    title: "Home Services",
    items: [
      "housekeeping",
      "appliance servicing",
      "recurring maintenance",
      "handyman support",
      "elder assistance"
    ]
  },
  {
    icon: ShoppingBag,
    title: "Food & Groceries",
    items: [
      "weekly groceries",
      "recurring essentials",
      "local deliveries",
      "community purchasing programs"
    ]
  },
  {
    icon: HeartPulse,
    title: "Healthcare Coordination",
    items: [
      "recurring appointments",
      "transportation coordination",
      "wellness follow-ups",
      "pharmacy assistance",
      "senior support"
    ]
  }
];

const ecosystemSectors = [
  {
    key: "JMobility",
    icon: Car,
    desc: "Shared transportation, commuter mobility, carpooling, event transportation, public transport integration, and autonomous mobility readiness."
  },
  {
    key: "JHome",
    icon: Home,
    desc: "Cleaning, repairs, maintenance, deliveries, laundry, and trusted local professionals."
  },
  {
    key: "JHealth",
    icon: HeartPulse,
    desc: "Appointments, diagnostics, pharmacy coordination, transportation, wellness management, and senior assistance."
  },
  {
    key: "JWork",
    icon: Briefcase,
    desc: "Workforce coordination, employer transportation programs, staffing support, and local economic participation."
  },
  {
    key: "JCommerce",
    icon: Store,
    desc: "Local business marketplace, recurring purchases, deliveries, and community-based commerce."
  },
  {
    key: "JGov",
    icon: Building2,
    desc: "Citizen support services, local assistance programs, and coordinated public access services."
  }
];

const centerFunctions = [
  "mobility hub",
  "workforce coordination center",
  "service operations hub",
  "pickup & drop-off location",
  "driver & workforce support center",
  "autonomous mobility readiness center"
];

const centerFeatures = [
  "customer support",
  "workforce staging",
  "charging coordination",
  "refreshment & waiting areas",
  "local business integration",
  "operational coordination",
  "community support services"
];

const memberBenefits = [
  "coordinated everyday services",
  "lower transportation costs",
  "recurring service programs",
  "trusted professionals",
  "AI-powered assistance",
  "human support when needed",
  "community-based pricing",
  "faster coordination",
  "connected local services"
];

const workforceEmpowerments = [
  "reduce inefficiencies",
  "improve earnings",
  "access coordinated work opportunities",
  "lower operational costs",
  "participate in ecosystem growth",
  "benefit from AI-driven coordination"
];

const secondIncomeOptions = [
  "AI efficiency gains",
  "ecosystem participation",
  "infrastructure operations",
  "recurring service programs",
  "community purchasing systems",
  "local economic coordination"
];

const cityBenefits = [
  "reduce congestion",
  "improve workforce mobility",
  "strengthen local economies",
  "improve transportation access",
  "coordinate local services",
  "support workforce participation",
  "prepare for autonomous mobility"
];

const platformPowers = [
  "mobility coordination",
  "workforce operations",
  "intelligent scheduling",
  "dispatch systems",
  "route optimization",
  "recurring workflows",
  "real-time orchestration",
  "community operations"
];

const platformFeatures = [
  "voice & text interaction",
  "multilingual support",
  "workflow orchestration",
  "intelligent scheduling",
  "AI-powered coordination",
  "real-time operational management",
  "integrated community services"
];

const franchiseIncludes = [
  "AI platform access",
  "operations framework",
  "branding support",
  "onboarding systems",
  "workforce coordination tools",
  "training & operational guidance",
  "ecosystem development support"
];

const idealPartners = [
  "entrepreneur networks",
  "transportation operators",
  "cooperatives",
  "workforce organizations",
  "local business groups",
  "community leaders",
  "mobility providers"
];

function HomePage() {
  return (
    <PageShell>
      {/* HERO */}
      <section className="relative overflow-hidden bg-hero pb-20 md:pb-24">
        <div className="absolute inset-0 grid-bg opacity-60" />
        <div className="container-x relative grid gap-12 py-20 md:py-28 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-ink-soft backdrop-blur">
              <Sparkles className="h-3.5 w-3.5 text-accent" />
              The Community AI Platform for Everyday Life
            </span>
            <h1 className="mt-6 font-display text-5xl font-semibold leading-[1.02] tracking-tight text-ink md:text-7xl">
              Everyday Life.<br />
              <span className="text-gradient">Seamlessly Connected.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink md:text-xl">
              JanaOne transforms disconnected city services into one intelligent community ecosystem.
            </p>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-soft">
              Transportation. Home services. Healthcare coordination. Deliveries. Workforce support. Local commerce.
            </p>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink-soft">
              Powered by <span className="font-semibold text-ink">Jana AI</span>, coordinated through local <span className="font-semibold text-ink">JanaOne Centers</span>, and designed to simplify everyday life for people, workers, businesses, and communities.
            </p>
            <div className="mt-6 border-l-2 border-accent pl-4">
              <p className="max-w-2xl text-sm italic leading-relaxed text-ink-soft">
                One platform connecting mobility, services, workforce networks, local businesses, and AI-driven coordination — so communities work better together.
              </p>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-3">
              <Link to="/" hash="join" className="group inline-flex items-center gap-2 rounded-xl bg-ink px-6 py-3.5 text-sm font-semibold text-background shadow-elevated transition-transform hover:-translate-y-0.5">
                Join Your Local JanaOne Community
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link to="/" hash="early-access" className="rounded-xl border border-border bg-card px-6 py-3.5 text-sm font-semibold text-ink hover:bg-surface-2">
                Request Early Access
              </Link>
            </div>
            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink-soft">
              <Link to="/partners" className="hover:text-ink">→ Become a Service Partner</Link>
              <Link to="/franchise" className="hover:text-ink">→ Launch a JanaOne Franchise</Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="glass relative rounded-3xl p-6 shadow-elevated">
              <div className="flex items-center justify-between border-b border-border pb-4">
                <div className="flex items-center gap-2">
                  <div className="h-2.5 w-2.5 rounded-full bg-accent" />
                  <span className="text-xs font-semibold uppercase tracking-wider text-ink-soft">Jana AI · Live</span>
                </div>
                <span className="text-xs text-ink-soft">Local Center #042</span>
              </div>
              <ul className="mt-5 space-y-4">
                {[
                  { t: "08:10", a: "School run + grocery pickup", s: "Coordinated" },
                  { t: "10:30", a: "Mom's clinic appointment + pharmacy", s: "On route" },
                  { t: "14:00", a: "Recurring home cleaning", s: "Pro assigned" },
                  { t: "18:45", a: "Dinner delivery from local market", s: "Scheduled" },
                ].map((r) => (
                  <li key={r.t} className="flex items-center justify-between gap-3 rounded-xl bg-surface-2 px-4 py-3">
                    <div className="flex items-center gap-3">
                      <span className="font-display text-sm font-semibold text-ink">{r.t}</span>
                      <span className="text-sm text-ink-soft">{r.a}</span>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-ink">
                      <CheckCircle2 className="h-3.5 w-3.5 text-accent" />{r.s}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="mt-5 rounded-xl bg-dark-gradient p-4 text-xs text-primary-foreground/90">
                Voice · Text · App · Website · JanaOne Center
              </div>
            </div>
          </div>
        </div>

        {/* taglines ticker */}
        <div className="border-y border-border bg-card/60 backdrop-blur">
          <div className="container-x grid gap-4 py-4 text-center md:grid-cols-5 md:gap-6">
            {taglines.map((t) => (
              <p key={t} className="flex items-center justify-center text-xs font-semibold uppercase tracking-wider text-ink-soft md:text-xs">{t}</p>
            ))}
          </div>
        </div>
      </section>

      {/* PROBLEM */}
      <section className="bg-background py-24 border-t border-border/40">
        <div className="container-x">
          <SectionHeader
            eyebrow="The Problem"
            title="Modern Life Was Never Designed to Work Together"
            description="Today, everyday life is managed through disconnected systems."
          />
          <div className="mt-14 grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-4">
              <div className="rounded-2xl border border-border/80 bg-card p-6 shadow-soft">
                <span className="text-xs font-bold uppercase tracking-wider text-accent">Siloed Services</span>
                <ul className="mt-4 space-y-3">
                  {problems.map((p, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-sm text-ink font-medium">
                      <AlertCircle className="h-4 w-4 shrink-0 text-accent/80" />
                      {p.text}
                    </li>
                  ))}
                </ul>
                <p className="mt-6 border-t border-border/60 pt-4 text-sm font-semibold text-ink-soft italic">
                  But real life doesn’t happen in silos.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <div className="rounded-2xl border border-border/80 bg-card p-6 shadow-soft">
                <span className="text-xs font-bold uppercase tracking-wider text-ink-soft">Meanwhile:</span>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {problemMeanwhiles.map((m, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-ink-soft">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      <span>{m.text}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl bg-dark-gradient p-6 text-primary-foreground shadow-elevated">
                <span className="text-xs font-bold uppercase tracking-wider text-accent">The result:</span>
                <p className="mt-2 text-lg font-semibold">
                  More complexity. More stress. Less community.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SOLUTION */}
      <section className="relative overflow-hidden bg-dark-gradient py-24 text-primary-foreground">
        <div className="absolute inset-0 grid-bg opacity-20" />
        <div className="container-x relative">
          <div className="max-w-3xl">
            <span className="inline-flex rounded-full border border-white/20 bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary-foreground/80">
              The Solution
            </span>
            <h2 className="mt-4 font-display text-4xl font-semibold leading-tight text-primary-foreground md:text-5xl">
              One Platform. One Community Ecosystem.
            </h2>
            <p className="mt-3 text-base text-primary-foreground/75">
              JanaOne brings together:
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {solutionConnects.map((n) => (
              <div key={n.label} className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur transition-colors hover:bg-white/10">
                <n.icon className="h-5 w-5 text-accent" />
                <p className="mt-4 text-sm font-semibold text-primary-foreground">{n.label}</p>
              </div>
            ))}
          </div>

          <p className="mt-8 text-base text-primary-foreground/75 max-w-3xl">
            into one intelligent operating ecosystem for everyday life.
          </p>

          <div className="mt-16 border-t border-white/10 pt-16 grid gap-8 lg:grid-cols-2">
            <div>
              <h3 className="text-2xl font-semibold font-display text-primary-foreground">
                We Don’t Just Coordinate Services.<br />
                <span className="text-accent">We Coordinate Outcomes.</span>
              </h3>
              <p className="mt-4 text-sm text-primary-foreground/75 leading-relaxed">
                Simply share your need. Jana AI organizes the rest.
              </p>
            </div>
            <div className="glass rounded-3xl p-6 border border-white/10">
              <span className="text-xs font-bold uppercase tracking-wider text-accent">Life Scenarios Coordinated</span>
              <ul className="mt-4 space-y-2">
                {outcomeQuestions.map((q) => (
                  <li key={q} className="flex items-center gap-3 text-sm text-primary-foreground/90 font-medium">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-accent" />
                    {q}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-surface py-24 border-b border-border/40">
        <div className="container-x">
          <SectionHeader
            eyebrow="How It Works"
            title="Every Need Becomes a Case. Every Case Becomes an Outcome."
            description="From a single request to a fully delivered outcome — across voice, text, app, web, or a JanaOne Center."
          />
          <div className="mt-14 grid gap-4 lg:grid-cols-4">
            {steps.map((s, i) => (
              <div key={s.n} className="relative rounded-2xl border border-border bg-card p-7 shadow-soft">
                <span className="font-display text-sm font-semibold text-accent">{s.n}</span>
                <h3 className="mt-3 text-lg font-semibold text-ink">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{s.body}</p>
                {i < steps.length - 1 && (
                  <ArrowRight className="absolute -right-3 top-1/2 hidden h-5 w-5 -translate-y-1/2 text-ink-soft lg:block" />
                )}
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-4 rounded-2xl border border-border bg-card p-5 text-sm text-ink-soft shadow-soft">
            <span className="font-semibold text-ink">Channels:</span>
            <span className="inline-flex items-center gap-2"><Mic className="h-4 w-4 text-accent" />Voice</span>
            <span className="inline-flex items-center gap-2"><MessageSquare className="h-4 w-4 text-accent" />Text</span>
            <span className="inline-flex items-center gap-2"><Smartphone className="h-4 w-4 text-accent" />App</span>
            <span className="inline-flex items-center gap-2"><Globe className="h-4 w-4 text-accent" />Website</span>
            <span className="inline-flex items-center gap-2"><MapPin className="h-4 w-4 text-accent" />JanaOne Center</span>
          </div>
        </div>
      </section>

      {/* EVERYDAY LIFE SERVICES */}
      <section className="bg-background py-24">
        <div className="container-x">
          <SectionHeader
            eyebrow="Everyday Life. Organized Seamlessly."
            title="Intelligent Recurring Services"
            description="JanaOne transforms repeated daily activities into intelligently coordinated community programs."
          />
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {everydayServices.map((s) => (
              <div key={s.title} className="group rounded-3xl border border-border bg-card p-8 shadow-soft transition-all hover:shadow-elevated">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent-gradient text-primary-foreground shadow-glow">
                    <s.icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-xl font-semibold text-ink">{s.title}</h3>
                </div>
                <ul className="mt-6 space-y-2.5">
                  {s.items.map((i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-ink-soft">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                      <span>{i}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-12 rounded-3xl bg-dark-gradient p-8 text-primary-foreground shadow-elevated">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {[
                "No repeated booking.",
                "No disconnected providers.",
                "No service chaos.",
                "Just reliable, AI-powered coordination for everyday life."
              ].map((text, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 text-accent shrink-0" />
                  <span className="text-sm font-semibold">{text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ECOSYSTEM */}
      <section className="bg-surface py-24 border-t border-border/40">
        <div className="container-x">
          <SectionHeader
            eyebrow="The JanaOne Ecosystem"
            title="One Platform. Many Services."
            description="Each sector is built on the same coordination fabric — connected, intelligent, and local."
          />
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {ecosystemSectors.map((s) => (
              <div key={s.key} className="rounded-3xl border border-border bg-card p-8 shadow-soft transition-all hover:shadow-elevated hover:-translate-y-1">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-ink text-background shadow-soft">
                    <s.icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-xl font-semibold tracking-tight text-ink">{s.key}</h3>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-ink-soft">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* JANAONE CENTER */}
      <section className="bg-background py-24">
        <div className="container-x">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <span className="inline-flex rounded-full border border-border bg-card px-3 py-1 text-xs font-semibold uppercase tracking-wider text-ink-soft">
                JanaOne Center
              </span>
              <h2 className="mt-4 font-display text-4xl font-semibold leading-tight text-ink md:text-5xl">
                More Than an App.<br />
                <span className="text-gradient">Real Community Infrastructure.</span>
              </h2>
              <p className="mt-6 text-sm leading-relaxed text-ink-soft">
                Every janaOne ecosystem is supported by a physical JanaOne Center serving local communities.
              </p>
              <div className="mt-8 rounded-2xl border border-border bg-card p-6 shadow-soft">
                <span className="text-xs font-bold uppercase tracking-wider text-accent">The center functions as:</span>
                <ul className="mt-4 space-y-2.5">
                  {centerFunctions.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-ink">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      <span className="font-medium">{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div className="rounded-3xl border border-border bg-card p-8 shadow-soft">
                <span className="text-xs font-bold uppercase tracking-wider text-ink-soft">Center Features</span>
                <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                  {centerFeatures.map((f) => (
                    <li key={f} className="flex items-center gap-2.5 text-sm text-ink">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-accent" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 rounded-3xl bg-dark-gradient p-8 text-primary-foreground shadow-elevated">
                <span className="text-xs font-bold uppercase tracking-wider text-accent">The Future Requires Both:</span>
                <div className="mt-4 grid gap-4 sm:grid-cols-2 font-display text-base font-semibold">
                  <div className="rounded-xl bg-white/5 p-4 border border-white/10">Digital Intelligence</div>
                  <div className="rounded-xl bg-white/5 p-4 border border-white/10">Physical Community Infrastructure</div>
                </div>
                <p className="mt-4 text-sm text-primary-foreground/80">
                  JanaOne combines both into one connected ecosystem.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOR MEMBERS */}
      <section className="bg-surface py-24 border-y border-border/40">
        <div className="container-x">
          <SectionHeader
            eyebrow="For Members"
            title="Simpler Everyday Life"
            description="JanaOne members receive a fully integrated community experience tailored for the modern era."
          />
          <div className="mt-14 rounded-3xl border border-border bg-card p-8 shadow-soft">
            <span className="text-xs font-bold uppercase tracking-wider text-accent">JanaOne members receive:</span>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {memberBenefits.map((b) => (
                <li key={b} className="flex items-center gap-3 text-sm text-ink font-medium">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-accent" />
                  {b}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* FOR THE WORKFORCE */}
      <section className="bg-background py-24">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <div>
            <span className="inline-flex rounded-full border border-border bg-card px-3 py-1 text-xs font-semibold uppercase tracking-wider text-ink-soft">For The Workforce</span>
            <h2 className="mt-4 font-display text-4xl font-semibold leading-tight text-ink md:text-5xl">
              AI Should Empower Workers — Not Replace Them.
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-ink-soft">
              JanaOne helps workers and professionals optimize their operations and participate directly in local ecosystem growth.
            </p>
            <div className="mt-8 rounded-2xl border border-border bg-card p-6 shadow-soft">
              <span className="text-xs font-bold uppercase tracking-wider text-accent">JanaOne helps workers and professionals:</span>
              <ul className="mt-4 space-y-3">
                {workforceEmpowerments.map((w) => (
                  <li key={w} className="flex items-start gap-2.5 text-sm text-ink font-medium">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    <span>{w}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="rounded-3xl border border-border bg-card p-8 shadow-elevated flex flex-col justify-between">
            <div>
              <h3 className="font-display text-2xl font-semibold tracking-tight text-ink">The Two-Income Model</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                Workers earn from operating roles in the JanaOne ecosystem — and from being stakeholders in the community infrastructure they help build.
              </p>
            </div>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl bg-surface-2 p-5 border border-border/40">
                <p className="text-xs font-semibold uppercase tracking-wider text-ink-soft">First Income</p>
                <p className="mt-2 text-base font-semibold text-ink">Direct Earnings</p>
                <p className="mt-1 text-sm text-ink-soft">Direct income from services provided.</p>
              </div>
              <div className="rounded-2xl bg-ink p-5 text-background shadow-glow">
                <p className="text-xs font-semibold uppercase tracking-wider text-background/70">Second Income</p>
                <p className="mt-2 text-base font-semibold">Additional Opportunities</p>
                <p className="mt-1 text-xs text-background/80">Additional opportunities through:</p>
                <ul className="mt-2 space-y-1 text-xs text-background/90 list-disc list-inside">
                  {secondIncomeOptions.map((o) => (
                    <li key={o}>{o}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOR CITIES & COMMUNITIES */}
      <section className="bg-surface py-24 border-t border-border/40">
        <div className="container-x">
          <SectionHeader
            eyebrow="For Cities & Communities"
            title="Smarter Cities Through Better Coordination"
            description="JanaOne helps communities improve accessibility, reduce congestion, and prepare for autonomous systems."
          />
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {cityBenefits.map((b) => (
              <div key={b} className="rounded-2xl border border-border bg-card p-6 shadow-soft">
                <p className="text-sm font-semibold text-ink">{b}</p>
              </div>
            ))}
            <div className="rounded-2xl bg-dark-gradient p-6 text-primary-foreground shadow-elevated flex items-center">
              <p className="text-sm font-semibold">
                without requiring massive new infrastructure investment.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* THE JANA AI PLATFORM */}
      <section className="bg-background py-24">
        <div className="container-x">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <span className="inline-flex rounded-full border border-border bg-card px-3 py-1 text-xs font-semibold uppercase tracking-wider text-ink-soft">
                The Jana AI Platform
              </span>
              <h2 className="mt-4 font-display text-4xl font-semibold leading-tight text-ink md:text-5xl">
                Intelligence Behind the Ecosystem
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-ink-soft">
                Jana AI powers the critical operational layers of local community networks:
              </p>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {platformPowers.map((p) => (
                  <li key={p} className="flex items-center gap-2.5 text-sm text-ink font-medium">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-accent" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-6">
              <div className="rounded-3xl border border-border bg-card p-8 shadow-soft">
                <span className="text-xs font-bold uppercase tracking-wider text-ink-soft">Platform Features</span>
                <ul className="mt-6 space-y-3.5">
                  {platformFeatures.map((f) => (
                    <li key={f} className="flex items-center gap-3 text-sm text-ink font-medium">
                      <Zap className="h-4 w-4 shrink-0 text-accent" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FRANCHISE OPPORTUNITY */}
      <section className="bg-surface py-24 border-y border-border/40">
        <div className="container-x">
          <SectionHeader
            eyebrow="Franchise Opportunity"
            title="Build the JanaOne Ecosystem in Your Community"
            description="JanaOne expands through locally operated community franchise ecosystems powered by the Jana AI Platform."
          />
          <div className="mt-14 grid gap-8 lg:grid-cols-2">
            <div className="rounded-3xl border border-border bg-card p-8 shadow-soft">
              <h3 className="font-display text-xl font-semibold text-ink">Franchise Includes</h3>
              <ul className="mt-6 space-y-3">
                {franchiseIncludes.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm text-ink font-medium">
                    <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl border border-border bg-card p-8 shadow-soft">
              <h3 className="font-display text-xl font-semibold text-ink">Ideal Partners</h3>
              <ul className="mt-6 space-y-3">
                {idealPartners.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm text-ink font-medium">
                    <Users className="h-4.5 w-4.5 shrink-0 text-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section id="join" className="relative overflow-hidden bg-dark-gradient py-28 text-primary-foreground">
        <div className="absolute inset-0 grid-bg opacity-25" />
        <div className="container-x relative">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex rounded-full border border-white/20 bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary-foreground/80">
              For the AI Era
            </span>
            <h2 className="mt-5 font-display text-4xl font-semibold leading-tight text-primary-foreground md:text-6xl">
              Building Community Infrastructure for the AI Era.
            </h2>
            <div className="mt-6 text-sm text-primary-foreground/80">
              <p className="font-semibold text-accent">JanaOne is creating a future where:</p>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2 text-left max-w-xl mx-auto">
                {[
                  "AI strengthens communities",
                  "workers benefit from automation",
                  "cities become connected ecosystems",
                  "services become intelligently coordinated",
                  "communities become more self-sustaining",
                  "everyday life becomes simpler"
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-xs">
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-accent" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-12 border-t border-white/10 pt-10">
              <p className="text-xl font-semibold text-primary-foreground tracking-wide font-display">
                Join the JanaOne Movement
              </p>
              <div id="early-access" className="mt-6 flex flex-wrap justify-center gap-3">
                <button className="rounded-xl bg-accent px-6 py-3.5 text-sm font-semibold text-accent-foreground shadow-elevated transition-transform hover:-translate-y-0.5">
                  Join JanaOne
                </button>
                <Link to="/partners" className="rounded-xl border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-semibold text-primary-foreground hover:bg-white/10">
                  Become a Service Partner
                </Link>
                <Link to="/franchise" className="rounded-xl border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-semibold text-primary-foreground hover:bg-white/10">
                  Launch a Franchise
                </Link>
                <button className="rounded-xl border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-semibold text-primary-foreground hover:bg-white/10">
                  Request Early Access
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
