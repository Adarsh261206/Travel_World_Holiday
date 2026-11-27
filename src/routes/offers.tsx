import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, BadgeCheck, CalendarDays, Phone, Users } from "lucide-react";
import heroImg from "@/assets/site/kashmir.jpg";
import { CtaBand } from "@/components/site/CtaBand";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { formatINR } from "@/lib/format";
import { offer, packages, site } from "@/lib/site-data";

const title = "Current Offers — Travel World Holidays";
const description =
  "Winter in Kashmir: a limited departure from 12 to 17 December 2026 across Srinagar, Gulmarg and Pahalgam, with hotels, meals and sightseeing included.";

export const Route = createFileRoute("/offers")({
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
  component: OffersPage,
});

function OffersPage() {
  const pkg = packages.find((item) => item.slug === offer.packageSlug);

  return (
    <main>
      <PageHero
        eyebrow={offer.eyebrow}
        title={offer.title}
        description={offer.subtitle}
        image={heroImg}
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3.5 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-forest-deep transition-colors hover:bg-ivory"
          >
            Reserve a seat
            <ArrowUpRight className="h-4 w-4" />
          </Link>
          <a
            href={`tel:${site.phoneHref}`}
            className="inline-flex items-center gap-2 rounded-full border border-ivory/30 px-6 py-3.5 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-ivory hover:text-forest-deep"
          >
            <Phone className="h-4 w-4" />
            {site.phone}
          </a>
        </div>
      </PageHero>

      <section className="px-5 py-20 sm:px-8 sm:py-24">
        <div className="mx-auto grid max-w-[100rem] gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
          <Reveal>
            <div>
              <span className="eyebrow text-forest">The departure</span>
              <h2 className="display-md mt-4 text-balance">Five nights in the valley.</h2>
              <p className="mt-5 max-w-2xl text-[0.95rem] leading-relaxed text-muted-foreground">
                A winter departure across Srinagar, Gulmarg and Pahalgam. Hotels, breakfast and
                dinner, and an AC vehicle with a driver are included — the mountain details are left
                to us.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                <div className="border border-border p-4">
                  <CalendarDays className="h-5 w-5 text-forest" />
                  <p className="mt-3 text-[0.58rem] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                    Dates
                  </p>
                  <p className="mt-1 font-display text-xl">{offer.dates}</p>
                </div>
                <div className="border border-border p-4">
                  <Users className="h-5 w-5 text-forest" />
                  <p className="mt-3 text-[0.58rem] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                    Group
                  </p>
                  <p className="mt-1 font-display text-xl">{offer.groupSize}</p>
                </div>
                <div className="border border-border p-4">
                  <BadgeCheck className="h-5 w-5 text-forest" />
                  <p className="mt-3 text-[0.58rem] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                    Availability
                  </p>
                  <p className="mt-1 font-display text-xl">Limited departures</p>
                </div>
              </div>

              <div className="mt-10">
                <p className="eyebrow text-muted-foreground">What's included</p>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {offer.includes.map((item) => (
                    <li
                      key={item}
                      className="flex gap-3 border-b border-border/70 pb-3 text-sm text-foreground"
                    >
                      <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-forest" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {pkg?.hotels?.length ? (
                <div className="mt-10">
                  <p className="eyebrow text-muted-foreground">Where you stay</p>
                  <ul className="mt-4 space-y-3">
                    {pkg.hotels.map((hotel) => (
                      <li
                        key={hotel}
                        className="border border-border bg-card px-4 py-3 text-sm text-foreground"
                      >
                        {hotel}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              <p className="mt-10 text-xs leading-relaxed text-muted-foreground">
                Offer is subject to availability at the time of booking. Prices are per person on a
                twin-sharing basis. Final terms, cancellation policy and payment schedule are shared
                in writing before confirmation.
              </p>
            </div>
          </Reveal>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="border border-gold/40 bg-card p-6 card-shadow sm:p-8">
              <p className="eyebrow text-forest">Tour cost</p>
              <div className="mt-4 flex items-end gap-3">
                <p className="font-display text-5xl leading-none text-forest">
                  {formatINR(offer.price)}
                </p>
                <span className="pb-1 text-[0.62rem] uppercase tracking-[0.14em] text-muted-foreground">
                  per person
                </span>
              </div>
              <div className="mt-5 border-t border-border pt-5">
                <p className="text-[0.58rem] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                  {offer.childNote}
                </p>
                <p className="mt-1 font-display text-2xl text-foreground">
                  {formatINR(offer.childPrice)}
                </p>
              </div>

              <div className="mt-6 space-y-2 text-xs text-muted-foreground">
                <p>{offer.dates}</p>
                <p>{offer.seatsNote}</p>
              </div>

              <div className="mt-6 flex flex-col gap-3">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-forest px-5 py-3.5 text-[0.66rem] font-semibold uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-forest-deep"
                >
                  Enquire now
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <a
                  href={`tel:${site.phoneHref}`}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-border px-5 py-3 text-[0.66rem] font-semibold uppercase tracking-[0.18em] text-foreground transition-colors hover:bg-muted"
                >
                  <Phone className="h-4 w-4" />
                  Call to reserve
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="bg-card px-5 py-20 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-[100rem]">
          <div className="border-b border-border pb-5">
            <span className="eyebrow text-forest">Kashmir in winter</span>
            <h2 className="display-md mt-3">What the five nights look like.</h2>
          </div>
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "Srinagar",
                body: "Dal Lake, houseboats and the Mughal gardens in winter light.",
              },
              {
                title: "Gulmarg",
                body: "Snow, the gondola and the quiet of the upper meadows.",
              },
              {
                title: "Pahalgam",
                body: "Pine valleys, the Lidder river and slow mountain mornings.",
              },
              {
                title: "The details",
                body: "Hotels, breakfast and dinner, and a private vehicle handled.",
              },
            ].map((card, index) => (
              <Reveal key={card.title} delay={index * 0.05}>
                <div className="border-t border-border pt-5">
                  <p className="font-display text-4xl text-gold">0{index + 1}</p>
                  <h3 className="mt-3 font-display text-xl text-foreground">{card.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{card.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Other journeys"
        title="The offer is one way to travel. There are more."
        description="Browse the full collection of India and international packages, or tell us what you have in mind."
        image={heroImg}
      />
    </main>
  );
}
