import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/page-shell";
import {
  Brain,
  BriefcaseBusiness,
  Users,
  ShieldCheck,
  HandCoins,
  Network,
  GraduationCap,
  Building2,
  HeartPulse,
  Truck,
  Home,
  Utensils,
  Laptop,
  ArrowRight,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

export const Route = createFileRoute("/jwork")({
  component: JWorkSubpage,
});

const sectors = [
  { name: "Healthcare", icon: HeartPulse },
  { name: "Mobility", icon: Truck },
  { name: "Home Services", icon: Home },
  { name: "Food & Grocery", icon: Utensils },
  { name: "Technology", icon: Laptop },
  { name: "Education", icon: GraduationCap },
];

const steps = [
  {
    title: "Join",
    text: "Choose your sector network based on your skill, interest, qualification, or career goal.",
  },
  {
    title: "Own",
    text: "Become a shareholder in your sector cooperative and participate in long-term value creation.",
  },
  {
    title: "Work",
    text: "Jana AI connects you to projects, services, placements, contracts, and local opportunities.",
  },
  {
    title: "Earn",
    text: "Receive service income from work and ownership income from cooperative productivity gains.",
  },
  {
    title: "Grow",
    text: "Build your skills, career, security, and future with lifelong workforce support.",
  },
];

const benefits = [
  "Two-income model: service income + ownership income",
  "AI-powered work matching, scheduling, and support",
  "Sector cooperatives owned by workers and professionals",
  "Social security and long-term workforce participation",
  "Skill development, placement, gig work, and entrepreneurship together",
  "A People-First AI economy where productivity gains are shared",
];

function JWorkSubpage() {
  return (
    <PageShell>
      {/* Hero Section */}
      <section className="relative pt-32 pb-24 lg:pt-40 lg:pb-32 overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-30" />
        <div className="container-x relative">
          <div className="grid gap-16 lg:grid-cols-2 lg:gap-8 items-center">
            <div className="max-w-2xl">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-sm text-primary backdrop-blur">
                <Sparkles className="h-4 w-4" />
                People-First AI Workforce Ecosystem
              </div>
              <h1 className="font-display text-5xl font-bold tracking-tight text-foreground sm:text-6xl md:text-7xl mb-8">
                <span className="text-gradient block mb-2">JWork</span>
                The Future of Work in the AI Era
              </h1>
              <p className="text-xl text-ink-soft mb-10 leading-relaxed max-w-xl">
                JWork helps workers and professionals secure their future by combining skill development, placement, gig work, cooperative entrepreneurship, and AI-powered career support.
              </p>
              
              <div className="flex flex-wrap gap-3 mb-10">
                <span className="rounded-xl bg-card border border-border px-4 py-2 text-base font-semibold text-foreground">Own the AI.</span>
                <span className="rounded-xl bg-card border border-border px-4 py-2 text-base font-semibold text-foreground">Secure Your Future.</span>
                <span className="rounded-xl bg-card border border-border px-4 py-2 text-base font-semibold text-foreground">Work Less. Earn More.</span>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <button className="btn-primary group text-lg px-8 py-4">
                  Join JWork
                  <ArrowRight className="ml-2 inline-block h-5 w-5 transition-transform group-hover:translate-x-1" />
                </button>
                <button className="btn-secondary text-lg px-8 py-4">
                  Explore How It Works
                </button>
              </div>
            </div>

            {/* Header Image Placement */}
            <div className="relative">
              <div className="absolute inset-0 bg-primary/5 blur-[80px] rounded-full pointer-events-none" />
              <div className="relative rounded-3xl overflow-hidden border border-border bg-card shadow-elevated p-2 group">
                <img
                  src="/jwork-header.png"
                  alt="JWork Hero Header"
                  className="rounded-2xl border border-border/40 w-full h-auto object-cover transition-transform duration-700 ease-out group-hover:scale-102"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Crisis of Work */}
      <section className="py-24 bg-card/50 border-y border-border">
        <div className="container-x">
          <div className="max-w-3xl mb-16">
            <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl mb-6">
              A job alone is no longer enough.
            </h2>
            <p className="text-xl text-ink-soft leading-relaxed">
              AI-first companies are automating repetitive work, reducing full-time employment, and pushing more people into unstable gig work. Youth and professionals need more than training. They need ownership, income security, and a new career model for the AI era.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {[
              { icon: BriefcaseBusiness, title: "Careers Are Shrinking", text: "Long-term employment is becoming uncertain as companies optimize workflows with AI." },
              { icon: ShieldCheck, title: "Gig Work Lacks Security", text: "Flexibility without benefits, social security, or ownership creates economic instability." },
              { icon: HandCoins, title: "AI Gains Are Not Shared", text: "Productivity gains flow mostly to platform owners unless workers also own the ecosystem." },
            ].map(({ icon: Icon, title, text }) => (
              <div key={title} className="p-8 rounded-3xl bg-card border border-border shadow-soft transition-all hover:shadow-elevated hover:-translate-y-1">
                <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <Icon className="h-7 w-7" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-4 font-display">{title}</h3>
                <p className="text-base text-ink-soft leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The JWork Solution (Two Incomes) */}
      <section className="py-24">
        <div className="container-x">
          <div className="grid gap-16 lg:grid-cols-2 items-center rounded-[2.5rem] bg-card border border-border p-8 md:p-16 shadow-elevated">
            <div>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-sm text-primary">
                The JWork Solution
              </div>
              <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl mb-6">
                Two incomes for every workforce member.
              </h2>
              <p className="text-xl text-ink-soft leading-relaxed">
                JWork helps people move from job dependency to workforce ownership. Members earn from the work they perform and from the AI-powered cooperative ecosystem they help build.
              </p>
            </div>
            <div className="grid gap-6">
              <div className="rounded-3xl bg-background border border-border p-8 shadow-soft">
                <div className="mb-5 flex items-center gap-4">
                  <div className="p-3 bg-primary/10 text-primary rounded-xl">
                    <BriefcaseBusiness className="h-6 w-6" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground font-display">Service Income</h3>
                </div>
                <p className="text-base text-ink-soft leading-relaxed">Earn from projects, placements, contracts, consulting, gig work, and sector services coordinated by Jana AI.</p>
              </div>
              <div className="rounded-3xl bg-background border border-border p-8 shadow-soft relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent pointer-events-none transition-opacity opacity-0 group-hover:opacity-100" />
                <div className="mb-5 flex items-center gap-4 relative z-10">
                  <div className="p-3 bg-primary/10 text-primary rounded-xl">
                    <Network className="h-6 w-6" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground font-display">Ownership Income</h3>
                </div>
                <p className="text-base text-ink-soft leading-relaxed relative z-10">Earn from cooperative shareholding, AI infrastructure, platform revenue, productivity gains, and sector ecosystem growth.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sector Principle & Benefits */}
      <section className="py-24 bg-card/30 border-t border-border">
        <div className="container-x">
          <div className="grid gap-16 lg:grid-cols-[1fr_1.2fr] items-center">
            <div className="rounded-3xl bg-card border border-border p-10 shadow-elevated">
              <p className="text-sm font-bold uppercase tracking-widest text-primary mb-4 font-display">Sector Sustainability Principle</p>
              <h2 className="text-3xl font-bold text-foreground mb-6">Every sector should support its share of the workforce.</h2>
              <p className="text-base text-ink-soft leading-relaxed">
                If healthcare contributes 5% of the economy, it should sustainably support approximately 5% of the workforce. JWork organizes sector cooperatives so the value created in each sector circulates back to workers and professionals.
              </p>
            </div>
            <div>
              <h3 className="font-display text-3xl font-bold text-foreground mb-6">From extraction to participation.</h3>
              <p className="text-xl text-ink-soft leading-relaxed mb-10">
                Today, many sectors generate enormous value, but workers only receive wages while ownership benefits flow upward. JWork changes this through AI-powered cooperative economies where workers share productivity gains, receive dividends, and build long-term security.
              </p>
              <div className="grid gap-4 sm:grid-cols-2">
                {benefits.map((benefit) => (
                  <div key={benefit} className="flex gap-4 p-4 rounded-2xl bg-card border border-border shadow-sm">
                    <CheckCircle2 className="h-6 w-6 shrink-0 text-primary mt-0.5" />
                    <span className="text-base font-medium text-foreground">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How JWork Works */}
      <section className="py-24">
        <div className="container-x">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-sm text-primary">
              How JWork Works
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">
              A simple path from uncertainty to ownership.
            </h2>
          </div>
          
          <div className="grid gap-6 md:grid-cols-5">
            {steps.map((step, index) => (
              <div key={step.title} className="rounded-3xl border border-border bg-card p-8 shadow-soft relative transition-all hover:-translate-y-1 hover:shadow-elevated">
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-primary-foreground font-bold text-xl shadow-lg">
                  {index + 1}
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-3 font-display">{step.title}</h3>
                <p className="text-base leading-relaxed text-ink-soft">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Three Pillars */}
      <section className="py-24 bg-card/50 border-y border-border">
        <div className="container-x">
          <div className="max-w-3xl mb-16">
            <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl mb-6">
              The professionals who power the AI economy.
            </h2>
            <p className="text-xl text-ink-soft">JWork is built upon three foundational professional pillars.</p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {[
              { icon: Laptop, title: "Technology", text: "Build, maintain, and upgrade AI systems, platforms, automation tools, and sector applications." },
              { icon: Building2, title: "Management", text: "Organize operations, partnerships, procurement, quality checks, HR, compliance, and sector data." },
              { icon: Users, title: "Support", text: "Use Jana AI to support workers, members, customers, and local communities with human care." },
            ].map(({ icon: Icon, title, text }) => (
              <div key={title} className="p-8 rounded-3xl bg-card border border-border shadow-soft group hover:border-primary/50 transition-colors">
                <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary group-hover:scale-110 transition-transform">
                  <Icon className="h-7 w-7" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-4 font-display">{title} Professionals</h3>
                <p className="text-base text-ink-soft leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sectors Grid */}
      <section className="py-24">
        <div className="container-x">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
            <div className="max-w-2xl">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-sm text-primary font-display">
                Sector Networks
              </div>
              <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">
                Built for every sector of work.
              </h2>
            </div>
            <p className="text-xl text-ink-soft max-w-xl">
              JWork can organize workers, professionals, and service providers across all major economic sectors into AI-powered cooperative ecosystems.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {sectors.map(({ name, icon: Icon }) => (
              <div key={name} className="group rounded-3xl border border-border bg-card p-8 shadow-soft transition-all hover:shadow-elevated hover:-translate-y-1">
                <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-background border border-border text-foreground transition-colors group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-3 font-display">{name}</h3>
                <p className="text-base text-ink-soft leading-relaxed">
                  AI-powered workforce coordination, cooperative ownership, and service income opportunities.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 border-t border-border">
        <div className="container-x">
          <div className="rounded-[3rem] bg-card border border-border shadow-elevated p-10 sm:p-16 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-primary/5 pointer-events-none" />
            <div className="relative z-10 max-w-3xl mx-auto">
              <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-foreground mb-8">
                The future of work should belong to the workforce.
              </h2>
              <p className="text-2xl text-ink-soft mb-12">
                Join JWork and become part of a People-First AI economy where workers own the technology, share prosperity, and build secure futures together.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <button className="btn-primary text-lg px-8 py-4">
                  Join JWork Now
                </button>
                <button className="btn-secondary text-lg px-8 py-4">
                  Become a Sector Partner
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
