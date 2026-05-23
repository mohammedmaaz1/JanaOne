import { Link } from "@tanstack/react-router";
import { useState, useEffect, useRef } from "react";
import { Menu, X, ArrowRight, Sun, Moon } from "lucide-react";

const nav = [
  { to: "/", label: "HOME" },
  { to: "/people-first-ai", label: "PEOPLE-FIRST AI" },
  { to: "/sectors", label: "SECTORS" },
  { to: "/platform", label: "PLATFORM" },
  { to: "/partners", label: "PARTNERS" },
  { to: "/franchise", label: "FRANCHISE" },
  { to: "/stakeholders", label: "STAKEHOLDERS" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState("dark"); // Default is dark matching SSR render
  const [logoLoaded, setLogoLoaded] = useState(false);
  const imgRef = useRef(null);

  useEffect(() => {
    try {
      const isLight = document.documentElement.classList.contains("light");
      setTheme(isLight ? "light" : "dark");
    } catch (e) {}

    // Check if the image has already finished loading (e.g. from browser cache)
    if (imgRef.current && imgRef.current.complete) {
      setLogoLoaded(true);
    }
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    const root = document.documentElement;
    if (nextTheme === "light") {
      root.classList.add("light");
      root.classList.remove("dark");
    } else {
      root.classList.add("dark");
      root.classList.remove("light");
    }
    localStorage.setItem("theme", nextTheme);
    setTheme(nextTheme);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-xl">
      <div className="container-x flex h-20 items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 group/logo">
          <img 
            ref={imgRef}
            src="/logo.png" 
            alt="" 
            className={`h-8 w-auto object-contain transition-all duration-500 ease-out group-hover/logo:rotate-12 group-hover/logo:scale-110 ${logoLoaded ? "block" : "hidden"}`}
            onLoad={() => setLogoLoaded(true)}
            onError={() => setLogoLoaded(false)}
          />
          <span className="font-display text-2xl font-bold tracking-tight text-foreground transition-colors duration-300 group-hover/logo:text-primary">
            Jana<span className="text-primary group-hover/logo:text-foreground transition-colors duration-300">One</span>
          </span>
        </Link>

        {/* Center Navigation */}
        <nav className="hidden items-center gap-6 xl:gap-8 lg:flex h-full">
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

        {/* Right CTA Button & Theme Toggle */}
        <div className="hidden lg:flex items-center gap-4">
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface/40 hover:bg-surface/80 text-ink-soft hover:text-foreground transition-all duration-300 cursor-pointer"
          >
            {theme === "dark" ? (
              <Sun className="h-5 w-5 text-primary" />
            ) : (
              <Moon className="h-5 w-5 text-primary" />
            )}
          </button>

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

            <div className="mt-4 flex items-center justify-between border-t border-border pt-4 px-4">
              <span className="text-sm font-semibold tracking-wider text-ink-soft">Theme</span>
              <button
                onClick={toggleTheme}
                aria-label="Toggle theme"
                className="flex h-10 px-4 items-center gap-2 rounded-xl border border-border bg-surface text-foreground transition-all hover:bg-surface hover:text-primary text-xs font-bold uppercase tracking-wider cursor-pointer"
              >
                {theme === "dark" ? (
                  <>
                    <Sun className="h-4 w-4 text-primary" />
                    Light Mode
                  </>
                ) : (
                  <>
                    <Moon className="h-4 w-4 text-primary" />
                    Dark Mode
                  </>
                )}
              </button>
            </div>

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
