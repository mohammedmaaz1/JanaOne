import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { PageShell } from "@/components/page-shell";
import { 
  Building2, Briefcase, Car, Store, HeartPulse, GraduationCap, Cpu, 
  ArrowRight, CheckCircle2, AlertTriangle, Users, Sparkles, Building, Play
} from "lucide-react";

export const Route = createFileRoute("/partners")({
  head: () => ({
    meta: [
      { title: "Partners — Building the JanaOne Ecosystem Together" },
      { name: "description", content: "JanaOne is designed as a collaborative ecosystem, bringing together cities, employers, transportation providers, and local businesses." },
      { property: "og:title", content: "JanaOne Partners" },
      { property: "og:description", content: "Building the JanaOne Ecosystem Together." },
    ],
  }),
  component: PartnersPage,
});

function PartnersPage() {
  const [activeTab, setActiveTab] = useState("city");

  const tabData = {
    city: {
      title: "City & Government Partnerships",
      icon: Building2,
      subtitle: "JanaOne can support cities and local governments by helping coordinate:",
      items: [
        "community mobility",
        "first-mile and last-mile transportation",
        "workforce transportation",
        "senior transportation",
        "community services",
        "resident assistance programs",
        "local service coordination",
        "transportation hub activation",
        "public-private partnerships"
      ],
      collabLabel: "Possible Collaboration Areas",
      collabs: [
        "park-and-ride locations",
        "transportation corridors",
        "workforce access programs",
        "underutilized public spaces",
        "smart community initiatives",
        "mobility pilots",
        "senior support programs",
        "local service delivery coordination"
      ],
      benefitsLabel: "Benefits for Cities",
      benefits: [
        "improved local coordination",
        "reduced transportation inefficiency",
        "better workforce mobility",
        "stronger local partnerships",
        "support for local economic activity",
        "more efficient use of existing infrastructure"
      ]
    },
    employer: {
      title: "Employer Partnerships",
      icon: Briefcase,
      subtitle: "Many employers struggle with: workforce transportation, shift scheduling challenges, employee commute reliability, workforce retention, access to affordable transportation. JanaOne helps employers coordinate:",
      items: [
        "employee transportation",
        "recurring commuter programs",
        "shift transportation",
        "local workforce access",
        "event transportation",
        "workforce scheduling support"
      ],
      benefitsLabel: "Benefits for Employers",
      benefits: [
        "improved workforce reliability",
        "reduced transportation barriers",
        "better employee access",
        "recurring transportation coordination",
        "stronger local workforce participation"
      ]
    },
    transportation: {
      title: "Transportation & Mobility Partnerships",
      icon: Car,
      subtitle: "JanaOne works with transportation and mobility partners to create coordinated local mobility ecosystems. Potential partners include: rideshare operators, shuttle operators, transit systems, driver cooperatives, fleet operators, autonomous vehicle companies, charging infrastructure providers, parking operators.",
      collabLabel: "Partnership Opportunities",
      collabs: [
        "recurring commuter programs",
        "event transportation",
        "first-mile / last-mile connectivity",
        "neighborhood mobility programs",
        "park-and-ride integration",
        "autonomous mobility readiness",
        "coordinated local dispatch"
      ],
      benefitsLabel: "Benefits",
      benefits: [
        "better vehicle utilization",
        "recurring demand generation",
        "coordinated routing",
        "local operational support",
        "stronger community integration"
      ]
    },
    business: {
      title: "Local Business Partnerships",
      icon: Store,
      subtitle: "JanaOne helps local businesses become part of the community ecosystem. Possible partners include: restaurants, grocery stores, repair businesses, pharmacies, retailers, local service companies, shopping centers, apartment communities, coworking spaces.",
      collabLabel: "Partnership Opportunities",
      collabs: [
        "recurring delivery programs",
        "local commerce integration",
        "workforce support",
        "community promotions",
        "member programs",
        "sponsorships",
        "JanaOne Center collaboration",
        "service coordination programs"
      ],
      benefitsLabel: "Benefits for Businesses",
      benefits: [
        "recurring local customers",
        "community visibility",
        "operational coordination",
        "recurring delivery demand",
        "stronger local engagement"
      ]
    },
    healthcare: {
      title: "Healthcare & Wellness Partnerships",
      icon: HeartPulse,
      subtitle: "JanaOne helps healthcare providers improve coordination around non-emergency patient support. Possible partners include: clinics, telehealth providers, diagnostic labs, pharmacies, wellness providers, senior care providers, home healthcare providers.",
      collabLabel: "Partnership Opportunities",
      collabs: [
        "appointment coordination",
        "transportation support",
        "recurring care programs",
        "medication coordination",
        "senior wellness support",
        "follow-up coordination"
      ],
      benefitsLabel: "Benefits",
      benefits: [
        "reduced missed appointments",
        "improved patient coordination",
        "better transportation access",
        "recurring patient engagement"
      ]
    },
    education: {
      title: "Educational & Workforce Development Partnerships",
      icon: GraduationCap,
      subtitle: "JanaOne can help educational institutions and workforce organizations coordinate: student transportation, training programs, workforce access, internship coordination, community learning programs, local workforce development. Possible partners include:",
      items: [
        "universities",
        "colleges",
        "training centers",
        "workforce development organizations",
        "skill development programs",
        "professional associations"
      ]
    },
    technology: {
      title: "Technology & Platform Partnerships",
      icon: Cpu,
      subtitle: "JanaOne collaborates with technology partners that help strengthen local community infrastructure. Potential partnership areas include:",
      items: [
        "AI systems",
        "mapping and routing",
        "payment systems",
        "telehealth integration",
        "scheduling systems",
        "fleet systems",
        "IoT and smart infrastructure",
        "charging systems",
        "communication platforms",
        "hardware devices"
      ],
      benefitsLabel: "Benefits",
      benefits: [
        "real-world ecosystem deployment",
        "recurring operational use cases",
        "local infrastructure integration",
        "community-scale pilots"
      ]
    }
  };

  const active = tabData[activeTab];

  return (
    <PageShell>
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-hero pt-24 pb-28 md:pt-32 md:pb-36 border-b border-border">
        <div className="absolute inset-0 grid-bg opacity-30" />
        <div className="absolute top-[30%] left-[20%] w-[500px] h-[500px] rounded-full bg-primary/5 blur-[100px] pointer-events-none" />

        <div className="container-x relative">
          <div className="max-w-4xl">
            {/* Tag badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm font-semibold uppercase tracking-wider text-primary shadow-glow mb-8 animate-pulse font-display">
              <span className="h-2 w-2 rounded-full bg-[#08d6d6]" />
              Building the JanaOne Ecosystem Together
            </div>

            <h1 className="font-display text-5xl font-extrabold leading-[1.05] tracking-tight text-foreground md:text-7xl lg:text-8xl">
              Partnerships That Build <br />
              <span className="text-gradient">Connected Communities</span>
            </h1>

            <p className="mt-8 text-lg leading-relaxed text-ink-soft md:text-xl max-w-3xl">
              JanaOne is designed as a collaborative ecosystem. The platform brings together a diverse array of stakeholders to build smarter, more connected, and more efficient local communities.
            </p>

            <div className="mt-8 p-6 rounded-2xl border border-border bg-[#111215]/60 max-w-2xl">
              <p className="text-sm font-bold uppercase tracking-wider text-[#08d6d6] mb-3 font-display">The platform brings together:</p>
              <div className="grid gap-2 grid-cols-2 sm:grid-cols-3">
                {[
                  "cities", "employers", "transportation providers", "local businesses", 
                  "workforce organizations", "healthcare providers", "educational institutions", 
                  "technology companies", "service professionals", "community organizations"
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-base text-foreground">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#08d6d6]" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <p className="mt-6 text-base leading-relaxed text-ink-soft max-w-2xl">
              JanaOne helps these stakeholders work together through AI-powered coordination, recurring service programs, and local operational infrastructure.
            </p>

            <p className="mt-4 text-lg font-bold text-[#08d6d6] font-display">
              The goal is simple: Build smarter, more connected, and more efficient local communities.
            </p>

            <div className="mt-8">
              <Link
                to="/"
                hash="early-access"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 text-sm font-bold uppercase tracking-wider text-primary-foreground shadow-glow transition-transform hover:-translate-y-0.5 hover:opacity-90"
              >
                Become a JanaOne Partner <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* WHY PARTNER WITH JANAONE */}
      <section className="bg-background py-24 border-b border-border">
        <div className="container-x">
          <div className="grid gap-12 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6">
              <span className="text-sm font-bold uppercase tracking-widest text-[#08d6d6] font-display">The Isolation Gap</span>
              <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-foreground">
                Why Partner With JanaOne?
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink-soft">
                Today, most community services operate in isolation. Transportation, workforce access, local commerce, healthcare support, home services, and community programs are fragmented across disconnected systems.
              </p>
              <p className="mt-4 text-base font-semibold text-[#08d6d6] border-l-2 border-[#08d6d6] pl-4 italic">
                JanaOne creates a connected ecosystem where organizations, providers, and communities can coordinate services together.
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="p-6 rounded-3xl border border-border bg-[#111215]/80 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-5">
                  <AlertTriangle className="h-24 w-24" />
                </div>
                <p className="text-sm font-bold uppercase tracking-wider text-red-400 mb-4 font-display">This isolation creates:</p>
                <ul className="space-y-3">
                  {[
                    "operational inefficiency",
                    "rising costs",
                    "transportation problems",
                    "workforce access issues",
                    "underutilized infrastructure",
                    "poor coordination",
                    "inconsistent service experience"
                  ].map((p, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-base text-foreground">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-red-400" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* THE PARTNERSHIP MODEL */}
      <section className="bg-background py-24 border-b border-border">
        <div className="container-x">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-sm font-bold uppercase tracking-widest text-[#08d6d6] font-display">AI-Powered Community Infrastructure</span>
            <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-foreground">
              The JanaOne Partnership Model
            </h2>
            <p className="mt-3 text-base text-ink-soft">
              JanaOne combines four core dimensions to drive local operational harmony.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "Jana AI Platform",
                desc: "The intelligence layer that coordinates workflows, scheduling, recurring programs, providers, updates, and operations."
              },
              {
                title: "JanaOne Centers",
                desc: "Local operational hubs for mobility, workforce, service coordination, and community programs."
              },
              {
                title: "Local Service Ecosystems",
                desc: "Networks of providers, professionals, businesses, organizations, and institutions working together."
              },
              {
                title: "Recurring Community Programs",
                desc: "Long-term coordinated programs that improve efficiency and reduce operational waste."
              }
            ].map((m, idx) => (
              <div key={idx} className="p-6 rounded-3xl border border-border bg-[#111215]/60 hover:border-primary/20 transition-all flex flex-col justify-between">
                <div>
                  <h4 className="text-xl font-bold text-[#08d6d6] font-display">{m.title}</h4>
                  <p className="mt-3 text-base leading-relaxed text-ink-soft">{m.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PARTNERSHIP OPPORTUNITIES (TABS) */}
      <section className="bg-background py-24 border-b border-border">
        <div className="container-x">
          <div className="max-w-3xl mb-12">
            <span className="text-sm font-bold uppercase tracking-widest text-[#08d6d6] font-display">Collaborations</span>
            <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-foreground">
              Partnership Opportunities
            </h2>
            <p className="mt-4 text-base text-ink-soft">
              Explore tailored integration patterns across seven core community sectors.
            </p>
          </div>

          {/* Tab buttons */}
          <div className="flex flex-wrap gap-2 mb-10 border-b border-border/40 pb-6">
            {Object.keys(tabData).map((key) => {
              const TabIcon = tabData[key].icon;
              return (
                <button
                  key={key}
                  onClick={() => setActiveTab(key)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-bold uppercase tracking-wider border transition-all ${
                    activeTab === key
                      ? "bg-primary border-primary text-primary-foreground shadow-glow"
                      : "bg-[#111215]/60 border-border text-ink-soft hover:text-foreground hover:bg-[#111215]"
                  }`}
                >
                  <TabIcon className="h-4 w-4" />
                  <span>{tabData[key].title.split(" ")[0]}</span>
                </button>
              );
            })}
          </div>

          {/* Tab content panel */}
          <div className="p-8 rounded-3xl border border-border bg-[#111215]/80 min-h-[300px]">
            <div className="flex flex-col lg:flex-row gap-8 items-start">
              <div className="lg:w-1/2">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-surface border border-border text-primary shadow-soft mb-6">
                  <active.icon className="h-6 w-6" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-4 font-display">{active.title}</h3>
                <p className="text-base leading-relaxed text-ink-soft mb-6">{active.subtitle}</p>

                {active.items && (
                  <div className="space-y-3">
                    <p className="text-sm font-bold uppercase tracking-wider text-[#08d6d6] font-display">Coordinated areas:</p>
                    <div className="grid gap-2 sm:grid-cols-2">
                      {active.items.map((item, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-base text-foreground">
                          <CheckCircle2 className="h-4 w-4 text-[#08d6d6] shrink-0" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="lg:w-1/2 space-y-6 w-full">
                {active.collabs && (
                  <div className="p-5 rounded-2xl bg-surface border border-border">
                    <p className="text-sm font-bold uppercase tracking-wider text-[#08d6d6] mb-3 font-display">
                      {active.collabLabel || "Opportunities"}
                    </p>
                    <ul className="space-y-2">
                      {active.collabs.map((collab, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-base text-foreground">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" />
                          <span>{collab}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {active.benefits && (
                  <div className="p-5 rounded-2xl bg-surface border border-border">
                    <p className="text-sm font-bold uppercase tracking-wider text-primary mb-3 font-display">
                      {active.benefitsLabel || "Benefits"}
                    </p>
                    <ul className="space-y-2">
                      {active.benefits.map((benefit, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-base text-foreground">
                          <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* JANAONE CENTERS */}
      <section className="bg-background py-24 border-b border-border">
        <div className="container-x">
          <div className="grid gap-12 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7">
              <span className="text-sm font-bold uppercase tracking-widest text-[#08d6d6] font-display">Shared Hub</span>
              <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-foreground">
                JanaOne Centers
              </h2>
              <p className="mt-2 text-lg text-primary font-medium font-display">
                A Shared Community Operations Hub
              </p>
              <p className="mt-4 text-base leading-relaxed text-ink-soft">
                JanaOne Centers provide a physical coordination layer for local ecosystem operations. The center creates local trust, visibility, and operational coordination.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="p-6 rounded-3xl border border-border bg-[#111215]/60">
                <p className="text-sm font-bold uppercase tracking-wider text-[#08d6d6] mb-4 font-display">Depending on the city and programs, the center may support:</p>
                <ul className="space-y-3">
                  {[
                    "mobility coordination",
                    "customer support",
                    "workforce operations",
                    "recurring program management",
                    "local partnerships",
                    "community services",
                    "service professional support",
                    "charging infrastructure",
                    "refreshments and waiting areas"
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-base text-foreground">
                      <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* POWERED BY JANA AI */}
      <section className="bg-background py-24 border-b border-border">
        <div className="container-x">
          <div className="grid gap-12 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6 lg:order-2">
              <span className="text-sm font-bold uppercase tracking-widest text-[#08d6d6] font-display">Intelligence System</span>
              <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-foreground">
                Powered by Jana AI
              </h2>
              <p className="mt-2 text-lg text-primary font-medium font-display">
                The Intelligence Behind the Ecosystem
              </p>
              <p className="mt-4 text-base leading-relaxed text-ink-soft">
                Jana AI powers community logistics behind the scenes, ensuring coordination flows operate seamlessly.
              </p>
              
              <div className="mt-6 p-5 rounded-2xl bg-surface border border-border">
                <p className="text-sm font-bold uppercase tracking-wider text-[#08d6d6] mb-2 font-display">The Platform Philosophy</p>
                <p className="text-lg font-bold text-foreground font-display">
                  AI when you want it. Human support when you need it.
                </p>
                <p className="mt-2 text-base text-ink-soft">
                  JanaOne combines intelligent automation with local human coordination.
                </p>
              </div>
            </div>

            <div className="lg:col-span-6 lg:order-1">
              <div className="p-6 rounded-3xl border border-border bg-[#111215]/80">
                <p className="text-sm font-bold uppercase tracking-wider text-[#08d6d6] mb-4 font-display">Jana AI helps partners coordinate:</p>
                <div className="grid gap-3 sm:grid-cols-2">
                  {[
                    "service requests",
                    "workflows",
                    "recurring programs",
                    "provider assignment",
                    "scheduling",
                    "updates and notifications",
                    "workforce coordination",
                    "delivery operations",
                    "follow-up",
                    "operational visibility"
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2.5 text-base text-foreground">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#08d6d6]" />
                      <span>{item}</span>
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
            <span className="text-sm font-bold uppercase tracking-widest text-[#08d6d6] font-display">Sustainability</span>
            <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-foreground">
              Community Impact
            </h2>
            <p className="mt-2 text-lg text-primary font-medium font-display">
              Building Sustainable Local Infrastructure
            </p>
            <p className="mt-4 text-base leading-relaxed text-ink-soft">
              The platform is designed to help communities benefit from AI while keeping people, local businesses, and service professionals at the center of the ecosystem.
            </p>
          </div>

          <div className="p-6 rounded-3xl border border-border bg-[#111215]/60">
            <p className="text-sm font-bold uppercase tracking-wider text-[#08d6d6] mb-6 font-display">JanaOne partnerships help communities:</p>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                "reduce operational waste",
                "improve transportation coordination",
                "strengthen workforce participation",
                "support local businesses",
                "improve access to services",
                "organize recurring community programs",
                "create more connected local ecosystems"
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

      {/* FINAL CTA SECTION */}
      <section className="bg-dark-gradient py-24 text-foreground relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-20" />
        <div className="container-x relative">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex rounded-full border border-border bg-card/80 px-4 py-1.5 text-sm font-bold uppercase tracking-widest text-[#08d6d6] backdrop-blur font-display">
              Partner With JanaOne
            </span>
            <h2 className="mt-6 font-display text-4xl font-extrabold leading-tight md:text-5xl">
              Let’s Build the Future of Local Services Together
            </h2>
            
            <div className="mt-8 max-w-xl mx-auto p-6 rounded-2xl border border-border bg-[#111215]/80 text-left">
              <p className="text-sm font-bold uppercase tracking-wider text-ink-soft mb-3 font-display">JanaOne is building:</p>
              <ul className="space-y-2 text-base">
                {[
                  "connected communities",
                  "AI-powered coordination systems",
                  "recurring service ecosystems",
                  "workforce infrastructure",
                  "local operational hubs",
                  "community-centered economic systems"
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
                className="inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 text-sm font-bold uppercase tracking-wider text-primary-foreground shadow-glow transition-transform hover:-translate-y-0.5 hover:opacity-90"
              >
                Become a JanaOne Partner <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
