import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = {
  rating?: number;
  max?: number;
  size?: "sm" | "md";
  className?: string;
};

export function StarRating({
  rating = 5,
  max = 5,
  size = "sm",
  className,
}: Props) {
  const filled = Math.round(Math.min(max, Math.max(0, rating)));
  const dim = size === "md" ? "h-4 w-4" : "h-3.5 w-3.5";

  return (
    <div
      className={cn("flex items-center gap-px", className)}
      aria-label={`${filled} out of ${max} stars`}
    >
      {Array.from({ length: max }, (_, i) => {
        const isFilled = i < filled;
        return (
          <Star
            key={i}
            className={cn(
              dim,
              isFilled
                ? "fill-[var(--color-accent)] stroke-[var(--color-accent)]"
                : "fill-transparent stroke-[var(--color-accent)] opacity-40"
            )}
            aria-hidden
          />
        );
      })}
    </div>
  );
}
