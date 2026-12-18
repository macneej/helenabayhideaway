import { SITE } from "@/lib/site";
import { cn } from "@/lib/utils";

type Props = {
  className?: string;
  primaryLabel?: string;
  secondaryLabel?: string;
  variant?: "light" | "dark";
};

export function BookCtas({
  className,
  primaryLabel = "Book Your Stay",
  secondaryLabel = "Book on Airbnb",
  variant = "dark",
}: Props) {
  return (
    <div className={cn("flex flex-wrap gap-3", className)}>
      <a
        href={SITE.houfyUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-accent"
      >
        {primaryLabel}
      </a>
      <a
        href={SITE.airbnbUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={
          variant === "light"
            ? "btn-outline-light"
            : "btn-outline"
        }
      >
        {secondaryLabel}
      </a>
    </div>
  );
}
