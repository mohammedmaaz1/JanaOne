import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/page-shell";
import { 
  Brain, Workflow, Mic, Calendar, Repeat, Activity, Building, Tablet, CheckCircle2 
} from "lucide-react";

export const Route = createFileRoute("/platform")({
  head: () => ({
    meta: [
      { title: "Jana AI Platform — The Intelligence Behind the Ecosystem" },
      { name: "description", content: "JanaOne is an AI-powered coordination platform that understands everyday needs, converts them into service workflows, and coordinates outcomes." },
      { property: "og:title", content: "Jana AI Platform" },
      { property: "og:description", content: "The Intelligence Behind the JanaOne Ecosystem." },
    ],
  }),
  component: PlatformPage,
});

function PlatformPage() {
  const capabilities = [
    {
      num: "01",
      title: "AI Orchestration Engine",
      subtitle: "Turning Needs Into Coordinated Outcomes",
      desc: "Jana AI understands what the member needs and creates a structured service case.",
      identifiesLabel: "It identifies:",
      identifies: [
        "the type of need",
        "the right sector",
        "required services",
        "urgency",
        "location",
        "available providers",
        "documents or supplies needed",
        "follow-up requirements"
      ],
      example: "Example: A member says, “I need help getting to work every day.” Jana AI can identify this as a mobility need, check recurring schedule options, match nearby riders, assign drivers, and create a commuter program.",
      icon: Brain
    },
    {
      num: "02",
      title: "Workflow Coordination",
      subtitle: "Every Service Becomes a Case",
      desc: "Jana AI organizes work into step-by-step workflows. This allows JanaOne to manage not just single services, but complete outcomes.",
      identifiesLabel: "It can coordinate:",
      identifies: [
        "service intake",
        "provider assignment",
        "scheduling",
        "document collection",
        "payment steps",
        "service updates",
        "escalation",
        "completion confirmation",
        "member follow-up"
      ],
      icon: Workflow
    },
    {
      num: "03",
      title: "Voice & Multilingual Interaction",
      subtitle: "Service Access for Everyone",
      desc: "Members and service professionals can interact with Jana AI using voice, text, and local languages. This is important because many people may not be comfortable using complex apps or forms.",
      identifiesLabel: "Jana AI supports:",
      identifies: [
        "voice requests",
        "text chat",
        "guided questions",
        "multilingual support",
        "simple explanations",
        "assisted service through JanaOne Centers",
        "support professional interaction through JTab"
      ],
      philosophy: "The goal is simple: AI when you want it. Human support when you need it.",
      icon: Mic
    },
    {
      num: "04",
      title: "Intelligent Scheduling",
      subtitle: "Better Time, Better Routes, Better Utilization",
      desc: "Jana AI helps coordinate schedules across members, workers, service providers, vehicles, locations, and recurring needs. This reduces wasted travel, improves provider productivity, and lowers costs for members.",
      identifiesLabel: "It can help organize:",
      identifies: [
        "daily rides",
        "home service visits",
        "medical appointments",
        "deliveries",
        "workforce shifts",
        "community service camps",
        "recurring maintenance",
        "grouped service routes"
      ],
      icon: Calendar
    },
    {
      num: "05",
      title: "Recurring Workflow Automation",
      subtitle: "Everyday Needs Should Not Be Requested Again and Again",
      desc: "Many services are not one-time needs. They repeat weekly, monthly, seasonally, or based on family routines. Once a recurring program is created, Jana AI can remind, schedule, coordinate, update, and follow up automatically.",
      identifiesLabel: "Jana AI can manage recurring workflows such as:",
      identifies: [
        "daily commute",
        "weekly grocery basket",
        "monthly home cleaning",
        "senior medication refill",
        "school transportation",
        "preventive health checkups",
        "employer workforce transport",
        "maintenance contracts"
      ],
      icon: Repeat
    },
    {
      num: "06",
      title: "Real-Time Operational Coordination",
      subtitle: "Live Updates Across the Ecosystem",
      desc: "Jana AI connects members, JanaOne Centers, service professionals, providers, vendors, and managers in real time. This creates operational visibility for the entire local JanaOne ecosystem.",
      identifiesLabel: "It helps track:",
      identifies: [
        "case status",
        "driver location",
        "service professional assignment",
        "appointment confirmation",
        "delivery progress",
        "supply availability",
        "delays",
        "escalations",
        "completion proof",
        "customer feedback"
      ],
      icon: Activity
    },
    {
      num: "07",
      title: "Community Operations Infrastructure",
      subtitle: "The Operating System for Local Services",
      desc: "Jana AI is designed to support local community operations, not just online transactions. This makes JanaOne a physical + digital community infrastructure model.",
      identifiesLabel: "It helps manage:",
      identifies: [
        "JanaOne Centers",
        "local service professionals",
        "member programs",
        "franchise operations",
        "provider networks",
        "partner businesses",
        "cooperative workforce models",
        "bulk purchasing programs",
        "local service quality",
        "city and community partnerships"
      ],
      icon: Building
    },
    {
      num: "08",
      title: "JTab for Service & Support Professionals",
      subtitle: "AI-Powered Work Device for Local Operations",
      desc: "JTab is the dedicated device for JanaOne service and support professionals. JTab makes every local professional AI-enabled without requiring them to become technology experts.",
      identifiesLabel: "It helps them:",
      identifies: [
        "receive assigned cases",
        "verify member requests",
        "follow service workflows",
        "communicate with Jana AI",
        "access multilingual guidance",
        "collect documents",
        "update case status",
        "coordinate with providers",
        "confirm completion",
        "support members at home, center, or field location"
      ],
      icon: Tablet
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
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm font-semibold uppercase tracking-wider text-primary shadow-glow mb-8 animate-pulse font-display">
              <span className="h-2 w-2 rounded-full bg-[#08d6d6]" />
              The Intelligence Behind the JanaOne Ecosystem
            </div>

            <h1 className="font-display text-5xl font-extrabold leading-[1.05] tracking-tight text-foreground md:text-7xl lg:text-8xl">
              Jana AI <span className="text-gradient">Platform</span>
            </h1>

            <p className="mt-8 text-lg leading-relaxed text-ink-soft md:text-xl max-w-3xl">
              JanaOne is not just an app. It is an AI-powered coordination platform that understands everyday needs, converts them into service workflows, and coordinates people, providers, schedules, supplies, payments, and follow-up.
            </p>

            <p className="mt-4 text-lg font-bold text-[#08d6d6] max-w-2xl border-l border-primary/30 pl-4 italic font-display">
              Jana AI is the intelligence layer that helps every JanaOne sector work as one connected ecosystem.
            </p>
          </div>
        </div>
      </section>

      {/* 8 CORE CAPABILITIES */}
      <section className="bg-background py-24 border-b border-border">
        <div className="container-x">
          <div className="space-y-16">
            {capabilities.map((c, idx) => {
              const Icon = c.icon;
              return (
                <div key={idx} className="p-8 rounded-3xl border border-border bg-[#111215]/60 hover:border-primary/20 transition-all flex flex-col justify-between">
                  <div className="grid gap-8 lg:grid-cols-12 items-start">
                    <div className="lg:col-span-5">
                      <div className="flex items-center gap-4">
                        <span className="font-display text-4xl font-extrabold text-[#08d6d6]/20">{c.num}</span>
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-surface border border-border text-primary">
                          <Icon className="h-5 w-5" />
                        </div>
                      </div>
                      
                      <h3 className="mt-6 text-2xl font-bold text-foreground font-display">{c.title}</h3>
                      <p className="text-base font-semibold text-[#08d6d6] mt-1 font-display">{c.subtitle}</p>
                      
                      <p className="mt-4 text-base leading-relaxed text-ink-soft">{c.desc}</p>

                      {c.example && (
                        <div className="mt-6 p-4 rounded-xl border border-primary/20 bg-primary/5 text-sm text-ink-soft leading-relaxed">
                          {c.example}
                        </div>
                      )}

                      {c.philosophy && (
                        <div className="mt-6 p-4 rounded-xl border border-border bg-surface text-base font-bold text-[#08d6d6] leading-relaxed font-display">
                          {c.philosophy}
                        </div>
                      )}
                    </div>

                    <div className="lg:col-span-7">
                      <p className="text-sm font-bold uppercase tracking-wider text-ink-soft mb-4 font-display">{c.identifiesLabel}</p>
                      <div className="grid gap-2 sm:grid-cols-2">
                        {c.identifies.map((item, idy) => (
                          <div key={idy} className="flex items-center gap-2.5 text-base text-foreground">
                            <CheckCircle2 className="h-4 w-4 text-[#08d6d6] shrink-0" />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* PLATFORM CLOSING SECTION */}
      <section className="bg-dark-gradient py-24 text-foreground relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-20" />
        <div className="container-x relative text-center">
          <div className="max-w-3xl mx-auto">
            <span className="inline-flex rounded-full border border-border bg-card/80 px-4 py-1.5 text-sm font-bold uppercase tracking-widest text-[#08d6d6] backdrop-blur font-display">
              Platform Summary
            </span>
            <h2 className="mt-6 font-display text-4xl font-extrabold leading-tight md:text-5xl">
              Jana AI Makes JanaOne Work
            </h2>
            
            <div className="mt-8 grid gap-4 max-w-lg mx-auto text-left">
              <div className="p-4 rounded-xl bg-[#111215]/80 border border-border text-center">
                <p className="text-lg text-foreground font-semibold">JanaOne brings services together.</p>
                <p className="text-lg text-foreground font-semibold mt-1">Jana AI organizes them.</p>
                <p className="text-lg text-foreground font-semibold mt-1">Local professionals deliver them.</p>
              </div>
            </div>

            <p className="mt-8 text-xl font-bold text-[#08d6d6] tracking-wide font-display">
              From need to case. From case to coordination. From coordination to outcome.
            </p>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
