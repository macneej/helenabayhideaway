import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { POLICIES } from "@/data/policies";

export const metadata: Metadata = {
  title: "Terms & Conditions",
};

export default function TermsPage() {
  return (
    <>
      <PageHero kicker="Legal" title="Terms & Conditions" />
      <section className="section-pad">
        <div className="container-page prose-none max-w-3xl space-y-6 px-5 leading-relaxed text-[var(--text-body)] md:px-8">
          <p>
            By confirming a booking for Helena Bay Nature Hideaway you agree to
            the house rules and stay policies published on this site and on the
            booking platform you use (Houfy or Airbnb).
          </p>
          <h2 className="font-serif text-2xl text-[var(--text-heading)]">
            Cancellation
          </h2>
          <p>{POLICIES.cancellation.summary}</p>
          <p>{POLICIES.cancellation.airbnb}</p>
          <p>{POLICIES.cancellation.houfy}</p>
          <h2 className="font-serif text-2xl text-[var(--text-heading)]">
            Payment
          </h2>
          <p>To reserve: {POLICIES.paying.toReserve}.</p>
          <h2 className="font-serif text-2xl text-[var(--text-heading)]">
            House rules
          </h2>
          <ul className="list-disc space-y-2 pl-5">
            {POLICIES.houseRules.map((rule) => (
              <li key={rule}>{rule}</li>
            ))}
          </ul>
          <h2 className="font-serif text-2xl text-[var(--text-heading)]">
            Pets
          </h2>
          <p>{POLICIES.atTheHouse.pets.detail}</p>
        </div>
      </section>
    </>
  );
}
