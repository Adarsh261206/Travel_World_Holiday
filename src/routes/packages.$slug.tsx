import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowUpRight, Check, MessageCircle, Phone, X } from "lucide-react";
import { CtaBand } from "@/components/site/CtaBand";
import { PackageCard } from "@/components/site/PackageCard";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { formatINR } from "@/lib/format";
import { offer, packages, site } from "@/lib/site-data";

export const Route = createFileRoute("/packages/$slug")({
  loader: ({ params }) => {
    const item = packages.find((pkg) => pkg.slug === params.slug);
    if (!item) throw notFound();
    return { item };
  },
  head: ({ loaderData }) => {
    const title = loaderData?.item.title ?? "Package";
    const description = loaderData?.item.summary ?? "";
    return {
      meta: [
        { title: `${title} — Travel World Holidays` },
        { name: "description", content: description },
        { property: "og:title", content: `${title} — Travel World Holidays` },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: PackagePage,
});

function PackagePage() {
  const { item } = Route.useLoaderData();
  const related = packages
    .filter((pkg) => pkg.slug !== item.slug && (pkg.region === item.region || pkg.featured))
    .slice(0, 3);

  const whatsappText = encodeURIComponent(
    `Hello Travel World Holidays, I'd like to enquire about the ${item.title} package.`,
  );

  return (
    <main>
      <PageHero
        eyebrow={
          item.offer ? "Limited departure" : item.region === "India" ? "India" : "International"
        }
        title={item.title}
        description={item.summary}
        image={item.image}
      >
        <div className="mt-8 flex flex-wrap gap-2">
          <span className="rounded-full border border-ivory/25 px-3.5 py-1.5 text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-ivory/80">
            {item.duration}
          </span>
          {item.cities.map((city) => (
            <span
              key={city}
              className="rounded-full border border-ivory/25 px-3.5 py-1.5 text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-ivory/80"
            >
              {city}
            </span>
          ))}
        </div>
      </PageHero>

      <section className="px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto grid max-w-[100rem] gap-12 lg:grid-cols-[1.35fr_0.65fr] lg:gap-16">
          <div>
            <Reveal>
              <div>
                <span className="eyebrow text-forest">The journey</span>
                <h2 className="display-md mt-4 text-balance">What's included.</h2>
                <p className="mt-5 max-w-2xl text-[0.95rem] leading-relaxed text-muted-foreground">
                  {item.summary}
                </p>

                <div className="mt-9 grid gap-8 sm:grid-cols-2">
                  <div>
                    <p className="eyebrow text-muted-foreground">Inclusions</p>
                    <ul className="mt-4 space-y-3">
                      {item.inclusions.map((entry) => (
                        <li key={entry} className="flex gap-3 text-sm text-foreground">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-forest" />
                          {entry}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="eyebrow text-muted-foreground">Exclusions</p>
                    <ul className="mt-4 space-y-3">
                      {(item.exclusions ?? []).map((entry) => (
                        <li key={entry} className="flex gap-3 text-sm text-muted-foreground">
                          <X className="mt-0.5 h-4 w-4 shrink-0 text-clay" />
                          {entry}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </Reveal>

            {item.tiers ? (
              <Reveal delay={0.08}>
                <div className="mt-14">
                  <div className="flex items-baseline justify-between border-b border-border pb-3">
                    <p className="eyebrow text-muted-foreground">Price by group size</p>
                    <p className="text-[0.65rem] text-muted-foreground">Per person · INR</p>
                  </div>
                  <div className="mt-4 overflow-x-auto">
                    <table className="w-full min-w-[34rem] border-collapse text-left text-sm">
                      <thead>
                        <tr className="border-b border-border text-[0.6rem] uppercase tracking-[0.18em] text-muted-foreground">
                          <th className="py-3 pr-4 font-semibold">Guests</th>
                          <th className="px-4 py-3 font-semibold">Budget</th>
                          <th className="px-4 py-3 font-semibold">Standard</th>
                          <th className="px-4 py-3 font-semibold">Deluxe</th>
                        </tr>
                      </thead>
                      <tbody>
                        {item.tiers.map((tier) => (
                          <tr key={tier.pax} className="border-b border-border/70">
                            <td className="py-3.5 pr-4 font-medium text-foreground">{tier.pax}</td>
                            <td className="px-4 py-3.5 text-muted-foreground">
                              {formatINR(tier.budget)}
                            </td>
                            <td className="px-4 py-3.5 text-muted-foreground">
                              {formatINR(tier.standard)}
                            </td>
                            <td className="px-4 py-3.5 text-muted-foreground">
                              {formatINR(tier.deluxe)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <p className="mt-3 text-[0.68rem] leading-relaxed text-muted-foreground">
                    Children aged 5–11 are quoted separately. Hotels are subject to availability at
                    the time of booking.
                  </p>
                </div>
              </Reveal>
            ) : null}

            {item.hotels?.length ? (
              <Reveal delay={0.1}>
                <div className="mt-14">
                  <p className="eyebrow text-muted-foreground">Indicative stays</p>
                  <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                    {item.hotels.map((hotel) => (
                      <li
                        key={hotel}
                        className="border border-border/80 bg-card px-4 py-3 text-sm text-foreground"
                      >
                        {hotel}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-3 text-[0.68rem] text-muted-foreground">
                    Or similar, subject to availability at the time of booking.
                  </p>
                </div>
              </Reveal>
            ) : null}

            {item.offer ? (
              <Reveal delay={0.1}>
                <div className="mt-14 border border-gold/50 bg-card p-6 sm:p-8">
                  <p className="eyebrow text-forest">Limited departure details</p>
                  <div className="mt-4 grid gap-5 sm:grid-cols-3">
                    <div>
                      <p className="text-[0.58rem] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                        Departure
                      </p>
                      <p className="mt-1 font-display text-xl">{offer.dates}</p>
                    </div>
                    <div>
                      <p className="text-[0.58rem] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                        Group size
                      </p>
                      <p className="mt-1 font-display text-xl">{offer.groupSize}</p>
                    </div>
                    <div>
                      <p className="text-[0.58rem] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                        {offer.childNote}
                      </p>
                      <p className="mt-1 font-display text-xl">{formatINR(offer.childPrice)}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ) : null}

            <div className="mt-14 border-t border-border pt-6 text-xs leading-relaxed text-muted-foreground">
              <p>
                Prices are indicative and subject to availability, travel dates, hotel category and
                group size. Booking is confirmed only after the required advance payment and
                supplier confirmation. Cancellation and refunds follow the applicable supplier
                terms.
              </p>
            </div>
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="border border-border bg-card p-6 card-shadow">
              <p className="text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                Starting from
              </p>
              <p className="mt-1 font-display text-4xl text-forest">{formatINR(item.priceFrom)}</p>
              <p className="text-[0.66rem] uppercase tracking-[0.14em] text-muted-foreground">
                {item.priceUnit}
              </p>

              <div className="mt-6 space-y-3 border-t border-border pt-5 text-sm">
                <div className="flex justify-between gap-4">
                  <span className="text-muted-foreground">Duration</span>
                  <span className="text-right font-medium text-foreground">{item.duration}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-muted-foreground">Route</span>
                  <span className="text-right font-medium text-foreground">
                    {item.cities.join(" · ")}
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-muted-foreground">Region</span>
                  <span className="text-right font-medium text-foreground">{item.region}</span>
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-3">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-forest px-5 py-3.5 text-[0.66rem] font-semibold uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-forest-deep"
                >
                  Enquire about this
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <a
                  href={`tel:${site.phoneHref}`}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-border px-5 py-3 text-[0.66rem] font-semibold uppercase tracking-[0.18em] text-foreground transition-colors hover:bg-muted"
                >
                  <Phone className="h-4 w-4" />
                  {site.phone}
                </a>
                <a
                  href={`https://wa.me/${site.phoneHref.replace("+", "")}?text=${whatsappText}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-forest hover:text-forest-deep"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp us
                </a>
              </div>
            </div>
            <p className="mt-4 px-1 text-[0.68rem] leading-relaxed text-muted-foreground">
              Prefer a custom route? Send us the brief and we will build one around your dates and
              budget.
            </p>
          </aside>
        </div>
      </section>

      {related.length > 0 ? (
        <section className="bg-card px-5 py-20 sm:px-8 sm:py-24">
          <div className="mx-auto max-w-[100rem]">
            <div className="flex items-end justify-between border-b border-border pb-5">
              <div>
                <span className="eyebrow text-forest">More journeys</span>
                <h2 className="display-md mt-3">You may also like</h2>
              </div>
              <Link
                to="/packages"
                className="inline-flex items-center gap-2 text-sm font-semibold text-forest"
              >
                All packages
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((pkg, index) => (
                <Reveal key={pkg.slug} delay={index * 0.06}>
                  <PackageCard item={pkg} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <CtaBand
        eyebrow="Make it yours"
        title="Want this trip, but different?"
        description="Change the hotels, add a city, travel privately or join a small group. Tell us what you have in mind."
        image={item.image}
      />
    </main>
  );
}
