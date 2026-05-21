import { Link } from "@tanstack/react-router";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background py-16">
      <div className="container-x">
        <div className="grid gap-12 sm:grid-cols-2 md:grid-cols-5 lg:gap-16">
          {/* Brand Column */}
          <div className="md:col-span-2">
            <span className="font-display text-2xl font-bold tracking-tight text-foreground">
              Jana<span className="text-primary">One</span>
            </span>
            <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-ink-soft">
              Connected Communities.
            </p>
          </div>

          {/* Column 1 */}
          <div>
            <ul className="space-y-3 text-xs font-bold tracking-wider text-ink-soft">
              <li className="hover:text-foreground cursor-pointer transition-colors">JMOBILITY</li>
              <li className="hover:text-foreground cursor-pointer transition-colors">JHOME</li>
              <li className="hover:text-foreground cursor-pointer transition-colors">JHEALTH</li>
              <li className="hover:text-foreground cursor-pointer transition-colors">JGOV</li>
            </ul>
          </div>

          {/* Column 2 */}
          <div>
            <ul className="space-y-3 text-xs font-bold tracking-wider text-ink-soft">
              <li className="hover:text-foreground cursor-pointer transition-colors">JINSURANCE</li>
              <li className="hover:text-foreground cursor-pointer transition-colors">JWORK</li>
              <li className="hover:text-foreground cursor-pointer transition-colors">JTRAVEL</li>
            </ul>
          </div>

          {/* Column 3 */}
          <div>
            <ul className="space-y-3 text-xs font-bold tracking-wider text-ink-soft">
              <li className="hover:text-foreground cursor-pointer transition-colors">JCOMMERCE</li>
              <li className="hover:text-foreground cursor-pointer transition-colors">JLEGAL</li>
              <li className="hover:text-foreground cursor-pointer transition-colors">JSOCIAL</li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="mt-16 border-t border-border/40 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[10px] font-semibold tracking-wider text-ink-soft">
            © 2024 Jana AI Platforms Inc. Connected Communities.
          </p>
        </div>
      </div>
    </footer>
  );
}
