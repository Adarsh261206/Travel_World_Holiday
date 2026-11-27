import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  BadgeCheck,
  Car,
  Compass,
  Globe2,
  Heart,
  Hotel,
  Landmark,
  Map,
  Plane,
  Ship,
  Stamp,
  Users,
} from "lucide-react";
import heroImg from "@/assets/site/himachal.jpg";
import carImg from "@/assets/site/usa-west.jpg";
import { CtaBand } from "@/components/site/CtaBand";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { carRental, serviceGroups, services, site } from "@/lib/site-data";

const title = "Services — Travel World Holidays";
const description =
  "Air tickets, custom tours, hotels, visas, car rentals, MICE, destination weddings, pilgrimage and special interest travel — all under one roof.";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ServicesPage,
});

const iconByTitle: Record<string, typeof Plane> = {
  "Air ticketing": Plane,
  "Custom tour packages": Map,
  "Hotel reservations": Hotel,
  "Visa & passport": Stamp,
  "Car & coach rentals": Car,
  "Railway & cruise": Ship,
  "MICE & corporate travel": Users,
  "Destination weddings": Heart,
  "Team building events": Users,
  "Honeymoon & family tours": Heart,
  "Pilgrimage tours": Landmark,
  "Foreign exchange": Globe2,
  "Special interest travel": Compass,
};

function ServicesPage() {
  return (
    <main>
      <PageHero
        eyebrow="Services"
        title="Everything the journey needs, under one roof."
        description="From a single air ticket to a 300-person conference abroad — one team, one file and one point of accountability."
        image={heroImg}
      >
        <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-ivory/60">
          <span className="inline-flex items-center gap-2">
            <BadgeCheck className="h-3.5 w-3.5 text-gold" />
            Inbound & outbound
          </span>
          <span className="inline-flex items-center gap-2">
            <BadgeCheck className="h-3.5 w-3.5 text-gold" />
            Corporate & leisure
          </span>
          <span className="inline-flex items-center gap-2">
            <BadgeCheck className="h-3.5 w-3.5 text-gold" />
            24/7 on-tour support
          </span>
        </div>
      </PageHero>

      <section className="px-5 py-20 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-[100rem]">
          {serviceGroups.map((group) => {
            const list = services.filter((service) => service.group === group);
            return (
              <div key={group} className="mb-16 last:mb-0">
                <div className="flex items-baseline justify-between border-b border-border pb-4">
                  <h2 className="font-display text-3xl text-foreground">
                    {group === "Travel"
                      ? "Travel & holidays"
                      : group === "Business"
                        ? "Business & MICE"
                        : "Events & occasions"}
                  </h2>
                  <span className="text-xs text-muted-foreground">{list.length} services</span>
                </div>
                <div className="mt-8 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                  {list.map((service, index) => {
                    const Icon = iconByTitle[service.title] ?? BadgeCheck;
                    return (
                      <Reveal key={service.title} delay={(index % 3) * 0.05}>
                        <div className="flex gap-4">
                          <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border text-forest">
                            <Icon className="h-5 w-5" strokeWidth={1.5} />
                          </span>
                          <div>
                            <h3 className="font-display text-xl text-foreground">
                              {service.title}
                            </h3>
                            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                              {service.description}
                            </p>
                          </div>
                        </div>
                      </Reveal>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="bg-card px-5 py-20 sm:px-8 sm:py-24">
        <div className="mx-auto grid max-w-[100rem] items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div className="relative aspect-[4/3] overflow-hidden">
              <img
                src={carImg}
                alt="Scenic drive"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div>
              <span className="eyebrow text-forest">On the ground</span>
              <h2 className="display-md mt-4 text-balance">Cars, coaches and airport transfers.</h2>
              <p className="mt-5 text-[0.95rem] leading-relaxed text-muted-foreground">
                {carRental.description}
              </p>
              <ul className="mt-6 grid gap-2 sm:grid-cols-2">
                {carRental.features.slice(0, 4).map((feature) => (
                  <li key={feature} className="flex gap-2 text-sm text-foreground">
                    <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-forest" />
                    {feature}
                  </li>
                ))}
              </ul>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  to="/car-rentals"
                  className="inline-flex items-center gap-2 rounded-full bg-forest px-5 py-3 text-[0.66rem] font-semibold uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-forest-deep"
                >
                  Car rentals
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <a
                  href={`tel:${site.phoneHref}`}
                  className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 text-[0.66rem] font-semibold uppercase tracking-[0.18em] text-foreground transition-colors hover:bg-muted"
                >
                  Book a transfer
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand
        eyebrow="One team"
        title="Need something not listed here? Ask."
        description="Medical travel, student groups, cinema tourism, wellness retreats, foreign exchange — if it involves moving people well, we can help."
        image={heroImg}
      />
    </main>
  );
}
