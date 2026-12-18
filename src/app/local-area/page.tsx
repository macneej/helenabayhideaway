import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CtaBand } from "@/components/cta-band";
import { LocalHighlights } from "@/components/local-highlights";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { ACTIVITIES, ON_PROPERTY } from "@/data/local-area";
import {
  ACTIVITY_ICONS,
  ON_PROPERTY_ICONS,
} from "@/data/local-area-icons";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Local Area",
};

const LOCAL_HERO = "/images/f7a3180cafad00a0df4cfe7dfab51141.jpg";

export default function LocalAreaPage() {
  return (
    <>
      <PageHero
        kicker="Around Helena Bay"
        title="Local Area"
        subtitle={`What's close to ${SITE.name} in ${SITE.locationFull}.`}
        imageSrc={LOCAL_HERO}
        imageAlt="Cozy wood-fired oven warmth"
        showLocation
        actions={
          <>
            <a
              href={SITE.houfyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-accent"
            >
              Book your stay
            </a>
            <Link href="/property" className="btn-outline-light">
              See the property
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </>
        }
      />

      <section className="section-pad">
        <div className="container-page px-5 md:px-8">
          <SectionHeading kicker="Your base camp" title={SITE.location} />
          <h3 className="mt-10 font-serif text-2xl text-[var(--text-heading)] md:text-3xl">
            On the Property
          </h3>
          <ul className="mt-6 grid gap-4 md:grid-cols-2">
            {ON_PROPERTY.map((item) => {
              const Icon = ON_PROPERTY_ICONS[item.title];
              return (
                <li
                  key={item.title}
                  className="rounded-2xl border border-[var(--border)] bg-[var(--color-card)] p-6"
                >
                  <div className="flex items-start gap-3">
                    {Icon ? (
                      <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--color-surface-alt)] text-[var(--color-primary)]">
                        <Icon className="h-5 w-5" aria-hidden />
                      </span>
                    ) : null}
                    <div>
                      <h4 className="font-serif text-xl text-[var(--text-heading)]">
                        {item.title}
                      </h4>
                      <p className="mt-2 leading-relaxed text-[var(--text-body)]">
                        {item.body}
                      </p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="bg-[var(--color-surface-alt)] section-pad">
        <div className="container-page px-5 md:px-8">
          <SectionHeading
            kicker="Things to do"
            title="Activities & Experiences"
            align="center"
          />
          <h3 className="mt-10 text-xl font-bold text-[var(--text-heading)] md:text-2xl">
            Things to do
          </h3>
          <ul className="mt-6 flex flex-wrap gap-2">
            {ACTIVITIES.map((activity) => {
              const Icon = ACTIVITY_ICONS[activity];
              return (
                <li
                  key={activity}
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--color-card)] px-4 py-2 text-sm text-[var(--text-body)] transition-colors hover:border-[var(--color-primary)]/40"
                >
                  {Icon ? (
                    <Icon className="h-5 w-5 opacity-80 text-[var(--color-primary)]" aria-hidden />
                  ) : null}
                  <span>{activity}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-page px-5 md:px-8">
          <SectionHeading
            kicker="Hand-picked for you"
            title="Local Highlights"
          />
          <p className="mt-2 font-serif text-2xl text-[var(--text-heading)]">
            Our favourite spots nearby
          </p>
          <p className="mt-2 max-w-2xl text-[var(--text-body)]">
            Beaches, forest and townships within easy reach — with drive times
            from the property.
          </p>
          <div className="mt-8">
            <LocalHighlights />
          </div>
        </div>
      </section>

      <CtaBand title="Your Northland getaway awaits" />
    </>
  );
}
