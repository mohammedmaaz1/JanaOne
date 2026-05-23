import { Link } from "@tanstack/react-router";
import { useState, useEffect, useRef } from "react";

export function SiteFooter() {
  const [logoLoaded, setLogoLoaded] = useState(false);
  const imgRef = useRef(null);

  useEffect(() => {
    // Check if the image has already finished loading (e.g. from browser cache)
    if (imgRef.current && imgRef.current.complete) {
      setLogoLoaded(true);
    }
  }, []);

  return (
    <footer className="border-t border-border bg-background py-16">
      <div className="container-x">
        <div className="grid gap-12 sm:grid-cols-2 md:grid-cols-5 lg:gap-16">
          {/* Brand Column */}
          <div className="md:col-span-2">
            <Link to="/" className="flex items-center gap-3 group/logo mb-4 w-fit">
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
            <p className="text-xs font-semibold uppercase tracking-widest text-ink-soft">
              Connected Communities.
            </p>
          </div>

          {/* Column 1 */}
          <div>
            <ul className="space-y-3 text-xs font-bold tracking-wider text-ink-soft">
              <li>
                <Link to="/sectors" hash="jmobility" className="hover:text-foreground cursor-pointer transition-colors">
                  JMOBILITY
                </Link>
              </li>
              <li>
                <Link to="/sectors" hash="jhome" className="hover:text-foreground cursor-pointer transition-colors">
                  JHOME
                </Link>
              </li>
              <li>
                <Link to="/sectors" hash="jhealth" className="hover:text-foreground cursor-pointer transition-colors">
                  JHEALTH
                </Link>
              </li>
              <li>
                <Link to="/sectors" hash="jgov" className="hover:text-foreground cursor-pointer transition-colors">
                  JGOV
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 2 */}
          <div>
            <ul className="space-y-3 text-xs font-bold tracking-wider text-ink-soft">
              <li>
                <Link to="/sectors" hash="jwork" className="hover:text-foreground cursor-pointer transition-colors">
                  JWORK
                </Link>
              </li>
              <li>
                <Link to="/sectors" hash="jfood" className="hover:text-foreground cursor-pointer transition-colors">
                  JFOOD
                </Link>
              </li>
              <li>
                <Link to="/sectors" hash="jcommerce" className="hover:text-foreground cursor-pointer transition-colors">
                  JCOMMERCE
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3 */}
          <div>
            <ul className="space-y-3 text-xs font-bold tracking-wider text-ink-soft">
              <li>
                <Link to="/people-first-ai" className="hover:text-foreground cursor-pointer transition-colors">
                  PEOPLE-FIRST AI
                </Link>
              </li>
              <li>
                <Link to="/platform" className="hover:text-foreground cursor-pointer transition-colors">
                  JANA AI PLATFORM
                </Link>
              </li>
              <li>
                <Link to="/partners" className="hover:text-foreground cursor-pointer transition-colors">
                  PARTNERS
                </Link>
              </li>
              <li>
                <Link to="/franchise" className="hover:text-foreground cursor-pointer transition-colors">
                  FRANCHISE
                </Link>
              </li>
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
