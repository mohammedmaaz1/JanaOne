import { createFileRoute } from "@tanstack/react-router";
import { PageShell, SectionHeader } from "@/components/page-shell";
import { Building2, Briefcase, Car, Store, HeartPulse, GraduationCap, Cpu, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/partners")({
  head: () => ({
    meta: [
      { title: "Partners — Building the JanaOne Ecosystem Together" },
      { name: "description", content: "City, employer, mobility, local business, healthcare, workforce, and technology partnerships powering connected communities." },
      { property: "og:title", content: "JanaOne Partners" },
      { property: "og:description", content: "Building the JanaOne ecosystem together." },
    ],
  }),
  component: PartnersPage,
});

const partners = [
  {
    icon: Building2, title: "City & Government Partnerships",
    challenges: ["Congestion and uneven mobility", "Service access inequity", "Autonomous-mobility readiness"],
    opportunities: ["Civic mobility coordination", "Community service programs", "Workforce mobility initiatives"],
    benefits: ["Reduced congestion", "Better service access", "Data-informed planning"],
    collab: ["Pilot districts", "Public-private mobility programs", "Civic JanaOne Centers"],
  },
  {
    icon: Briefcase, title: "Employer Partnerships",
    challenges: ["Employee commute friction", "Family-care responsibilities", "Workforce wellbeing"],
    opportunities: ["Commute programs", "Family-life coordination", "Workforce mobility benefits"],
    benefits: ["Higher retention", "Improved productivity", "Better work-life support"],
    collab: ["Employer commute plans", "On-site JanaOne integration", "Recurring workforce programs"],
  },
  {
    icon: Car, title: "Transportation & Mobility Partnerships",
    challenges: ["Idle capacity", "Uncoordinated demand", "Last-mile gaps"],
    opportunities: ["Shared coordination", "Recurring route programs", "Autonomous mobility readiness"],
    benefits: ["Higher utilization", "Predictable demand", "Lower per-trip cost"],
    collab: ["Fleet integration", "Driver coordination", "JanaOne Center participation"],
  },
  {
    icon: Store, title: "Local Business Partnerships",
    challenges: ["Lost spend to distant platforms", "High last-mile costs", "Limited recurring demand"],
    opportunities: ["Community storefronts", "Local delivery", "Subscription / recurring orders"],
    benefits: ["More local spend", "Lower last-mile cost", "Direct community reach"],
    collab: ["Merchant onboarding", "Coordinated local delivery", "Recurring purchase programs"],
  },
  {
    icon: HeartPulse, title: "Healthcare & Wellness Partnerships",
    challenges: ["Missed appointments", "Transport friction", "Caregiver fatigue"],
    opportunities: ["Appointment coordination", "Pharmacy & wellness logistics", "Caregiver support"],
    benefits: ["Continuity of care", "Better adherence", "Caregiver relief"],
    collab: ["Provider integration", "Recurring transport programs", "Wellness coordination"],
  },
  {
    icon: GraduationCap, title: "Education & Workforce Development Partnerships",
    challenges: ["Access to opportunity", "Workforce readiness", "Local talent pipelines"],
    opportunities: ["Workforce coordination", "Training pathways", "Local opportunity access"],
    benefits: ["Workforce inclusion", "Local economic growth", "Pathways to participation"],
    collab: ["Training programs", "JanaOne Center workforce roles", "Community development"],
  },
  {
    icon: Cpu, title: "Technology & Platform Partnerships",
    challenges: ["Siloed systems", "Limited interoperability", "Operational fragmentation"],
    opportunities: ["Ecosystem integrations", "Joint coordination layers", "Operational interoperability"],
    benefits: ["Reach", "Shared infrastructure", "Coordinated value delivery"],
    collab: ["Platform integration", "Joint deployments", "Co-developed operational tools"],
  },
];

function PartnersPage() {
  return (
    <PageShell>
      <section className="relative overflow-hidden bg-hero">
        <div className="absolute inset-0 grid-bg opacity-60" />
        <div className="container-x relative py-24 md:py-32">
          <div className="max-w-3xl">
            <span className="inline-flex rounded-full border border-border bg-card/80 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-ink-soft backdrop-blur">
              Partnerships
            </span>
            <h1 className="mt-6 font-display text-5xl font-semibold leading-[1.05] tracking-tight text-ink md:text-7xl">
              Building the JanaOne <span className="text-gradient">Ecosystem Together.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft">
              JanaOne is built with cities, employers, mobility operators, local businesses, healthcare providers,
              workforce institutions, and technology partners.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-background py-24">
        <div className="container-x space-y-8">
          {partners.map((p) => (
            <div key={p.title} className="rounded-3xl border border-border bg-card p-8 shadow-soft md:p-10">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-ink text-background">
                  <p.icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-2xl font-semibold tracking-tight text-ink md:text-3xl">{p.title}</h3>
              </div>
              <div className="mt-8 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
                <Col label="Challenges" items={p.challenges} />
                <Col label="Partnership Opportunities" items={p.opportunities} />
                <Col label="Benefits" items={p.benefits} />
                <Col label="Collaboration Areas" items={p.collab} />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-dark-gradient py-24 text-primary-foreground">
        <div className="container-x text-center">
          <SectionHeader align="center" eyebrow="Partner With JanaOne" title="Let's build connected communities together." />
          <div className="mt-10">
            <button className="inline-flex items-center gap-2 rounded-xl bg-accent px-6 py-3.5 text-sm font-semibold text-accent-foreground shadow-elevated hover:-translate-y-0.5">
              Become a Partner <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>
    </PageShell>
  );
}

function Col({ label, items }: { label: string; items: string[] }) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-wider text-ink-soft">{label}</p>
      <ul className="mt-3 space-y-2">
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
