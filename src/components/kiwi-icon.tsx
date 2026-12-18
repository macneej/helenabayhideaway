import type { SVGProps } from "react";

/** Side-profile kiwi — Lucide has no kiwi icon. */
export function KiwiIcon({
  className,
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
      {...props}
    >
      {/* Body + head outline */}
      <path d="M4.5 14.5c0-3.6 3.2-6.5 7.2-6.5 1.6 0 3 .5 4.1 1.4l.7-.9c.4-.5 1-.8 1.6-.8.3 0 .5.1.7.2" />
      {/* Long curved beak */}
      <path d="M18.5 8.2c1.6-.4 3.2-1.6 4-3.4" />
      {/* Closed body undercurve */}
      <path d="M4.5 14.5c.4 2.8 3.2 4.8 7 4.8 2.4 0 4.4-.8 5.6-2.1" />
      {/* Eye */}
      <circle cx="15.2" cy="9.2" r="0.7" fill="currentColor" stroke="none" />
      {/* Legs + feet */}
      <path d="M9 19.2v2.3M12.5 19.5v2" />
      <path d="M7.8 21.5h2.4M11.4 21.5h2.2" />
    </svg>
  );
}
