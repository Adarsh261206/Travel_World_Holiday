import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowUpRight, MapPin } from "lucide-react";
import { CtaBand } from "@/components/site/CtaBand";
import { DestinationCard } from "@/components/site/DestinationCard";
import { PackageCard } from "@/components/site/PackageCard";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { destinations, packages, site } from "@/lib/site-data";

export const Route = createFileRoute("/destinations/$slug")({
  loader: ({ params }) => {
    const destination = destinations.find((item) => item.slug === params.slug);
    if (!destination) throw notFound();
    return { destination };
  },
  head: ({ loaderData }) => {
    const name = loaderData?.destination.name ?? "Destination";
    const description = loaderData?.destination.blurb ?? "";
    return {
      meta: [
        { title: `${name} — Travel World Holidays` },
        { name: "description", content: description },
        { property: "og:title", content: `${name} — Travel World Holidays` },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: DestinationPage,
});

function DestinationPage() {
  const { destination } = Route.useLoaderData();
  const relatedPackages = packages.filter((item) => item.destinationSlug === destination.slug);
  const relatedDestinations = destinations
    .filter(
      (item) =>
        item.slug !== destination.slug &&
        (item.region === destination.region || item.slug === "bali" || item.slug === "europe"),
    )
    .slice(0, 3);

  return (
    <main>
      <PageHero
        eyebrow={destination.region === "India" ? "India" : destination.country}
        title={destination.name}
        description={destination.tagline}
        image={destination.image}
      >
        <div className="mt-8 flex flex-wrap gap-2">
          {destination.bestFor.map((item) => (
            <span
              key={item}
              className="rounded-full border border-ivory/25 px-3.5 py-1.5 text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-ivory/75"
            >
              {item}
            </span>
          ))}
        </div>
      </PageHero>

      <section className="px-5 py-20 sm:px-8 sm:py-24">
        <div className="mx-auto grid max-w-[100rem] gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <Reveal>
            <div>
              <span className="eyebrow text-forest">The place</span>
              <h2 className="display-md mt-4 text-balance">Why we send people here.</h2>
              <p className="mt-6 text-[0.98rem] leading-relaxed text-muted-foreground">
                {destination.blurb}
              </p>
              <div className="mt-8 flex items-start gap-3 border-t border-border pt-5 text-sm text-muted-foreground">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-forest" />
                <span>
                  Planned from our Mulund, Mumbai office with local partners on the ground.
                  <br />
                  <a
                    href={`tel:${site.phoneHref}`}
                    className="mt-1 inline-block text-forest underline underline-offset-4"
                  >
                    {site.phone}
                  </a>
                </span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="border border-border bg-card p-6 sm:p-8">
              <span className="eyebrow text-muted-foreground">Highlights</span>
              <ul className="mt-5 grid gap-x-8 gap-y-4 sm:grid-cols-2">
                {destination.highlights.map((highlight, index) => (
                  <li
                    key={highlight}
                    className="flex items-baseline gap-3 border-b border-border/70 pb-3"
                  >
                    <span className="font-display text-lg text-gold">0{index + 1}</span>
                    <span className="text-sm text-foreground">{highlight}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-forest px-5 py-3 text-[0.66rem] font-semibold uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-forest-deep"
                >
                  Plan this trip
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/packages"
                  className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 text-[0.66rem] font-semibold uppercase tracking-[0.18em] text-foreground transition-colors hover:bg-muted"
                >
                  See packages
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {relatedPackages.length > 0 ? (
        <section className="bg-card px-5 py-20 sm:px-8 sm:py-24">
          <div className="mx-auto max-w-[100rem]">
            <div className="flex flex-col gap-4 border-b border-border pb-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="eyebrow text-forest">Ways to travel</span>
                <h2 className="display-md mt-3">{destination.name} packages</h2>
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
              {relatedPackages.map((item, index) => (
                <Reveal key={item.slug} delay={(index % 3) * 0.06}>
                  <PackageCard item={item} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {relatedDestinations.length > 0 ? (
        <section className="px-5 py-20 sm:px-8 sm:py-24">
          <div className="mx-auto max-w-[100rem]">
            <div className="border-b border-border pb-5">
              <span className="eyebrow text-forest">Keep exploring</span>
              <h2 className="display-md mt-3">You may also like</h2>
            </div>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedDestinations.map((item, index) => (
                <Reveal key={item.slug} delay={index * 0.06}>
                  <DestinationCard destination={item} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <CtaBand
        eyebrow="Make it yours"
        title={`Let's plan ${destination.name}, properly.`}
        description="Tell us your dates, the people travelling and what you want from the trip. We will come back with a route and a clear quote."
        image={destination.image}
      />
    </main>
  );
}
