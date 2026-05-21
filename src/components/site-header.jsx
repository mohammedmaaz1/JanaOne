import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X, ArrowRight } from "lucide-react";

const nav = [
  { to: "/", label: "ECOSYSTEM" },
  { to: "/partners", label: "PARTNERS" },
  { to: "/franchise", label: "FRANCHISE" },
  { to: "/stakeholders", label: "STAKEHOLDERS" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-xl">
      <div className="container-x flex h-20 items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <span className="font-display text-2xl font-bold tracking-tight text-foreground hover:opacity-90">
            Jana<span className="text-primary">One</span>
          </span>
        </Link>

        {/* Center Navigation */}
        <nav className="hidden items-center gap-10 lg:flex h-full">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="relative flex h-full items-center text-xs font-bold tracking-widest text-ink-soft transition-colors hover:text-foreground"
              activeProps={{
                className: "text-foreground after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:bg-primary after:shadow-glow",
              }}
              activeOptions={{ exact: n.to === "/" }}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        {/* Right CTA Button */}
        <div className="hidden lg:flex items-center gap-4">
          <Link
            to="/"
            hash="early-access"
            className="rounded-full bg-primary px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-primary-foreground shadow-glow transition-transform hover:-translate-y-0.5 hover:opacity-90 flex items-center gap-1.5"
          >
            Request Early Access
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Mobile menu toggle */}
        <button
          aria-label="Toggle menu"
          onClick={() => setOpen((s) => !s)}
          className="rounded-md p-2 text-foreground lg:hidden hover:bg-surface"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile nav dropdown */}
      {open && (
        <div className="border-t border-border bg-background lg:hidden animate-in fade-in slide-in-from-top-4 duration-200">
          <div className="container-x flex flex-col gap-2 py-6">
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                className="rounded-xl px-4 py-3 text-sm font-semibold tracking-wider text-ink-soft hover:bg-surface hover:text-foreground"
                activeProps={{ className: "bg-surface text-foreground font-bold" }}
                activeOptions={{ exact: n.to === "/" }}
              >
                {n.label}
              </Link>
            ))}
            <Link
              to="/"
              hash="early-access"
              onClick={() => setOpen(false)}
              className="mt-4 rounded-xl bg-primary py-3 text-center text-sm font-bold uppercase tracking-wider text-primary-foreground shadow-glow"
            >
              Request Early Access
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
