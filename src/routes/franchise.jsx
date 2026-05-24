import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell } from "@/components/page-shell";
import { 
  Building2, Brain, Users, TrendingUp, Sparkles, ArrowRight, CheckCircle2, 
  Car, Home, Briefcase, ShoppingCart, Shield, HelpCircle, Utensils, Zap, HelpCircle as HelpIcon
} from "lucide-react";

export const Route = createFileRoute("/franchise")({
  head: () => ({
    meta: [
      { title: "Franchise — Build the JanaOne Ecosystem in Your City" },
      { name: "description", content: "JanaOne helps cities and communities organize mobility, workforce, home services, local commerce, and everyday life through AI-powered coordination." },
      { property: "og:title", content: "JanaOne Franchise" },
      { property: "og:description", content: "Build the JanaOne Ecosystem in Your City." },
    ],
  }),
  component: FranchisePage,
});

function FranchisePage() {
  return (
    <PageShell>
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-hero pt-24 pb-28 md:pt-32 md:pb-36 border-b border-border">
        <div className="absolute inset-0 grid-bg opacity-30" />
        <div className="absolute top-[20%] right-[10%] w-[400px] h-[400px] rounded-full bg-primary/5 blur-[100px] pointer-events-none" />

        <div className="container-x relative">
          <div className="max-w-4xl">
            {/* Active pulse tag */}
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm font-semibold uppercase tracking-wider text-primary shadow-glow mb-8 font-display">
              <span className="h-2 w-2 rounded-full bg-[#08d6d6] shadow-glow animate-pulse" />
              Community Infrastructure for the AI Era
            </div>

            <h1 className="font-display text-5xl font-extrabold leading-[1.05] tracking-tight text-foreground md:text-7xl lg:text-8xl">
              Build the JanaOne <br />
              <span className="text-gradient">Ecosystem</span> in Your City
            </h1>

            <p className="mt-8 text-lg leading-relaxed text-ink-soft md:text-xl max-w-3xl">
              JanaOne helps cities and communities organize mobility, workforce, home services, local commerce, and everyday life through AI-powered coordination and local operations.
            </p>

            <p className="mt-4 text-base leading-relaxed text-ink-soft max-w-2xl border-l border-primary/30 pl-4 italic">
              A JanaOne franchise is more than a business. It becomes the local operating hub for connected community services.
            </p>

            <div className="mt-10">
              <Link
                to="/"
                hash="early-access"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 text-sm font-bold uppercase tracking-wider text-primary-foreground shadow-glow transition-transform hover:-translate-y-0.5 hover:opacity-90 animate-fade-in"
              >
                Apply to Become a JanaOne Franchise Partner <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* WHAT IS A JANAONE FRANCHISE */}
      <section className="bg-background py-24 border-b border-border">
        <div className="container-x">
          <div className="grid gap-12 lg:grid-cols-12 items-start">
            <div className="lg:col-span-5">
              <span className="text-sm font-bold uppercase tracking-widest text-[#08d6d6] font-display">Platform Hub</span>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-foreground md:text-4xl">
                What Is a JanaOne Franchise?
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink-soft">
                A JanaOne franchise operates community-scale physical and digital networks, coordinating services to streamline local living.
              </p>
              
              <div className="mt-6 p-6 rounded-2xl border border-border bg-[#111215]/60 backdrop-blur">
                <p className="text-sm font-bold uppercase tracking-wider text-[#08d6d6] mb-3 font-display">A JanaOne franchise operates:</p>
                <ul className="space-y-3">
                  {[
                    "a local JanaOne Center",
                    "recurring community service programs",
                    "AI-powered coordination systems",
                    "local service professional networks",
                    "member programs and subscriptions"
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-base text-foreground">
                      <CheckCircle2 className="h-4 w-4 text-[#08d6d6] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-7">
              <p className="text-sm font-bold uppercase tracking-widest text-ink-soft mb-6 font-display">The platform combines:</p>
              <div className="grid gap-6">
                {[
                  {
                    title: "Jana AI Platform",
                    desc: "Intelligent coordination and workflow automation",
                    icon: Brain
                  },
                  {
                    title: "JanaOne Center",
                    desc: "Physical local operations and community support hub",
                    icon: Building2
                  },
                  {
                    title: "Local Service Ecosystem",
                    desc: "Drivers, service professionals, businesses, and workforce partners",
                    icon: Users
                  }
                ].map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <div key={idx} className="flex gap-4 p-5 rounded-2xl border border-border bg-[#111215]/40 hover:border-[#08d6d6]/20 transition-all">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-surface border border-border text-primary shadow-soft">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h4 className="text-lg font-bold text-foreground font-display">{item.title}</h4>
                        <p className="mt-1 text-base leading-relaxed text-ink-soft">{item.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHAT CAN THE FRANCHISE ORGANIZE */}
      <section className="bg-background py-24 border-b border-border">
        <div className="container-x">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-sm font-bold uppercase tracking-widest text-[#08d6d6] font-display">Multi-Sector Operations</span>
            <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-foreground">
              What Can the Franchise Organize?
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                brand: "JMobility",
                desc: "Commuter transportation, shared rides, event transportation, delivery services, first-mile and last-mile coordination.",
                icon: Car
              },
              {
                brand: "JHome",
                desc: "Cleaning, repairs, maintenance, home support, recurring household services.",
                icon: Home
              },
              {
                brand: "JWork",
                desc: "Workforce transportation, staffing coordination, local jobs, training programs.",
                icon: Briefcase
              },
              {
                brand: "JFood",
                desc: "Recurring groceries, meal programs, local delivery coordination.",
                icon: Utensils
              },
              {
                brand: "JCommerce",
                desc: "Local marketplace, group purchasing, supplies, accessories, and equipment programs.",
                icon: ShoppingCart
              },
              {
                brand: "JGov",
                desc: "Community support programs, local service coordination, resident assistance.",
                icon: Shield
              }
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={idx} className="p-6 rounded-3xl border border-border bg-[#111215]/60 hover:border-primary/20 transition-all flex flex-col justify-between group">
                  <div>
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-surface border border-border text-primary group-hover:shadow-glow transition-all">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-6 text-xl font-bold text-foreground font-display">{item.brand}</h3>
                    <p className="mt-3 text-base leading-relaxed text-ink-soft">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHY JANAONE */}
      <section className="bg-background py-24 border-b border-border">
        <div className="container-x">
          <div className="grid gap-12 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6">
              <span className="text-sm font-bold uppercase tracking-widest text-[#08d6d6] font-display">The Challenge</span>
              <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-foreground">
                Why JanaOne?
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink-soft">
                Today, most services are fragmented. People must manage disconnected apps, inconsistent services, and complex coordination logistics on their own.
              </p>
              <div className="mt-6 p-6 border border-border rounded-3xl bg-[#111215]/60 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-5">
                  <HelpIcon className="h-24 w-24" />
                </div>
                <p className="text-sm font-bold uppercase tracking-wider text-ink-soft mb-4 font-display">People manage:</p>
                <div className="grid gap-3 sm:grid-cols-2">
                  {[
                    "multiple apps",
                    "disconnected providers",
                    "scheduling problems",
                    "transportation challenges",
                    "rising costs",
                    "unreliable support"
                  ].map((p, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-base text-foreground">
                      <span className="h-1.5 w-1.5 rounded-full bg-red-400 shrink-0" />
                      <span>{p}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="lg:col-span-6 flex flex-col justify-center items-center lg:items-start p-8 rounded-3xl border border-[#08d6d6]/20 bg-surface/40 backdrop-blur">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 border border-primary/20 text-[#08d6d6] shadow-glow mb-6">
                <Sparkles className="h-6 w-6" />
              </div>
              <h3 className="text-2xl font-bold text-foreground font-display">A Connected Local Ecosystem</h3>
              <p className="mt-4 text-lg leading-relaxed text-[#08d6d6]">
                JanaOne organizes these services into one connected local ecosystem.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* POWERED BY JANA AI */}
      <section className="bg-background py-24 border-b border-border">
        <div className="container-x">
          <div className="grid gap-12 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6 lg:order-2">
              <span className="text-sm font-bold uppercase tracking-widest text-[#08d6d6] font-display">Intelligence Layer</span>
              <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-foreground">
                Powered by Jana AI
              </h2>
              <p className="mt-2 text-lg text-primary font-medium font-display">
                The Intelligence Behind the Ecosystem
              </p>
              <p className="mt-4 text-base leading-relaxed text-ink-soft">
                Jana AI drives the operational logic behind the physical community footprint, automating workflow dispatching and resource allocation.
              </p>
              
              <div className="mt-8 border-t border-border/40 pt-6">
                <h4 className="text-lg font-bold text-foreground mb-4 font-display">Less chaos. Better coordination. Stronger communities.</h4>
              </div>
            </div>

            <div className="lg:col-span-6 lg:order-1">
              <div className="p-6 rounded-3xl border border-border bg-[#111215]/80">
                <p className="text-sm font-bold uppercase tracking-wider text-[#08d6d6] mb-4 font-display">Jana AI helps coordinate:</p>
                <div className="grid gap-3 sm:grid-cols-2">
                  {[
                    "service requests",
                    "scheduling",
                    "recurring programs",
                    "provider assignment",
                    "workforce coordination",
                    "deliveries",
                    "notifications",
                    "follow-up",
                    "real-time operations"
                  ].map((p, idx) => (
                    <div key={idx} className="flex items-center gap-2.5 text-base text-foreground">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#08d6d6] shadow-glow" />
                      <span>{p}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* THE JANAONE CENTER */}
      <section className="bg-background py-24 border-b border-border">
        <div className="container-x">
          <div className="grid gap-12 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7">
              <span className="text-sm font-bold uppercase tracking-widest text-[#08d6d6] font-display">Physical Hub</span>
              <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-foreground">
                The JanaOne Center
              </h2>
              <p className="mt-2 text-lg text-primary font-medium font-display">
                A Local Community Operations Hub
              </p>
              <p className="mt-4 text-base leading-relaxed text-ink-soft">
                The JanaOne Center becomes the physical coordination point for local services. Depending on the city and programs, it may support various operational domains.
              </p>
              <p className="mt-6 text-base leading-relaxed text-[#08d6d6] border-l-2 border-[#08d6d6] pl-4">
                The center creates trust, visibility, and local operational coordination.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="p-6 rounded-3xl border border-border bg-[#111215]/60 backdrop-blur">
                <p className="text-sm font-bold uppercase tracking-wider text-[#08d6d6] mb-4 font-display">It may support:</p>
                <ul className="space-y-3">
                  {[
                    "mobility coordination",
                    "customer support",
                    "workforce operations",
                    "recurring service management",
                    "local partnerships",
                    "community programs",
                    "delivery coordination",
                    "service professional support"
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-base text-foreground">
                      <span className="h-1 w-1 rounded-full bg-primary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHO SHOULD PARTNER */}
      <section className="bg-background py-24 border-b border-border">
        <div className="container-x">
          <div className="max-w-3xl">
            <span className="text-sm font-bold uppercase tracking-widest text-[#08d6d6] font-display">Ecosystem Network</span>
            <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-foreground">
              Who Should Partner?
            </h2>
            <p className="mt-6 text-base leading-relaxed text-ink-soft">
              If you want to help organize the future of local services in your city, JanaOne provides the platform and operational model.
            </p>
          </div>

          <div className="mt-12 p-8 rounded-3xl border border-border bg-[#111215]/60 relative">
            <p className="text-sm font-bold uppercase tracking-wider text-[#08d6d6] mb-6 font-display">JanaOne is ideal for:</p>
            <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {[
                "local entrepreneurs",
                "mobility operators",
                "workforce organizations",
                "service professionals",
                "business operators",
                "community leaders",
                "cooperative groups",
                "technology and management professionals"
              ].map((p, idx) => (
                <div key={idx} className="flex items-center gap-2.5 p-3 rounded-xl bg-surface border border-border text-base text-foreground">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#08d6d6]" />
                  <span>{p}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* REVENUE OPPORTUNITIES */}
      <section className="bg-background py-24 border-b border-border">
        <div className="container-x">
          <div className="grid gap-12 lg:grid-cols-12 items-center">
            <div className="lg:col-span-5 lg:order-2">
              <span className="text-sm font-bold uppercase tracking-widest text-[#08d6d6] font-display">Financial Model</span>
              <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-foreground">
                Revenue Opportunities
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink-soft">
                The model is designed around long-term recurring community needs, providing diverse avenues for business scaling.
              </p>
              <p className="mt-6 text-base font-semibold text-[#08d6d6] border-l-2 border-[#08d6d6] pl-4 italic">
                JanaOne franchises can build recurring revenue through community-based needs.
              </p>
            </div>

            <div className="lg:col-span-7 lg:order-1">
              <div className="p-6 rounded-3xl border border-border bg-[#111215]/60">
                <p className="text-sm font-bold uppercase tracking-wider text-[#08d6d6] mb-4 font-display">Franchises can build recurring revenue through:</p>
                <div className="grid gap-3 sm:grid-cols-2">
                  {[
                    "memberships",
                    "recurring service programs",
                    "mobility coordination",
                    "workforce transportation",
                    "local partnerships",
                    "delivery coordination",
                    "service management",
                    "local commerce programs",
                    "community operations"
                  ].map((p, idx) => (
                    <div key={idx} className="flex items-center gap-2.5 text-base text-foreground">
                      <TrendingUp className="h-4 w-4 text-[#08d6d6] shrink-0" />
                      <span>{p}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* COMMUNITY IMPACT */}
      <section className="bg-background py-24 border-b border-border">
        <div className="container-x">
          <div className="max-w-3xl mb-12">
            <span className="text-sm font-bold uppercase tracking-widest text-[#08d6d6] font-display">Social Value</span>
            <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-foreground">
              Community Impact
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-soft">
              JanaOne is designed to build cleaner, fairer, and highly operational community ecosystems.
            </p>
          </div>

          <div className="p-6 rounded-3xl border border-border bg-[#111215]/40">
            <p className="text-sm font-bold uppercase tracking-wider text-ink-soft mb-6 font-display">Designed to help communities:</p>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                "reduce transportation inefficiency",
                "support local workers",
                "lower operational waste",
                "improve access to services",
                "strengthen local businesses",
                "organize recurring community programs",
                "create better local coordination",
                "support AI-enabled workforce participation"
              ].map((item, idx) => (
                <div key={idx} className="p-4 rounded-2xl bg-surface border border-border text-base text-foreground">
                  <CheckCircle2 className="h-4 w-4 text-[#08d6d6] mb-3" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* HOW JANAONE WORKS */}
      <section className="bg-background py-24 border-b border-border">
        <div className="container-x">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-sm font-bold uppercase tracking-widest text-[#08d6d6] font-display">Simple. Connected. Coordinated.</span>
            <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-foreground">
              How JanaOne Works
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                step: "01",
                title: "Members Request Support",
                desc: "Through app, website, voice, or JanaOne Center."
              },
              {
                step: "02",
                title: "Jana AI Coordinates",
                desc: "The platform organizes schedules, services, providers, and workflows."
              },
              {
                step: "03",
                title: "Local Professionals Deliver",
                desc: "Drivers, service providers, businesses, and workforce partners complete the service."
              },
              {
                step: "04",
                title: "Communities Become Connected",
                desc: "Local services become more organized, efficient, and accessible."
              }
            ].map((s, idx) => (
              <div key={idx} className="p-6 rounded-3xl border border-border bg-[#111215]/60 hover:border-primary/20 transition-all flex flex-col justify-between">
                <div>
                  <span className="font-display text-3xl font-extrabold text-[#08d6d6]/20">{s.step}</span>
                  <h4 className="mt-4 text-base font-bold text-foreground font-display">{s.title}</h4>
                  <p className="mt-2 text-base leading-relaxed text-ink-soft">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA SECTION */}
      <section className="bg-dark-gradient py-24 text-foreground relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-20" />
        <div className="container-x relative">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex rounded-full border border-border bg-card/80 px-4 py-1.5 text-sm font-bold uppercase tracking-widest text-[#08d6d6] backdrop-blur font-display">
              Bring JanaOne to Your City
            </span>
            <h2 className="mt-6 font-display text-4xl font-extrabold leading-tight md:text-5xl">
              Build the Future of Local Services
            </h2>
            
            <div className="mt-8 max-w-xl mx-auto p-6 rounded-2xl border border-border bg-[#111215]/80 text-left">
              <p className="text-sm font-bold uppercase tracking-wider text-ink-soft mb-3 font-display">JanaOne combines:</p>
              <ul className="space-y-2 text-base">
                {[
                  "AI-powered coordination",
                  "local operations",
                  "recurring services",
                  "workforce ecosystems",
                  "community infrastructure"
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#08d6d6]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="mt-8 text-lg font-bold text-[#08d6d6] font-display">
              AI-powered. Community-driven. Locally coordinated.
            </p>

            <div className="mt-10">
              <Link
                to="/"
                hash="early-access"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 text-sm font-bold uppercase tracking-wider text-primary-foreground shadow-glow transition-transform hover:-translate-y-0.5 hover:opacity-90 font-display"
              >
                Apply to Become a JanaOne Franchise Partner <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
