import type { Metadata } from "next";
import { CtaBand } from "@/components/cta-band";
import { GalleryGrid } from "@/components/gallery-grid";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Gallery",
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        kicker="See it for yourself"
        title="Photo Gallery"
        subtitle="Browse photos of Helena Bay Nature Hideaway — inside, outside, and everything around it in Helena Bay."
      />
      <section className="section-pad">
        <div className="container-page px-5 md:px-8">
          <GalleryGrid />
        </div>
      </section>
      <CtaBand title="Ready to book your stay?" />
    </>
  );
}
