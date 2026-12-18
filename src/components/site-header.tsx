"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { NAV_LINKS, SITE } from "@/lib/site";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="absolute inset-x-0 top-0 z-50 text-white">
      <div className="container-page flex items-center justify-between px-5 py-5 md:px-8">
        <Link href="/" className="leading-tight" onClick={() => setOpen(false)}>
          <span className="font-serif block text-lg font-semibold tracking-tight md:text-xl">
            Helena Bay Nature
          </span>
          <span className="font-script block text-xl leading-none text-[var(--color-accent)] md:text-2xl">
            Hideaway
          </span>
        </Link>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Toggle menu"}
          aria-expanded={open}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
        </button>
      </div>

      {open ? (
        <nav
          className="absolute inset-x-0 top-full border-t border-white/10 bg-[var(--footer-bg)] text-[var(--footer-fg)] shadow-xl"
          aria-label="Main"
        >
          <ul className="container-page flex flex-col gap-1 px-5 py-6 md:px-8">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={cn(
                    "block rounded-xl px-3 py-3 text-lg transition-colors hover:bg-white/5",
                    pathname === link.href && "text-[var(--color-accent)]"
                  )}
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="mt-3 flex flex-col gap-2 sm:flex-row">
              <a
                href={SITE.houfyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-accent"
                onClick={() => setOpen(false)}
              >
                Book on Houfy
              </a>
              <a
                href={SITE.airbnbUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline border-[var(--footer-fg)]/40 text-[var(--footer-fg)] hover:bg-white/5"
                onClick={() => setOpen(false)}
              >
                Book on Airbnb
              </a>
            </li>
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
