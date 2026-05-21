import { createFileRoute } from "@tanstack/react-router";
import { PageShell, SectionHeader } from "@/components/page-shell";
import { MapPin, Building2, Brain, Users, TrendingUp, Sparkles, ArrowRight, CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/franchise")({
  head: () => ({
    meta: [
      { title: "Franchise — Build the JanaOne Ecosystem in Your City" },
      { name: "description", content: "Launch a JanaOne franchise. Coordinate mobility, services, workforce, and local commerce — powered by Jana AI." },
      { property: "og:title", content: "Launch a JanaOne Franchise" },
      { property: "og:description", content: "Bring community AI infrastructure to your city." },
    ],
  }),
  component: FranchisePage,
});

const sections = [
  { icon: MapPin, title: "What Is a JanaOne Franchise?",
    body: "A locally operated coordination hub for everyday life — bringing the JanaOne ecosystem to a defined community or city, powered by Jana AI." },
  { icon: Building2, title: "What Can the Franchise Organize?",
    body: "Mobility, home services, healthcare coordination, deliveries, workforce, recurring programs, local commerce — all coordinated through the local JanaOne Center." },
  { icon: Sparkles, title: "Why JanaOne?",
    body: "An end-to-end community infrastructure platform — not a single app. AI coordination, physical operations, and recurring programs in one ecosystem." },
  { icon: Brain, title: "Powered by Jana AI",
    body: "Every franchise runs on the same orchestration engine — voice, workflows, scheduling, and operational coordination at community scale." },
  { icon: Building2, title: "The JanaOne Center",
    body: "Mobility hub, workforce coordination center, service operations hub, pickup & drop-off location, driver support center, and autonomous-mobility readiness center." },
  { icon: Users, title: "Who Should Partner?",
    body: "Operators, entrepreneurs, civic builders, and community-minded organizations ready to coordinate everyday infrastructure in their city." },
  { icon: TrendingUp, title: "Revenue Opportunities",
    body: "Coordinated services across mobility, home, healthcare, deliveries, local commerce, and workforce programs — built on recurring demand." },
  { icon: Sparkles, title: "Community Impact",
    body: "Stronger local economies, better mobility access, workforce inclusion, and a community ecosystem ready for the AI era." },
];

const how = [
  "Coordinate services across the community",
  "Operate a JanaOne Center as local infrastructure",
  "Activate recurring programs in mobility, home, healthcare, and commerce",
  "Empower local workers through coordinated opportunities",
  "Prepare the community for autonomous-mobility readiness",
];

function FranchisePage() {
  return (
    <PageShell>
      <section className="relative overflow-hidden bg-hero">
        <div className="absolute inset-0 grid-bg opacity-60" />
        <div className="container-x relative py-24 md:py-32">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex rounded-full border border-border bg-card/80 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-ink-soft backdrop-blur">
                Franchise
              </span>
              <h1 className="mt-6 font-display text-5xl font-semibold leading-[1.05] tracking-tight text-ink md:text-7xl">
                Build the JanaOne Ecosystem in <span className="text-gradient">Your City.</span>
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft">
                Launch a local JanaOne franchise and operate community infrastructure for the AI era — coordinated by Jana AI,
                operated through a JanaOne Center.
              </p>
              <button className="mt-10 inline-flex items-center gap-2 rounded-xl bg-ink px-6 py-3.5 text-sm font-semibold text-background shadow-elevated hover:-translate-y-0.5">
                Apply to Become a JanaOne Franchise Partner <ArrowRight className="h-4 w-4" />
              </button>
            </div>
            <div className="lg:col-span-5">
              <div className="glass rounded-3xl p-7 shadow-elevated">
                <p className="text-xs font-semibold uppercase tracking-wider text-ink-soft">A Franchise Operates</p>
                <ul className="mt-4 space-y-3">
                  {how.map((h) => (
                    <li key={h} className="flex items-start gap-2 text-sm text-ink">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" /> {h}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-background py-24">
        <div className="container-x">
          <SectionHeader
            eyebrow="The Opportunity"
            title="Everything a community needs — coordinated in one place."
          />
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {sections.map((s) => (
              <div key={s.title} className="rounded-3xl border border-border bg-card p-7 shadow-soft transition-shadow hover:shadow-elevated">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-gradient text-primary-foreground shadow-glow">
                  <s.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-base font-semibold text-ink">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-dark-gradient py-24 text-primary-foreground">
        <div className="container-x">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-display text-4xl font-semibold leading-tight md:text-5xl">
              Operate the infrastructure of the AI era.
            </h2>
            <p className="mt-5 text-lg text-primary-foreground/80">
              JanaOne franchises don't run an app. They run community infrastructure — coordinated mobility, services, and workforce
              programs powered by Jana AI.
            </p>
            <button className="mt-10 inline-flex items-center gap-2 rounded-xl bg-accent px-6 py-3.5 text-sm font-semibold text-accent-foreground shadow-elevated hover:-translate-y-0.5">
              Apply to Become a Franchise Partner <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
