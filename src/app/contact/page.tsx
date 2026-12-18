import type { Metadata } from "next";
import { BookCtas } from "@/components/book-ctas";
import { PageHero } from "@/components/page-hero";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact & Book",
};

const FACTS = [
  { label: "Property", value: "Vacation Home" },
  { label: "Bedrooms", value: String(SITE.bedrooms) },
  { label: "Bathrooms", value: String(SITE.bathrooms) },
  { label: "Sleeps", value: `Up to ${SITE.guests}` },
  { label: "Size", value: `${SITE.sqm} Sqmt` },
  { label: "Check-in", value: SITE.checkIn },
  { label: "Check-out", value: SITE.checkOut },
  { label: "Pets", value: "Allowed" },
] as const;

export default function ContactPage() {
  return (
    <>
      <PageHero
        kicker="Say hello"
        title="Contact & Book"
        subtitle="Ready to book? Have a question? We'd love to hear from you."
      />

      <section className="section-pad">
        <div className="container-page grid gap-10 px-5 md:grid-cols-2 md:px-8">
          <div>
            <h2 className="font-serif text-3xl md:text-4xl">Book Your Stay</h2>
            <p className="mt-4 leading-relaxed text-[var(--text-body)]">
              Reserve Helena Bay Nature Hideaway in Helena Bay directly with Kay
              on Houfy — or book through Airbnb if you prefer. Your dates,
              payment and messages are handled on those platforms.
            </p>
            <ul className="mt-6 space-y-3 text-[var(--text-body)]">
              <li className="flex gap-2">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-accent)]" />
                Book straight with Kay on Houfy — no marketplace guest fees on
                the stay
              </li>
              <li className="flex gap-2">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-accent)]" />
                Secure card payment at checkout
              </li>
              <li className="flex gap-2">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-accent)]" />
                Paid in full when you book
              </li>
              <li className="flex gap-2">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-accent)]" />
                Message Kay directly — usually replies within a few hours
              </li>
            </ul>
            <BookCtas className="mt-8" primaryLabel="Book on Houfy" />
          </div>

          <div>
            <h2 className="font-serif text-3xl md:text-4xl">Get in Touch</h2>
            <p className="mt-4 leading-relaxed text-[var(--text-body)]">
              Questions about dates, the home or the area? Reach Kay on Houfy —
              messages go straight to the host, who usually replies within a few
              hours. Prefer Airbnb messaging? Use the Airbnb listing instead.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a
                href={SITE.houfyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                Message on Houfy
              </a>
              <a
                href={SITE.airbnbUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
              >
                Open Airbnb listing
              </a>
            </div>

            <div className="mt-10 rounded-2xl border border-[var(--border)] bg-[var(--color-card)] p-6">
              <h3 className="font-serif text-xl">Quick Property Facts</h3>
              <dl className="mt-4 grid grid-cols-2 gap-4 text-sm">
                {FACTS.map((fact) => (
                  <div key={fact.label}>
                    <dt className="text-[var(--text-muted)]">{fact.label}</dt>
                    <dd className="mt-1 font-semibold text-[var(--text-heading)]">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
