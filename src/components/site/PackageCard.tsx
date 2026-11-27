import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { formatINR } from "@/lib/format";
import type { PackageItem } from "@/lib/site-data";

export function PackageCard({ item }: { item: PackageItem }) {
  return (
    <Link to="/packages/$slug" params={{ slug: item.slug }} className="group block">
      <article className="flex h-full flex-col border border-border/80 bg-card transition-colors duration-500 hover:border-forest/40">
        <div className="image-zoom relative aspect-[4/3] overflow-hidden bg-sand">
          <img
            src={item.image}
            alt={item.title}
            loading="lazy"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/50 via-transparent to-transparent" />
          <div className="absolute left-4 top-4 flex flex-wrap gap-2">
            <span className="rounded-full bg-ivory/95 px-3 py-1 text-[0.58rem] font-semibold uppercase tracking-[0.16em] text-forest">
              {item.duration}
            </span>
            {item.offer ? (
              <span className="rounded-full bg-gold px-3 py-1 text-[0.58rem] font-semibold uppercase tracking-[0.16em] text-forest-deep">
                Limited departure
              </span>
            ) : null}
          </div>
        </div>

        <div className="flex flex-1 flex-col p-5">
          <p className="eyebrow text-muted-foreground">
            {item.region === "India" ? "India" : "International"}
          </p>
          <h3 className="mt-2 font-display text-2xl leading-tight text-foreground">{item.title}</h3>
          <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
            {item.cities.join(" · ")}
          </p>

          <div className="mt-auto flex items-end justify-between gap-4 pt-6">
            <div>
              <p className="text-[0.58rem] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                From
              </p>
              <p className="mt-0.5 font-display text-2xl text-forest">
                {formatINR(item.priceFrom)}
                <span className="ml-1 font-sans text-[0.6rem] uppercase tracking-wide text-muted-foreground">
                  {item.priceUnit}
                </span>
              </p>
            </div>
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border text-forest transition-colors duration-300 group-hover:border-forest group-hover:bg-forest group-hover:text-ivory">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
}
