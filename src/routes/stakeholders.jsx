import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Terminal,
  BarChart3,
  Megaphone,
  Building,
  ShieldAlert,
  Users,
  Compass,
  CheckCircle,
} from "lucide-react";
import { PageShell } from "@/components/page-shell";

export const Route = createFileRoute("/stakeholders")({
  head: () => ({
    meta: [
      { title: "Stakeholders — People-First AI Infrastructure" },
      { name: "description", content: "Become a stakeholder in the AI infrastructure of your community." },
    ],
  }),
  component: StakeholdersPage,
});

function StakeholdersPage() {
  return (
    <PageShell>
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-hero pt-24 pb-28 md:pt-32 md:pb-36 border-b border-border">
        {/* Tech grid layout background */}
        <div className="absolute inset-0 grid-bg opacity-30" />
        <div className="absolute top-[30%] left-[20%] w-[500px] h-[500px] rounded-full bg-primary/5 blur-[100px] pointer-events-none" />

        <div className="container-x relative grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8 flex flex-col justify-center text-left">
            {/* Green pill badge */}
            <div className="self-start inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary shadow-glow animate-pulse">
              <span className="h-2 w-2 rounded-full bg-[#08d6d6]" />
              Community Ownership
            </div>

            {/* Heading */}
            <h1 className="mt-8 font-display text-5xl font-extrabold leading-[1.05] tracking-tight text-foreground md:text-7xl lg:text-8xl">
              Become a Stakeholder in the <br />
              <span className="text-gradient">AI Infrastructure</span> <br />
              of Your Community
            </h1>

            {/* Subtext */}
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-ink-soft md:text-xl">
              JanaOne represents a people-first AI infrastructure network. We believe that the technological
              foundations of tomorrow's smart cities should be actively shaped, maintained, and owned by the communities they serve.
            </p>

            {/* Buttons */}
            <div className="mt-10 flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto self-start">
              <Link
                to="/"
                hash="early-access"
                className="w-full sm:w-auto text-center rounded-full bg-primary px-8 py-4 text-sm font-bold uppercase tracking-wider text-primary-foreground shadow-glow transition-transform hover:-translate-y-0.5 hover:opacity-90"
              >
                Join the Network
              </Link>
              <Link
                to="/"
                className="w-full sm:w-auto text-center rounded-full border border-border bg-card/40 backdrop-blur px-8 py-4 text-sm font-bold uppercase tracking-wider text-foreground transition-transform hover:-translate-y-0.5 hover:bg-surface"
              >
                Explore Models
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ROLES & PARTICIPATION */}
      <section className="bg-background py-28 md:py-36 border-b border-border">
        <div className="container-x">
          {/* Header */}
          <div className="max-w-3xl">
            <h2 className="font-display text-4xl font-extrabold leading-tight text-foreground md:text-5xl">
              Roles & Participation
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-soft md:text-lg">
              Our ecosystem thrives on diverse expertise. Find your place within the JanaOne infrastructure network.
            </p>
          </div>

          {/* Cards Grid */}
          <div className="mt-16 grid gap-8 md:grid-cols-2">
            {/* Card 1: IT Stakeholders */}
            <div className="relative rounded-3xl border border-border bg-[#111215]/60 p-8 backdrop-blur shadow-soft flex flex-col justify-between group hover:border-primary/20 transition-all duration-300">
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-surface border border-border text-primary shadow-soft">
                    <Terminal className="h-5 w-5" />
                  </div>
                  <span className="rounded-full bg-surface border border-border px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-ink-soft">
                    Technical
                  </span>
                </div>
                <h3 className="mt-6 text-xl font-bold text-foreground">IT Stakeholders</h3>
                <p className="mt-4 text-sm leading-relaxed text-ink-soft">
                  System administrators, network engineers, and security specialists tasked with maintaining the
                  physical and digital nodes of the JanaOne network. You ensure uptime, data integrity, and local compliance.
                </p>
              </div>
              <ul className="mt-8 space-y-2 border-t border-border/40 pt-6">
                <li className="flex items-center gap-2.5 text-xs text-ink-soft font-semibold uppercase tracking-wider">
                  <CheckCircle className="h-4 w-4 text-primary shrink-0" />
                  Node Deployment & Maintenance
                </li>
                <li className="flex items-center gap-2.5 text-xs text-ink-soft font-semibold uppercase tracking-wider">
                  <CheckCircle className="h-4 w-4 text-primary shrink-0" />
                  Localized Security Audits
                </li>
              </ul>
            </div>

            {/* Card 2: Management */}
            <div className="rounded-3xl border border-border bg-[#111215]/60 p-8 backdrop-blur shadow-soft flex flex-col justify-between group hover:border-primary/20 transition-all duration-300">
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-surface border border-border text-primary shadow-soft">
                  <BarChart3 className="h-5 w-5" />
                </div>
                <h3 className="mt-6 text-xl font-bold text-foreground">Management</h3>
                <p className="mt-4 text-sm leading-relaxed text-ink-soft">
                  Project managers and strategic planners coordinating deployment across regional zones,
                  ensuring alignment with municipal goals.
                </p>
              </div>
              <div className="mt-8 border-t border-border/40 pt-6 text-xs text-ink-soft font-bold uppercase tracking-widest flex items-center gap-1">
                Active Zone Deployment <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </div>

            {/* Card 3: Support & Community */}
            <div className="rounded-3xl border border-border bg-[#111215]/60 p-8 backdrop-blur shadow-soft flex flex-col justify-between group hover:border-primary/20 transition-all duration-300">
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-surface border border-border text-primary shadow-soft">
                  <Megaphone className="h-5 w-5" />
                </div>
                <h3 className="mt-6 text-xl font-bold text-foreground">Support & Community</h3>
                <p className="mt-4 text-sm leading-relaxed text-ink-soft">
                  The frontline of the network. Providing local user support, gathering feedback,
                  and driving adoption within neighborhoods.
                </p>
              </div>
              <div className="mt-8 border-t border-border/40 pt-6 text-xs text-ink-soft font-bold uppercase tracking-widest flex items-center gap-1">
                Ecosystem Support Active <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </div>

            {/* Card 4: The Two-Income Ecosystem */}
            <div className="rounded-3xl border border-border bg-[#111215]/60 p-8 backdrop-blur shadow-soft flex flex-col justify-between group hover:border-primary/20 transition-all duration-300">
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-surface border border-border text-primary shadow-soft">
                  <Building className="h-5 w-5" />
                </div>
                <h3 className="mt-6 text-xl font-bold text-foreground">The Two-Income Ecosystem</h3>
                <p className="mt-4 text-sm leading-relaxed text-ink-soft">
                  A revolutionary approach to infrastructure economics. Stakeholders are compensated
                  not just for their direct operational contributions, but also earn a share of the value generated by the network's local AI compute output.
                </p>
              </div>

              {/* Box Income layout */}
              <div className="mt-8 grid gap-3 sm:grid-cols-11 items-center border-t border-border/40 pt-6">
                <div className="sm:col-span-5 rounded-xl bg-surface border border-border p-4">
                  <span className="text-[9px] font-bold uppercase tracking-wider text-ink-soft">Income Stream 1</span>
                  <p className="mt-1 text-xs font-bold text-foreground leading-tight">Operational Yield</p>
                </div>
                <div className="sm:col-span-1 text-center font-display text-lg text-ink-soft font-bold">+</div>
                <div className="sm:col-span-5 rounded-xl bg-surface border border-border p-4">
                  <span className="text-[9px] font-bold uppercase tracking-wider text-ink-soft">Income Stream 2</span>
                  <p className="mt-1 text-xs font-bold text-foreground leading-tight">Compute Dividends</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* A NEW KIND OF INFRASTRUCTURE COMPANY */}
      <section className="relative bg-background py-28 md:py-36 border-b border-border overflow-hidden">
        <div className="container-x grid gap-16 lg:grid-cols-12 lg:items-center">
          {/* Left Column */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <h2 className="font-display text-4xl font-extrabold leading-tight text-foreground md:text-5xl">
              A New Kind of Infrastructure Company
            </h2>
            <p className="mt-6 text-base leading-relaxed text-ink-soft md:text-lg">
              Traditional infrastructure is centralized, opaque, and extracts value from communities. JanaOne flips this model.
              We are building a decentralized, transparent network where workforce inclusion is built into the architecture.
            </p>

            <div className="mt-10 space-y-6">
              {/* Row 1 */}
              <div className="flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-surface border border-border text-primary shadow-soft">
                  <Compass className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-foreground">Stakeholder Advantage</h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
                    Participants gain early access to AI tools, operational training, and long-term asset value in the network.
                  </p>
                </div>
              </div>

              {/* Row 2 */}
              <div className="flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-surface border border-border text-primary shadow-soft">
                  <Users className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-foreground">Building the Future Together</h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
                    We prioritize local hiring, upskilling, and active community coordination to ensure the infrastructure serves local needs first.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Visual Interface with Network Status Badge */}
          <div className="lg:col-span-6 flex justify-center">
            <div className="relative w-full max-w-[480px] h-[360px] rounded-3xl border border-border bg-[#111215]/60 backdrop-blur shadow-elevated flex items-center justify-center overflow-hidden">
              {/* Technical Board Preview Background Graphic */}
              <div className="absolute inset-0 grid-bg opacity-15" />
              <div className="absolute w-[200px] h-[200px] rounded-full bg-primary/5 blur-[50px] pointer-events-none" />

              {/* Subtle meeting board graphic */}
              <div className="absolute inset-8 rounded-2xl border border-border/40 bg-surface/20 flex flex-col justify-between p-6 overflow-hidden">
                <div className="flex items-center justify-between border-b border-border/40 pb-3">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-primary animate-ping" />
                    <span className="text-[10px] font-bold uppercase tracking-wider text-ink-soft">Node Console</span>
                  </div>
                  <span className="text-[9px] text-ink-soft">Zone-084</span>
                </div>
                <div className="flex-1 flex items-center justify-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/5 border border-primary/20 text-primary/40 animate-pulse">
                    <ShieldAlert className="h-6 w-6" />
                  </div>
                </div>
                <div className="flex items-center justify-between border-t border-border/40 pt-3 text-[9px] text-ink-soft">
                  <span>Secured SSL Connect</span>
                  <span>Active Nodes: 1,492</span>
                </div>
              </div>

              {/* Centered Floating Network Status Badge */}
              <div className="absolute rounded-2xl border border-primary/20 bg-background/90 p-5 shadow-elevated backdrop-blur text-center min-w-[280px] z-10 hover:scale-105 transition-transform duration-300">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#08d6d6] shadow-glow animate-pulse" />
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#08d6d6]">Network Status</span>
                </div>
                <h4 className="text-lg font-extrabold text-foreground tracking-tight">Decentralized & Active</h4>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
