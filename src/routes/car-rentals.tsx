import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Calendar, Clock, MapPin, Phone, ShieldCheck, Sparkles } from "lucide-react";
import heroImg from "@/assets/site/usa-west.jpg";
import { CtaBand } from "@/components/site/CtaBand";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { carRental, site } from "@/lib/site-data";

const title = "Car & Coach Rentals — Travel World Holidays";
const description =
  "Chauffeur-driven cars and coaches for airport transfers, corporate travel, outstation trips and holidays across Mumbai, Pune, Goa and beyond.";

export const Route = createFileRoute("/car-rentals")({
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
  component: CarRentalsPage,
});

const vehicles = [
  { name: "Sedan", detail: "2–3 guests · airport runs and city travel" },
  { name: "SUV", detail: "4–6 guests · family trips and outstation" },
  { name: "Tempo Traveller", detail: "8–12 guests · group holidays" },
  { name: "Coach", detail: "Large groups · conferences and tours" },
];

const steps = [
  { title: "Tell us the plan", body: "Dates, pickup, drop and the number of guests." },
  { title: "We suggest the vehicle", body: "The right size and comfort for the route and group." },
  { title: "Confirm and go", body: "Advance reservation, driver details and a 24/7 contact." },
];

function CarRentalsPage() {
  return (
    <main>
      <PageHero
        eyebrow={carRental.eyebrow}
        title="Need a ride? We are here to serve you."
        description={carRental.description}
        image={heroImg}
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={`tel:${site.phoneHref}`}
            className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3.5 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-forest-deep transition-colors hover:bg-ivory"
          >
            <Phone className="h-4 w-4" />
            Book now
          </a>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-full border border-ivory/30 px-6 py-3.5 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-ivory hover:text-forest-deep"
          >
            Send an enquiry
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </PageHero>

      <section className="px-5 py-20 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-[100rem]">
          <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
            <Reveal>
              <div>
                <span className="eyebrow text-forest">Why book with us</span>
                <h2 className="display-md mt-4 text-balance">A car that turns up on time.</h2>
                <p className="mt-5 text-[0.95rem] leading-relaxed text-muted-foreground">
                  We keep the fleet and the coordination simple: verified drivers, clean vehicles
                  and one number to call if anything changes. Available for a single airport run or
                  a multi-city holiday.
                </p>
                <ul className="mt-7 space-y-4">
                  {[
                    { icon: Clock, text: "24/7 service and express airport pickups" },
                    { icon: Calendar, text: "Advance reservation for peak dates" },
                    { icon: ShieldCheck, text: "Professional, verified drivers" },
                    { icon: Sparkles, text: "Discounts for regular customers" },
                  ].map((row) => (
                    <li key={row.text} className="flex items-start gap-3 text-sm text-foreground">
                      <row.icon className="mt-0.5 h-4 w-4 shrink-0 text-forest" />
                      {row.text}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="border border-border bg-card p-6 sm:p-8">
                <span className="eyebrow text-muted-foreground">Service area</span>
                <div className="mt-5 flex flex-wrap gap-2">
                  {carRental.cities.map((city) => (
                    <span
                      key={city}
                      className="inline-flex items-center gap-1.5 rounded-full border border-border px-3.5 py-1.5 text-xs text-foreground"
                    >
                      <MapPin className="h-3 w-3 text-forest" />
                      {city}
                    </span>
                  ))}
                </div>
                <div className="mt-7 border-t border-border pt-5">
                  <p className="eyebrow text-muted-foreground">Vehicle options</p>
                  <ul className="mt-4 space-y-3">
                    {vehicles.map((vehicle) => (
                      <li
                        key={vehicle.name}
                        className="flex items-baseline justify-between gap-4 border-b border-border/70 pb-3 text-sm"
                      >
                        <span className="font-medium text-foreground">{vehicle.name}</span>
                        <span className="text-right text-xs text-muted-foreground">
                          {vehicle.detail}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-6 flex flex-col gap-2 text-sm">
                  <a
                    href={`tel:${site.phoneHref}`}
                    className="inline-flex items-center gap-2 text-forest"
                  >
                    <Phone className="h-4 w-4" />
                    {carRental.phone}
                  </a>
                  <a
                    href={`tel:${site.phoneAltHref}`}
                    className="inline-flex items-center gap-2 text-muted-foreground"
                  >
                    <Phone className="h-4 w-4" />
                    {carRental.phoneAlt}
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-card px-5 py-20 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-[100rem]">
          <span className="eyebrow text-forest">How it works</span>
          <h2 className="display-md mt-4">Three steps, one phone call.</h2>
          <div className="mt-10 grid gap-8 sm:grid-cols-3">
            {steps.map((step, index) => (
              <Reveal key={step.title} delay={index * 0.06}>
                <div className="border-t border-border pt-5">
                  <p className="font-display text-4xl text-gold">0{index + 1}</p>
                  <h3 className="mt-3 font-display text-xl text-foreground">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href={`tel:${site.phoneHref}`}
              className="inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3.5 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-forest-deep"
            >
              <Phone className="h-4 w-4" />
              Call to book
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3.5 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-foreground transition-colors hover:bg-muted"
            >
              Enquire online
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="On the road"
        title="Airport transfer or a week on the road?"
        description="Tell us the route and the group. We will suggest the right vehicle and confirm the driver."
        image={heroImg}
      />
    </main>
  );
}
