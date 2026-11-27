import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function PageHero({
  eyebrow,
  title,
  description,
  image,
  children,
  className,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  image?: string;
  children?: ReactNode;
  className?: string;
}) {
  if (!image) {
    return (
      <section className={cn("bg-forest-deep px-5 pb-20 pt-36 text-ivory sm:px-8", className)}>
        <div className="mx-auto max-w-[100rem]">
          <span className="eyebrow text-gold">{eyebrow}</span>
          <h1 className="display-lg mt-5 max-w-4xl text-balance">{title}</h1>
          {description ? (
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-ivory/70">{description}</p>
          ) : null}
          {children}
        </div>
      </section>
    );
  }

  return (
    <section
      className={cn(
        "relative isolate overflow-hidden bg-forest-deep px-5 pb-20 pt-40 text-ivory sm:px-8",
        className,
      )}
    >
      <img
        src={image}
        alt=""
        className="absolute inset-0 -z-20 h-full w-full object-cover"
        fetchPriority="high"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-forest-deep via-forest-deep/75 to-forest-deep/45" />
      <div className="mx-auto max-w-[100rem]">
        <span className="eyebrow text-gold">{eyebrow}</span>
        <h1 className="display-lg mt-5 max-w-4xl text-balance">{title}</h1>
        {description ? (
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-ivory/80">{description}</p>
        ) : null}
        {children}
      </div>
    </section>
  );
}
