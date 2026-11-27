import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/site/Logo";
import { memberships, navLinks, services, site } from "@/lib/site-data";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-forest-deep text-ivory">
      <div className="mx-auto max-w-[100rem] px-5 py-16 sm:px-8 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr]">
          <div>
            <Logo variant="light" />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-ivory/65">
              A Mumbai-based inbound and outbound travel house since 2014. Flights, stays, visas,
              holidays and corporate travel — planned by people who know the ground.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {memberships.map((m) => (
                <span
                  key={m}
                  className="rounded-full border border-ivory/20 px-3 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-ivory/70"
                >
                  {m}
                </span>
              ))}
            </div>
          </div>

          <div>
            <p className="eyebrow text-gold">Explore</p>
            <ul className="mt-5 space-y-3 text-sm">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-ivory/70 transition-colors hover:text-ivory">
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/car-rentals"
                  className="text-ivory/70 transition-colors hover:text-ivory"
                >
                  Car rentals
                </Link>
              </li>
              <li>
                <Link to="/offers" className="text-ivory/70 transition-colors hover:text-ivory">
                  Current offers
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="eyebrow text-gold">Services</p>
            <ul className="mt-5 space-y-3 text-sm">
              {services.slice(0, 6).map((service) => (
                <li key={service.title}>
                  <Link to="/services" className="text-ivory/70 transition-colors hover:text-ivory">
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow text-gold">Get in touch</p>
            <ul className="mt-5 space-y-4 text-sm text-ivory/70">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span>
                  {site.address.line1}, {site.address.line2}, {site.address.city}
                </span>
              </li>
              <li>
                <a
                  href={`tel:${site.phoneHref}`}
                  className="flex items-center gap-3 hover:text-ivory"
                >
                  <Phone className="h-4 w-4 shrink-0 text-gold" />
                  {site.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="flex items-center gap-3 break-all hover:text-ivory"
                >
                  <Mail className="h-4 w-4 shrink-0 text-gold" />
                  {site.email}
                </a>
              </li>
            </ul>
            <Link
              to="/contact"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-[0.66rem] font-semibold uppercase tracking-[0.18em] text-forest-deep transition-colors hover:bg-ivory"
            >
              Start an enquiry
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-ivory/15 pt-6 text-[0.7rem] text-ivory/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.legalName}. All rights reserved.
          </p>
          <p className="flex flex-wrap gap-x-3 gap-y-1">
            <a href={site.domain} className="transition-colors hover:text-ivory">
              {site.domain.replace(/^https?:\/\//, "")}
            </a>
            <span>·</span>
            <span>GST {site.gst}</span>
            <span>·</span>
            <span>MSME {site.msme}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
