"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { FAQ_ITEMS } from "@/data/faq";
import { cn } from "@/lib/utils";

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="mx-auto max-w-3xl space-y-3">
      {FAQ_ITEMS.map((item, index) => {
        const open = openIndex === index;
        return (
          <div
            key={item.question}
            className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--color-card)]"
          >
            <button
              type="button"
              aria-expanded={open}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
              onClick={() => setOpenIndex(open ? -1 : index)}
            >
              <span className="font-serif text-lg text-[var(--text-heading)] md:text-xl">
                {item.question}
              </span>
              <ChevronDown
                className={cn(
                  "h-5 w-5 shrink-0 text-[var(--color-primary)] transition-transform",
                  open && "rotate-180"
                )}
              />
            </button>
            {open ? (
              <div className="border-t border-[var(--border)] px-5 py-4 text-[var(--text-body)] leading-relaxed">
                <p className="whitespace-pre-wrap">{item.answer}</p>
                {item.image ? (
                  <figure className="mt-5 overflow-hidden rounded-xl border border-[var(--border)]">
                    <Image
                      src={item.image.src}
                      alt={item.image.alt}
                      width={item.image.width}
                      height={item.image.height}
                      className="h-auto w-full"
                      sizes="(max-width:768px) 100vw, 720px"
                    />
                    {item.image.caption ? (
                      <figcaption className="border-t border-[var(--border)] bg-[var(--color-surface-alt)] px-4 py-2.5 text-sm text-[var(--text-muted)]">
                        {item.image.caption}
                      </figcaption>
                    ) : null}
                  </figure>
                ) : null}
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
