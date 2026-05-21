import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Car,
  Home,
  HeartPulse,
  AlertTriangle,
  Radio,
  Cpu,
  Share2,
  CheckCircle,
  Briefcase,
  Users,
} from "lucide-react";
import { PageShell } from "@/components/page-shell";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "JanaOne — Connected Communities. AI-Powered Everyday Life." },
      { name: "description", content: "JanaOne transforms disconnected city services into one intelligent community ecosystem." },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <PageShell>
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-hero pt-24 pb-32 md:pt-32 md:pb-40 border-b border-border">
        {/* Network glow backgrounds */}
        <div className="absolute inset-0 grid-bg opacity-30" />
        <div className="absolute top-[20%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/5 blur-[120px] pointer-events-none" />

        <div className="container-x relative flex flex-col items-center text-center">
          {/* Active Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary shadow-glow animate-pulse">
            <span className="h-2 w-2 rounded-full bg-primary" />
            Jana AI Platform Active
          </div>

          {/* Heading */}
          <h1 className="mt-8 font-display text-5xl font-extrabold leading-[1.05] tracking-tight text-foreground md:text-7xl lg:text-8xl max-w-5xl">
            Everyday Life.
            <span className="block mt-2 text-gradient">Seamlessly Connected.</span>
          </h1>

          {/* Subtext */}
          <p className="mt-8 max-w-3xl text-lg leading-relaxed text-ink-soft md:text-xl">
            JanaOne transforms disconnected city services into one intelligent community ecosystem.
            Experience seamless coordination driven by enterprise-grade AI infrastructure.
          </p>

          {/* Buttons */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
            <Link
              to="/"
              hash="early-access"
              className="w-full sm:w-auto text-center rounded-full bg-primary px-8 py-4 text-sm font-bold uppercase tracking-wider text-primary-foreground shadow-glow transition-transform hover:-translate-y-0.5 hover:opacity-90"
            >
              Join JanaOne
            </Link>
            <Link
              to="/"
              className="w-full sm:w-auto text-center rounded-full border border-border bg-card/40 backdrop-blur px-8 py-4 text-sm font-bold uppercase tracking-wider text-foreground transition-transform hover:-translate-y-0.5 hover:bg-surface"
            >
              View Ecosystem
            </Link>
          </div>
        </div>

        {/* Orbit Grid decoration */}
        <div className="absolute bottom-[-150px] left-1/2 -translate-x-1/2 w-[1200px] h-[300px] border border-primary/5 rounded-[100%] opacity-20 pointer-events-none" />
        <div className="absolute bottom-[-100px] left-1/2 -translate-x-1/2 w-[900px] h-[200px] border border-primary/10 rounded-[100%] opacity-30 pointer-events-none" />
      </section>

      {/* MODERN LIFE IS FRAGMENTED */}
      <section className="relative bg-background py-28 md:py-36 border-b border-border overflow-hidden">
        <div className="container-x relative grid gap-16 lg:grid-cols-12 lg:items-center">
          {/* Left Columns - Text content */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <h2 className="font-display text-4xl font-extrabold leading-tight text-foreground md:text-5xl">
              Modern life is <span className="text-[#f65c5c]">fragmented.</span>
            </h2>
            <p className="mt-6 text-base leading-relaxed text-ink-soft md:text-lg">
              Citizens navigate a maze of disconnected applications, dealing with rising service costs,
              inefficient workforce coordination, and disjointed mobility options. The infrastructure lacks intelligence.
            </p>

            <div className="mt-10 space-y-6">
              {/* Stacked Card 1 */}
              <div className="flex gap-4 rounded-2xl border border-[#f65c5c]/10 bg-[#f65c5c]/2 p-6 backdrop-blur">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#251717] text-[#f65c5c] border border-[#f65c5c]/20">
                  <AlertTriangle className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-widest text-[#f65c5c]">Disconnected Apps</h4>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                    Multiple accounts, siloed data, and friction in daily tasks.
                  </p>
                </div>
              </div>

              {/* Stacked Card 2 */}
              <div className="flex gap-4 rounded-2xl border border-[#f65c5c]/10 bg-[#f65c5c]/2 p-6 backdrop-blur">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#251717] text-[#f65c5c] border border-[#f65c5c]/20">
                  <AlertTriangle className="h-5 w-5 animate-pulse" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-widest text-[#f65c5c]">Rising Costs</h4>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                    Inefficiencies in service delivery lead to higher expenses for communities.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Visual Node Network */}
          <div className="lg:col-span-6 flex justify-center">
            <div className="relative w-full max-w-[480px] h-[360px] rounded-3xl border border-border bg-[#111215]/60 backdrop-blur shadow-elevated flex items-center justify-center overflow-hidden group">
              {/* Subtle tech background inside */}
              <div className="absolute inset-0 grid-bg opacity-15" />
              <div className="absolute w-[200px] h-[200px] rounded-full bg-primary/5 blur-[50px] pointer-events-none" />

              {/* Connected paths (SVG lines) */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none" xmlns="http://www.w3.org/2000/svg">
                <line x1="240" y1="180" x2="120" y2="100" stroke="oklch(0.72 0.16 200 / 0.15)" strokeWidth="2" strokeDasharray="4 4" />
                <line x1="240" y1="180" x2="360" y2="150" stroke="oklch(0.72 0.16 200 / 0.15)" strokeWidth="2" strokeDasharray="4 4" />
                <line x1="240" y1="180" x2="280" y2="280" stroke="oklch(0.72 0.16 200 / 0.15)" strokeWidth="2" strokeDasharray="4 4" />
              </svg>

              {/* Central Alert Node */}
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                <div className="relative flex h-20 w-20 items-center justify-center rounded-full bg-[#251717] border border-[#f65c5c] text-[#f65c5c] shadow-[0_0_20px_rgba(246,92,92,0.3)] animate-pulse z-10">
                  <AlertTriangle className="h-8 w-8" />
                  <div className="absolute inset-[-8px] border border-[#f65c5c]/25 rounded-full" />
                  <div className="absolute inset-[-16px] border border-[#f65c5c]/10 rounded-full animate-ping" />
                </div>
              </div>

              {/* Orbit Nodes */}
              {/* Top Left: Car node */}
              <div className="absolute left-[80px] top-[60px] flex flex-col items-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-surface border border-border text-primary shadow-soft hover:border-primary/50 transition-colors duration-300">
                  <Car className="h-6 w-6" />
                </div>
              </div>

              {/* Right: Plus/Health node */}
              <div className="absolute right-[80px] top-[120px] flex flex-col items-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-surface border border-border text-primary shadow-soft hover:border-primary/50 transition-colors duration-300">
                  <HeartPulse className="h-6 w-6" />
                </div>
              </div>

              {/* Bottom Center: Home node */}
              <div className="absolute left-[250px] bottom-[50px] flex flex-col items-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-surface border border-border text-primary shadow-soft hover:border-primary/50 transition-colors duration-300">
                  <Home className="h-6 w-6" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTELLIGENCE IN MOTION */}
      <section className="bg-background py-28 md:py-36 border-b border-border">
        <div className="container-x">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="font-display text-4xl font-extrabold leading-tight text-foreground md:text-5xl">
              Intelligence in Motion
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-soft md:text-lg">
              The Jana AI coordination layer processes community needs instantly.
            </p>
          </div>

          {/* Pipeline Diagram */}
          <div className="relative mt-20">
            {/* Connecting lines */}
            <div className="absolute top-[28px] left-[12%] right-[12%] h-[2px] bg-border z-0 hidden lg:block" />
            <div className="absolute top-[28px] left-[12%] right-[50%] h-[2px] bg-primary shadow-glow z-0 hidden lg:block" />

            <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4 relative z-10">
              {/* Step 1 */}
              <div className="flex flex-col items-center text-center px-4 group">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-surface border border-border text-ink-soft group-hover:border-primary/30 group-hover:text-primary transition-all duration-300">
                  <Radio className="h-6 w-6" />
                </div>
                <h3 className="mt-6 text-xs font-bold uppercase tracking-widest text-foreground">Share A Need</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft max-w-[240px]">
                  User requests a service via voice, app, or physical hub.
                </p>
              </div>

              {/* Step 2 - ACTIVE */}
              <div className="flex flex-col items-center text-center px-4 group">
                <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 border-2 border-primary text-primary shadow-glow ring-4 ring-primary/20 animate-pulse">
                  <Cpu className="h-6 w-6" />
                  <div className="absolute inset-[-8px] border border-primary/20 rounded-full" />
                </div>
                <h3 className="mt-6 text-xs font-bold uppercase tracking-widest text-primary">Jana AI Understands</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft max-w-[240px]">
                  Intent is processed, contextualized, and mapped to the ecosystem.
                </p>
              </div>

              {/* Step 3 */}
              <div className="flex flex-col items-center text-center px-4 group">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-surface border border-border text-ink-soft group-hover:border-primary/30 group-hover:text-primary transition-all duration-300">
                  <Share2 className="h-6 w-6" />
                </div>
                <h3 className="mt-6 text-xs font-bold uppercase tracking-widest text-foreground">Coordinated</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft max-w-[240px]">
                  Workforce, mobility, and infrastructure are allocated optimally.
                </p>
              </div>

              {/* Step 4 */}
              <div className="flex flex-col items-center text-center px-4 group">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-surface border border-border text-ink-soft group-hover:border-primary/30 group-hover:text-primary transition-all duration-300">
                  <CheckCircle className="h-6 w-6" />
                </div>
                <h3 className="mt-6 text-xs font-bold uppercase tracking-widest text-foreground">Delivered</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft max-w-[240px]">
                  Seamless execution with real-time telemetry and feedback.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BUILDING COMMUNITY INFRASTRUCTURE */}
      <section className="relative overflow-hidden bg-hero py-32 border-b border-border">
        {/* Glow decoration */}
        <div className="absolute inset-0 grid-bg opacity-20" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-primary/5 blur-[100px] pointer-events-none" />

        <div className="container-x relative text-center">
          {/* Centered Heading */}
          <h2 className="font-display text-4xl font-extrabold leading-tight text-foreground md:text-6xl max-w-5xl mx-auto">
            Building Community Infrastructure for the <span className="text-gradient">AI Era.</span>
          </h2>

          {/* Centered Buttons */}
          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/"
              hash="early-access"
              className="w-full sm:w-auto text-center rounded-full bg-primary px-8 py-4 text-sm font-bold uppercase tracking-wider text-primary-foreground shadow-glow transition-transform hover:-translate-y-0.5 hover:opacity-90"
            >
              Join JanaOne
            </Link>
            <Link
              to="/franchise"
              className="w-full sm:w-auto text-center rounded-full border border-border bg-card/40 backdrop-blur px-8 py-4 text-sm font-bold uppercase tracking-wider text-foreground transition-transform hover:-translate-y-0.5 hover:bg-surface"
            >
              Launch A Franchise
            </Link>
            <Link
              to="/"
              hash="early-access"
              className="w-full sm:w-auto text-center rounded-full border border-border bg-card/40 backdrop-blur px-8 py-4 text-sm font-bold uppercase tracking-wider text-foreground transition-transform hover:-translate-y-0.5 hover:bg-surface"
            >
              Request Early Access
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
