import Image from "next/image";
import { BookCtas } from "@/components/book-ctas";
import { SITE } from "@/lib/site";

type Props = {
  kicker?: string;
  title: string;
  body?: string;
};

export function CtaBand({
  kicker = "Ready to escape?",
  title,
  body = "Unwind in a sanctuary featuring a lake, swimming stream, and organic food forest.",
}: Props) {
  return (
    <section className="relative overflow-hidden">
      <Image
        src={SITE.heroImage}
        alt=""
        fill
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-[var(--color-primary)]/80" />
      <div className="relative container-page section-pad px-5 text-center text-white md:px-8">
        <p className="font-script text-2xl text-[var(--color-accent)]">{kicker}</p>
        <h2 className="mx-auto mt-2 max-w-3xl font-serif text-3xl text-white md:text-5xl">
          {title}
        </h2>
        {body ? <p className="mx-auto mt-4 max-w-xl text-white/90">{body}</p> : null}
        <BookCtas className="mt-8 justify-center" variant="light" />
      </div>
    </section>
  );
}
