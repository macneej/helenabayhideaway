import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section-pad">
      <div className="container-page px-5 py-24 text-center md:px-8">
        <p className="font-serif text-6xl text-[var(--color-primary)]">404</p>
        <h1 className="mt-4 font-serif text-3xl">This page could not be found.</h1>
        <Link href="/" className="btn-accent mt-8 inline-flex">
          Back home
        </Link>
      </div>
    </section>
  );
}
