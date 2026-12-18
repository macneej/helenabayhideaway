"use client";

import { useMemo, useState } from "react";
import { MapPin } from "lucide-react";
import { LOCAL_HIGHLIGHTS } from "@/data/local-area";
import { HIGHLIGHT_ICONS } from "@/data/local-area-icons";
import { cn } from "@/lib/utils";

const FILTERS = ["All", "Beaches", "Nature", "Towns & Shops"] as const;

export function LocalHighlights() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");

  const items = useMemo(() => {
    if (filter === "All") return LOCAL_HIGHLIGHTS;
    return LOCAL_HIGHLIGHTS.filter((item) => item.category === filter);
  }, [filter]);

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
            className={cn(
              "rounded-full border px-4 py-2 text-sm font-semibold transition-colors",
              filter === f
                ? "border-[var(--color-primary)] bg-[var(--color-primary)] text-white"
                : "border-[var(--border)] bg-[var(--color-card)] text-[var(--text-heading)] hover:bg-[var(--color-surface-alt)]"
            )}
          >
            {f}
          </button>
        ))}
      </div>
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {items.map((item) => {
          const Icon = HIGHLIGHT_ICONS[item.category] ?? MapPin;
          return (
            <article
              key={item.title}
              className="rounded-2xl border border-[var(--border)] bg-[var(--color-card)] p-6"
            >
              <div className="mb-2 flex items-center gap-2">
                <Icon
                  className="h-4 w-4 shrink-0 text-[var(--color-primary)]"
                  aria-hidden
                />
                <h3 className="font-serif text-xl font-semibold text-[var(--text-heading)] md:text-2xl">
                  {item.title}
                </h3>
              </div>
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-[var(--color-accent)]">
                <MapPin className="h-3.5 w-3.5" aria-hidden />
                {item.driveTime}
                <span className="text-[var(--text-muted)]">· {item.category}</span>
              </p>
              <p className="mt-3 leading-relaxed text-[var(--text-body)]">
                {item.body}
              </p>
            </article>
          );
        })}
      </div>
    </div>
  );
}
