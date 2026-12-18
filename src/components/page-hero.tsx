import Image from "next/image";
import { MapPin } from "lucide-react";
import type { ReactNode } from "react";
import { SITE } from "@/lib/site";

type Props = {
  kicker: string;
  title: string;
  subtitle?: string;
  imageSrc?: string;
  imageAlt?: string;
  actions?: ReactNode;
  showLocation?: boolean;
};

export function PageHero({
  kicker,
  title,
  subtitle,
  imageSrc = SITE.heroImage,
  imageAlt = SITE.name,
  actions,
  showLocation = false,
}: Props) {
  return (
    <section className="relative min-h-[62vh] overflow-hidden md:min-h-[58vh]">
      <Image
        src={imageSrc}
        alt={imageAlt}
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/35 to-black/25"
        aria-hidden
      />
      <div className="relative container-page flex min-h-[62vh] flex-col justify-end px-5 pb-12 pt-36 md:px-8 md:pb-16 lg:pt-44 lg:pb-24">
        <p className="font-script mb-2 text-2xl text-[var(--color-accent)]">
          {kicker}
        </p>
        <h1 className="max-w-3xl font-serif text-5xl font-semibold leading-[1.05] text-white lg:text-6xl">
          {title}
        </h1>
        {subtitle ? (
          <>
            <div className="mt-6 mb-6 h-0.5 w-16 bg-[var(--color-accent)]" />
            <p className="max-w-xl text-lg leading-relaxed text-white/85">
              {subtitle}
            </p>
          </>
        ) : null}
        {(actions || showLocation) && (
          <div className="mt-8 flex flex-wrap items-center gap-3">
            {actions}
            {showLocation ? (
              <p className="inline-flex items-center gap-2 text-sm text-white/90">
                <MapPin className="h-4 w-4 shrink-0" aria-hidden />
                {SITE.locationFull}
              </p>
            ) : null}
          </div>
        )}
      </div>
    </section>
  );
}
