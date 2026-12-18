import type { Metadata } from "next";
import { CtaBand } from "@/components/cta-band";
import { FaqAccordion } from "@/components/faq-accordion";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "FAQ",
};

export default function FaqPage() {
  return (
    <>
      <PageHero kicker="Got questions?" title="Frequently Asked Questions" />
      <section className="section-pad">
        <div className="container-page px-5 md:px-8">
          <FaqAccordion />
        </div>
      </section>
      <CtaBand title="Still curious? Ask the host on Houfy" />
    </>
  );
}
