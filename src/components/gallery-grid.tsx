"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { X } from "lucide-react";
import {
  GALLERY_CATEGORIES,
  GALLERY_IMAGES,
  type GalleryCategory,
} from "@/data/gallery";
import { cn } from "@/lib/utils";

export function GalleryGrid() {
  const [category, setCategory] = useState<GalleryCategory>("All");
  const [active, setActive] = useState<number | null>(null);

  const images = useMemo(() => {
    if (category === "All") return GALLERY_IMAGES;
    return GALLERY_IMAGES.filter((img) => img.categories.includes(category));
  }, [category]);

  const lightbox = active !== null ? images[active] : null;

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {GALLERY_CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            aria-pressed={category === cat}
            className={cn(
              "rounded-full border px-4 py-2 text-sm font-semibold transition-colors",
              category === cat
                ? "border-[var(--color-primary)] bg-[var(--color-primary)] text-white"
                : "border-[var(--border)] bg-[var(--color-card)] text-[var(--text-heading)] hover:bg-[var(--color-surface-alt)]"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-4">
        {images.map((img, index) => (
          <button
            key={`${img.src}-${index}`}
            type="button"
            aria-label={img.alt}
            className="group relative aspect-[4/3] overflow-hidden rounded-2xl bg-[var(--color-surface-alt)]"
            onClick={() => setActive(index)}
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width:768px) 50vw, 25vw"
            />
          </button>
        ))}
      </div>

      {lightbox ? (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.alt}
          onClick={() => setActive(null)}
        >
          <button
            type="button"
            aria-label="Close"
            className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white"
            onClick={() => setActive(null)}
          >
            <X className="h-6 w-6" />
          </button>
          <div
            className="relative h-[80vh] w-full max-w-5xl"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={lightbox.src}
              alt={lightbox.alt}
              fill
              className="object-contain"
              sizes="100vw"
            />
          </div>
        </div>
      ) : null}
    </div>
  );
}
