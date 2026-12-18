export const SITE = {
  name: "Helena Bay Nature Hideaway",
  tagline:
    "Unwind in an expansive coastal sanctuary featuring a private lake, a refreshing swimming stream, and an organic food forest just moments from the beach.",
  location: "Helena Bay, Northland Region",
  locationFull: "Helena Bay, Northland Region, New Zealand",
  description:
    "Escape to a tranquil Helena Bay sanctuary where coastal bush meets abundant country living. Set just one kilometre from the pristine sands of the beach,…",
  houfyUrl: "https://www.houfy.com/468034",
  airbnbUrl:
    "https://www.airbnb.co.nz/rooms/1035194306280866793?source_impression_id=p3_1743367106_P35595byDNQD_iy5",
  youtubeUrl: "https://www.youtube.com/watch?v=WEsR4muK34I",
  propertyMapUrl:
    "https://www.houfy.com/kay54/posts/visual-property-guide-14516164",
  heroImage: "/images/4c70ef9b204051dc570509cc91c6ae78.jpg",
  bedrooms: 2,
  bathrooms: 1,
  guests: 4,
  sqm: 140,
  rating: 4.82,
  /** Aggregate shown on live site (imported Airbnb reviews). */
  reviewCount: 28,
  checkIn: "3PM",
  checkOut: "11AM",
} as const;

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/property", label: "The Property" },
  { href: "/gallery", label: "Gallery" },
  { href: "/local-area", label: "Local Area" },
  { href: "/reviews", label: "Reviews" },
  { href: "/policies", label: "Policies" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact & Book" },
] as const;
