import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Phone } from "lucide-react";
import { site } from "@/lib/site-data";

export function CtaBand({
  eyebrow = "Start planning",
  title = "Tell us where you want to go. We will take it from there.",
  description = "Share a few details and we will come back with a route, a clear quote and honest advice — usually within one working day.",
  image,
}: {
  eyebrow?: string;
  title?: string;
  description?: string;
  image?: string;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-forest-deep px-5 py-20 text-ivory sm:px-8 sm:py-24">
      {image ? (
        <>
          <img
            src={image}
            alt=""
            loading="lazy"
            className="absolute inset-0 -z-20 h-full w-full object-cover opacity-40"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-forest-deep via-forest-deep/90 to-forest-deep/60" />
        </>
      ) : null}
      <div className="mx-auto flex max-w-[100rem] flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <span className="eyebrow text-gold">{eyebrow}</span>
          <h2 className="display-md mt-4 text-balance text-ivory">{title}</h2>
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-ivory/65">{description}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3.5 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-forest-deep transition-colors hover:bg-ivory"
          >
            Plan a trip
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
      </div>
    </section>
  );
}
