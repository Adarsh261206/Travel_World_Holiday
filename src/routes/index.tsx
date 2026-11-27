import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  BadgeCheck,
  Car,
  Heart,
  Hotel,
  Map,
  Phone,
  Plane,
  Ship,
  Stamp,
  Users,
} from "lucide-react";
import heroImg from "@/assets/site/switzerland.jpg";
import offerImg from "@/assets/site/bali.jpg";
import ctaImg from "@/assets/site/kerala.jpg";
import { DestinationCard } from "@/components/site/DestinationCard";
import { PackageCard } from "@/components/site/PackageCard";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { CtaBand } from "@/components/site/CtaBand";
import { formatINR } from "@/lib/format";
import {
  clients,
  destinations,
  offer,
  packages,
  services,
  site,
  stats,
  whyUs,
} from "@/lib/site-data";

const title = "Travel World Holidays — Journeys across India & the world";
const description =
  "A Mumbai-based inbound and outbound travel house since 2014. Custom holidays, flights, stays, visas, MICE and car rentals across India and the world.";

export const Route = createFileRoute("/")({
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
  component: HomePage,
});

const featuredDestinations = ["rajasthan", "kerala", "kashmir", "bali", "dubai", "europe"];
const featuredPackages = [
  "golden-triangle-5n",
  "kerala-munnar-kovalam-6n",
  "kashmir-srinagar-pahalgam-5n",
  "singapore-thailand-malaysia-9n",
  "dubai-burj-khalifa-3n",
  "european-wonders-12n",
];

const serviceIcons = [Plane, Map, Hotel, Stamp, Car, Ship, Users, Heart];

function HomePage() {
  const destinationList = featuredDestinations
    .map((slug) => destinations.find((destination) => destination.slug === slug))
    .filter((destination): destination is (typeof destinations)[number] => Boolean(destination));

  const packageList = featuredPackages
    .map((slug) => packages.find((item) => item.slug === slug))
    .filter((item): item is (typeof packages)[number] => Boolean(item));

  return (
    <main>
      <section className="relative isolate flex min-h-[94svh] flex-col justify-end overflow-hidden bg-forest-deep px-5 pb-10 pt-36 text-ivory sm:px-8">
        <img
          src={heroImg}
          alt="Alpine lake and mountains"
          className="absolute inset-0 -z-20 h-full w-full object-cover"
          fetchPriority="high"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-forest-deep via-forest-deep/55 to-charcoal/30" />

        <div className="mx-auto w-full max-w-[100rem]">
          <div className="max-w-4xl animate-fade-up [text-shadow:0_2px_24px_rgba(0,0,0,0.35)]">
            <span className="eyebrow flex items-center gap-3 text-ivory/75">
              <span className="h-px w-8 bg-gold" />
              Mumbai · Inbound & outbound since 2014
            </span>
            <h1 className="display-xl mt-5 text-balance">
              Journeys worth
              <br />
              <span className="italic text-gold">remembering.</span>
            </h1>
            <p className="mt-7 max-w-xl text-base leading-relaxed text-ivory/80 sm:text-lg">
              Tailor-made holidays, flights, stays and corporate travel across India and the world —
              planned by a team that has been doing this since 2014.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                to="/packages"
                className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3.5 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-forest-deep transition-colors hover:bg-ivory"
              >
                Explore packages
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-ivory/35 px-6 py-3.5 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-ivory hover:text-forest-deep"
              >
                Plan a trip
              </Link>
            </div>
          </div>

          <div className="mt-14 flex flex-col justify-between gap-5 border-t border-ivory/20 pt-5 text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-ivory/60 sm:flex-row sm:items-center">
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              <span>TAFI member</span>
              <span>IRCTC</span>
              <span>ETAA</span>
              <span>Rotary</span>
            </div>
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              <span>24/7 on-tour support</span>
              <a
                href={`tel:${site.phoneHref}`}
                className="inline-flex items-center gap-2 text-ivory hover:text-gold"
              >
                <Phone className="h-3.5 w-3.5" />
                {site.phone}
              </a>
            </div>
          </div>
        </div>

        <Link
          to="/offers"
          className="group absolute bottom-28 right-8 hidden w-[19rem] border border-ivory/20 bg-ivory/95 p-5 text-foreground backdrop-blur-md transition-transform duration-500 hover:-translate-y-1 lg:block xl:right-10"
        >
          <div className="flex items-center justify-between">
            <span className="eyebrow text-forest">Limited departure</span>
            <ArrowUpRight className="h-4 w-4 text-forest transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </div>
          <p className="mt-3 font-display text-3xl leading-none">Diwali in Bali</p>
          <p className="mt-2 text-xs text-muted-foreground">11–16 November 2026 · 5 nights</p>
          <div className="mt-4 flex items-end justify-between border-t border-border pt-4">
            <div>
              <p className="text-[0.56rem] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                From
              </p>
              <p className="font-display text-2xl text-forest">{formatINR(offer.price)}</p>
            </div>
            <span className="text-[0.58rem] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
              per person
            </span>
          </div>
        </Link>
      </section>

      <section className="border-b border-border bg-card px-5 py-10 sm:px-8">
        <div className="mx-auto grid max-w-[100rem] grid-cols-2 gap-6 md:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="border-l border-border pl-4 first:border-l-0 first:pl-0 md:pl-6"
            >
              <p className="font-display text-4xl leading-none text-forest">{stat.value}</p>
              <p className="mt-2 text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-[100rem]">
          <Reveal>
            <div className="grid gap-10 border-b border-border pb-14 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
              <div>
                <span className="eyebrow text-forest">The travel house</span>
                <h2 className="display-md mt-4 text-balance">
                  A travel house, not a booking counter.
                </h2>
              </div>
              <div>
                <p className="text-[0.98rem] leading-relaxed text-muted-foreground">
                  Travel World Holidays is one of Mumbai's dedicated inbound and outbound travel
                  companies. We work with a worldwide network of representatives and suppliers,
                  which means competitive rates, real local knowledge and a team that can pick up
                  the phone when you are on the road.
                </p>
                <Link
                  to="/about"
                  className="mt-6 inline-flex items-center gap-2 border-b border-foreground/30 pb-1 text-sm font-semibold transition-colors hover:border-forest hover:text-forest"
                >
                  Our story
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </Reveal>

          <div className="mt-16">
            <Reveal>
              <SectionHeading
                eyebrow="Destinations"
                title="Where we go"
                description="India's most loved routes and the international journeys we plan most often. Every itinerary is built around your dates, pace and people."
                action={{ to: "/destinations", label: "All destinations" }}
              />
            </Reveal>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {destinationList.map((destination, index) => (
                <Reveal key={destination.slug} delay={(index % 3) * 0.06}>
                  <DestinationCard destination={destination} />
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-card px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-[100rem]">
          <Reveal>
            <SectionHeading
              eyebrow="Signature journeys"
              title="Packages, planned properly"
              description="Starting points, not fixed tours. Take one as it is, or let us change the hotels, cities and pace to suit you."
              action={{ to: "/packages", label: "All packages" }}
            />
          </Reveal>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {packageList.map((item, index) => (
              <Reveal key={item.slug} delay={(index % 3) * 0.06}>
                <PackageCard item={item} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="overflow-hidden bg-forest-deep text-ivory">
        <div className="mx-auto grid max-w-[100rem] items-stretch lg:grid-cols-2">
          <div className="relative min-h-[22rem] lg:min-h-[34rem]">
            <img
              src={offerImg}
              alt="Bali temple at sunset"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-forest-deep lg:to-forest-deep" />
          </div>
          <div className="px-5 py-16 sm:px-8 lg:py-20 lg:pl-14">
            <span className="eyebrow text-gold">{offer.eyebrow}</span>
            <h2 className="display-lg mt-4 text-balance">{offer.title}</h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-ivory/70">{offer.subtitle}</p>

            <div className="mt-8 flex flex-wrap items-end gap-x-10 gap-y-4 border-y border-ivory/15 py-5">
              <div>
                <p className="text-[0.58rem] font-semibold uppercase tracking-[0.18em] text-ivory/50">
                  Tour cost
                </p>
                <p className="mt-1 font-display text-4xl text-gold">{formatINR(offer.price)}</p>
                <p className="text-[0.62rem] uppercase tracking-[0.14em] text-ivory/50">
                  per person
                </p>
              </div>
              <div>
                <p className="text-[0.58rem] font-semibold uppercase tracking-[0.18em] text-ivory/50">
                  Child below 11
                </p>
                <p className="mt-1 font-display text-2xl text-ivory">
                  {formatINR(offer.childPrice)}
                </p>
              </div>
              <div>
                <p className="text-[0.58rem] font-semibold uppercase tracking-[0.18em] text-ivory/50">
                  Departure
                </p>
                <p className="mt-1 text-sm text-ivory">{offer.dates}</p>
                <p className="text-[0.62rem] uppercase tracking-[0.14em] text-ivory/50">
                  {offer.seatsNote}
                </p>
              </div>
            </div>

            <ul className="mt-6 grid gap-2 text-sm text-ivory/75 sm:grid-cols-2">
              {offer.includes.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <BadgeCheck className="h-4 w-4 shrink-0 text-gold" />
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/offers"
                className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3.5 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-forest-deep transition-colors hover:bg-ivory"
              >
                View offer
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-ivory/30 px-6 py-3.5 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-ivory hover:text-forest-deep"
              >
                Enquire
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-[100rem]">
          <Reveal>
            <SectionHeading
              eyebrow="What we do"
              title="One team for the whole journey"
              description="Flights, stays, visas, transfers, events and the small things in between — handled by one accountable team."
              action={{ to: "/services", label: "All services" }}
            />
          </Reveal>
          <div className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {services.slice(0, 8).map((service, index) => {
              const Icon = serviceIcons[index] ?? BadgeCheck;
              return (
                <Reveal key={service.title} delay={(index % 4) * 0.05}>
                  <div className="border-t border-border pt-5">
                    <Icon className="h-6 w-6 text-forest" strokeWidth={1.4} />
                    <h3 className="mt-4 font-display text-xl text-foreground">{service.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {service.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-card px-5 py-20 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-[100rem]">
          <Reveal>
            <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
              <div>
                <span className="eyebrow text-forest">Why travel with us</span>
                <h2 className="display-md mt-4 text-balance">The difference is in the details.</h2>
                <p className="mt-5 max-w-md text-sm leading-relaxed text-muted-foreground">
                  We are a neutral travel partner — we do not compete with our customers, and we do
                  not sell you a package and disappear. Every file has a name on it.
                </p>
                <Link
                  to="/about"
                  className="mt-6 inline-flex items-center gap-2 border-b border-foreground/30 pb-1 text-sm font-semibold transition-colors hover:border-forest hover:text-forest"
                >
                  More about us
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
              <div className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
                {whyUs.map((item, index) => (
                  <Reveal key={item.title} delay={index * 0.05}>
                    <div>
                      <p className="font-display text-4xl text-gold">0{index + 1}</p>
                      <h3 className="mt-2 font-display text-xl text-foreground">{item.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {item.body}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-border px-5 py-14 sm:px-8">
        <div className="mx-auto max-w-[100rem]">
          <p className="eyebrow text-center text-muted-foreground">Trusted by</p>
          <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-6 text-center sm:grid-cols-3 lg:grid-cols-5">
            {clients.slice(0, 10).map((client) => (
              <p key={client} className="font-display text-lg text-foreground/55">
                {client}
              </p>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Ready when you are"
        title="Tell us the trip. We will build the route."
        description="A short conversation is usually enough to start. Share your dates, your people and a rough budget — we will do the rest."
        image={ctaImg}
      />
    </main>
  );
}
