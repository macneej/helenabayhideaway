import type { Metadata } from "next";
import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import Image from "next/image";
import {
  Baby,
  Car,
  Check,
  Cigarette,
  Clock,
  MessageCircle,
  PartyPopper,
  PawPrint,
  ShieldCheck,
  Users,
  Wallet,
  X,
} from "lucide-react";
import { CtaBand } from "@/components/cta-band";
import { PageHero } from "@/components/page-hero";
import { POLICIES } from "@/data/policies";

export const metadata: Metadata = {
  title: "Policies",
};

function SectionIcon({ Icon }: { Icon: LucideIcon }) {
  return (
    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[color-mix(in_oklch,var(--color-primary)_10%,transparent)] text-[var(--color-primary)]">
      <Icon className="h-[19px] w-[19px]" aria-hidden />
    </span>
  );
}

function CardHeading({
  Icon,
  children,
}: {
  Icon: LucideIcon;
  children: ReactNode;
}) {
  return (
    <div className="mb-4 flex items-center gap-3">
      <SectionIcon Icon={Icon} />
      <h3 className="font-serif text-2xl">{children}</h3>
    </div>
  );
}

function StatusBadge({ allowed, label }: { allowed: boolean; label: string }) {
  const Icon = allowed ? Check : X;
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1 text-sm font-semibold ${
        allowed ? "text-[var(--color-primary)]" : "text-[var(--text-muted)]"
      }`}
    >
      <Icon className="h-[15px] w-[15px]" aria-hidden />
      {label}
    </span>
  );
}

const HOUSE_ROWS: Array<{
  Icon: LucideIcon;
  label: string;
  value: string;
  detail?: string;
  allowed: boolean;
}> = [
  {
    Icon: PawPrint,
    label: POLICIES.atTheHouse.pets.label,
    value: POLICIES.atTheHouse.pets.value,
    detail: POLICIES.atTheHouse.pets.detail,
    allowed: true,
  },
  {
    Icon: Baby,
    label: POLICIES.atTheHouse.children.label,
    value: POLICIES.atTheHouse.children.value,
    detail: POLICIES.atTheHouse.children.detail,
    allowed: true,
  },
  {
    Icon: Cigarette,
    label: POLICIES.atTheHouse.smoking.label,
    value: POLICIES.atTheHouse.smoking.value,
    allowed: false,
  },
  {
    Icon: PartyPopper,
    label: POLICIES.atTheHouse.events.label,
    value: POLICIES.atTheHouse.events.value,
    allowed: false,
  },
  {
    Icon: Car,
    label: POLICIES.atTheHouse.parking.label,
    value: POLICIES.atTheHouse.parking.value,
    allowed: true,
  },
];

export default function PoliciesPage() {
  return (
    <>
      <PageHero kicker="Before you book" title="Stay Policies" />
      <section className="section-pad">
        <div className="container-page grid gap-5 px-5 md:grid-cols-2 md:px-8">
          <article className="rounded-2xl border border-[var(--border)] bg-[var(--color-card)] p-6 md:col-span-2 lg:p-7">
            <CardHeading Icon={Clock}>Arriving & leaving</CardHeading>
            <div className="flex items-baseline justify-between gap-4 border-b border-[var(--border)] py-2.5">
              <span className="text-sm text-[var(--text-muted)]">Check-in</span>
              <span className="text-right text-[15px] font-medium text-[var(--text-heading)]">
                3PM
              </span>
            </div>
            <div className="flex items-baseline justify-between gap-4 border-b border-[var(--border)] py-2.5">
              <span className="text-sm text-[var(--text-muted)]">Check-out</span>
              <span className="text-right text-[15px] font-medium text-[var(--text-heading)]">
                11AM
              </span>
            </div>
            <p className="mt-3 leading-relaxed text-[var(--text-body)]">
              {POLICIES.arriving.notes}
            </p>
            <figure className="mt-5 overflow-hidden rounded-xl border border-[var(--border)]">
              <Image
                src="/images/property-map.jpg"
                alt="Property map sketch — driveway to Your Stay, Willow Lake, stream dipping spots, food forest, and neighbour boundary"
                width={2048}
                height={1050}
                className="h-auto w-full"
                sizes="(max-width:768px) 100vw, 900px"
              />
              <figcaption className="border-t border-[var(--border)] bg-[var(--color-surface-alt)] px-4 py-2.5 text-sm text-[var(--text-muted)]">
                Property map sketch — follow the driveway to Your Stay
              </figcaption>
            </figure>
          </article>

          <article className="rounded-2xl border border-[var(--border)] bg-[var(--color-card)] p-6 lg:p-7">
            <CardHeading Icon={Users}>Your group</CardHeading>
            <div className="flex items-baseline justify-between gap-4 border-b border-[var(--border)] py-2.5">
              <span className="text-sm text-[var(--text-muted)]">Guests</span>
              <span className="text-right text-[15px] font-medium text-[var(--text-heading)]">
                {POLICIES.group.guests}
              </span>
            </div>
          </article>

          <article className="rounded-2xl border border-[var(--border)] bg-[var(--color-card)] p-6 md:col-span-2 lg:p-7">
            <h3 className="mb-4 font-serif text-2xl">At the house</h3>
            <ul className="grid gap-x-10 sm:grid-cols-2">
              {HOUSE_ROWS.map((row) => (
                <li
                  key={row.label}
                  className="flex items-start gap-3 border-b border-[var(--border)] py-3 last:border-0 sm:[&:nth-last-child(2)]:border-0"
                >
                  <row.Icon
                    className="mt-0.5 h-[18px] w-[18px] shrink-0 text-[var(--text-muted)]"
                    aria-hidden
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-[15px] text-[var(--text-heading)]">
                      {row.label}
                    </p>
                    {row.detail ? (
                      <p className="mt-0.5 text-xs leading-relaxed text-[var(--text-muted)]">
                        {row.detail}
                      </p>
                    ) : null}
                  </div>
                  <StatusBadge allowed={row.allowed} label={row.value} />
                </li>
              ))}
            </ul>
          </article>

          <article className="rounded-2xl border border-[var(--border)] bg-[var(--color-card)] p-6 md:col-span-2 lg:p-7">
            <h3 className="mb-4 font-serif text-2xl">House rules</h3>
            <ul className="grid gap-x-10 gap-y-2 sm:grid-cols-2">
              {POLICIES.houseRules.map((rule) => (
                <li
                  key={rule}
                  className="flex gap-2.5 text-[15px] text-[var(--text-body)]"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-accent)]" />
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="rounded-2xl border border-[var(--border)] bg-[var(--color-card)] p-6 md:col-span-2 lg:p-7">
            <CardHeading Icon={ShieldCheck}>If plans change</CardHeading>
            <p className="mb-4 text-sm text-[var(--text-body)]">
              {POLICIES.cancellation.summary}
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-[var(--border)] bg-[var(--color-surface-alt)] p-4">
                <p className="text-sm font-semibold text-[var(--text-heading)]">
                  Airbnb
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-body)]">
                  {POLICIES.cancellation.airbnb}
                </p>
              </div>
              <div className="rounded-xl border border-[var(--border)] bg-[var(--color-surface-alt)] p-4">
                <p className="text-sm font-semibold text-[var(--text-heading)]">
                  Houfy
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-body)]">
                  {POLICIES.cancellation.houfy}
                </p>
              </div>
            </div>
          </article>

          <article className="rounded-2xl border border-[var(--border)] bg-[var(--color-card)] p-6 lg:p-7">
            <CardHeading Icon={Wallet}>Paying</CardHeading>
            <div className="flex items-baseline justify-between gap-4 border-b border-[var(--border)] py-2.5">
              <span className="text-sm text-[var(--text-muted)]">To reserve</span>
              <span className="text-right text-[15px] font-medium text-[var(--text-heading)]">
                {POLICIES.paying.toReserve}
              </span>
            </div>
          </article>

          <article className="rounded-2xl border border-[var(--border)] bg-[var(--color-card)] p-6 lg:p-7">
            <CardHeading Icon={MessageCircle}>Your host</CardHeading>
            <p className="text-sm text-[var(--text-body)]">{POLICIES.host}</p>
          </article>
        </div>
      </section>
      <CtaBand title="Questions about the stay?" />
    </>
  );
}
