export type AmenityGroup = {
  name: string;
  items: string[];
};

/** Exact amenity groups from the live property page (50 amenities). */
export const AMENITY_GROUPS: AmenityGroup[] = [
  {
    name: "General",
    items: [
      "Linens provided",
      "Towels provided",
      "Basic soaps",
      "Paper towels",
      "Extra pillows & blankets",
      "Cleaning products",
      "Cooking basics",
      "Conditioner",
      "Shower gel",
      "Books / reading material",
      "Lock on bedroom door",
      "Single level home",
    ],
  },
  {
    name: "Laundry",
    items: ["Washing machine", "Drying rack"],
  },
  {
    name: "Bathroom",
    items: ["Bathtub", "Hair dryer", "Hot water", "Shampoo"],
  },
  {
    name: "Climate control",
    items: ["Fireplace"],
  },
  {
    name: "Entertainment",
    items: ["Piano"],
  },
  {
    name: "Kitchen",
    items: [
      "Full kitchen",
      "Coffee maker",
      "Stove",
      "Oven",
      "Refrigerator",
      "Freezer",
      "Microwave",
      "Toaster",
      "Cooking utensils",
      "Dishes",
      "Pots & pans",
      "Kettle",
      "Blender",
      "Dining table",
      "Spices / pantry items",
      "Crockpot",
      "Hot water kettle",
      "Wine glasses",
    ],
  },
  {
    name: "Outdoor",
    items: [
      "Fire pit",
      "Terrace",
      "Private garden",
      "Hammock",
      "Outdoor furniture",
      "Outdoor seating area",
    ],
  },
  {
    name: "Technology",
    items: ["High-speed internet", "Smart TV"],
  },
  {
    name: "Security",
    items: ["Smoke detector"],
  },
  {
    name: "Parking",
    items: ["Parking available", "EV charging"],
  },
  {
    name: "Pool spa",
    items: ["Hot tub"],
  },
];

export const HOME_AMENITY_CHIPS = [
  "Linens provided",
  "Towels provided",
  "Basic soaps",
  "Paper towels",
  "Extra pillows & blankets",
  "Cleaning products",
  "Cooking basics",
  "Conditioner",
] as const;

export const WHY_FEATURES = [
  {
    title: "Helena Bay",
    body: "An easy 10-minute walk (or 1-minute drive) to the shores of Helena Bay.",
  },
  {
    title: "Lush Eco-Sanctuary",
    body: "Wander through a vibrant food forest, dip in the freshwater stream, and spot rare native waterfowl across the private lake.",
  },
  {
    title: "Sleeps 4 + Guests",
    body: "Spacious 140 sqm home with 2 superking bedrooms, ideal for families and small groups. Two additional single beds available on request. Dog-friendly (fenced area & dog house).",
  },
  {
    title: "Special Features",
    body: "Wood-fired pizza oven, private lake, meandering stream, wood-fired hot tub and food forest.",
  },
] as const;
