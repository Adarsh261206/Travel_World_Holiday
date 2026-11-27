import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import heroImg from "@/assets/site/switzerland.jpg";
import { PackageCard } from "@/components/site/PackageCard";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { packages, type Region } from "@/lib/site-data";
import { cn } from "@/lib/utils";

const title = "Packages — Travel World Holidays";
const description =
  "Curated India and international packages from Travel World Holidays: Rajasthan, Kerala, Kashmir, Himachal, North East, Bali, Dubai, Europe, USA and more.";

export const Route = createFileRoute("/packages/")({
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
  component: PackagesPage,
});

const filters: { label: string; value: "All" | Region }[] = [
  { label: "All packages", value: "All" },
  { label: "India", value: "India" },
  { label: "International", value: "International" },
];

function PackagesPage() {
  const [filter, setFilter] = useState<"All" | Region>("All");
  const list = filter === "All" ? packages : packages.filter((item) => item.region === filter);
  const sorted = [...list].sort((a, b) => Number(Boolean(b.offer)) - Number(Boolean(a.offer)));

  return (
    <main>
      <PageHero
        eyebrow="Packages"
        title="Starting points, not fixed tours."
        description="Every package below can be taken as it is, or adjusted — different hotels, an extra city, a slower pace. Prices are per person and depend on dates and group size."
        image={heroImg}
      >
        <div className="mt-10 flex flex-wrap gap-2">
          {filters.map((item) => (
            <button
              key={item.value}
              type="button"
              onClick={() => setFilter(item.value)}
              className={cn(
                "rounded-full border px-5 py-2.5 text-[0.64rem] font-semibold uppercase tracking-[0.18em] transition-colors",
                filter === item.value
                  ? "border-gold bg-gold text-forest-deep"
                  : "border-ivory/25 text-ivory/75 hover:border-ivory/60 hover:text-ivory",
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
      </PageHero>

      <section className="px-5 py-20 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-[100rem]">
          <div className="flex flex-col gap-3 border-b border-border pb-4 sm:flex-row sm:items-baseline sm:justify-between">
            <p className="eyebrow text-muted-foreground">Curated journeys</p>
            <p className="text-xs text-muted-foreground">
              {sorted.length} packages · prices per person, starting from
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {sorted.map((item, index) => (
              <Reveal key={item.slug} delay={(index % 3) * 0.05}>
                <PackageCard item={item} />
              </Reveal>
            ))}
          </div>

          <p className="mt-10 max-w-2xl text-xs leading-relaxed text-muted-foreground">
            All prices are indicative starting prices and are subject to availability, travel dates,
            hotel category and group size. Final costs are confirmed in writing before booking.
          </p>
        </div>
      </section>
    </main>
  );
}
