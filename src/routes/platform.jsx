import { createFileRoute } from "@tanstack/react-router";
import { PageShell, SectionHeader } from "@/components/page-shell";
import {
  Brain, Workflow, Mic, CalendarClock, Repeat, Activity, Building2, Tablet, ArrowRight,
} from "lucide-react";

export const Route = createFileRoute("/platform")({
  head: () => ({
    meta: [
      { title: "Jana AI Platform — The Intelligence Behind JanaOne" },
      { name: "description", content: "Jana AI orchestrates services, workflows, scheduling, voice, and operations across the JanaOne community ecosystem." },
      { property: "og:title", content: "Jana AI Platform" },
      { property: "og:description", content: "AI orchestration for connected community infrastructure." },
    ],
  }),
  component: PlatformPage,
});

const modules = [
  {
    icon: Brain, title: "AI Orchestration Engine",
    body: "The intelligence layer that interprets requests, sequences services, and coordinates outcomes across the entire JanaOne ecosystem.",
    points: ["Request understanding", "Multi-service sequencing", "Outcome-driven coordination", "Continuous learning"],
  },
  {
    icon: Workflow, title: "Workflow Coordination",
    body: "Mobility, home, healthcare, deliveries, and workforce flows orchestrated into a single intelligent plan.",
    points: ["Cross-sector workflows", "Real-time re-routing", "Dependency-aware sequencing", "Exception handling"],
  },
  {
    icon: Mic, title: "Voice & Multilingual Interaction",
    body: "Talk to JanaOne the way you talk to your community — naturally, in your language.",
    points: ["Natural voice input", "Multilingual support", "Conversational handoff", "Hands-free coordination"],
  },
  {
    icon: CalendarClock, title: "Intelligent Scheduling",
    body: "Schedules that understand households, work patterns, and recurring demand — and adapt automatically.",
    points: ["Household-aware scheduling", "Conflict resolution", "Adaptive timing", "Calendar integration"],
  },
  {
    icon: Repeat, title: "Recurring Workflow Automation",
    body: "Automates the routines that shape everyday life — commutes, cleaning cycles, prescriptions, deliveries.",
    points: ["Recurring service plans", "Standing orders", "Pattern recognition", "Set-once, run-forever flows"],
  },
  {
    icon: Activity, title: "Real-Time Operational Coordination",
    body: "Live operational intelligence across drivers, pros, vehicles, and JanaOne Centers.",
    points: ["Live dispatch", "Capacity balancing", "Live status & ETA", "Operational visibility"],
  },
  {
    icon: Building2, title: "Community Operations Infrastructure",
    body: "The platform foundation that powers JanaOne Centers and local ecosystem operations.",
    points: ["Center operations", "Workforce coordination", "Local merchant integration", "Civic interoperability"],
  },
  {
    icon: Tablet, title: "JTab for Service & Support Professionals",
    body: "The on-the-ground interface for drivers, service pros, and JanaOne Center staff.",
    points: ["Job sequencing", "Earnings visibility", "Customer context", "In-the-field coordination"],
  },
];

function PlatformPage() {
  return (
    <PageShell>
      <section className="relative overflow-hidden bg-hero">
        <div className="absolute inset-0 grid-bg opacity-60" />
        <div className="container-x relative py-24 md:py-32">
          <div className="max-w-3xl">
            <span className="inline-flex rounded-full border border-border bg-card/80 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-ink-soft backdrop-blur">
              Jana AI Platform
            </span>
            <h1 className="mt-6 font-display text-5xl font-semibold leading-[1.05] tracking-tight text-ink md:text-7xl">
              The Intelligence Behind the <span className="text-gradient">JanaOne Ecosystem.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft">
              Jana AI is the orchestration platform powering connected communities — coordinating services,
              workflows, scheduling, voice, and operations into one intelligent fabric.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-background py-24">
        <div className="container-x">
          <SectionHeader
            eyebrow="Platform Modules"
            title="A complete operating layer for community infrastructure."
            description="Eight integrated capabilities, designed to coordinate everyday life at the scale of a city."
          />
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {modules.map((m) => (
              <div key={m.title} className="rounded-3xl border border-border bg-card p-8 shadow-soft transition-shadow hover:shadow-elevated">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent-gradient text-primary-foreground shadow-glow">
                    <m.icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-xl font-semibold text-ink">{m.title}</h3>
                </div>
                <p className="mt-5 text-sm leading-relaxed text-ink-soft">{m.body}</p>
                <ul className="mt-6 grid gap-2 sm:grid-cols-2">
                  {m.points.map((p) => (
                    <li key={p} className="flex items-start gap-2 text-sm text-ink">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-dark-gradient py-24 text-primary-foreground">
        <div className="container-x grid items-center gap-10 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-4xl font-semibold leading-tight md:text-5xl">
              Operational intelligence at community scale.
            </h2>
            <p className="mt-5 text-lg text-primary-foreground/80">
              Jana AI doesn't just answer questions. It coordinates the real-world operations behind every outcome.
            </p>
          </div>
          <div className="flex justify-start lg:justify-end">
            <a href="/partners" className="inline-flex items-center gap-2 rounded-xl bg-accent px-6 py-3.5 text-sm font-semibold text-accent-foreground shadow-elevated hover:-translate-y-0.5">
              Partner With Us <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
