import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AmenityGroups } from "@/components/amenity-groups";
import { BookCtas } from "@/components/book-ctas";
import { CtaBand } from "@/components/cta-band";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { ROOM_PREVIEWS } from "@/data/gallery";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "The Property",
};

const STATS = [
  { value: "2", label: "Bedrooms" },
  { value: "1", label: "Bathroom" },
  { value: "4", label: "Guests" },
  { value: "140", label: "Sq M" },
] as const;

export default function PropertyPage() {
  return (
    <>
      <PageHero
        kicker="Your home away from home"
        title="The Property"
        subtitle="140 sq m · 2 Bedrooms · 1 Bathroom · Sleeps 4"
      />

      <section className="section-pad">
        <div className="container-page px-5 md:px-8">
          <SectionHeading kicker="About the property" title="Inside the home" />
          <div className="mt-6 max-w-3xl space-y-4 leading-relaxed">
            <p>
              Escape to a tranquil Helena Bay sanctuary where coastal bush meets
              abundant country living. Set just one kilometre from the pristine
              sands of the beach, this expansive 140-square-metre retreat offers
              generous proportions, lush foraging grounds, and an up-close
              connection to New Zealand’s native wilderness.
            </p>
            <p>
              While the home has just two bedrooms, it is exceptionally
              spacious—featuring an open-plan, oversized living and dining zone
              alongside grand bedrooms designed for total relaxation.
            </p>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-[var(--border)] bg-[var(--color-card)] px-4 py-6 text-center"
              >
                <p className="font-serif text-4xl text-[var(--color-primary)]">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm text-[var(--text-muted)]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="amenities" className="bg-[var(--color-surface-alt)] section-pad">
        <div className="container-page px-5 md:px-8">
          <SectionHeading
            kicker="Everything you need"
            title="Amenities & Features"
            body="50 amenities, grouped the way the host listed them"
          />
          <div className="mt-10">
            <AmenityGroups />
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-page px-5 md:px-8">
          <SectionHeading kicker="Room by room" title="Explore Every Space" />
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
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[var(--color-card)] section-pad">
        <div className="container-page grid items-center gap-10 px-5 md:grid-cols-2 md:px-8">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
            <Image
              src={SITE.heroImage}
              alt="Scenic hot tub with ocean views"
              fill
              className="object-cover"
              sizes="(max-width:768px) 100vw, 50vw"
            />
          </div>
          <div>
            <SectionHeading kicker="Unwind completely" title="The Hot Tub" />
            <p className="mt-4 leading-relaxed">
              Indulge in our rustic, wood-fired hot tub for the ultimate
              relaxation experience.
            </p>
            <BookCtas className="mt-8" />
          </div>
        </div>
      </section>

      <CtaBand
        kicker="Ready to book?"
        title="Check Availability"
        body={`Book directly with Kay in Helena Bay — ${SITE.bedrooms} bedrooms, sleeps up to ${SITE.guests}.`}
      />
    </>
  );
}
