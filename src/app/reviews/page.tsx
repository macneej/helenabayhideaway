import type { Metadata } from "next";
import { CtaBand } from "@/components/cta-band";
import { PageHero } from "@/components/page-hero";
import { StarRating } from "@/components/star-rating";
import { REVIEW_SUMMARY, REVIEWS } from "@/data/reviews";

export const metadata: Metadata = {
  title: "Reviews",
};

export default function ReviewsPage() {
  return (
    <>
      <PageHero kicker="Real stays, real stories" title="Guest Reviews" />
      <section className="section-pad">
        <div className="container-page px-5 md:px-8">
          <div className="mb-10 flex flex-wrap items-end gap-3">
            <p className="font-serif text-5xl text-[var(--color-primary)]">
              {REVIEW_SUMMARY.rating}
            </p>
            <div className="pb-2">
              <StarRating rating={5} size="md" />
            </div>
            <p className="pb-1 text-lg text-[var(--text-muted)]">
              {REVIEW_SUMMARY.count} reviews
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {REVIEWS.map((review) => (
              <article
                key={`${review.name}-${review.date}`}
                className="rounded-2xl border border-[var(--border)] bg-[var(--color-card)] p-6"
              >
                <header className="mb-3 flex items-start gap-3">
                  <div
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--color-primary)] text-sm font-semibold text-white"
                    aria-hidden
                  >
                    {review.initial}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-serif text-base font-semibold text-[var(--text-heading)]">
                      {review.name}
                    </p>
                    <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                      <time>{review.date}</time>
                      <span aria-hidden> · </span>
                      <span>{review.source}</span>
                    </p>
                  </div>
                  <StarRating
                    rating={review.rating ?? 5}
                    className="shrink-0"
                  />
                </header>
                <p className="whitespace-pre-wrap leading-relaxed text-[var(--text-body)]">
                  {review.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <CtaBand title="Ready for your own stay?" />
    </>
  );
}
