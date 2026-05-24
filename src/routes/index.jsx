import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Car,
  Home as HomeIcon,
  HeartPulse,
  AlertTriangle,
  Radio,
  Cpu,
  Share2,
  CheckCircle,
  Briefcase,
  Users,
  Building,
  Shield,
  Clock,
  Coins,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import { PageShell } from "@/components/page-shell";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "JanaOne — Connected Communities. AI-Powered Everyday Life." },
      {
        name: "description",
        content: "JanaOne combines AI orchestration, local community infrastructure, and trusted human support to organize everyday life.",
      },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <PageShell>
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-hero pt-24 pb-32 border-b border-border">
        <div className="absolute inset-0 grid-bg opacity-30" />
        <div className="absolute top-[20%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/5 blur-[120px] pointer-events-none" />

        <div className="container-x relative grid gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left Column */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            {/* Active Badge */}
            <div className="w-fit inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary shadow-glow mb-8">
              <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
              Community AI Platform
            </div>

            <h1 className="font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-foreground md:text-6xl lg:text-7xl">
              Everyday Life.
              <span className="block mt-2 text-gradient">Seamlessly Connected.</span>
            </h1>

            <p className="mt-6 text-base font-semibold leading-relaxed text-foreground md:text-lg">
              People, services, and communities intelligently connected through People-First AI infrastructure.
            </p>

            <div className="mt-8 space-y-4">
              <p className="text-sm font-semibold tracking-wider text-ink-soft uppercase">
                JanaOne brings them together to build:
              </p>
              <ul className="grid gap-4 text-sm text-ink-soft font-bold">
                {[
                  { title: "Connected People", desc: "Empowered individuals and stronger communities." },
                  { title: "Connected Services", desc: "Intelligent coordination across everyday essential services." },
                  { title: "Connected Opportunities", desc: "More productivity, ownership, and economic growth for all." },
                ].map((item, idx) => (
                  <li key={idx} className="flex gap-2">
                    <span className="h-2 w-2 rounded-full bg-primary shrink-0 mt-2" />
                    <div>
                      <span className="text-foreground font-extrabold block">{item.title}</span>
                      <span className="text-xs font-semibold text-ink-soft">{item.desc}</span>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-4 mt-6 pt-4 border-t border-border/40 text-xs font-bold text-primary uppercase tracking-widest">
                <span>AI Handles Complexity</span>
                <span className="text-border/40">•</span>
                <span>Humans Provide Care</span>
                <span className="text-border/40">•</span>
                <span>Better Outcomes for Everyone</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                to="/sectors"
                className="rounded-full bg-primary px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-primary-foreground shadow-glow transition-transform hover:-translate-y-0.5 hover:opacity-90 flex items-center gap-1.5"
              >
                Explore the Ecosystem
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                to="/stakeholders"
                className="rounded-full border border-border bg-card/45 backdrop-blur px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-foreground transition-transform hover:-translate-y-0.5 hover:bg-surface"
              >
                Become a Stakeholder
              </Link>
              <Link
                to="/franchise"
                className="rounded-full border border-border bg-card/45 backdrop-blur px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-foreground transition-transform hover:-translate-y-0.5 hover:bg-surface"
              >
                Launch a Local Franchise
              </Link>
            </div>
          </div>

          {/* Right Column - Image Embed */}
          <div className="lg:col-span-6 flex justify-center relative">
            <div className="absolute inset-0 bg-primary/5 blur-[80px] rounded-full pointer-events-none" />
            <div className="relative rounded-3xl overflow-hidden border border-border bg-[#111215]/60 shadow-elevated p-2 group">
              <img
                src="/image1.jpeg"
                alt="Everyday Life. Seamlessly Connected."
                className="rounded-2xl border border-border/40 w-full max-w-[500px] h-auto object-contain transition-transform duration-700 ease-out group-hover:scale-102"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 1 — THE PROBLEM */}
      <section className="bg-background py-20 border-b border-border">
        <div className="container-x grid gap-16 lg:grid-cols-12 lg:items-center">
          {/* Left Column - Copy and Bullet details matching image0 */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="w-fit inline-flex items-center gap-2 rounded-full border border-destructive/20 bg-destructive/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#f65c5c] mb-6">
              <AlertTriangle className="h-3.5 w-3.5" />
              Fragmented Systems
            </div>
            <h2 className="font-display text-3xl font-extrabold leading-tight text-foreground md:text-5xl">
              Modern Life Is Fragmented
            </h2>
            <p className="mt-6 text-base font-bold text-foreground">
              Too many apps. Too many steps. Too much time lost. It shouldn't be this hard.
            </p>
            <p className="mt-2 text-sm text-ink-soft leading-relaxed">
              Today, everyday life is divided into dozens of disconnected platforms, causing friction for both individuals and local communities:
            </p>

            <div className="grid gap-4 sm:grid-cols-2 mt-8">
              {[
                { title: "Traffic & Transport", desc: "Unpredictable and stressful." },
                { title: "Healthcare", desc: "Long waits and complicated processes." },
                { title: "Work & Admin", desc: "Endless tasks and paperwork." },
                { title: "Bills & Payments", desc: "Different due dates, different platforms." },
                { title: "Schedules & Appointments", desc: "Hard to manage. Easy to miss." },
                { title: "Home Services", desc: "Hard to find. Hard to trust." },
                { title: "Groceries & Essentials", desc: "Multiple stops, limited time." },
              ].map((item, idx) => (
                <div key={idx} className="flex gap-2">
                  <span className="text-destructive font-bold text-sm mt-0.5">✕</span>
                  <div>
                    <span className="text-sm font-extrabold text-foreground block">{item.title}</span>
                    <span className="text-xs font-semibold text-ink-soft">{item.desc}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-border/40 flex flex-wrap gap-6 text-xs font-semibold text-ink-soft uppercase">
              <div className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#f65c5c]" />
                <span>Underutilized Local Assets</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#f65c5c]" />
                <span>Centralized Monopolies</span>
              </div>
            </div>
          </div>

          {/* Right Column - Image Embed */}
          <div className="lg:col-span-5 flex justify-center relative">
            <div className="absolute inset-0 bg-primary/5 blur-[80px] rounded-full pointer-events-none" />
            <div className="relative rounded-3xl overflow-hidden border border-border bg-[#111215]/60 shadow-elevated p-2 group">
              <img
                src="/image0.jpeg"
                alt="Modern Life is Fragmented"
                className="rounded-2xl border border-border/40 w-full max-w-[500px] h-auto object-contain transition-transform duration-700 ease-out group-hover:scale-102"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2 — THE JANAONE ECOSYSTEM */}
      <section className="bg-background py-20 border-b border-border">
        <div className="container-x text-center">
          <h2 className="font-display text-3xl font-extrabold leading-tight text-foreground md:text-5xl max-w-4xl mx-auto">
            One Connected Ecosystem for Everyday Life
          </h2>
          <p className="mt-4 text-base text-ink-soft max-w-2xl mx-auto">
            JanaOne transforms disconnected services into coordinated outcomes.
          </p>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 mt-16 text-left max-w-5xl mx-auto">
            {[
              { title: "Mobility", desc: "Shared rides, commuter transport, event transportation, last-mile connectivity, autonomous mobility readiness.", icon: Car },
              { title: "Home Services", desc: "Cleaning, repairs, maintenance, recurring household support, community service coordination.", icon: HomeIcon },
              { title: "Healthcare", desc: "Appointments, diagnostics, pharmacy coordination, follow-up care, recurring wellness workflows.", icon: HeartPulse },
              { title: "Workforce & Employment", desc: "Local workforce participation, recurring work programs, service coordination, professional ecosystems.", icon: Briefcase },
              { title: "Food & Commerce", desc: "Groceries, deliveries, recurring purchasing programs, local business integration.", icon: Coins },
              { title: "Community Services", desc: "Government support, local assistance, social programs, citizen services, neighborhood coordination.", icon: Users },
            ].map((ecosystem, idx) => (
              <div key={idx} className="p-6 rounded-3xl border border-border bg-[#111215]/60 hover:border-primary/20 transition-all flex flex-col justify-between">
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-surface border border-border text-primary">
                    <ecosystem.icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-6 text-base font-bold text-foreground">{ecosystem.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-soft">{ecosystem.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-sm font-bold text-foreground tracking-wide uppercase italic">
            "JanaOne is not just a services platform. It is community operating infrastructure."
          </div>
        </div>
      </section>

      {/* SECTION 3 — JANA AI PLATFORM */}
      <section className="bg-background py-20 border-b border-border">
        <div className="container-x">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="w-fit mx-auto inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary shadow-glow mb-6">
              <Cpu className="h-3.5 w-3.5 animate-pulse" />
              Intelligence Layer
            </div>
            <h2 className="font-display text-3xl font-extrabold leading-tight text-foreground md:text-5xl">
              The Intelligence Behind the Ecosystem
            </h2>
            <p className="mt-4 text-base text-ink-soft leading-relaxed">
              Powered by Jana AI — a People-First AI orchestration platform designed to coordinate real-world services and outcomes.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto">
            {[
              { title: "AI Orchestration Engine", desc: "Transforms requests into coordinated workflows involving multiple providers, professionals, and services." },
              { title: "Voice & Multilingual Interaction", desc: "Members interact through voice, chat, mobile app, website, or physical local JanaOne Centers." },
              { title: "Intelligent Scheduling", desc: "Optimizes transportation, recurring services, workforce operations, and community logistics." },
              { title: "Real-Time Coordination", desc: "Tracks workflows, assignments, case progress, and service delivery across the ecosystem." },
              { title: "Recurring Workflow Automation", desc: "Supports daily, weekly, and long-term recurring service programs." },
              { title: "Community Operations Infrastructure", desc: "Combines AI with physical infrastructure, workforce participation, and local operations." },
            ].map((capability, idx) => (
              <div key={idx} className="p-6 rounded-3xl border border-border bg-[#111215]/60 hover:border-primary/20 transition-all">
                <h3 className="text-base font-bold text-foreground">{capability.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">{capability.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center text-sm font-bold text-foreground italic">
            "AI should not replace communities. It should strengthen them."
          </div>
        </div>
      </section>

      {/* SECTION 4 — PEOPLE-FIRST AI */}
      <section className="bg-background py-20 border-b border-border">
        <div className="container-x grid gap-16 lg:grid-cols-12 lg:items-center">
          {/* Left Columns - Text content */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <div className="w-fit inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary mb-6">
              <Shield className="h-3.5 w-3.5" />
              Empowering Human Agency
            </div>
            <h2 className="font-display text-3xl font-extrabold leading-tight text-foreground md:text-5xl">
              AI Built Around Human Participation
            </h2>
            <p className="mt-6 text-base leading-relaxed text-ink-soft">
              Most AI systems are being designed to reduce human involvement. JanaOne takes a different approach. People-First AI means automation that supports workers, AI that coordinates instead of replacing, local economic participation, community ownership models, trusted human assistance, and workforce enablement through technology.
            </p>
            <p className="mt-4 text-base font-bold leading-relaxed text-foreground italic">
              "The goal is not fewer people. The goal is better organized human life."
            </p>

            <div className="mt-10 grid gap-6 sm:grid-cols-3">
              {[
                { title: "Work Less", desc: "Reduce wasted time, fragmented travel, repetitive coordination, and inefficient operations.", icon: Clock },
                { title: "Earn More", desc: "Enable workforce participation, local ownership, recurring income programs, and ecosystem revenue sharing.", icon: Coins },
                { title: "Live Better", desc: "Create connected communities with accessible mobility, services, and support systems.", icon: HeartPulse },
              ].map((item, idx) => (
                <div key={idx} className="p-4 rounded-2xl border border-border bg-[#111215]/60 hover:border-primary/20 transition-all">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-surface border border-border text-primary">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <h4 className="mt-4 text-sm font-bold text-foreground">{item.title}</h4>
                  <p className="mt-2 text-xs leading-relaxed text-ink-soft">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Second Image Embed */}
          <div className="lg:col-span-6 flex justify-center relative">
            <div className="absolute inset-0 bg-primary/5 blur-[80px] rounded-full pointer-events-none" />
            <div className="relative rounded-3xl overflow-hidden border border-border bg-[#111215]/60 shadow-elevated p-2 group">
              <img
                src="/image1.jpeg"
                alt="People-First AI Workflow Model"
                className="rounded-2xl border border-border/40 w-full max-w-[500px] h-auto object-contain transition-transform duration-700 ease-out group-hover:scale-102"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5 — SECTORS */}
      <section className="bg-background py-20 border-b border-border">
        <div className="container-x">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-display text-3xl font-extrabold leading-tight text-foreground md:text-5xl">
              Connected Sectors. Unified Experience.
            </h2>
            <p className="mt-4 text-base text-ink-soft">
              Explore the 8 sectors coordinate by the JanaOne community infrastructure.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 max-w-5xl mx-auto">
            {[
              { id: "jmove", label: "JMove", desc: "Community mobility and transportation coordination." },
              { id: "jhome", label: "JHome", desc: "Home services and recurring household support." },
              { id: "jhealth", label: "JHealth", desc: "Healthcare coordination and wellness services." },
              { id: "jwork", label: "JWork", desc: "Workforce participation and local economic coordination." },
              { id: "jfood", label: "JFood", desc: "Food, groceries, and recurring purchasing programs." },
              { id: "jcommerce", label: "JCommerce", desc: "Local marketplace and business ecosystem integration." },
              { id: "jgov", label: "JGov", desc: "Citizen services and public-sector coordination." },
              { id: "jsocial", label: "JSocial", desc: "Community engagement, communication, and local participation." },
            ].map((sector, idx) => (
              <div key={idx} className="p-6 rounded-3xl border border-border bg-[#111215]/60 hover:border-primary/20 transition-all flex flex-col justify-between group">
                <div>
                  <h3 className="text-lg font-bold text-primary group-hover:text-foreground transition-colors duration-300">
                    {sector.label}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-ink-soft">{sector.desc}</p>
                </div>
                <Link
                  to="/sectors"
                  hash={sector.id}
                  className="mt-6 inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-foreground hover:text-primary transition-colors cursor-pointer"
                >
                  Explore Details
                  <ChevronRight className="h-3 w-3" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6 — FRANCHISE MODEL */}
      <section className="bg-background py-20 border-b border-border">
        <div className="container-x">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-display text-3xl font-extrabold leading-tight text-foreground md:text-5xl">
              Build the JanaOne Ecosystem Locally
            </h2>
            <p className="mt-4 text-base text-ink-soft">
              JanaOne combines digital infrastructure with local operational partnerships.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3 max-w-5xl mx-auto">
            {/* Overview */}
            <div className="p-6 rounded-3xl border border-border bg-[#111215]/60">
              <h3 className="text-xs font-bold uppercase tracking-widest text-primary mb-6">Ecosystem Operations</h3>
              <ul className="space-y-4 text-sm text-ink-soft">
                {[
                  "community-based operations hubs",
                  "local service professional networks",
                  "workforce coordination systems",
                  "mobility & transport structures",
                  "recurring community service programs",
                  "circulating local economic ecosystems",
                ].map((item, idx) => (
                  <li key={idx} className="flex gap-2">
                    <span className="text-primary">•</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Who Should Partner */}
            <div className="p-6 rounded-3xl border border-border bg-[#111215]/60">
              <h3 className="text-xs font-bold uppercase tracking-widest text-primary mb-6">Who Should Partner</h3>
              <ul className="space-y-4 text-sm text-ink-soft">
                {[
                  "local operational entrepreneurs",
                  "existing service operators & clinics",
                  "transportation & fleet operators",
                  "workforce development groups",
                  "local business chambers & networks",
                  "cooperatives & labor leagues",
                  "professional coordinator networks",
                  "trusted community leaders",
                ].map((item, idx) => (
                  <li key={idx} className="flex gap-2">
                    <span className="text-primary">•</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Revenue */}
            <div className="p-6 rounded-3xl border border-border bg-[#111215]/60">
              <h3 className="text-xs font-bold uppercase tracking-widest text-primary mb-6">Revenue Opportunities</h3>
              <ul className="space-y-4 text-sm text-ink-soft">
                {[
                  "recurring monthly memberships",
                  "coordinated transportation programs",
                  "localized service professional setups",
                  "direct local workforce operations",
                  "cooperative platform participation",
                  "local marketplace & commerce flows",
                ].map((item, idx) => (
                  <li key={idx} className="flex gap-2">
                    <span className="text-primary">•</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-12 text-center text-sm font-bold text-foreground uppercase tracking-wide">
            "Every city needs connected infrastructure for the AI era."
          </div>
        </div>
      </section>

      {/* SECTION 7 — STAKEHOLDERS */}
      <section className="bg-background py-20 border-b border-border">
        <div className="container-x">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-display text-3xl font-extrabold leading-tight text-foreground md:text-5xl">
              A Platform Built With People — Not Just For People
            </h2>
            <p className="mt-4 text-base text-ink-soft font-semibold">
              JanaOne is designed as a participation ecosystem.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5 max-w-5xl mx-auto">
            {[
              { label: "IT Professionals", desc: "Develop and maintain AI systems, workflows, automation, and digital infrastructure." },
              { label: "Management", desc: "Coordinate operations, partnerships, training, onboarding, and ecosystem growth." },
              { label: "Service Pros", desc: "Deliver mobility, support, healthcare, maintenance, and local community services." },
              { label: "Local Businesses", desc: "Participate in recurring programs, commerce ecosystems, and workforce partnerships." },
              { label: "Communities & Members", desc: "Access coordinated services while participating in local economic circulation." },
            ].map((stakeholder, idx) => (
              <div key={idx} className="p-5 rounded-2xl border border-border bg-[#111215]/60 hover:border-primary/20 transition-all flex flex-col justify-between">
                <div>
                  <h4 className="text-sm font-bold text-primary">{stakeholder.label}</h4>
                  <p className="mt-3 text-xs leading-relaxed text-ink-soft">{stakeholder.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center text-sm font-bold text-foreground italic italic">
            "The future AI economy should distribute opportunity — not centralize it."
          </div>
        </div>
      </section>

      {/* SECTION 8 — COMMUNITY INFRASTRUCTURE */}
      <section className="bg-background py-20 border-b border-border">
        <div className="container-x grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="font-display text-3xl font-extrabold leading-tight text-foreground md:text-5xl">
              JanaOne Centers
            </h2>
            <p className="mt-4 text-base text-ink-soft">
              Physical community infrastructure that connects:
            </p>
            <ul className="grid gap-3 sm:grid-cols-2 mt-6 text-sm text-ink-soft font-bold">
              {[
                "mobility operations",
                "customer support",
                "workforce coordination",
                "recurring service programs",
                "local commerce",
                "autonomous mobility readiness",
                "community engagement",
              ].map((item, idx) => (
                <li key={idx} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm font-bold text-foreground italic border-l-2 border-primary pl-4">
              "Digital platforms alone are not enough. Communities need real infrastructure."
            </p>
          </div>

          <div className="p-8 rounded-3xl border border-border bg-[#111215]/80">
            <h3 className="text-xs font-bold uppercase tracking-widest text-primary mb-6">Use Cases</h3>
            <ul className="space-y-4 text-sm text-ink-soft">
              {[
                "commuter transportation & logistics hubs",
                "local service coordination & call dispatch centers",
                "workforce staging & professional training areas",
                "AI-assisted local customer support centers",
                "recurring services, baskets, & fleet management",
                "local cooperative ecosystem operations",
              ].map((point, idx) => (
                <li key={idx} className="flex gap-2">
                  <span className="text-primary font-bold">•</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* SECTION 9 — PILOT & EXPANSION */}
      <section className="bg-background py-20 border-b border-border">
        <div className="container-x grid gap-12 lg:grid-cols-2 lg:items-center">
          <div className="order-2 lg:order-1 p-8 rounded-3xl border border-border bg-[#111215]/80">
            <h3 className="text-xs font-bold uppercase tracking-widest text-primary mb-6">Pilot Focus Areas</h3>
            <ul className="space-y-4 text-sm text-ink-soft">
              {[
                "community mobility coordination networks",
                "recurring student, elder, & workforce transport",
                "dedicated corporate workforce transportation",
                "local service professional training ecosystems",
                "healthcare and elder diagnostic coordinates",
                "AI-assisted local community hub operations",
              ].map((point, idx) => (
                <li key={idx} className="flex gap-2">
                  <span className="text-primary font-bold">•</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="order-1 lg:order-2">
            <h2 className="font-display text-3xl font-extrabold leading-tight text-foreground md:text-5xl">
              Starting Local. Built to Scale Globally.
            </h2>
            <p className="mt-6 text-base leading-relaxed text-ink-soft">
              JanaOne is designed to begin with local community pilots and scale through:
            </p>
            <ul className="mt-4 space-y-2 text-sm text-ink-soft">
              {[
                "Collaborative municipal & city partnerships",
                "Local operations franchise deployment networks",
                "Structured local workforce participation leagues",
                "Physical centers and mobility utilities",
                "Coordinated recurring service contracts",
                "AI-powered dynamic logistics orchestration",
              ].map((item, idx) => (
                <li key={idx} className="flex gap-2">
                  <span className="text-primary font-bold">•</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* FINAL CTA SECTION */}
      <section className="relative overflow-hidden bg-hero py-28 border-b border-border">
        <div className="absolute inset-0 bg-primary/5 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute inset-0 grid-bg opacity-20" />

        <div className="container-x relative text-center max-w-4xl">
          <h2 className="font-display text-4xl font-extrabold leading-tight text-foreground md:text-6xl">
            Building Community Infrastructure for the <span className="text-gradient">AI Era</span>
          </h2>
          <p className="mt-6 text-base leading-relaxed text-ink-soft md:text-lg">
            The future of AI should not leave communities behind.
          </p>

          <div className="mt-8 p-6 rounded-3xl border border-border bg-[#111215]/60 max-w-3xl mx-auto text-left">
            <h4 className="text-xs font-bold uppercase tracking-widest text-primary mb-4 text-center">JanaOne Combines:</h4>
            <div className="grid gap-3 sm:grid-cols-2 text-sm text-ink-soft font-semibold">
              {[
                "AI orchestration",
                "workforce participation",
                "local infrastructure",
                "recurring service ecosystems",
                "community operations",
                "People-First AI principles",
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#08d6d6] shrink-0" />
                  {item}
                </div>
              ))}
            </div>
            <p className="text-xs text-ink-soft text-center mt-6">
              to create a more connected and sustainable future.
            </p>
          </div>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              to="/stakeholders"
              className="rounded-full bg-primary px-8 py-4 text-sm font-bold uppercase tracking-wider text-primary-foreground shadow-glow transition-transform hover:-translate-y-0.5 hover:opacity-90"
            >
              Become a Stakeholder
            </Link>
            <Link
              to="/franchise"
              className="rounded-full border border-border bg-card/40 backdrop-blur px-8 py-4 text-sm font-bold uppercase tracking-wider text-foreground transition-transform hover:-translate-y-0.5 hover:bg-surface"
            >
              Explore Franchise Opportunities
            </Link>
            <Link
              to="/partners"
              className="rounded-full border border-border bg-card/40 backdrop-blur px-8 py-4 text-sm font-bold uppercase tracking-wider text-foreground transition-transform hover:-translate-y-0.5 hover:bg-surface"
            >
              Partner With JanaOne
            </Link>
            <Link
              to="/"
              hash="early-access"
              className="rounded-full border border-border bg-card/40 backdrop-blur px-8 py-4 text-sm font-bold uppercase tracking-wider text-foreground transition-transform hover:-translate-y-0.5 hover:bg-surface"
            >
              Join the Community
            </Link>
          </div>

          <div className="mt-16 text-center">
            <span className="font-display text-xl font-bold tracking-tight text-foreground">
              Jana<span className="text-primary">One</span>
            </span>
            <p className="text-xs uppercase tracking-widest text-ink-soft font-bold mt-2">
              The Community AI Platform for Everyday Life
            </p>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
