import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/page-shell";
import { 
  Sparkles, CheckCircle2, User, Heart, Shield, Cpu, Building2, Globe, Users, ArrowRight 
} from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us — JanaOne" },
      {
        name: "description",
        content: "JanaOne is building a new kind of community infrastructure for the AI era. Learn about our mission, our founder Ashfaq Syed, and our People-First AI model.",
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <PageShell>
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-hero pt-24 pb-28 md:pt-32 md:pb-36 border-b border-border">
        <div className="absolute inset-0 grid-bg opacity-30" />
        <div className="absolute top-[20%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/5 blur-[120px] pointer-events-none" />

        <div className="container-x relative">
          <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
            {/* Tag Badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm font-semibold uppercase tracking-wider text-primary shadow-glow mb-8">
              <Sparkles className="h-4 w-4" />
              About JanaOne
            </div>

            <h1 className="font-display text-5xl font-extrabold leading-[1.1] tracking-tight text-foreground md:text-6xl lg:text-7xl">
              The Community AI Platform <br />
              <span className="text-gradient">for Everyday Life</span>
            </h1>

            <div className="mt-8 space-y-6 text-lg leading-relaxed text-ink-soft md:text-xl max-w-3xl">
              <p className="font-bold text-foreground">
                JanaOne is building a new kind of community infrastructure for the AI era.
              </p>
              <p>
                We believe technology should make life easier for people — not more fragmented, stressful, or disconnected.
              </p>
              <p>
                Today, everyday life depends on many separate apps, providers, systems, and services. Transportation, food, groceries, home services, healthcare, local businesses, and workforce support often operate independently, forcing people to spend time coordinating everything themselves.
              </p>
              <p>
                At the same time, AI is rapidly changing how people work, earn, and participate in the economy.
              </p>
              <p className="text-foreground font-semibold">
                JanaOne was created to solve these challenges together.
              </p>
              <p>
                We are building an AI-powered ecosystem that connects services, supports workers and professionals, strengthens local communities, and helps people manage everyday life more seamlessly.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* OUR MISSION */}
      <section className="bg-background py-24 border-b border-border">
        <div className="container-x">
          <div className="grid gap-16 lg:grid-cols-2 items-center max-w-6xl mx-auto">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#08d6d6]/20 bg-[#08d6d6]/5 px-4 py-1.5 text-sm font-semibold uppercase tracking-wider text-[#08d6d6] mb-6">
                <Heart className="h-4 w-4" />
                Our Mission
              </div>
              <h2 className="font-display text-4xl font-extrabold leading-tight text-foreground md:text-5xl">
                To organize everyday life through People-First AI.
              </h2>
              
              <div className="mt-8 p-6 rounded-3xl border border-primary/20 bg-primary/5 shadow-glow">
                <p className="text-xl font-bold text-foreground italic leading-relaxed">
                  "We believe AI should empower people, not replace them."
                </p>
              </div>
            </div>

            <div className="p-8 rounded-3xl border border-border bg-[#111215]/80 relative overflow-hidden">
              <h3 className="text-lg font-bold text-foreground mb-6 font-display">Our mission is to use AI and community infrastructure to:</h3>
              <ul className="space-y-4">
                {[
                  "simplify daily life",
                  "reduce inefficiencies",
                  "support local workers and businesses",
                  "improve access to services",
                  "create better community coordination",
                  "help people benefit from the AI economy"
                ].map((point, idx) => (
                  <li key={idx} className="flex gap-3 text-base text-foreground font-semibold">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-primary mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* WHAT JANAONE DOES */}
      <section className="bg-background py-24 border-b border-border">
        <div className="container-x">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm font-semibold uppercase tracking-wider text-primary mb-6">
              <Shield className="h-4 w-4" />
              What JanaOne Does
            </div>
            <h2 className="font-display text-4xl font-extrabold leading-tight text-foreground md:text-5xl">
              Coordinating Complete Outcomes
            </h2>
            <p className="mt-4 text-base text-ink-soft">
              JanaOne connects people, service providers, local businesses, professionals, and community partners through one intelligent ecosystem.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto">
            {[
              "mobility and transportation",
              "food and grocery programs",
              "home and maintenance services",
              "local delivery",
              "healthcare coordination",
              "recurring services",
              "workforce support",
              "community-based services",
              "local commerce and partnerships"
            ].map((item, idx) => (
              <div key={idx} className="p-6 rounded-3xl border border-border bg-[#111215]/60 hover:border-primary/20 transition-all flex items-center gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-surface border border-border text-[#08d6d6]">
                  <CheckCircle2 className="h-5 w-5" />
                </div>
                <span className="text-base font-bold uppercase tracking-wider text-foreground">{item}</span>
              </div>
            ))}
          </div>

          <div className="mt-16 text-center max-w-2xl mx-auto p-6 rounded-3xl border border-border bg-[#111215]/40 italic text-lg text-ink-soft">
            "Instead of managing disconnected services separately, JanaOne helps coordinate complete outcomes."
          </div>
        </div>
      </section>

      {/* POWERED BY JANA AI & THE JANAONE CENTER */}
      <section className="bg-background py-24 border-b border-border">
        <div className="container-x">
          <div className="grid gap-12 lg:grid-cols-2 max-w-6xl mx-auto">
            {/* POWERED BY JANA AI */}
            <div className="p-8 rounded-3xl border border-border bg-[#111215]/80 hover:border-primary/20 transition-colors flex flex-col justify-between">
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-surface border border-border text-primary shadow-soft mb-6">
                  <Cpu className="h-6 w-6" />
                </div>
                <h3 className="text-2xl font-bold text-foreground font-display">Powered by Jana AI</h3>
                <p className="mt-3 text-sm font-semibold text-[#08d6d6] font-display">At the heart of the ecosystem is Jana AI</p>
                <p className="mt-4 text-base leading-relaxed text-ink-soft">
                  An intelligent orchestration platform designed to understand needs and coordinate workflows. A member may request:
                </p>

                <div className="mt-6 space-y-3">
                  {[
                    "a recurring ride to work",
                    "weekly groceries",
                    "home maintenance",
                    "transportation for family members",
                    "recurring delivery programs",
                    "local support services"
                  ].map((req, idx) => (
                    <div key={idx} className="flex items-center gap-3 text-base text-foreground font-medium">
                      <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                      <span>{req}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-border/40 text-sm text-ink-soft italic">
                Jana AI helps organize the request, coordinate the right providers, manage scheduling, automate recurring workflows, and ensure the outcome is completed smoothly.
              </div>
            </div>

            {/* THE JANAONE CENTER */}
            <div className="p-8 rounded-3xl border border-border bg-[#111215]/80 hover:border-[#08d6d6]/20 transition-colors flex flex-col justify-between">
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-surface border border-border text-[#08d6d6] shadow-soft mb-6">
                  <Building2 className="h-6 w-6" />
                </div>
                <h3 className="text-2xl font-bold text-foreground font-display">The JanaOne Center</h3>
                <p className="mt-3 text-sm font-semibold text-primary font-display">Shared Physical Community Infrastructure</p>
                <p className="mt-4 text-base leading-relaxed text-ink-soft">
                  JanaOne combines digital technology with physical community infrastructure. Each local ecosystem is supported by a JanaOne Center — a community operations hub that helps coordinate:
                </p>

                <div className="mt-6 space-y-3">
                  {[
                    "local mobility services",
                    "member support",
                    "recurring programs",
                    "workforce operations",
                    "local delivery coordination",
                    "service provider onboarding",
                    "training and community engagement"
                  ].map((centerItem, idx) => (
                    <div key={idx} className="flex items-center gap-3 text-base text-foreground font-medium">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#08d6d6]" />
                      <span>{centerItem}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-border/40 text-sm text-ink-soft italic">
                The JanaOne Center becomes the local operating layer for connected community services.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* A PEOPLE-FIRST AI MODEL & BUILT FOR COMMUNITIES */}
      <section className="bg-background py-24 border-b border-border">
        <div className="container-x">
          <div className="grid gap-12 lg:grid-cols-2 max-w-6xl mx-auto">
            {/* A PEOPLE-FIRST AI MODEL */}
            <div className="p-8 rounded-3xl border border-border bg-[#111215]/60 hover:border-primary/20 transition-all">
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1 text-sm font-semibold uppercase tracking-wider text-primary mb-6">
                Ecosystem Philosophy
              </div>
              <h3 className="text-2xl font-bold text-foreground font-display mb-4">A People-First AI Model</h3>
              <p className="text-base text-ink-soft leading-relaxed mb-6">
                Most technology platforms focus only on automation and efficiency. JanaOne focuses on people. We believe the future should:
              </p>
              
              <ul className="space-y-3 mb-8">
                {[
                  "help workers earn better",
                  "reduce unnecessary operational costs",
                  "improve work-life balance",
                  "strengthen local economies",
                  "support small businesses",
                  "create community participation",
                  "make services more accessible and affordable"
                ].map((pt, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-base text-foreground">
                    <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
              
              <p className="text-base font-bold text-foreground border-l-2 border-primary pl-4 italic">
                Technology should reduce human struggle — not eliminate human participation.
              </p>
            </div>

            {/* BUILT FOR COMMUNITIES */}
            <div className="p-8 rounded-3xl border border-border bg-[#111215]/60 hover:border-[#08d6d6]/20 transition-all">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#08d6d6]/20 bg-[#08d6d6]/5 px-4 py-1 text-sm font-semibold uppercase tracking-wider text-[#08d6d6] mb-6">
                Ecosystem Groups
              </div>
              <h3 className="text-2xl font-bold text-foreground font-display mb-4">Built for Communities</h3>
              <p className="text-base text-ink-soft leading-relaxed mb-6">
                JanaOne is designed to bring communities together. The ecosystem includes:
              </p>

              <ul className="space-y-3 mb-8">
                {[
                  "members and families",
                  "drivers and service professionals",
                  "local businesses",
                  "support associates",
                  "workforce and management professionals",
                  "technology professionals",
                  "franchise and community operators",
                  "city and community partners"
                ].map((group, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-base text-foreground font-semibold">
                    <CheckCircle2 className="h-4 w-4 text-[#08d6d6] shrink-0" />
                    <span>{group}</span>
                  </li>
                ))}
              </ul>

              <p className="text-base font-bold text-foreground border-l-2 border-[#08d6d6] pl-4 italic">
                By connecting these groups through one platform, JanaOne creates stronger local ecosystems where services, opportunities, and economic value stay within the community.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT THE FOUNDER */}
      <section className="bg-background py-24 border-b border-border">
        <div className="container-x">
          <div className="max-w-4xl mx-auto p-8 rounded-3xl border border-border bg-[#111215]/80 hover:border-primary/20 transition-colors">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm font-semibold uppercase tracking-wider text-primary mb-6">
              <User className="h-4 w-4" />
              About the Founder
            </div>
            
            <h2 className="font-display text-4xl font-extrabold leading-tight text-foreground md:text-5xl mb-6">
              Ashfaq Syed
            </h2>
            
            <div className="space-y-6 text-base leading-relaxed text-ink-soft">
              <p>
                JanaOne was founded by Ashfaq Syed, a technology architect, entrepreneur, and People-First AI advocate with more than three decades of experience in software development, enterprise platforms, digital transformation, and global technology consulting.
              </p>
              <p>
                After working across industries and witnessing how technology continuously reshaped jobs, businesses, and communities, he recognized a growing challenge:
              </p>
              <p className="font-semibold text-foreground">
                AI would transform society — but most people, workers, and local communities were not prepared to participate in its benefits.
              </p>

              <div className="p-6 rounded-2xl border border-border bg-surface text-lg font-bold text-[#08d6d6] italic text-center">
                "AI should help organize society around people — not force people to adapt to fragmented systems and centralized platforms."
              </div>

              <p className="mt-8 text-base font-bold text-foreground font-display">
                His vision is to build AI-powered community infrastructure that:
              </p>

              <div className="grid gap-3 sm:grid-cols-2 mt-4">
                {[
                  "supports workers and professionals",
                  "strengthens local economies",
                  "connects services intelligently",
                  "reduces inefficiencies in everyday life",
                  "creates new participation models in the AI economy",
                  "keeps communities at the center of technological progress"
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-base text-foreground font-semibold">
                    <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <p className="pt-6 border-t border-border/40 mt-6 font-semibold italic text-ink-soft">
                Under this vision, JanaOne is evolving into a platform that combines AI, local operations, workforce participation, and community ecosystems into one connected model for the future.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* OUR VISION & CLOSING SEGMENT */}
      <section className="bg-background py-24 border-b border-border">
        <div className="container-x text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#08d6d6]/20 bg-[#08d6d6]/5 px-4 py-1.5 text-sm font-semibold uppercase tracking-wider text-[#08d6d6] mb-6">
            <Globe className="h-4 w-4" />
            Our Vision
          </div>
          
          <h2 className="font-display text-4xl font-extrabold leading-tight text-foreground md:text-5xl mb-6">
            A Connected Community Operating System
          </h2>
          <p className="text-lg text-ink-soft leading-relaxed mb-12">
            We believe every city will eventually need a connected community operating system for everyday life. JanaOne is building that future. A future where:
          </p>

          <div className="grid gap-6 sm:grid-cols-2 text-left max-w-3xl mx-auto mb-16">
            {[
              "everyday services work together seamlessly",
              "AI supports people and communities",
              "workers participate in the AI economy",
              "local ecosystems become more efficient and sustainable",
              "families spend less time managing daily life",
              "communities become more connected and resilient"
            ].map((vPoint, idx) => (
              <div key={idx} className="flex items-start gap-3 p-4 rounded-2xl border border-border bg-[#111215]/40">
                <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <span className="text-base font-semibold text-foreground">{vPoint}</span>
              </div>
            ))}
          </div>

          {/* MORE THAN AN APP */}
          <div className="p-8 rounded-3xl border border-border bg-[#111215]/80 max-w-2xl mx-auto mb-12 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent pointer-events-none" />
            <h3 className="text-2xl font-bold text-foreground font-display mb-4">More Than an App</h3>
            <p className="text-base text-ink-soft leading-relaxed space-y-2">
              <span className="block">JanaOne is not just a mobility platform.</span>
              <span className="block">Not just a service marketplace.</span>
              <span className="block">Not just an AI assistant.</span>
              <span className="block font-bold text-foreground mt-4">It is a new model for organizing community life in the AI era.</span>
            </p>
          </div>

          {/* EVERYDAY LIFE. SEAMLESSLY CONNECTED. */}
          <div className="mt-16">
            <h3 className="font-display text-3xl font-extrabold text-foreground mb-4">
              Everyday Life. Seamlessly Connected.
            </h3>
            <p className="text-2xl font-bold text-[#08d6d6] font-display">
              JanaOne
            </p>
            <p className="text-sm font-bold uppercase tracking-widest text-ink-soft mt-1">
              For Members. For Workers. For Communities.
            </p>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
