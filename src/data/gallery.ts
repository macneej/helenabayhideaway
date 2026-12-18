export type GalleryCategory =
  | "All"
  | "Amenities"
  | "Patio Balcony"
  | "Living Room"
  | "Kitchen"
  | "Dining"
  | "Bedroom"
  | "Yard Garden"
  | "View"
  | "Bathroom"
  | "Exterior";

export type GalleryImage = {
  src: string;
  alt: string;
  categories: Exclude<GalleryCategory, "All">[];
};

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  "All",
  "Amenities",
  "Patio Balcony",
  "Living Room",
  "Kitchen",
  "Dining",
  "Bedroom",
  "Yard Garden",
  "View",
  "Bathroom",
  "Exterior",
];

export const GALLERY_IMAGES: GalleryImage[] = [
  {
    src: "/images/4c70ef9b204051dc570509cc91c6ae78.jpg",
    alt: "Scenic hot tub with ocean views",
    categories: ["Amenities", "View", "Exterior"],
  },
  {
    src: "/images/f7a3180cafad00a0df4cfe7dfab51141.jpg",
    alt: "Cozy wood-fired oven warmth",
    categories: ["Amenities", "Patio Balcony", "Exterior"],
  },
  {
    src: "/images/4f74ea1c878e303aaafb244495645153.jpg",
    alt: "Swimming spot on the property",
    categories: ["Yard Garden", "View"],
  },
  {
    src: "/images/9702500bfd632f839998dbe987d06765.jpg",
    alt: "Charming outdoor pizza oven retreat",
    categories: ["Amenities", "Exterior"],
  },
  {
    src: "/images/c7bc6882b27a69adefd889d68e71f888.jpg",
    alt: "Helena Bay Nature Hideaway image 3",
    categories: ["Living Room"],
  },
  {
    src: "/images/d7e0868f4b8ae3effc143a1dfe6f50d4.jpg",
    alt: "Helena Bay Nature Hideaway image 4",
    categories: ["Kitchen"],
  },
  {
    src: "/images/857d113a1fa209a3fcee9c4817f71295.jpg",
    alt: "Lounge",
    categories: ["Living Room"],
  },
  {
    src: "/images/aace4017767044dbd034d3a75c2a5289.jpg",
    alt: "Helena Bay Nature Hideaway image 6",
    categories: ["Dining"],
  },
  {
    src: "/images/ad02ada140109cee667870c46e317afd.jpg",
    alt: "Main bedroom with super king bed & TV corner",
    categories: ["Bedroom"],
  },
  {
    src: "/images/68929f5e92f2b9f3ea93e4568d1d1250.jpg",
    alt: "Super king size bed",
    categories: ["Bedroom"],
  },
  {
    src: "/images/85f1e5252b95f0cb3d01e6a30133bbb9.jpg",
    alt: "View from seating area in main bedroom",
    categories: ["Bedroom", "View"],
  },
  {
    src: "/images/c473f5c262cd3fe89037be1ea5b84b3e.jpg",
    alt: "Helena Bay Nature Hideaway image 10",
    categories: ["Bedroom"],
  },
  {
    src: "/images/b87503f98bd8d5754bb5c84e3edc4de3.jpg",
    alt: "Helena Bay Nature Hideaway image 11",
    categories: ["Bathroom"],
  },
  {
    src: "/images/887cb204b06dca94eeccf279087dd8ff.jpg",
    alt: "Food forest on the property",
    categories: ["Yard Garden"],
  },
  {
    src: "/images/8939d1f501ad86c55d73a56fb94b5c69.jpg",
    alt: "swing spot on the property",
    categories: ["Yard Garden", "Amenities"],
  },
  {
    src: "/images/9f28c81ef9dda075aa89cd0b360615a8.jpg",
    alt: "Swimming spot on the property",
    categories: ["Yard Garden"],
  },
  {
    src: "/images/a7063c18432618f3a1c64996f01e4f99.jpg",
    alt: "View from the deck",
    categories: ["Patio Balcony", "View"],
  },
  {
    src: "/images/abb041ba4753237fa97d87156efd376b.jpg",
    alt: "Food forest on the property",
    categories: ["Yard Garden"],
  },
  {
    src: "/images/5c362a011419ac4944e2d5accab15286.jpg",
    alt: "Stream on the property",
    categories: ["Yard Garden", "View"],
  },
  {
    src: "/images/990c4bbc86134db4c6bbe50edd199bae.jpg",
    alt: "Helena Bay Nature Hideaway image 18",
    categories: ["Exterior"],
  },
  {
    src: "/images/53851a051dcba9365f9c7e952a8f6874.jpg",
    alt: "Serene natural swimming hole oasis",
    categories: ["Yard Garden", "View"],
  },
  {
    src: "/images/84451fa9dab1d5798eb77ee44db762e5.jpg",
    alt: "Helena Bay Nature Hideaway image 19",
    categories: ["Yard Garden"],
  },
  {
    src: "/images/483453292bdb3ab3af766649c160c4f5.jpg",
    alt: "Serene creek surrounded by lush greenery",
    categories: ["Yard Garden", "View"],
  },
  {
    src: "/images/021e897d0f8fabe990211508d7421ae7.jpg",
    alt: "Serene pond with stunning mountain views",
    categories: ["Yard Garden", "View"],
  },
  {
    src: "/images/f218857780eb8c6736d6a8a0ed9224dc.jpg",
    alt: "Serene riverside retreat with lush greenery",
    categories: ["Yard Garden"],
  },
  {
    src: "/images/1d3829c11e457417f880f0fc69214379.jpg",
    alt: "Helena Bay, 10min walk from the property",
    categories: ["View", "Exterior"],
  },
  {
    src: "/images/a3b0de2ba5990dab52c397732ab87cb1.jpg",
    alt: "Kayaking adventures await you!",
    categories: ["Amenities", "View"],
  },
  {
    src: "/images/559ee81d9123ec334c9421efe9c7167f.jpg",
    alt: "Helena Bay, 10 min walk from the property",
    categories: ["View"],
  },
  {
    src: "/images/dd027ce5a16719eb0166d764dbfbb955.jpg",
    alt: "Helena Bay, 10 min walk from the property",
    categories: ["View"],
  },
  {
    src: "/images/ab47787ebd99362b92c8d669dd2b3fcb.jpg",
    alt: "Helena Bay, 10 min walk from the property",
    categories: ["View"],
  },
  {
    src: "/images/bf8e0df59b5069fe989c44547db0fee8.jpg",
    alt: "Food forest on the property",
    categories: ["Yard Garden"],
  },
  {
    src: "/images/cabd2cf26f8b847d0a12316c6b242644.jpg",
    alt: "Orchard",
    categories: ["Yard Garden"],
  },
  {
    src: "/images/9264404750a9ad61a79e9fc6d9c7d01b.jpg",
    alt: "Helena Bay Nature Hideaway image 28",
    categories: ["Exterior"],
  },
  {
    src: "/images/21e06acc51e6eeb628aaf8c06e0405b8.jpg",
    alt: "Woodfire hot tub with cozy outdoor fire pit area",
    categories: ["Amenities", "Exterior"],
  },
  {
    src: "/images/44ff0b1aba5f600f58a26f8861130e76.jpg",
    alt: "Scenic hot tub with ocean views",
    categories: ["Amenities", "View"],
  },
  {
    src: "/images/d7ac91e69709c643ebc3e452b9953663.jpg",
    alt: "Stunning sunrise over ocean",
    categories: ["View"],
  },
  {
    src: "/images/5fd9d41553f20ff46aab60198a5544bf.jpg",
    alt: "Views from the hot tub",
    categories: ["View", "Amenities"],
  },
  {
    src: "/images/4075cd046d554dd48de2c906247bdc3a.jpg",
    alt: "Breathtaking Helena Bay Hilltop View",
    categories: ["View"],
  },
  {
    src: "/images/f9f76c8f1d8c4df21259b6b3bb64a9d9.jpg",
    alt: "Tranquil creek surrounded by greenery",
    categories: ["Yard Garden", "View"],
  },
  {
    src: "/images/eb2c82bf9c41e1f503708cb8674dc836.jpg",
    alt: "Helena bay sunrise",
    categories: ["View"],
  },
  {
    src: "/images/c667287ee702f1768bfb8b5665d490a6.jpg",
    alt: "Helena Bay estuary",
    categories: ["View"],
  },
  {
    src: "/images/4ef43263c3f3c2cf6f87f853c018783f.jpg",
    alt: "Helena Bay Nature Hideaway image 29",
    categories: ["Exterior"],
  },
  {
    src: "/images/ab4cffd8daa528d98d6c2490f7779b6c.jpg",
    alt: "Helena Bay Nature Hideaway image 30",
    categories: ["Exterior"],
  },
  {
    src: "/images/4a9cda49c0ca34cdbf34fd31e54edbda.jpg",
    alt: "Lush garden pathway with blooming wisteria",
    categories: ["Yard Garden"],
  },
  {
    src: "/images/901f1fcf652a18c16ca5978e4924499f.jpg",
    alt: "Blooming flowers in food forest",
    categories: ["Yard Garden"],
  },
  {
    src: "/images/4fc1cb6c26e4b489d2f7e82ee73e3fc2.jpg",
    alt: "Tropical garden with banana blossoms",
    categories: ["Yard Garden"],
  },
  {
    src: "/images/a28cc51ab824ee82f1d007e53c926807.jpg",
    alt: "Helena Bay Nature Hideaway image 32",
    categories: ["Exterior"],
  },
  {
    src: "/images/687bbe531192bdae1c17439776fb1251.jpg",
    alt: "Helena Bay Nature Hideaway image 31",
    categories: ["Exterior"],
  },
  {
    src: "/images/8d18dfcda9cebd831d11b489ff8e23a2.jpg",
    alt: "walk around bays",
    categories: ["View", "Exterior"],
  },
  {
    src: "/images/a516850d7166b34f21fe2d2911682ad1.jpg",
    alt: "Ngahau bay-10 min drive on gravel road",
    categories: ["View"],
  },
];

export const ROOM_PREVIEWS = [
  {
    title: "Amenities",
    photoCount: 8,
    src: "/images/4c70ef9b204051dc570509cc91c6ae78.jpg",
  },
  {
    title: "Patio / Balcony",
    photoCount: 2,
    src: "/images/f7a3180cafad00a0df4cfe7dfab51141.jpg",
  },
  {
    title: "Living room",
    photoCount: 2,
    src: "/images/c7bc6882b27a69adefd889d68e71f888.jpg",
  },
  {
    title: "Kitchen",
    photoCount: 2,
    src: "/images/d7e0868f4b8ae3effc143a1dfe6f50d4.jpg",
  },
] as const;
