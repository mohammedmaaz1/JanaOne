import { createFileRoute } from "@tanstack/react-router";
import { PageShell, SectionHeader } from "@/components/page-shell";
import { Cpu, Briefcase, Users, Layers, Building2, Shield, Sparkles, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/stakeholders")({
  head: () => ({
    meta: [
      { title: "Stakeholders — People-First AI Infrastructure" },
      { name: "description", content: "Become a stakeholder in the AI infrastructure of your community. Participation, coordination, ownership, and inclusion." },
      { property: "og:title", content: "JanaOne Stakeholders" },
      { property: "og:description", content: "People-first AI infrastructure network." },
    ],
  }),
  component: StakeholdersPage,
});

const groups = [
  { icon: Cpu, title: "IT Stakeholders",
    body: "Engineers and technologists building, operating, and evolving the Jana AI platform and the community infrastructure that runs on it." },
  { icon: Briefcase, title: "Management Stakeholders",
    body: "Operators leading franchises, JanaOne Centers, partnerships, and community programs across the ecosystem." },
  { icon: Users, title: "Support & Community Stakeholders",
    body: "The people who deliver the work on the ground — drivers, service pros, caregivers, and JanaOne Center support staff." },
];

const pillars = [
  { icon: Layers, title: "Two-Income Ecosystem",
    body: "Earn from operating roles in the community ecosystem — and as a stakeholder in the infrastructure you help build." },
  { icon: Shield, title: "Why This Model Matters",
    body: "AI is reshaping work. JanaOne is built so that automation strengthens communities and includes workers as participants, not casualties." },
  { icon: Building2, title: "A New Kind of Infrastructure Company",
    body: "Not just software. Real coordinated infrastructure for everyday life — locally operated, globally connected." },
  { icon: Sparkles, title: "Stakeholder Advantage",
    body: "Participation in coordinated demand, recurring programs, and the long-term value of community infrastructure." },
];

function StakeholdersPage() {
  return (
    <PageShell>
      <section className="relative overflow-hidden bg-hero">
        <div className="absolute inset-0 grid-bg opacity-60" />
        <div className="container-x relative py-24 md:py-32">
          <div className="max-w-3xl">
            <span className="inline-flex rounded-full border border-border bg-card/80 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-ink-soft backdrop-blur">
              People-First AI Infrastructure
            </span>
            <h1 className="mt-6 font-display text-5xl font-semibold leading-[1.05] tracking-tight text-ink md:text-7xl">
              Become a Stakeholder in the <span className="text-gradient">AI Infrastructure</span> of Your Community.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft">
              JanaOne is built on participation, coordination, community ownership, and workforce inclusion.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-background py-24">
        <div className="container-x">
          <SectionHeader eyebrow="Stakeholder Groups" title="Three pillars of participation." />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {groups.map((g) => (
              <div key={g.title} className="rounded-3xl border border-border bg-card p-8 shadow-soft transition-shadow hover:shadow-elevated">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-ink text-background">
                  <g.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-xl font-semibold text-ink">{g.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">{g.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface py-24">
        <div className="container-x">
          <SectionHeader eyebrow="Why It Matters" title="A new kind of infrastructure company." />
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {pillars.map((p) => (
              <div key={p.title} className="rounded-3xl border border-border bg-card p-8 shadow-soft">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-gradient text-primary-foreground shadow-glow">
                  <p.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-xl font-semibold text-ink">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-dark-gradient py-24 text-primary-foreground">
        <div className="container-x text-center">
          <div className="mx-auto max-w-3xl">
            <h2 className="font-display text-4xl font-semibold leading-tight md:text-5xl">
              Building the Future Together.
            </h2>
            <p className="mt-5 text-lg text-primary-foreground/80">
              Community infrastructure for the AI era — coordinated by people, powered by AI, and owned by participation.
            </p>
            <button className="mt-10 inline-flex items-center gap-2 rounded-xl bg-accent px-6 py-3.5 text-sm font-semibold text-accent-foreground shadow-elevated hover:-translate-y-0.5">
              Become a Stakeholder <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
