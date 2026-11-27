import { Link } from "@tanstack/react-router";
import logoDark from "@/assets/brand/logo-dark.png";
import logoLight from "@/assets/brand/logo-light.png";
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
    <img
      src={variant === "light" ? logoLight : logoDark}
      alt="Travel World Holidays"
      width={800}
      height={462}
      fetchPriority="high"
      className={cn("w-auto", className ?? "h-14 sm:h-16")}
    />
  );

  if (!asLink) return content;

  return (
    <Link to="/" aria-label="Travel World Holidays — home" className="inline-flex">
      {content}
    </Link>
  );
}
