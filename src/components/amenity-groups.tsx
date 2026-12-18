"use client";

import { useState } from "react";
import { AMENITY_GROUPS } from "@/data/amenities";
import { amenityIcon } from "@/data/amenity-icons";
import { cn } from "@/lib/utils";

const PREVIEW = 6;

export function AmenityGroups() {
  const [open, setOpen] = useState<Record<string, boolean>>({});

  return (
    <div className="grid gap-6 md:grid-cols-2">
      {AMENITY_GROUPS.map((group) => {
        const expanded = open[group.name] ?? false;
        const needsToggle = group.items.length > PREVIEW;
        const visible =
          expanded || !needsToggle
            ? group.items
            : group.items.slice(0, PREVIEW);

        return (
          <div
            key={group.name}
            className="rounded-2xl border border-[var(--border)] bg-[var(--color-card)] p-5"
          >
            <div className="mb-3 flex items-baseline justify-between gap-3">
              <h3 className="font-serif text-xl text-[var(--text-heading)]">
                {group.name}
              </h3>
              <span className="text-sm text-[var(--text-muted)]">
                {group.items.length}
              </span>
            </div>
            <ul className="space-y-2.5">
              {visible.map((item) => {
                const Icon = amenityIcon(item);
                return (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 text-[15px] text-[var(--text-body)]"
                  >
                    <Icon
                      className="h-4 w-4 shrink-0 text-[var(--color-primary)]"
                      aria-hidden
                    />
                    <span>{item}</span>
                  </li>
                );
              })}
            </ul>
            {needsToggle ? (
              <button
                type="button"
                className={cn(
                  "mt-4 text-sm font-semibold text-[var(--color-primary)] underline-offset-2 hover:underline"
                )}
                onClick={() =>
                  setOpen((prev) => ({
                    ...prev,
                    [group.name]: !expanded,
                  }))
                }
              >
                {expanded
                  ? "Show less"
                  : `Show all ${group.items.length}`}
              </button>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
