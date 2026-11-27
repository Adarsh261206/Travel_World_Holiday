import { Link, useRouterState } from "@tanstack/react-router";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, Phone, X } from "lucide-react";
import { Logo } from "@/components/site/Logo";
import { navLinks, site } from "@/lib/site-data";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const isHome = pathname === "/";
  const solid = !isHome || scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        solid
          ? "border-b border-border/80 bg-ivory/95 backdrop-blur-md"
          : "border-b border-transparent bg-gradient-to-b from-charcoal/80 via-charcoal/35 to-transparent [text-shadow:0_1px_12px_rgba(0,0,0,0.45)]",
      )}
    >
      <div
        className={cn(
          "mx-auto flex max-w-[100rem] items-center justify-between px-5 transition-all duration-500 sm:px-8",
          solid ? "py-3.5" : "py-5",
        )}
      >
        <Logo variant={solid ? "dark" : "light"} />

        <nav
          className={cn(
            "hidden items-center gap-8 lg:flex",
            solid ? "text-muted-foreground" : "text-ivory/85",
          )}
        >
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={cn(
                "link-underline text-[0.68rem] font-semibold uppercase tracking-[0.22em] transition-colors",
                solid ? "hover:text-forest" : "hover:text-gold",
              )}
              activeProps={{ className: solid ? "text-forest" : "text-ivory" }}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={`tel:${site.phoneHref}`}
            className={cn(
              "hidden items-center gap-2 text-xs font-semibold xl:flex",
              solid ? "text-foreground" : "text-ivory",
            )}
          >
            <Phone className="h-3.5 w-3.5" />
            {site.phone}
          </a>
          <Link
            to="/contact"
            className={cn(
              "hidden items-center gap-1.5 rounded-full px-5 py-2.5 text-[0.68rem] font-semibold uppercase tracking-[0.18em] transition-colors sm:inline-flex",
              solid
                ? "bg-forest text-ivory hover:bg-forest-deep"
                : "bg-ivory text-forest hover:bg-gold hover:text-forest-deep",
            )}
          >
            Plan a trip
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className={cn(
              "inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors lg:hidden",
              solid
                ? "border-border text-foreground hover:bg-muted"
                : "border-ivory/30 text-ivory hover:bg-ivory/10",
            )}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-border bg-ivory lg:hidden"
          >
            <div className="mx-auto max-w-[100rem] px-5 py-6 sm:px-8">
              <div className="grid gap-1">
                {navLinks.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    className="flex items-center justify-between border-b border-border/70 py-3.5 font-display text-2xl text-foreground"
                  >
                    {link.label}
                    <ArrowUpRight className="h-4 w-4 text-forest" />
                  </Link>
                ))}
                <Link
                  to="/car-rentals"
                  className="flex items-center justify-between border-b border-border/70 py-3.5 font-display text-2xl text-foreground"
                >
                  Car rentals
                  <ArrowUpRight className="h-4 w-4 text-forest" />
                </Link>
              </div>
              <div className="mt-6 flex flex-col gap-3">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-forest px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-ivory"
                >
                  Plan a trip
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <a
                  href={`tel:${site.phoneHref}`}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-border px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-foreground"
                >
                  <Phone className="h-4 w-4" />
                  {site.phone}
                </a>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
