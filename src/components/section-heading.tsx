type Props = {
  kicker?: string;
  title: string;
  body?: string;
  align?: "left" | "center";
};

export function SectionHeading({
  kicker,
  title,
  body,
  align = "left",
}: Props) {
  return (
    <div className={align === "center" ? "text-center" : "text-left"}>
      {kicker ? <p className="kicker">{kicker}</p> : null}
      <h2 className="mt-1 font-serif text-3xl text-[var(--text-heading)] md:text-5xl">
        {title}
      </h2>
      <div
        className={`divider-gold ${align === "center" ? "mx-auto" : ""}`}
      />
      {body ? (
        <p
          className={`mt-3 max-w-2xl text-[var(--text-body)] ${align === "center" ? "mx-auto" : ""}`}
        >
          {body}
        </p>
      ) : null}
    </div>
  );
}
