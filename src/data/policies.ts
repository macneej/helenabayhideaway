export const POLICIES = {
  arriving: {
    checkIn: "Check-in 3PM",
    checkOut: "Check-out 11AM",
    notes:
      "Please message me when you pass Whangrei town, then we will meet you at the house to show around and hand over the key. Thank you:)",
  },
  group: {
    guests: "Up to 4",
  },
  atTheHouse: {
    pets: {
      label: "Pets",
      value: "Yes",
      detail:
        "Pet Policy – Important Dogs are allowed by prior agreement only and must stay outside in the fenced area. A dog house is provided. Dogs are not permitted inside the house, except when secured in the provided crate. Dogs must never be on furniture or beds. Guests must bring their own dog bedding or blanket. Any damage, staining, or additional cleaning required due to pets may result in extra cleaning fees.",
    },
    children: {
      label: "Children",
      value: "Welcome",
      detail:
        "Yes, but we have stream and lake on our property. Please supervise them around water.",
    },
    smoking: { label: "Smoking", value: "No" },
    events: { label: "Events & parties", value: "No" },
    parking: { label: "Parking on site", value: "Yes" },
  },
  houseRules: [
    "Water Safety & Guest Responsibility",
    "The property features a private lake with depths reaching up to 3 metres, as well as an adjacent stream that can become deep or fast-flowing at different spots.",
    "Swimming, wading, or entering the water is done entirely at your own risk.",
    "Children and non-swimmers must be actively supervised by a responsible adult at all times when anywhere near the lake or stream areas.",
    "By confirming your booking, you acknowledge the inherent risks associated with natural open water bodies and agree to maintain strict supervision of all members of your group during your stay.",
    "No Parties",
    "No Events",
    "No Smoking/vaping",
  ],
  cancellation: {
    summary: "Cancellation depends on where you booked.",
    airbnb:
      "Booked via Airbnb — free cancellation under Airbnb’s cancellation terms for this listing.",
    houfy:
      "Booked via Houfy — cancel within the free cancellation window and your stay is refunded, but the credit card processing fee is not refunded.",
  },
  paying: {
    toReserve: "Paid in full",
  },
  host: "I give guests space but am available",
} as const;
