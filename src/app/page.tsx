import Image from "next/image";
import Link from "next/link";
import { MapPin, PawPrint } from "lucide-react";
import { BookCtas } from "@/components/book-ctas";
import { CtaBand } from "@/components/cta-band";
import { SectionHeading } from "@/components/section-heading";
import { HOME_AMENITY_CHIPS, WHY_FEATURES } from "@/data/amenities";
import { ROOM_PREVIEWS } from "@/data/gallery";
import { HOME_REVIEW_TEASERS, REVIEW_SUMMARY } from "@/data/reviews";
import { SITE } from "@/lib/site";

export default function HomePage() {
  return (
    <>
      <section className="relative min-h-[100svh] overflow-hidden">
        <Image
          src={SITE.heroImage}
          alt={`${SITE.name} in ${SITE.location}`}
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/30 to-transparent" />
        <div className="relative container-page flex min-h-[100svh] flex-col justify-end px-5 pb-16 pt-28 md:px-8 md:pb-20">
          <p className="font-script text-2xl text-[var(--color-accent)] md:text-3xl">
            Welcome to
          </p>
          <h1 className="mt-1 max-w-3xl font-serif text-5xl font-medium leading-[1.05] text-white md:text-7xl">
            Helena Bay Nature Hideaway
          </h1>
          <div className="divider-gold" />
          <p className="max-w-xl text-base text-white/95 md:text-lg">
            {SITE.tagline}
          </p>
          <div className="mt-6 inline-flex max-w-fit items-center gap-2 rounded-full glass-pill px-4 py-2 text-sm text-white">
            <PawPrint className="h-4 w-4" />
            Dog-friendly stay — fenced area & dog house provided
          </div>
          <div className="mt-8 flex flex-wrap items-end justify-between gap-4">
            <div className="flex flex-wrap gap-3">
              <a
                href={SITE.houfyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-accent"
              >
                Book Your Stay
              </a>
              <Link href="/property" className="btn-outline-light">
                Explore the Property →
              </Link>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full glass-pill px-4 py-2 text-sm">
              <MapPin className="h-4 w-4" />
              {SITE.location}
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-page px-5 md:px-8">
          <SectionHeading
            kicker="Your home away from home"
            title="Why Helena Bay Nature Hideaway?"
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {WHY_FEATURES.map((feature) => (
              <article
                key={feature.title}
                className="rounded-2xl border border-[var(--border)] bg-[var(--color-card)] p-6"
              >
                <h3 className="font-serif text-2xl">{feature.title}</h3>
                <p className="mt-3 leading-relaxed text-[var(--text-body)]">
                  {feature.body}
                </p>
              </article>
            ))}
          </div>
          <ul className="mt-8 flex flex-wrap gap-2">
            {HOME_AMENITY_CHIPS.map((chip) => (
              <li
                key={chip}
                className="rounded-full border border-[var(--border)] bg-[var(--color-card)] px-4 py-2 text-sm text-[var(--text-body)]"
              >
                {chip}
              </li>
            ))}
          </ul>
          <Link
            href="/property#amenities"
            className="mt-4 inline-block text-sm font-semibold text-[var(--color-primary)] hover:underline"
          >
            All 50 amenities
          </Link>
        </div>
      </section>

      <section className="bg-[var(--color-surface-alt)] section-pad">
        <div className="container-page grid items-center gap-10 px-5 md:grid-cols-2 md:px-8">
          <div>
            <SectionHeading
              kicker="Right here in Helena Bay"
              title="Life is better in Helena Bay"
            />
            <p className="mt-4 leading-relaxed">
              Helena Bay Nature Hideaway is a vacation home in Helena Bay,
              Northland Region. Escape to a tranquil Helena Bay sanctuary where
              coastal bush meets abundant country living.
            </p>
            <p className="mt-4 leading-relaxed">
              Set just one kilometre from the pristine sands of the beach, this
              expansive 140-square-metre retreat offers generous proportions,
              lush foraging grounds, and an up-close connection to New Zealand’s
              native wilderness. While the home has just two bedrooms, it is
              exceptionally spacious—featuring an open-plan, oversized living
              and dining zone alongside grand bedrooms designed for total
              relaxation.
            </p>
            <Link
              href="/local-area"
              className="mt-6 inline-block font-semibold text-[var(--color-primary)] hover:underline"
            >
              Explore the local area
            </Link>
          </div>
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
            <Image
              src="/images/4f74ea1c878e303aaafb244495645153.jpg"
              alt="Swimming spot on the property"
              fill
              className="object-cover"
              sizes="(max-width:768px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-page px-5 md:px-8">
          <SectionHeading
            kicker="Inside the home"
            title="Every Room, a Retreat"
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {ROOM_PREVIEWS.map((room) => (
              <Link
                key={room.title}
                href="/gallery"
                className="group overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--color-card)]"
              >
                <div className="relative aspect-[4/3]">
                  <Image
                    src={room.src}
                    alt={room.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width:768px) 50vw, 25vw"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-serif text-xl">{room.title}</h3>
                  <p className="mt-1 text-sm text-[var(--text-muted)]">
                    {room.photoCount} photos
                  </p>
                </div>
              </Link>
            ))}
          </div>
          <Link
            href="/property"
            className="mt-6 inline-block font-semibold text-[var(--color-primary)] hover:underline"
          >
            See Full Home Details
          </Link>
        </div>
      </section>

      <section className="bg-[var(--color-card)] section-pad">
        <div className="container-page px-5 md:px-8">
          <SectionHeading
            kicker="Plan your stay"
            title="Check dates & book direct"
            body="Live availability and the full price for your dates — booked straight with the host on Houfy, or book via Airbnb if you prefer."
          />
          <div className="mt-8 rounded-2xl border border-[var(--border)] bg-[var(--color-background)] p-6 md:p-8">
            <div className="grid gap-4 text-sm text-[var(--text-muted)] md:grid-cols-3">
              <div>
                <p className="font-semibold text-[var(--text-heading)]">
                  Arriving & leaving
                </p>
                <p className="mt-1">
                  Check-in {SITE.checkIn}–Flexible · check-out {SITE.checkOut}
                </p>
              </div>
              <div>
                <p className="font-semibold text-[var(--text-heading)]">
                  Group size
                </p>
                <p className="mt-1">
                  Up to {SITE.guests} guests · {SITE.bedrooms} bedrooms
                </p>
              </div>
              <div>
                <p className="font-semibold text-[var(--text-heading)]">
                  If plans change
                </p>
                <p className="mt-1">
                  96% refund if cancelled at least 30 days before check-in.
                </p>
              </div>
            </div>
            <BookCtas className="mt-8" primaryLabel="Request to Book" />
            <a
              href={SITE.houfyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block text-sm font-semibold text-[var(--color-primary)] hover:underline"
            >
              A question first? Ask the host
            </a>
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-page grid items-center gap-10 px-5 md:grid-cols-2 md:px-8">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl order-2 md:order-1">
            <Image
              src="/images/f7a3180cafad00a0df4cfe7dfab51141.jpg"
              alt="Cozy wood-fired oven warmth"
              fill
              className="object-cover"
              sizes="(max-width:768px) 100vw, 50vw"
            />
          </div>
          <div className="order-1 md:order-2">
            <SectionHeading
              kicker="An experience, not just a stay."
              title="More Than a Place to Stay"
            />
            <p className="mt-4 leading-relaxed">
              Helena Bay Nature Hideaway sleeps up to 4 across 2 bedrooms. While
              the home has just two bedrooms, it is exceptionally
              spacious—featuring an open-plan, oversized living and dining zone
              alongside grand bedrooms designed for total relaxation.
            </p>
            <p className="mt-4 leading-relaxed">
              Whether you are baking artisan pizzas under the stars or listening
              to kiwi call across the water, this hideaway delivers the perfect
              balance of roominess and nature. Forget cramped beach baches. With
              140 square metres of indoor living space, the home feels airy and
              open.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[var(--color-surface-alt)] section-pad">
        <div className="container-page px-5 md:px-8">
          <SectionHeading
            kicker="Why our guests stay"
            title="Real Stays, Real Stories"
          />
          <p className="mt-2 font-semibold text-[var(--text-heading)]">
            {REVIEW_SUMMARY.rating} · {REVIEW_SUMMARY.count} reviews
          </p>
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {HOME_REVIEW_TEASERS.map((quote) => (
              <blockquote
                key={quote.slice(0, 40)}
                className="rounded-2xl border border-[var(--border)] bg-[var(--color-card)] p-5 text-[var(--text-body)] leading-relaxed"
              >
                “{quote.length > 220 ? `${quote.slice(0, 220)}…` : quote}”
              </blockquote>
            ))}
          </div>
          <Link
            href="/reviews"
            className="mt-6 inline-block font-semibold text-[var(--color-primary)] hover:underline"
          >
            Read All Reviews
          </Link>
        </div>
      </section>

      <CtaBand
        kicker="Ready to escape?"
        title="Your Northland Region Getaway Awaits"
        body={`Book directly with Kay in ${SITE.location} — ${SITE.bedrooms} bedrooms, sleeps up to ${SITE.guests}.`}
      />
    </>
  );
}
