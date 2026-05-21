import { Link } from "@tanstack/react-router";

const ecosystem = ["JMobility", "JHome", "JHealth", "JGov", "JInsurance", "JWork", "JTravel", "JCommerce", "JLegal", "JSocial"];
const pages = [
  { to: "/platform", label: "Jana AI Platform" },
  { to: "/partners", label: "Partners" },
  { to: "/franchise", label: "Franchise" },
  { to: "/stakeholders", label: "Stakeholders" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="container-x py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent-gradient">
                <span className="font-display text-base font-bold text-primary-foreground">J</span>
              </div>
              <span className="font-display text-xl font-semibold text-ink">JanaOne</span>
            </div>
            <p className="mt-4 max-w-sm text-sm text-ink-soft">
              The Community AI Platform for Everyday Life.
            </p>
            <p className="mt-8 text-sm font-medium text-ink">Jana AI Platforms Inc.</p>
            <p className="mt-1 text-sm text-ink-soft">
              <a className="hover:text-ink" href="mailto:info@janaone.com">info@janaone.com</a>
            </p>
            <p className="text-sm text-ink-soft">
              <a className="hover:text-ink" href="tel:+18453308448">+1 (845) 330-8448</a>
            </p>
          </div>

          <div className="lg:col-span-4">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-ink-soft">Ecosystem</h4>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2">
              {ecosystem.map((e) => (
                <li key={e} className="text-sm text-ink-soft transition-colors hover:text-ink">
                  {e}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-ink-soft">Company</h4>
            <ul className="mt-4 space-y-2">
              {pages.map((p) => (
                <li key={p.to}>
                  <Link to={p.to} className="text-sm text-ink-soft hover:text-ink">
                    {p.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-border pt-8 md:flex-row md:items-center">
          <p className="text-sm text-ink-soft">
            © {new Date().getFullYear()} Jana AI Platforms Inc. All rights reserved.
          </p>
          <p className="text-sm font-medium text-ink">
            Connected Communities. AI-Powered Everyday Life.
          </p>
        </div>
      </div>
    </footer>
  );
}
