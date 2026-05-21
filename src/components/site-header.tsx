import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const nav = [
  { to: "/", label: "Home" },
  { to: "/platform", label: "Jana AI Platform" },
  { to: "/partners", label: "Partners" },
  { to: "/franchise", label: "Franchise" },
  { to: "/stakeholders", label: "Stakeholders" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-xl">
      <div className="container-x flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent-gradient shadow-glow">
            <span className="font-display text-sm font-bold text-primary-foreground">J</span>
          </div>
          <span className="font-display text-lg font-semibold tracking-tight text-ink">JanaOne</span>
        </Link>
        <nav className="hidden items-center gap-8 lg:flex">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="text-sm font-medium text-ink-soft transition-colors hover:text-ink"
              activeProps={{ className: "text-ink" }}
              activeOptions={{ exact: n.to === "/" }}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-3 lg:flex">
          <Link to="/" hash="early-access" className="text-sm font-medium text-ink-soft hover:text-ink">
            Early Access
          </Link>
          <Link
            to="/"
            hash="join"
            className="rounded-lg bg-ink px-4 py-2 text-sm font-semibold text-background shadow-soft transition-transform hover:-translate-y-0.5"
          >
            Join JanaOne
          </Link>
        </div>
        <button
          aria-label="Toggle menu"
          onClick={() => setOpen((s) => !s)}
          className="rounded-md p-2 text-ink lg:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {open && (
        <div className="border-t border-border bg-background lg:hidden">
          <div className="container-x flex flex-col gap-1 py-4">
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-2 text-sm font-medium text-ink-soft hover:bg-surface-2 hover:text-ink"
              >
                {n.label}
              </Link>
            ))}
            <Link
              to="/"
              hash="join"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-lg bg-ink px-4 py-2 text-center text-sm font-semibold text-background"
            >
              Join JanaOne
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
