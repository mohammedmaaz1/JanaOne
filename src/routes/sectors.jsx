import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell } from "@/components/page-shell";
import { 
  Car, Home, HeartPulse, Briefcase, Utensils, ShoppingCart, Shield, ArrowRight, CheckCircle2 
} from "lucide-react";

export const Route = createFileRoute("/sectors")({
  head: () => ({
    meta: [
      { title: "Sectors — One Platform. Many Sectors. One Connected Life." },
      { name: "description", content: "JanaOne is organized into sector-based J Brands. Each J Brand focuses on one major area of everyday life and uses Jana AI to coordinate services." },
      { property: "og:title", content: "JanaOne Sectors" },
      { property: "og:description", content: "One Platform. Many Sectors. One Connected Life." },
    ],
  }),
  component: SectorsPage,
});

function SectorsPage() {
  const sectors = [
    {
      brand: "JMobility",
      subtitle: "Smart Mobility & Transportation",
      overview: "JMobility helps communities organize daily transportation in a smarter, more affordable, and coordinated way.",
      services: [
        "On-demand rides", "scheduled rides", "shared rides", "commuter transportation", 
        "event transportation", "carpool", "vanpool", "airport rides", "public transport connection", 
        "first-mile and last-mile rides", "vehicle rental", "vehicle maintenance", "parking", 
        "charging", "towing", "and local delivery"
      ],
      recurring: [
        "Daily work commute", "school transportation", "senior rides", "employee shuttle", 
        "weekly medical rides", "airport membership rides", "event transportation plans"
      ],
      benefits: [
        "Lower transportation cost", "better driver utilization", "less waiting", 
        "safer local mobility", "reduced traffic waste", "and stronger income opportunities for local drivers"
      ],
      ai: "Jana AI understands the travel need, groups similar rides, schedules drivers, connects public transport, manages recurring routes, and tracks the complete mobility case until completion.",
      icon: Car
    },
    {
      brand: "JHome",
      subtitle: "Home & Everyday Services",
      overview: "JHome coordinates trusted home and daily-life services through local JanaOne Centers and verified service professionals.",
      services: [
        "House cleaning", "repairs", "plumbing", "electrical work", "appliance service", 
        "landscaping", "pest control", "moving help", "laundry", "handyman services", 
        "senior home support", "child support coordination", "and maintenance contracts"
      ],
      recurring: [
        "Weekly cleaning", "monthly home maintenance", "seasonal landscaping", 
        "annual appliance checkup", "apartment move-in support", "senior household assistance"
      ],
      benefits: [
        "Reliable service", "lower cost through local scheduling", "less travel waste for workers", 
        "better quality control", "and trusted support for families"
      ],
      ai: "Jana AI converts home needs into service cases, assigns professionals, schedules visits, tracks work status, manages parts or supplies, and follows up after completion.",
      icon: Home
    },
    {
      brand: "JHealth",
      subtitle: "Healthcare Coordination",
      overview: "JHealth helps members coordinate non-emergency healthcare needs from request to recovery.",
      services: [
        "Doctor appointment coordination", "telehealth support", "diagnostic lab scheduling", 
        "pharmacy coordination", "home sample collection", "prescription follow-up", 
        "elderly care coordination", "wellness programs", "and recovery tracking"
      ],
      recurring: [
        "Diabetes care support", "senior monthly checkups", "prescription refill reminders", 
        "physiotherapy sessions", "preventive health packages", "chronic care coordination"
      ],
      benefits: [
        "Less confusion", "faster coordination", "better follow-up", 
        "improved access for seniors and families", "and reduced missed appointments"
      ],
      ai: "Jana AI understands the health need, creates a care workflow, coordinates doctors, labs, pharmacy, transport, reminders, and follow-up support.",
      icon: HeartPulse
    },
    {
      brand: "JWork",
      subtitle: "Workforce Services",
      overview: "JWork helps workers, professionals, employers, and local businesses coordinate work, training, staffing, and service opportunities.",
      services: [
        "Local job matching", "gig work coordination", "training programs", "worker onboarding", 
        "certification support", "employer transportation", "workforce scheduling", 
        "HR support", "cooperative workforce management", "and service professional networks"
      ],
      recurring: [
        "Employer staffing support", "weekly worker scheduling", "training cohorts", 
        "local service professional programs", "workforce transportation plans", "monthly compliance support"
      ],
      benefits: [
        "Better work access", "reduced worker overhead", "more stable income", 
        "organized local workforce pools", "and stronger employer support"
      ],
      ai: "Jana AI matches skills, availability, location, training needs, employer demand, and service opportunities into organized workforce cases.",
      icon: Briefcase
    },
    {
      brand: "JFood",
      subtitle: "Food & Grocery Coordination",
      overview: "JFood helps families and communities coordinate food, groceries, meal support, and recurring household purchases.",
      services: [
        "Grocery ordering", "local grocery delivery", "recurring grocery plans", "meal delivery", 
        "community food programs", "family meal subscriptions", "bulk purchase programs", 
        "senior grocery support", "and special diet coordination"
      ],
      recurring: [
        "Weekly grocery basket", "monthly household essentials", "senior meal delivery", 
        "school lunch support", "family food plan", "community bulk buying program"
      ],
      benefits: [
        "Lower cost through planning and group purchase", "reduced delivery waste", 
        "better access to essentials", "and support for local food businesses"
      ],
      ai: "Jana AI understands household needs, builds recurring food and grocery plans, coordinates vendors, delivery, substitutions, reminders, and payments.",
      icon: Utensils
    },
    {
      brand: "JCommerce",
      subtitle: "Local Commerce & Group Purchasing",
      overview: "JCommerce connects members, local businesses, suppliers, and service professionals into a coordinated local marketplace.",
      services: [
        "Local product marketplace", "service supplies", "spare parts", "vehicle accessories", 
        "home repair materials", "appliances", "electronics", "school supplies", 
        "business supplies", "and group purchasing programs"
      ],
      recurring: [
        "Monthly household essentials", "vehicle spares program", "maintenance supplies", 
        "office supplies", "school supplies", "community appliance purchase", "bulk buying clubs"
      ],
      benefits: [
        "Lower prices", "stronger local businesses", "better supply availability", 
        "wholesale access", "additional income opportunities for local cooperatives and service professionals"
      ],
      ai: "Jana AI forecasts demand, combines member needs, coordinates suppliers, manages bulk purchase timing, tracks inventory, and connects purchases to service cases.",
      icon: ShoppingCart
    },
    {
      brand: "JGov",
      subtitle: "Government & Community Services",
      overview: "JGov helps residents access government, civic, nonprofit, and community services through guided support.",
      services: [
        "Application assistance", "document support", "benefit program guidance", "local service requests", 
        "complaint registration", "community programs", "senior services", "immigration support coordination", 
        "utility support", "and public information access"
      ],
      recurring: [
        "Senior benefit checkups", "monthly community service camps", "document renewal reminders", 
        "local issue tracking", "resident support programs", "nonprofit outreach programs"
      ],
      benefits: [
        "Easier access to services", "less paperwork confusion", "better community support", 
        "improved trust", "and stronger connection between residents and local institutions"
      ],
      ai: "Jana AI guides members through eligibility, documents, forms, appointments, status tracking, reminders, and escalation when human support is needed.",
      icon: Shield
    }
  ];

  return (
    <PageShell>
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-hero pt-24 pb-28 md:pt-32 md:pb-36 border-b border-border">
        <div className="absolute inset-0 grid-bg opacity-30" />
        <div className="absolute top-[30%] left-[20%] w-[500px] h-[500px] rounded-full bg-primary/5 blur-[100px] pointer-events-none" />

        <div className="container-x relative">
          <div className="max-w-4xl">
            {/* Tag badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm font-semibold uppercase tracking-wider text-primary shadow-glow mb-8 animate-pulse">
              <span className="h-2 w-2 rounded-full bg-[#08d6d6]" />
              One Platform. Many Sectors. One Connected Life.
            </div>

            <h1 className="font-display text-5xl font-extrabold leading-[1.05] tracking-tight text-foreground md:text-7xl lg:text-8xl">
              Sector-Based <br />
              <span className="text-gradient">J Brands</span>
            </h1>

            <p className="mt-8 text-lg leading-relaxed text-ink-soft md:text-xl max-w-3xl">
              JanaOne is organized into sector-based J Brands. Each J Brand focuses on one major area of everyday life and uses Jana AI to coordinate services, professionals, partners, schedules, payments, and follow-up.
            </p>
          </div>
        </div>
      </section>

      {/* SECTORS GRID */}
      <section className="bg-background py-24 border-b border-border">
        <div className="container-x">
          <div className="space-y-16">
            {sectors.map((s, idx) => {
              const Icon = s.icon;
              return (
                <div key={idx} id={s.brand.toLowerCase()} className="p-8 rounded-3xl border border-border bg-[#111215]/60 hover:border-[#08d6d6]/20 transition-all">
                  <div className="grid gap-8 lg:grid-cols-12 items-start">
                    {/* Left Column: Brand, Overview, AI Coordination */}
                    <div className="lg:col-span-5">
                      <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-surface border border-border text-primary shadow-soft">
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <h3 className="text-2xl font-bold text-foreground">{s.brand}</h3>
                          <p className="text-sm font-semibold text-[#08d6d6]">{s.subtitle}</p>
                        </div>
                      </div>

                      <div className="mt-6">
                        <p className="text-sm font-bold uppercase tracking-wider text-ink-soft mb-2">Overview</p>
                        <p className="text-base leading-relaxed text-foreground">{s.overview}</p>
                      </div>

                      <div className="mt-6 p-4 rounded-xl border border-primary/20 bg-primary/5">
                        <p className="text-sm font-bold uppercase tracking-wider text-[#08d6d6] mb-2">AI Coordination</p>
                        <p className="text-base leading-relaxed text-ink-soft">{s.ai}</p>
                      </div>
                    </div>

                    {/* Right Column: Services, Recurring Examples, Benefits */}
                    <div className="lg:col-span-7 space-y-6">
                      <div>
                        <p className="text-sm font-bold uppercase tracking-wider text-[#08d6d6] mb-3">Services</p>
                        <div className="flex flex-wrap gap-1.5">
                          {s.services.map((service, idy) => (
                            <span key={idy} className="px-2.5 py-1 rounded-md bg-surface border border-border text-sm text-ink-soft">
                              {service}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="grid gap-6 sm:grid-cols-2">
                        <div className="p-5 rounded-2xl bg-surface border border-border">
                          <p className="text-sm font-bold uppercase tracking-wider text-primary mb-3">Recurring Program Examples</p>
                          <ul className="space-y-1.5">
                            {s.recurring.map((rec, idz) => (
                              <li key={idz} className="flex items-start gap-2 text-base text-foreground">
                                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#08d6d6]" />
                                <span>{rec}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="p-5 rounded-2xl bg-surface border border-border">
                          <p className="text-sm font-bold uppercase tracking-wider text-primary mb-3">Benefits</p>
                          <ul className="space-y-1.5">
                            {s.benefits.map((ben, idw) => (
                              <li key={idw} className="flex items-start gap-2 text-base text-foreground">
                                <CheckCircle2 className="h-3.5 w-3.5 text-[#08d6d6] shrink-0 mt-0.5" />
                                <span>{ben}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTOR CLOSING SECTION */}
      <section className="bg-dark-gradient py-24 text-foreground relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-20" />
        <div className="container-x relative text-center">
          <div className="max-w-3xl mx-auto">
            <span className="inline-flex rounded-full border border-border bg-card/80 px-4 py-1.5 text-sm font-bold uppercase tracking-widest text-[#08d6d6] backdrop-blur">
              Page Closing Section
            </span>
            <h2 className="mt-6 font-display text-4xl font-extrabold leading-tight md:text-5xl">
              JanaOne Organizes Life by Sectors
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-soft">
              Every sector has different services, providers, schedules, documents, payments, and follow-up needs. JanaOne brings them together through one connected platform.
            </p>
            <p className="mt-8 text-xl font-bold text-[#08d6d6]">
              You share the need. Jana AI organizes the case. Local professionals deliver the outcome.
            </p>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
