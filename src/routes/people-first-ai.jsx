import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Shield,
  Cpu,
  Activity,
  Building,
  Briefcase,
  Heart,
  Globe,
  AlertTriangle,
  CheckCircle,
  Radio,
  Sparkles,
  Users,
  Smile,
  Compass,
} from "lucide-react";
import { PageShell } from "@/components/page-shell";

export const Route = createFileRoute("/people-first-ai")({
  head: () => ({
    meta: [
      { title: "People-First AI Vision — JanaOne" },
      {
        name: "description",
        content: "At JanaOne, we believe AI must become infrastructure that empowers people, supports workers, and strengthens local communities.",
      },
    ],
  }),
  component: PeopleFirstAIPage,
});

function PeopleFirstAIPage() {
  return (
    <PageShell>
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-hero pt-24 pb-28 md:pt-32 md:pb-36 border-b border-border">
        <div className="absolute inset-0 grid-bg opacity-20" />
        <div className="absolute top-[20%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/5 blur-[120px] pointer-events-none" />

        <div className="container-x relative flex flex-col items-center text-center">
          {/* Active Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm font-semibold uppercase tracking-wider text-primary shadow-glow">
            <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
            Our Core Vision
          </div>

          <h1 className="mt-8 font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-foreground md:text-6xl lg:text-7xl max-w-4xl">
            AI Should Empower People.
            <span className="block mt-2 text-gradient">Not Replace Them.</span>
          </h1>

          <div className="mt-8 max-w-3xl space-y-6 text-base leading-relaxed text-ink-soft md:text-lg">
            <p>
              The future of AI should not belong only to large corporations, centralized platforms, and automated systems that remove people from the economy.
            </p>
            <p>
              At JanaOne, we believe AI must become infrastructure that strengthens communities, supports workers, creates ownership opportunities, and improves everyday life.
            </p>
          </div>

          {/* Slogan strip */}
          <div className="mt-12 p-6 rounded-3xl border border-primary/10 bg-primary/5 max-w-2xl text-center shadow-glow">
            <h4 className="text-sm font-bold uppercase tracking-widest text-primary">Ethos Statement</h4>
            <p className="mt-2 text-lg font-bold text-foreground">
              Work Less. Earn More. Live Better.
            </p>
            <p className="mt-1 text-sm text-ink-soft">
              AI should reduce human struggle — not eliminate human participation.
            </p>
          </div>
        </div>
      </section>

      {/* NEW ECONOMIC MODEL */}
      <section className="bg-background py-20 border-b border-border">
        <div className="container-x">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-display text-3xl font-extrabold leading-tight text-foreground md:text-5xl">
              A New Economic Model for the AI Era
            </h2>
            <p className="mt-4 text-base text-ink-soft">
              We are building a People-First AI ecosystem designed around local value creation.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto">
            {[
              { title: "AI Handles Complexity", desc: "Intelligent coordination engines orchestrate schedules, dispatch, and routing behind the scenes.", icon: Cpu },
              { title: "Professionals Gain Productivity", desc: "Technology assists support agents, service workers, and local businesses to work smarter.", icon: Sparkles },
              { title: "Communities Gain Infrastructure", desc: "Fragmented service layers are unified into permanent physical and digital community utilities.", icon: Building },
              { title: "Workers Gain Ownership", desc: "System efficiency yields cooperative dividends, data equity, and localized platform shares.", icon: Users },
              { title: "Local Businesses Stay Competitive", desc: "Small shops gain enterprise-grade logistics and customer access to survive platform monopolies.", icon: Briefcase },
              { title: "Technology Serves Humanity", desc: "A human-first architecture designed strictly to automate operational friction, not displacement.", icon: Smile },
            ].map((item, idx) => (
              <div key={idx} className="p-6 rounded-3xl border border-border bg-[#111215]/60 hover:border-primary/20 transition-all flex flex-col justify-between">
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-surface border border-border text-primary">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-6 text-base font-bold text-foreground">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-soft">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* THE PROBLEM */}
      <section className="bg-background py-20 border-b border-border">
        <div className="container-x grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-destructive/20 bg-destructive/5 px-4 py-1.5 text-sm font-semibold uppercase tracking-wider text-[#f65c5c] mb-6">
              <AlertTriangle className="h-3.5 w-3.5" />
              The Centralization Threat
            </div>
            <h2 className="font-display text-3xl font-extrabold leading-tight text-foreground md:text-5xl">
              The AI Economy Is Becoming Centralized
            </h2>
            <p className="mt-6 text-base leading-relaxed text-ink-soft">
              Today, most AI systems are being designed around: labor replacement, centralized ownership, platform monopolies, AI-first companies, automation-first economics, extraction of local wealth, and reducing human interaction.
            </p>
            <p className="mt-4 text-base leading-relaxed text-ink-soft">
              Large technology companies are building AI systems that can automate customer service, transportation coordination, software development, operations management, logistics, scheduling, support workflows, and knowledge work.
            </p>

            <div className="mt-8 p-6 rounded-3xl border border-destructive/10 bg-destructive/5">
              <h4 className="text-sm font-bold uppercase tracking-widest text-[#f65c5c]">The Risk Matrix</h4>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                This creates a future where efficiencies only benefit companies, workers lose income, local businesses cannot compete, and communities become dependent on centralized platforms. The disruption will not happen equally. Some cities will adapt quickly, while others will experience economic instability, unemployment, and fragmentation.
              </p>
            </div>
          </div>

          <div className="p-8 rounded-3xl border border-border bg-[#111215]/80 relative overflow-hidden">
            <h3 className="text-sm font-bold uppercase tracking-widest text-primary mb-6">System Disconnects We Reject</h3>
            <ul className="space-y-4">
              {[
                "Centralized wealth concentration that extracts local capital.",
                "Automation-first systems that aggressively eliminate labor.",
                "Platform monopolies with opaque, non-cooperative governance.",
                "Extreme job displacement without worker retraining paths.",
                "Local business exclusion from modern operational tools."
              ].map((point, idx) => (
                <li key={idx} className="flex gap-3 text-sm text-ink-soft">
                  <span className="h-5 w-5 shrink-0 rounded-full bg-destructive/10 text-[#f65c5c] flex items-center justify-center font-bold text-xs">!</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* OUR VISION */}
      <section className="bg-background py-20 border-b border-border">
        <div className="container-x text-center">
          <h2 className="font-display text-3xl font-extrabold leading-tight text-foreground md:text-5xl mb-12">
            People-First AI Infrastructure
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-5 max-w-5xl mx-auto mb-16">
            {[
              { label: "Community", desc: "Local operational hubs and coordination tools." },
              { label: "Economic", desc: "Circulating wealth and income opportunities locally." },
              { label: "Workforce", desc: "Supporting workers instead of replacing them." },
              { label: "Knowledge", desc: "Providing open, localized support documentation." },
              { label: "Coordination", desc: "Connecting providers dynamically behind the scenes." }
            ].map((p, idx) => (
              <div key={idx} className="p-6 rounded-2xl border border-border bg-[#111215]/40 hover:border-primary/20 transition-all">
                <h4 className="text-sm font-bold uppercase tracking-wider text-primary">{p.label}</h4>
                <p className="mt-2 text-base text-ink-soft">{p.desc}</p>
              </div>
            ))}
          </div>

          <div className="max-w-4xl mx-auto p-8 rounded-3xl border border-border bg-[#111215]/60 text-left">
            <h3 className="text-lg font-bold text-foreground mb-6">Instead of replacing people, AI should:</h3>
            <div className="grid gap-6 sm:grid-cols-2">
              <ul className="space-y-4">
                {[
                  "Organize services intelligently across providers",
                  "Coordinate support professionals and operators",
                  "Reduce operational waste and carbon footprints",
                  "Automate administrative, repetitive coordination tasks"
                ].map((item, idx) => (
                  <li key={idx} className="flex gap-3 text-sm text-ink-soft">
                    <span className="h-2 w-2 rounded-full bg-[#08d6d6] mt-2" />
                    {item}
                  </li>
                ))}
              </ul>
              <ul className="space-y-4">
                {[
                  "Improve physical access to diagnostic and mobility services",
                  "Create long-term recurring income opportunities for workers",
                  "Distribute operational efficiency gains back to the people"
                ].map((item, idx) => (
                  <li key={idx} className="flex gap-3 text-sm text-ink-soft">
                    <span className="h-2 w-2 rounded-full bg-[#08d6d6] mt-2" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* FROM SERVICES TO OUTCOMES */}
      <section className="bg-background py-20 border-b border-border">
        <div className="container-x max-w-4xl text-center">
          <h2 className="font-display text-3xl font-extrabold leading-tight text-foreground md:text-5xl">
            People Do Not Want Tasks. <span className="text-gradient">They Want Outcomes.</span>
          </h2>
          <p className="mt-6 text-base text-ink-soft leading-relaxed max-w-2xl mx-auto">
            The future of AI is not isolated apps, fragmented bookings, or complex interfaces. The future is intelligent orchestration.
          </p>

          <div className="grid gap-8 md:grid-cols-2 mt-12 text-left">
            {/* What people don't want */}
            <div className="p-8 rounded-3xl border border-border bg-[#111215]/80">
              <h4 className="text-sm font-bold uppercase tracking-widest text-[#f65c5c] mb-6">What People Do Not Want</h4>
              <ul className="space-y-4 text-sm text-ink-soft">
                {["Doctor appointments & medical wait times", "Complicated transportation bookings", "Endless intake forms & manual uploads", "Delayed approvals & red tape", "Unreliable service calls & support loops"].map((item, idx) => (
                  <li key={idx} className="flex gap-3">
                    <span className="text-destructive font-bold">✕</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* What people want */}
            <div className="p-8 rounded-3xl border border-border bg-primary/5 border-primary/20 shadow-glow">
              <h4 className="text-sm font-bold uppercase tracking-widest text-primary mb-6">What People Actually Want</h4>
              <ul className="space-y-4 text-sm text-ink-soft">
                {["To get better and stay healthy", "To reach work or school reliably", "To solve domestic problems instantly", "To fully support their families", "To complete important life tasks with ease"].map((item, idx) => (
                  <li key={idx} className="flex gap-3 text-foreground font-semibold">
                    <span className="text-primary font-bold">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* THE PROCESS NEED -> CASE -> COORDINATION -> OUTCOME */}
      <section className="bg-background py-20 border-b border-border">
        <div className="container-x">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-display text-3xl font-extrabold leading-tight text-foreground md:text-5xl">
              The People-First AI Model
            </h2>
            <p className="mt-4 text-base text-ink-soft">
              A seamless flow from user request to coordinated local execution.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 relative">
            <div className="absolute top-[32px] left-[10%] right-[10%] h-[2px] bg-border z-0 hidden lg:block" />
            {[
              { step: "Step 1", label: "A Need Is Shared", desc: "A person speaks, types, or requests support through voice, mobile, or a physical local hub." },
              { step: "Step 2", label: "AI Understands Context", desc: "Jana AI processes intent, urgency, location, language, historical patterns, and related local coordinates." },
              { step: "Step 3", label: "Intelligent Coordination", desc: "The platform dynamically schedules and dispatches cooperative providers, workflows, and routes." },
              { step: "Step 4", label: "The Outcome Is Delivered", desc: "The request is executed, monitored in real-time, and supported locally from start to finish." },
            ].map((p, idx) => (
              <div key={idx} className="flex flex-col items-center text-center px-4 relative z-10">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-surface border-2 border-border text-primary font-display font-bold text-sm shadow-soft">
                  {p.step}
                </div>
                <h3 className="mt-6 text-base font-bold text-foreground">{p.label}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft max-w-[220px]">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HUMAN + AI COLLABORATION */}
      <section className="bg-background py-20 border-b border-border">
        <div className="container-x grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="font-display text-3xl font-extrabold leading-tight text-foreground md:text-5xl">
              AI When You Want It. <span className="text-gradient">Human Support When You Need It.</span>
            </h2>
            <p className="mt-6 text-base leading-relaxed text-ink-soft">
              People-First AI is not anti-technology. It is pro-human coordination. By delegating complex logistical tasks to machine intelligence, we liberate human energy to do what humans do best: provide care, empathy, and localized relationship management.
            </p>
            <p className="mt-4 text-base leading-relaxed text-ink-soft font-semibold">
              The best future is collaborative intelligence.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            {/* Machine */}
            <div className="p-6 rounded-3xl border border-border bg-[#111215]/60">
              <h4 className="text-sm font-bold uppercase tracking-widest text-primary mb-4">What AI Should Do</h4>
              <ul className="space-y-3 text-base text-ink-soft">
                {["Reduce operational friction", "Simplify dispatch complexity", "Improve routing productivity", "Increase resource efficiency", "Manage data indexing"].map((item, idx) => (
                  <li key={idx} className="flex gap-2">
                    <span className="text-primary font-bold">•</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Human */}
            <div className="p-6 rounded-3xl border border-border bg-[#111215]/60">
              <h4 className="text-sm font-bold uppercase tracking-widest text-primary mb-4">What Humans Provide</h4>
              <ul className="space-y-3 text-base text-ink-soft">
                {["Unconditional local trust", "Genuine human empathy", "Operational accountability", "Local understanding", "Relationship management", "Case ownership & support"].map((item, idx) => (
                  <li key={idx} className="flex gap-2">
                    <span className="text-primary font-bold">•</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* NEW WORKFORCE MODEL */}
      <section className="bg-background py-20 border-b border-border">
        <div className="container-x max-w-4xl">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl font-extrabold leading-tight text-foreground md:text-5xl">
              The Two-Income Professional Economy
            </h2>
            <p className="mt-4 text-base text-ink-soft">
              In the People-First AI ecosystem, professionals, operators, and workers benefit in two ways:
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            <div className="p-8 rounded-3xl border border-border bg-[#111215]/60 flex flex-col justify-between">
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-surface border border-border text-primary mb-6">
                  <Briefcase className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-bold text-foreground">1. Service Income</h3>
                <p className="mt-3 text-sm text-ink-soft leading-relaxed">
                  People continue earning standard direct service income from delivery, coordination, operations, and technical assistance:
                </p>
                <ul className="mt-4 space-y-2 text-base text-ink-soft">
                  {["Mobility & smart transportation services", "Healthcare support & wellness management", "Home services & domestic maintenance", "Professional consulting, education & onboarding", "Last-mile local delivery & hub operations"].map((item, idx) => (
                    <li key={idx} className="flex gap-2">
                      <span className="text-primary">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="p-8 rounded-3xl border border-border bg-[#111215]/60 flex flex-col justify-between">
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-surface border border-border text-primary mb-6">
                  <Building className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-bold text-foreground">2. Platform Participation</h3>
                <p className="mt-3 text-sm text-ink-soft leading-relaxed">
                  Workers, professionals, and operators participate directly in the efficiency gains and platform ownership of the local ecosystem:
                </p>
                <ul className="mt-4 space-y-2 text-base text-ink-soft">
                  {["Cooperative local ownership shares", "Regular platform efficiency dividends", "Operational management coordinates", "Local infrastructure participation nodes", "Data governance & localized franchise gains"].map((item, idx) => (
                    <li key={idx} className="flex gap-2">
                      <span className="text-primary">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-12 text-center text-sm font-bold text-foreground italic">
            "AI efficiencies should be shared with the people who make the system work."
          </div>
        </div>
      </section>

      {/* WHY THIS MATTERS */}
      <section className="bg-background py-20 border-b border-border">
        <div className="container-x">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-display text-3xl font-extrabold leading-tight text-foreground md:text-5xl">
              AI Will Reshape Society
            </h2>
            <p className="mt-4 text-base text-ink-soft font-semibold">
              The question is not whether AI will transform the economy. The real question is: Who benefits from the transformation?
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 max-w-4xl mx-auto">
            {/* Scenario A */}
            <div className="p-8 rounded-3xl border border-border bg-[#111215]/80">
              <h3 className="text-sm font-bold uppercase tracking-widest text-[#f65c5c] mb-6">Centralized AI Monopolies</h3>
              <ul className="space-y-4 text-sm text-ink-soft">
                {["Local capital is extracted to centralized technology firms.", "Workers lose structural leverage and income opportunities.", "Local community businesses are pushed out by software algorithms.", "Public services become dependent on non-local platforms."].map((item, idx) => (
                  <li key={idx} className="flex gap-3">
                    <span className="text-destructive font-bold">✕</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Scenario B */}
            <div className="p-8 rounded-3xl border border-border bg-primary/5 border-primary/20 shadow-glow">
              <h3 className="text-sm font-bold uppercase tracking-widest text-primary mb-6">People-First AI Infrastructure</h3>
              <ul className="space-y-4 text-sm text-ink-soft">
                {["Local economies become highly resilient and circulate value.", "Workers become founding stakeholders in local operations.", "Services become more affordable, accessible, and high-quality.", "Human dignity and workforce participation are fully preserved."].map((item, idx) => (
                  <li key={idx} className="flex gap-3 text-foreground font-semibold">
                    <span className="text-primary font-bold">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* OUR SECTORS WE SUPPORT */}
      <section className="bg-background py-20 border-b border-border">
        <div className="container-x text-center max-w-4xl">
          <h2 className="font-display text-3xl font-extrabold leading-tight text-foreground md:text-5xl mb-8">
            The Sectors We Support
          </h2>
          <p className="text-base text-ink-soft mb-12">
            Our People-First AI framework is designed to coordinate operations across multiple sectors:
          </p>

          <div className="flex flex-wrap justify-center gap-3">
            {[
              "Mobility",
              "Healthcare",
              "Education",
              "Government Services",
              "Travel",
              "Banking & Insurance",
              "Home Services",
              "Logistics",
              "Food & Groceries",
              "Workforce Coordination",
              "Local Commerce",
              "Recurring Community Services",
            ].map((sector, idx) => (
              <span
                key={idx}
                className="px-5 py-2.5 rounded-full border border-border bg-surface text-sm font-semibold text-foreground hover:border-primary/30 transition-colors"
              >
                {sector}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* JOIN THE MOVEMENT */}
      <section className="relative overflow-hidden bg-hero py-24 border-b border-border">
        <div className="absolute inset-0 grid-bg opacity-20" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-primary/5 blur-[100px] pointer-events-none" />

        <div className="container-x relative text-center max-w-4xl">
          <h2 className="font-display text-3xl font-extrabold leading-tight text-foreground md:text-6xl">
            Building the Future Together
          </h2>
          <p className="mt-6 text-base text-ink-soft leading-relaxed max-w-2xl mx-auto">
            The People-First AI movement requires technologists, management professionals, workers, local businesses, educators, cooperatives, investors, governments, and community leaders.
          </p>
          <p className="mt-4 text-lg font-bold text-primary">
            The future should not be built for people. It should be built with people.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              to="/stakeholders"
              className="rounded-full bg-primary px-8 py-4 text-sm font-bold uppercase tracking-wider text-primary-foreground shadow-glow transition-transform hover:-translate-y-0.5 hover:opacity-90"
            >
              Become A Stakeholder
            </Link>
            <Link
              to="/partners"
              className="rounded-full border border-border bg-card/40 backdrop-blur px-8 py-4 text-sm font-bold uppercase tracking-wider text-foreground transition-transform hover:-translate-y-0.5 hover:bg-surface"
            >
              Partner With Us
            </Link>
          </div>

          <div className="mt-16 text-sm uppercase tracking-widest text-ink-soft font-bold space-y-2">
            <div>The AI Era Needs Human-Centered Infrastructure.</div>
            <div className="text-primary font-extrabold">The AI Era Needs People-First AI.</div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
