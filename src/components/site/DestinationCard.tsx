import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import type { Destination } from "@/lib/site-data";

export function DestinationCard({ destination }: { destination: Destination }) {
  return (
    <Link to="/destinations/$slug" params={{ slug: destination.slug }} className="group block">
      <div className="image-zoom relative aspect-[4/5] overflow-hidden bg-sand">
        <img
          src={destination.image}
          alt={destination.name}
          loading="lazy"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/15 to-charcoal/5" />
        <span className="absolute left-4 top-4 rounded-full border border-ivory/30 bg-charcoal/25 px-3 py-1 text-[0.58rem] font-semibold uppercase tracking-[0.2em] text-ivory backdrop-blur-sm">
          {destination.region === "India" ? "India" : destination.country}
        </span>
        <span className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-ivory/30 text-ivory transition-colors duration-300 group-hover:border-gold group-hover:bg-gold group-hover:text-forest-deep">
          <ArrowUpRight className="h-4 w-4" />
        </span>
        <div className="absolute inset-x-0 bottom-0 p-5 text-ivory">
          <p className="eyebrow text-ivory/60">{destination.country}</p>
          <h3 className="mt-1.5 font-display text-[2rem] leading-none">{destination.name}</h3>
          <p className="mt-2 text-sm text-ivory/75">{destination.tagline}</p>
        </div>
      </div>
    </Link>
  );
}
