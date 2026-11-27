import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";

export function Logo({
  variant = "dark",
  className,
  asLink = true,
}: {
  variant?: "dark" | "light";
  className?: string;
  asLink?: boolean;
}) {
  const content = (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <svg viewBox="0 0 48 48" className="h-10 w-10 shrink-0" aria-hidden="true" fill="none">
        <circle
          cx="24"
          cy="20"
          r="14"
          stroke={variant === "light" ? "var(--ivory)" : "var(--forest)"}
          strokeWidth="1.4"
        />
        <ellipse
          cx="24"
          cy="20"
          rx="6.4"
          ry="14"
          stroke={variant === "light" ? "var(--ivory)" : "var(--forest)"}
          strokeWidth="1"
          opacity="0.7"
        />
        <path
          d="M10 20h28M12.4 13.2h23.2M12.4 26.8h23.2"
          stroke={variant === "light" ? "var(--ivory)" : "var(--forest)"}
          strokeWidth="1"
          opacity="0.55"
        />
        <path d="M12 39c0-4.2 3.1-7.1 6.4-7.1 2.1 0 3.6 1 4.4 2.4V44H12v-5Z" fill="var(--gold)" />
        <path d="M36 39c0-4.2-3.1-7.1-6.4-7.1-2.1 0-3.6 1-4.4 2.4V44H36v-5Z" fill="var(--forest)" />
        <path
          d="M20.2 44v-8.2c0-1.6 1.3-2.9 2.9-2.9h1.8c1.6 0 2.9 1.3 2.9 2.9V44"
          stroke="var(--gold)"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-[1.45rem] tracking-[-0.02em]",
            variant === "light" ? "text-ivory" : "text-foreground",
          )}
        >
          Travel World
        </span>
        <span
          className={cn(
            "mt-1 text-[0.58rem] font-semibold uppercase tracking-[0.42em]",
            variant === "light" ? "text-ivory/70" : "text-forest",
          )}
        >
          Holidays
        </span>
      </span>
    </span>
  );

  if (!asLink) return content;

  return (
    <Link to="/" aria-label="Travel World Holidays — home" className="inline-flex">
      {content}
    </Link>
  );
}
