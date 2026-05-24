import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell } from "@/components/page-shell";
import { 
  ArrowRight, ShieldAlert, CheckCircle2, TrendingUp, Cpu, Users, 
  Layers, Lightbulb, Compass, Award, ShieldCheck, UserCheck, Terminal
} from "lucide-react";

export const Route = createFileRoute("/stakeholders")({
  head: () => ({
    meta: [
      { title: "Stakeholders — Own. Build. Operate. Grow." },
      { name: "description", content: "Become a stakeholder in the AI infrastructure of your community. A people-first ecosystem where participants share in value and growth." },
      { property: "og:title", content: "JanaOne Stakeholders" },
      { property: "og:description", content: "Become a Stakeholder in the AI Infrastructure of Your Community." },
    ],
  }),
  component: StakeholdersPage,
});

function StakeholdersPage() {
  return (
    <PageShell>
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-hero pt-24 pb-28 md:pt-32 md:pb-36 border-b border-border">
        <div className="absolute inset-0 grid-bg opacity-30" />
        <div className="absolute top-[20%] right-[10%] w-[400px] h-[400px] rounded-full bg-primary/5 blur-[100px] pointer-events-none" />

        <div className="container-x relative">
          <div className="max-w-4xl">
            {/* Tag badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm font-semibold uppercase tracking-wider text-primary shadow-glow mb-8 font-display">
              <span className="h-2 w-2 rounded-full bg-[#08d6d6] shadow-glow animate-pulse" />
              Own. Build. Operate. Grow.
            </div>

            <h1 className="font-display text-5xl font-extrabold leading-[1.05] tracking-tight text-foreground md:text-7xl lg:text-8xl">
              Become a Stakeholder in the <br />
              <span className="text-gradient">AI Infrastructure</span> <br />
              of Your Community
            </h1>

            <p className="mt-8 text-lg leading-relaxed text-ink-soft md:text-xl max-w-3xl">
              JanaOne is building more than a platform. We are building a People-First AI ecosystem where IT professionals, management professionals, workforce participants, local operators, and communities become stakeholders in the future infrastructure of everyday life.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              {["Not just users.", "Not just workers.", "Not just investors.", "Stakeholders."].map((item, idx) => (
                <div key={idx} className="px-4 py-2 rounded-xl bg-surface border border-border text-base font-bold text-[#08d6d6] font-display">
                  {item}
                </div>
              ))}
            </div>

            <p className="mt-6 text-base leading-relaxed text-ink-soft max-w-2xl border-l border-primary/30 pl-4 italic">
              Premium Subheadline: A new model where the people who build, operate, coordinate, and support AI-powered ecosystems can participate in their long-term growth and value creation.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                to="/"
                hash="early-access"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-primary-foreground shadow-glow transition-transform hover:-translate-y-0.5 hover:opacity-90"
              >
                Become a Founding Stakeholder <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-[#111215]/60 backdrop-blur px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-foreground transition-transform hover:-translate-y-0.5 hover:bg-[#111215]"
              >
                Join the JanaOne Ecosystem
              </Link>
              <Link
                to="/partners"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-[#111215]/60 backdrop-blur px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-foreground transition-transform hover:-translate-y-0.5 hover:bg-[#111215]"
              >
                Explore Partnership Opportunities
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* WHY JANAONE EXISTS */}
      <section className="bg-background py-24 border-b border-border">
        <div className="container-x">
          <div className="grid gap-12 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6">
              <span className="text-sm font-bold uppercase tracking-widest text-[#08d6d6] font-display">The AI Shift</span>
              <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-foreground">
                AI Is Reshaping the Workforce
              </h2>
              <p className="mt-2 text-lg text-primary font-medium font-display">
                SECTION — WHY JANAONE EXISTS
              </p>
              <p className="mt-4 text-base leading-relaxed text-ink-soft">
                Around the world, professionals are facing the same challenge: AI is increasing efficiency while reducing participation in traditional work models.
              </p>
              <p className="mt-6 text-base font-semibold text-[#08d6d6] border-l-2 border-[#08d6d6] pl-4 italic">
                The future cannot be built only around automation. It must also create participation.
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="p-6 rounded-3xl border border-border bg-[#111215]/80 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-5">
                  <ShieldAlert className="h-24 w-24" />
                </div>
                <p className="text-sm font-bold uppercase tracking-wider text-red-400 mb-4 font-display">Many people fear:</p>
                <ul className="space-y-3">
                  {[
                    "job displacement",
                    "unstable gig work",
                    "centralized AI ownership",
                    "declining economic participation",
                    "loss of local community ecosystems"
                  ].map((p, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-base text-foreground">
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

      {/* THE JANAONE STAKEHOLDER MODEL */}
      <section className="bg-background py-24 border-b border-border">
        <div className="container-x">
          <div className="grid gap-12 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6 lg:order-2">
              <span className="text-sm font-bold uppercase tracking-widest text-[#08d6d6] font-display">SECTION — THE JANAONE STAKEHOLDER MODEL</span>
              <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-foreground">
                People-First AI Requires People Participation
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink-soft">
                JanaOne is designed around a simple belief: The people who help build and operate AI-powered ecosystems should participate in their long-term value.
              </p>

              <div className="mt-6 p-4 rounded-xl bg-surface border border-border">
                <p className="text-sm font-bold uppercase tracking-wider text-[#08d6d6] mb-3 font-display">This includes:</p>
                <div className="grid grid-cols-2 gap-2 text-base text-foreground">
                  {[
                    "IT professionals",
                    "management professionals",
                    "support professionals",
                    "local operators",
                    "workforce participants",
                    "ecosystem builders",
                    "community leaders"
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <span className="h-1 w-1 rounded-full bg-primary" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 lg:order-1">
              <div className="p-6 rounded-3xl border border-border bg-[#111215]/80">
                <p className="text-sm font-bold uppercase tracking-wider text-primary mb-3 font-display">Not Just Ownership. Participation.</p>
                <p className="text-base leading-relaxed text-ink-soft mb-6">
                  JanaOne stakeholders contribute through: technology development, operational coordination, ecosystem management, local partnerships, workforce organization, service delivery, and community infrastructure growth.
                </p>

                {/* Alignment block */}
                <div className="p-4 rounded-2xl bg-surface border border-border">
                  <p className="text-sm font-bold uppercase tracking-wider text-[#08d6d6] mb-3 font-display">This creates alignment between:</p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-sm font-extrabold uppercase tracking-wider">
                    {["AI", "Operations", "Workforce", "Communities"].map((lbl, idx) => (
                      <div key={idx} className="p-3 rounded-lg border border-border bg-background shadow-soft text-foreground font-display">
                        {lbl}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* THE THREE STAKEHOLDER ECOSYSTEMS */}
      <section className="bg-background py-24 border-b border-border">
        <div className="container-x">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-sm font-bold uppercase tracking-widest text-[#08d6d6] font-display">Ecosystem Pillars</span>
            <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-foreground">
              The Three Stakeholder Ecosystems
            </h2>
          </div>

          <div className="grid gap-8 lg:grid-cols-3">
            {/* IT STAKEHOLDERS */}
            <div className="p-6 rounded-3xl border border-border bg-[#111215]/60 hover:border-primary/20 transition-all flex flex-col justify-between">
              <div>
                <span className="text-sm font-bold uppercase tracking-wider text-primary font-display">Intelligence Layer</span>
                <h3 className="mt-2 text-2xl font-bold text-foreground font-display">IT STAKEHOLDERS</h3>
                <p className="text-sm font-semibold text-[#08d6d6] mt-1 font-display">Building the Intelligence Layer</p>
                
                <p className="mt-4 text-base leading-relaxed text-ink-soft">
                  IT stakeholders help create and evolve the Jana AI ecosystem.
                </p>

                <div className="mt-4 p-4 rounded-xl bg-surface border border-border">
                  <p className="text-sm font-bold uppercase tracking-wider text-ink-soft mb-2 font-display">Areas of Participation</p>
                  <ul className="space-y-1.5 text-base text-foreground">
                    {[
                      "AI workflow systems",
                      "platform engineering",
                      "integrations",
                      "orchestration systems",
                      "mobile & web applications",
                      "automation tools",
                      "data systems",
                      "infrastructure management"
                    ].map((item, idx) => (
                      <li key={idx} className="flex items-center gap-1.5">
                        <span className="h-1 w-1 rounded-full bg-[#08d6d6]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-4 p-4 rounded-xl bg-surface border border-border">
                  <p className="text-sm font-bold uppercase tracking-wider text-[#08d6d6] mb-2 font-display">Why IT Professionals Join</p>
                  <p className="text-sm leading-relaxed text-ink-soft mb-2">
                    Most AI platforms centralize ownership while developers become replaceable resources. JanaOne creates a different model where IT professionals can:
                  </p>
                  <ul className="space-y-1.5 text-base text-foreground">
                    {[
                      "participate in ecosystem growth",
                      "contribute to real-world AI systems",
                      "help build community infrastructure",
                      "work on meaningful operational AI",
                      "participate in long-term platform value creation"
                    ].map((item, idx) => (
                      <li key={idx} className="flex items-start gap-1">
                        <CheckCircle2 className="h-4 w-4 text-[#08d6d6] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-border/40 text-center">
                <span className="text-sm font-extrabold uppercase tracking-widest text-[#08d6d6] block font-display">The Vision</span>
                <p className="text-base font-bold text-foreground mt-1 font-display">Don’t Just Work for AI Platforms. Help Own and Build Them.</p>
              </div>
            </div>

            {/* MANAGEMENT STAKEHOLDERS */}
            <div className="p-6 rounded-3xl border border-border bg-[#111215]/60 hover:border-primary/20 transition-all flex flex-col justify-between">
              <div>
                <span className="text-sm font-bold uppercase tracking-wider text-primary font-display">Operational Scale</span>
                <h3 className="mt-2 text-2xl font-bold text-foreground font-display">MANAGEMENT STAKEHOLDERS</h3>
                <p className="text-sm font-semibold text-[#08d6d6] mt-1 font-display">Organizing the Operational Infrastructure of the AI Era</p>
                
                <p className="mt-4 text-base leading-relaxed text-ink-soft">
                  Management stakeholders coordinate the systems that allow ecosystems to scale.
                </p>

                <div className="mt-4 p-4 rounded-xl bg-surface border border-border">
                  <p className="text-sm font-bold uppercase tracking-wider text-ink-soft mb-2 font-display">Areas of Participation</p>
                  <ul className="space-y-1.5 text-base text-foreground">
                    {[
                      "partnerships",
                      "procurement",
                      "franchise coordination",
                      "HR & workforce organization",
                      "operational management",
                      "ecosystem development",
                      "city relationships",
                      "business coordination"
                    ].map((item, idx) => (
                      <li key={idx} className="flex items-center gap-1.5">
                        <span className="h-1 w-1 rounded-full bg-[#08d6d6]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-4 p-4 rounded-xl bg-surface border border-border">
                  <p className="text-sm font-bold uppercase tracking-wider text-[#08d6d6] mb-2 font-display">Why Management Professionals Join</p>
                  <p className="text-sm leading-relaxed text-ink-soft mb-2">
                    The future economy will require a new generation of ecosystem coordinators. JanaOne creates opportunities to:
                  </p>
                  <ul className="space-y-1.5 text-base text-foreground">
                    {[
                      "help organize AI-powered operations",
                      "coordinate large-scale ecosystems",
                      "participate in recurring operational networks",
                      "support national and regional expansion",
                      "build long-term infrastructure value"
                    ].map((item, idx) => (
                      <li key={idx} className="flex items-start gap-1">
                        <CheckCircle2 className="h-4 w-4 text-[#08d6d6] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-border/40 text-center">
                <span className="text-sm font-extrabold uppercase tracking-widest text-[#08d6d6] block font-display">The Vision</span>
                <p className="text-base font-bold text-foreground mt-1 font-display">Help Coordinate the Future Infrastructure of Connected Communities.</p>
              </div>
            </div>

            {/* SUPPORT & COMMUNITY STAKEHOLDERS */}
            <div className="p-6 rounded-3xl border border-border bg-[#111215]/60 hover:border-primary/20 transition-all flex flex-col justify-between">
              <div>
                <span className="text-sm font-bold uppercase tracking-wider text-primary font-display">On-The-Ground Operations</span>
                <h3 className="mt-2 text-2xl font-bold text-foreground font-display">SUPPORT & COMMUNITY STAKEHOLDERS</h3>
                <p className="text-sm font-semibold text-[#08d6d6] mt-1 font-display">Local Operations. Real Community Impact.</p>
                
                <p className="mt-4 text-base leading-relaxed text-ink-soft">
                  Support stakeholders are the operational foundation of local ecosystems. They help communities function every day.
                </p>

                <div className="mt-4 p-4 rounded-xl bg-surface border border-border">
                  <p className="text-sm font-bold uppercase tracking-wider text-ink-soft mb-2 font-display">Areas of Participation</p>
                  <ul className="space-y-1.5 text-base text-foreground">
                    {[
                      "mobility coordination",
                      "customer support",
                      "local operations",
                      "recurring service programs",
                      "workforce coordination",
                      "neighborhood ecosystem support",
                      "community services"
                    ].map((item, idx) => (
                      <li key={idx} className="flex items-center gap-1.5">
                        <span className="h-1 w-1 rounded-full bg-[#08d6d6]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-4 p-4 rounded-xl bg-surface border border-border">
                  <p className="text-sm font-bold uppercase tracking-wider text-[#08d6d6] mb-2 font-display">Why Support Professionals Join</p>
                  <div className="grid grid-cols-2 gap-3 text-sm mb-2">
                    <div>
                      <p className="font-bold text-red-400 font-display">Traditional gig work creates:</p>
                      <ul className="space-y-0.5 text-ink-soft">
                        <li>instability</li>
                        <li>inefficiency</li>
                        <li>isolation</li>
                        <li>limited growth</li>
                      </ul>
                    </div>
                    <div>
                      <p className="font-bold text-primary font-display">JanaOne creates:</p>
                      <ul className="space-y-0.5 text-ink-soft">
                        <li>recurring opportunities</li>
                        <li>coordinated ecosystems</li>
                        <li>reduced inefficiency</li>
                        <li>local participation</li>
                      </ul>
                    </div>
                  </div>
                  <ul className="space-y-1 text-base text-foreground">
                    <li className="flex items-start gap-1">
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#08d6d6] shrink-0 mt-0.5" />
                      <span>long-term ecosystem growth</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-border/40 text-center">
                <span className="text-sm font-extrabold uppercase tracking-widest text-[#08d6d6] block font-display">The Vision</span>
                <p className="text-base font-bold text-foreground mt-1 font-display">AI Should Empower Workers — Not Replace Them.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* THE TWO-INCOME ECOSYSTEM */}
      <section className="bg-background py-24 border-b border-border">
        <div className="container-x">
          <div className="max-w-3xl mb-12">
            <span className="text-sm font-bold uppercase tracking-widest text-[#08d6d6] font-display">Financial Inclusion</span>
            <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-foreground">
              The Two-Income Ecosystem
            </h2>
            <p className="mt-2 text-lg text-primary font-medium font-display">
              Beyond Traditional Work Models
            </p>
            <p className="mt-4 text-base leading-relaxed text-ink-soft">
              Most people today earn only from labor. JanaOne is designed to create multiple layers of participation.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                layer: "Income Layer 1",
                desc: "Direct income from work and services provided."
              },
              {
                layer: "Income Layer 2",
                desc: "Participation in ecosystem growth and operational expansion."
              },
              {
                layer: "Income Layer 3",
                desc: "Infrastructure coordination and recurring ecosystem opportunities."
              },
              {
                layer: "Income Layer 4",
                desc: "Long-term participation in AI-powered community infrastructure."
              }
            ].map((item, idx) => (
              <div key={idx} className="p-6 rounded-3xl border border-border bg-[#111215]/60 hover:border-primary/20 transition-all flex flex-col justify-between">
                <div>
                  <span className="text-sm font-bold uppercase tracking-wider text-[#08d6d6] font-display">{item.layer}</span>
                  <p className="mt-3 text-base leading-relaxed text-foreground">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY THIS MODEL MATTERS */}
      <section className="bg-background py-24 border-b border-border">
        <div className="container-x">
          <div className="grid gap-12 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6">
              <span className="text-sm font-bold uppercase tracking-widest text-[#08d6d6] font-display">Why This Model Matters</span>
              <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-foreground">
                The Future Needs More Than Technology
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink-soft">
                The AI era will not succeed through automation alone. It will require trusted local ecosystems, workforce participation, operational coordination, community infrastructure, economic inclusion, and human-centered systems.
              </p>

              <div className="mt-6 p-6 rounded-2xl border border-border bg-[#111215]/60">
                <p className="text-sm font-bold uppercase tracking-wider text-[#08d6d6] mb-3 font-display">JanaOne Creates Alignment Between:</p>
                <ul className="space-y-2 text-base text-foreground">
                  {[
                    "AI systems",
                    "workforce ecosystems",
                    "local operations",
                    "community infrastructure",
                    "recurring services",
                    "economic participation"
                  ].map((p, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="p-6 rounded-3xl border border-border bg-[#111215]/80">
                <p className="text-sm font-bold uppercase tracking-wider text-[#08d6d6] mb-4 font-display">This alignment creates stronger:</p>
                <div className="grid gap-3 sm:grid-cols-2">
                  {[
                    "adoption",
                    "retention",
                    "trust",
                    "scalability",
                    "local network effects"
                  ].map((item, idx) => (
                    <div key={idx} className="p-4 rounded-xl bg-surface border border-border text-base text-foreground flex items-center gap-2 font-display font-semibold">
                      <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* A NEW KIND OF INFRASTRUCTURE COMPANY */}
      <section className="bg-background py-24 border-b border-border">
        <div className="container-x">
          <div className="grid gap-12 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7">
              <span className="text-sm font-bold uppercase tracking-widest text-[#08d6d6] font-display">Decentralized Foundation</span>
              <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-foreground">
                A New Kind of Infrastructure Company
              </h2>
              <p className="mt-2 text-lg text-primary font-medium font-display">
                Built With Communities — Not Just For Them
              </p>
              <p className="mt-4 text-base leading-relaxed text-ink-soft">
                Most platforms extract value from communities. JanaOne is designed to help communities participate in the infrastructure they help create.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="p-6 rounded-3xl border border-border bg-[#111215]/60">
                <p className="text-sm font-bold uppercase tracking-wider text-[#08d6d6] mb-3 font-display">The Long-Term Vision</p>
                <p className="text-base leading-relaxed text-ink-soft mb-4">
                  A global network of IT professionals, management professionals, service professionals, local operators, ecosystem coordinators, and community leaders working together to build:
                </p>
                <div className="p-3 rounded-xl bg-surface border border-border text-center text-base font-bold text-foreground font-display">
                  the operational infrastructure layer for the AI era.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* THE STAKEHOLDER ADVANTAGE */}
      <section className="bg-background py-24 border-b border-border">
        <div className="container-x">
          <div className="grid gap-12 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6 lg:order-2">
              <span className="text-sm font-bold uppercase tracking-widest text-[#08d6d6] font-display">Advantage</span>
              <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-foreground">
                Why This Creates Long-Term Strength
              </h2>
              <p className="mt-2 text-lg text-primary font-medium font-display">
                SECTION — THE STAKEHOLDER ADVANTAGE
              </p>
              <p className="mt-4 text-base leading-relaxed text-ink-soft">
                Stakeholders do more than invest. They contribute, coordinate, recruit, support operations, strengthen ecosystems, create local trust, and expand communities.
              </p>
            </div>

            <div className="lg:col-span-6 lg:order-1">
              <div className="p-6 rounded-3xl border border-border bg-[#111215]/80">
                <p className="text-sm font-bold uppercase tracking-wider text-[#08d6d6] mb-4 font-display">This creates:</p>
                <div className="grid gap-3 sm:grid-cols-2">
                  {[
                    "stronger retention",
                    "deeper engagement",
                    "lower operational friction",
                    "community network effects",
                    "infrastructure defensibility"
                  ].map((p, idx) => (
                    <div key={idx} className="flex items-center gap-2.5 text-base text-foreground">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#08d6d6]" />
                      <span>{p}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BUILDING THE FUTURE TOGETHER */}
      <section className="bg-background py-24 border-b border-border">
        <div className="container-x">
          <div className="max-w-3xl">
            <span className="text-sm font-bold uppercase tracking-widest text-[#08d6d6] font-display">Inclusion</span>
            <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-foreground">
              Building the Future Together
            </h2>
            <p className="mt-2 text-lg text-primary font-medium font-display">
              AI Infrastructure Should Not Belong to a Few Companies Alone
            </p>
            <p className="mt-4 text-base leading-relaxed text-ink-soft">
              The next generation of infrastructure should include participation, coordination, community ownership, workforce inclusion, and local ecosystem growth.
            </p>
            <div className="mt-6 p-4 rounded-xl bg-surface border border-border max-w-md">
              <p className="text-base font-bold text-[#08d6d6] font-display">
                JanaOne is building: a People-First AI Infrastructure Network.
              </p>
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
              Own. Build. Operate. Grow.
            </span>
            <h2 className="mt-6 font-display text-4xl font-extrabold leading-tight md:text-5xl">
              Become part of a new ecosystem where communities, professionals, and workforce participants help build the infrastructure of the AI era together.
            </h2>
            
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Link
                to="/"
                hash="early-access"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-primary-foreground shadow-glow transition-transform hover:-translate-y-0.5 hover:opacity-90"
              >
                Become a Founding Stakeholder <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-[#111215]/60 backdrop-blur px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-foreground transition-transform hover:-translate-y-0.5 hover:bg-[#111215]"
              >
                Join the JanaOne Ecosystem
              </Link>
              <Link
                to="/partners"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-[#111215]/60 backdrop-blur px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-foreground transition-transform hover:-translate-y-0.5 hover:bg-[#111215]"
              >
                Explore Stakeholder Opportunities
              </Link>
              <Link
                to="/"
                hash="early-access"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-[#111215]/60 backdrop-blur px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-foreground transition-transform hover:-translate-y-0.5 hover:bg-[#111215]"
              >
                Contact JanaOne
              </Link>
            </div>

            {/* Footer Tagline */}
            <div className="mt-16 pt-8 border-t border-border/40 text-center">
              <p className="text-2xl font-bold text-[#08d6d6] font-display">JanaOne</p>
              <p className="text-sm font-semibold text-foreground uppercase tracking-widest mt-1 font-display">The People-First AI Infrastructure Network</p>
              <p className="text-sm text-ink-soft mt-1">Connected Communities. Shared Participation. Intelligent Coordination.</p>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
