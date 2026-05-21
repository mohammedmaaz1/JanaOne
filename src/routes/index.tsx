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
];

const problems = [
  { icon: Smartphone, title: "Disconnected apps", body: "Dozens of single-purpose apps fragment everyday life." },
  { icon: Car, title: "Rising transportation costs", body: "Mobility is more expensive and less coordinated than ever." },
  { icon: Briefcase, title: "Workforce inefficiencies", body: "Workers chase jobs across platforms with idle hours in between." },
  { icon: Store, title: "Weakened local economies", body: "Local businesses struggle as commerce shifts to distant platforms." },
  { icon: Users, title: "Disconnected communities", body: "Neighbors share streets and schools, but not infrastructure." },
  { icon: AlertCircle, title: "AI replacing workers", body: "Today's AI displaces people instead of empowering them." },
];

const services = [
  { icon: Car, title: "Smart Mobility", items: ["Daily commutes", "School pickups & drop-offs", "Senior transportation", "Airport rides", "Recurring routes"] },
  { icon: Home, title: "Home Services", items: ["Cleaning & housekeeping", "Maintenance & repairs", "Lawn & seasonal care", "Recurring service plans", "Trusted local pros"] },
  { icon: ShoppingBag, title: "Food & Groceries", items: ["Restaurant deliveries", "Weekly grocery runs", "Local market pickups", "Meal-plan coordination", "Family scheduling"] },
  { icon: HeartPulse, title: "Healthcare Coordination", items: ["Appointment transportation", "Pharmacy pickups", "Caregiver coordination", "Senior wellness routines", "Recurring check-ins"] },
];

const sectors = [
  {
    key: "JMobility", icon: Car,
    overview: "Coordinated mobility for everyday life — commutes, errands, and recurring journeys orchestrated by Jana AI.",
    services: ["Rides", "Shuttles", "Deliveries", "School transport", "Senior mobility"],
    recurring: ["Daily commute programs", "School run schedules", "Recurring medical transport"],
    benefits: ["Lower per-trip cost", "Reliable arrival times", "Reduced congestion"],
    ai: "Jana AI schedules, batches, and re-routes in real time across the local fleet.",
  },
  {
    key: "JHome", icon: Home,
    overview: "One trusted home services layer — cleaning, repair, and recurring maintenance, coordinated locally.",
    services: ["Cleaning", "Handyman", "Lawn & seasonal", "Inspections", "Move-in / move-out"],
    recurring: ["Weekly cleaning", "Monthly maintenance", "Seasonal service plans"],
    benefits: ["Vetted local pros", "Predictable scheduling", "Single point of accountability"],
    ai: "AI matches the right pro, schedule, and route — and learns your home over time.",
  },
  {
    key: "JHealth", icon: HeartPulse,
    overview: "Healthcare coordination that surrounds the visit — transport, pickups, caregiving, and follow-up.",
    services: ["Appointment rides", "Pharmacy pickup", "Caregiver coordination", "Wellness check-ins"],
    recurring: ["Weekly dialysis transport", "Monthly prescription cycles", "Recurring senior check-ins"],
    benefits: ["Fewer missed appointments", "Caregiver relief", "Continuity of care"],
    ai: "Jana AI ties together providers, transport, and family schedules into one coordinated plan.",
  },
  {
    key: "JWork", icon: Briefcase,
    overview: "Coordinated work for drivers, service pros, and support staff — earnings without idle hours.",
    services: ["Driver coordination", "Service-pro dispatching", "Support roles at JanaOne Centers"],
    recurring: ["Recurring shift programs", "Repeat-client routes", "Workforce staging"],
    benefits: ["Higher utilization", "Predictable income", "Local opportunity access"],
    ai: "AI sequences jobs across the day so workers earn more with less idle time.",
  },
  {
    key: "JCommerce", icon: Store,
    overview: "Local businesses participate in the ecosystem instead of competing with distant platforms.",
    services: ["Local pickups", "Same-day delivery", "Community storefronts", "Merchant onboarding"],
    recurring: ["Standing weekly orders", "Subscription deliveries", "Neighborhood service routes"],
    benefits: ["More local spend", "Lower last-mile cost", "Direct community reach"],
    ai: "AI orchestrates orders, delivery, and recurring demand for local merchants.",
  },
  {
    key: "JGov", icon: Building2,
    overview: "Civic coordination layer for cities — transportation access, workforce mobility, and service equity.",
    services: ["Transit coordination", "Public service access", "Community programs"],
    recurring: ["Recurring civic transport", "Coordinated service days", "Equity programs"],
    benefits: ["Reduced congestion", "Better service access", "Autonomous-mobility readiness"],
    ai: "AI gives city operators visibility into mobility and service patterns at a community scale.",
  },
];

const steps = [
  { n: "01", title: "Share a Need", body: "By voice, text, the app, the website, or in person at a JanaOne Center." },
  { n: "02", title: "Jana AI Understands", body: "Intent, schedule, household context and recurring patterns are interpreted in your language." },
  { n: "03", title: "Services Are Coordinated", body: "Mobility, home, healthcare, deliveries and local pros are sequenced into one plan." },
  { n: "04", title: "Outcome Is Delivered", body: "Not just a task completed — a real-life outcome handled end to end." },
];

const centerFeatures = [
  "Customer support, in person",
  "Workforce staging & dispatch",
  "Charging coordination",
  "Comfortable waiting areas",
  "Local business integration",
  "Operational coordination hub",
];

const centerRoles = [
  { icon: Car, title: "Mobility Hub", body: "Pickup, drop-off, and coordinated rides for the community." },
  { icon: Users, title: "Workforce Center", body: "Staging, training, and support for drivers and service pros." },
  { icon: Workflow, title: "Service Operations", body: "Local nerve center for the JanaOne service ecosystem." },
  { icon: Zap, title: "Autonomous-Ready", body: "Infrastructure prepared for autonomous mobility at the community level." },
];

function HomePage() {
  return (
    <PageShell>
      {/* HERO */}
      <section className="relative overflow-hidden bg-hero">
        <div className="absolute inset-0 grid-bg opacity-60" />
        <div className="container-x relative grid gap-12 py-20 md:py-28 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-ink-soft backdrop-blur">
              <Sparkles className="h-3.5 w-3.5 text-accent" />
              The Community AI Platform
            </span>
            <h1 className="mt-6 font-display text-5xl font-semibold leading-[1.02] tracking-tight text-ink md:text-7xl">
              Everyday Life.<br />
              <span className="text-gradient">Seamlessly Connected.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft md:text-xl">
              JanaOne transforms disconnected city services into one intelligent community ecosystem —
              transportation, home services, healthcare coordination, deliveries, workforce support, and local commerce.
            </p>
            <p className="mt-3 max-w-2xl text-sm text-ink-soft">
              Powered by <span className="font-semibold text-ink">Jana AI</span> and coordinated through local <span className="font-semibold text-ink">JanaOne Centers</span>.
            </p>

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
          <div className="container-x grid gap-4 py-4 text-center md:grid-cols-4 md:gap-8">
            {taglines.map((t) => (
              <p key={t} className="text-xs font-semibold uppercase tracking-wider text-ink-soft md:text-sm">{t}</p>
            ))}
          </div>
        </div>
      </section>

      {/* PROBLEM */}
      <section className="bg-background py-24">
        <div className="container-x">
          <SectionHeader
            eyebrow="The Problem"
            title="Modern life is fragmented."
            description="Communities run on dozens of apps, services and providers that don't talk to each other. The result: more cost, more friction, and weaker local economies."
          />
          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {problems.map((p) => (
              <div key={p.title} className="group rounded-2xl border border-border bg-card p-7 shadow-soft transition-all hover:-translate-y-1 hover:shadow-elevated">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-surface-2 text-ink transition-colors group-hover:bg-ink group-hover:text-background">
                  <p.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-ink">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{p.body}</p>
              </div>
            ))}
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
            <p className="mt-5 text-lg text-primary-foreground/80">
              We don't just coordinate services. We coordinate <span className="text-accent">outcomes</span>.
            </p>
          </div>

          <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Users, label: "People" },
              { icon: Car, label: "Mobility" },
              { icon: Briefcase, label: "Workforce" },
              { icon: Store, label: "Local Businesses" },
              { icon: Home, label: "Service Professionals" },
              { icon: Workflow, label: "Recurring Programs" },
              { icon: Network, label: "AI Coordination" },
              { icon: Building2, label: "Physical Infrastructure" },
            ].map((n) => (
              <div key={n.label} className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur transition-colors hover:bg-white/10">
                <n.icon className="h-5 w-5 text-accent" />
                <p className="mt-4 text-sm font-semibold text-primary-foreground">{n.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-surface py-24">
        <div className="container-x">
          <SectionHeader
            eyebrow="How It Works"
            title="A simple flow, intelligently coordinated."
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

      {/* EVERYDAY SERVICES */}
      <section className="bg-background py-24">
        <div className="container-x">
          <SectionHeader
            eyebrow="Everyday Services"
            title="The everyday, made effortless."
            description="The recurring services your household relies on — coordinated across one intelligent network."
          />
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {services.map((s) => (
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
        </div>
      </section>

      {/* ECOSYSTEM */}
      <section className="bg-surface py-24">
        <div className="container-x">
          <SectionHeader
            eyebrow="Ecosystem"
            title="The JanaOne ecosystem."
            description="Each sector is built on the same coordination fabric — connected, intelligent, and local."
          />
          <div className="mt-14 grid gap-6 lg:grid-cols-2">
            {sectors.map((s) => (
              <div key={s.key} className="rounded-3xl border border-border bg-card p-8 shadow-soft transition-shadow hover:shadow-elevated">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-ink text-background">
                      <s.icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-display text-2xl font-semibold tracking-tight text-ink">{s.key}</h3>
                  </div>
                </div>
                <p className="mt-5 text-sm leading-relaxed text-ink-soft">{s.overview}</p>

                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  <Block label="Services" items={s.services} />
                  <Block label="Recurring Programs" items={s.recurring} />
                  <Block label="Benefits" items={s.benefits} />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-ink-soft">AI Coordination</p>
                    <p className="mt-2 text-sm leading-relaxed text-ink">{s.ai}</p>
                  </div>
                </div>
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
              <p className="mt-6 text-lg leading-relaxed text-ink-soft">
                A physical hub at the heart of each community — where mobility, workforce, service operations,
                and local commerce coordinate in the real world.
              </p>
              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {centerFeatures.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-ink">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-7">
              <div className="grid gap-5 sm:grid-cols-2">
                {centerRoles.map((c) => (
                  <div key={c.title} className="rounded-2xl border border-border bg-card p-6 shadow-soft">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-surface-2">
                      <c.icon className="h-5 w-5 text-ink" />
                    </div>
                    <h3 className="mt-4 text-base font-semibold text-ink">{c.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-soft">{c.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WORKFORCE */}
      <section className="bg-surface py-24">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <div>
            <span className="inline-flex rounded-full border border-border bg-card px-3 py-1 text-xs font-semibold uppercase tracking-wider text-ink-soft">Workforce</span>
            <h2 className="mt-4 font-display text-4xl font-semibold leading-tight text-ink md:text-5xl">
              AI Should Empower Workers — Not Replace Them.
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-ink-soft">
              JanaOne is built so that automation lifts the people doing the work — drivers, service pros,
              caregivers, and local support staff.
            </p>
            <ul className="mt-8 space-y-3">
              {[
                "Reduced inefficiencies across the workday",
                "Improved earnings through coordinated demand",
                "Coordinated opportunities, not chased gigs",
                "Ecosystem participation, not platform extraction",
                "Recurring programs with predictable income",
                "Local economic coordination at the community level",
              ].map((i) => (
                <li key={i} className="flex items-start gap-3 text-ink">
                  <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-accent" />
                  <span className="text-sm leading-relaxed">{i}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl border border-border bg-card p-8 shadow-elevated">
            <h3 className="font-display text-2xl font-semibold tracking-tight text-ink">The Two-Income Model</h3>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">
              Workers earn from operating roles in the JanaOne ecosystem — and from being stakeholders in the
              community infrastructure they help build.
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl bg-surface-2 p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-ink-soft">Income 1</p>
                <p className="mt-2 text-base font-semibold text-ink">Operating Earnings</p>
                <p className="mt-1 text-sm text-ink-soft">From coordinated rides, services, and roles.</p>
              </div>
              <div className="rounded-2xl bg-ink p-5 text-background">
                <p className="text-xs font-semibold uppercase tracking-wider text-background/70">Income 2</p>
                <p className="mt-2 text-base font-semibold">Stakeholder Participation</p>
                <p className="mt-1 text-sm text-background/80">From the community infrastructure they support.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CITIES */}
      <section className="bg-background py-24">
        <div className="container-x">
          <SectionHeader
            eyebrow="Cities & Communities"
            title="Smarter cities through better coordination."
            description="JanaOne gives cities a coordination layer for mobility, services, and workforce — without rebuilding the city."
          />
          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {[
              "Congestion reduction",
              "Workforce mobility",
              "Stronger local economies",
              "Transportation access",
              "Coordinated services",
              "Autonomous mobility readiness",
            ].map((c) => (
              <div key={c} className="rounded-2xl border border-border bg-card p-6 shadow-soft">
                <p className="text-base font-semibold text-ink">{c}</p>
              </div>
            ))}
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
            <p className="mt-6 text-lg text-primary-foreground/80">
              AI strengthens communities. Workers benefit from automation. Cities become connected ecosystems.
              Services become intelligently coordinated. Communities become more self-sustaining.
              Everyday life becomes simpler.
            </p>
            <div id="early-access" className="mt-10 flex flex-wrap justify-center gap-3">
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
      </section>
    </PageShell>
  );
}

function Block({ label, items }: { label: string; items: string[] }) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-wider text-ink-soft">{label}</p>
      <ul className="mt-2 space-y-1.5">
        {items.map((i) => (
          <li key={i} className="flex items-start gap-2 text-sm text-ink">
            <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
            {i}
          </li>
        ))}
      </ul>
    </div>
  );
}
