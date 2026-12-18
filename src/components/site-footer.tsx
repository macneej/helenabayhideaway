import Link from "next/link";
import { NAV_LINKS, SITE } from "@/lib/site";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[var(--footer-bg)] text-[var(--footer-fg)]">
      <div className="container-page grid gap-10 px-5 py-14 md:grid-cols-3 md:px-8">
        <div>
          <p className="font-serif text-xl text-white">Helena Bay Nature</p>
          <p className="font-script text-2xl text-[var(--color-accent)]">Hideaway</p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed opacity-90">
            Unwind in a sanctuary featuring a lake, swimming stream, and organic food
            forest.
          </p>
          <a
            href={SITE.houfyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-accent mt-6"
          >
            Book Now
          </a>
        </div>

        <div>
          <h3 className="font-serif text-lg text-white">Explore</h3>
          <ul className="mt-4 space-y-2 text-sm">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="hover:text-[var(--color-accent)] transition-colors"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-serif text-lg text-white">Find Us</h3>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              Helena Bay, Northland Region
              <br />
              New Zealand
            </li>
            <li>
              <a
                href={SITE.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--color-accent)] transition-colors"
              >
                YouTube
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-2 px-5 py-5 text-xs opacity-80 md:flex-row md:items-center md:justify-between md:px-8">
          <p>
            © {year} Helena Bay Nature Hideaway. All rights reserved.
          </p>
          <p className="flex flex-wrap gap-x-3 gap-y-1">
            <span>{SITE.location}</span>
            <span aria-hidden>·</span>
            <Link href="/terms" className="hover:text-[var(--color-accent)]">
              Terms & Conditions
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
