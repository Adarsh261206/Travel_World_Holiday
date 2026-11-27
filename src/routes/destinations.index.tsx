import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import heroImg from "@/assets/site/europe.jpg";
import { DestinationCard } from "@/components/site/DestinationCard";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { destinations, type Region } from "@/lib/site-data";
import { cn } from "@/lib/utils";

const title = "Destinations — Travel World Holidays";
const description =
  "Explore India and the world with Travel World Holidays: Rajasthan, Kerala, Kashmir, Ladakh, Bali, Dubai, Europe, USA, Maldives and more.";

export const Route = createFileRoute("/destinations/")({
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
  component: DestinationsPage,
});

const filters: { label: string; value: "All" | Region }[] = [
  { label: "All destinations", value: "All" },
  { label: "India", value: "India" },
  { label: "International", value: "International" },
];

function DestinationsPage() {
  const [filter, setFilter] = useState<"All" | Region>("All");
  const list =
    filter === "All" ? destinations : destinations.filter((item) => item.region === filter);

  return (
    <main>
      <PageHero
        eyebrow="The map"
        title="Places we know by name, not by brochure."
        description="From a week in Rajasthan to a first Europe or a slow island escape — these are the destinations we plan most often, and the ones we know best."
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
          <div className="flex items-baseline justify-between border-b border-border pb-4">
            <p className="eyebrow text-muted-foreground">
              {filter === "All"
                ? "Everywhere we go"
                : filter === "India"
                  ? "In India"
                  : "Around the world"}
            </p>
            <p className="text-xs text-muted-foreground">{list.length} destinations</p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {list.map((destination, index) => (
              <Reveal key={destination.slug} delay={(index % 4) * 0.05}>
                <DestinationCard destination={destination} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
