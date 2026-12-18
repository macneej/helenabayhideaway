export type FaqItem = {
  question: string;
  answer: string;
  image?: {
    src: string;
    alt: string;
    caption?: string;
    width: number;
    height: number;
  };
};

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "What time can we check in?",
    answer:
      "Check-in is from 3PM, and check-in time is flexible. Please message me when you pass Whangrei town, then we will meet you at the house to show around and hand over the key. Thank you:)",
    image: {
      src: "/images/property-map.jpg",
      alt: "Property map sketch — driveway to Your Stay, Willow Lake, stream dipping spots, food forest, and neighbour boundary",
      caption: "Property map sketch — follow the driveway to Your Stay",
      width: 2048,
      height: 1050,
    },
  },
  {
    question: "What time is check-out?",
    answer: "Check-out is by 11AM.",
  },
  {
    question: "How many guests can stay?",
    answer: "The home sleeps up to 4 guests.",
  },
  {
    question: "What are the house rules?",
    answer: `Water Safety & Guest Responsibility
The property features a private lake with depths reaching up to 3 metres, as well as an adjacent stream that can become deep or fast-flowing at different spots.
Swimming, wading, or entering the water is done entirely at your own risk.
Children and non-swimmers must be actively supervised by a responsible adult at all times when anywhere near the lake or stream areas.
By confirming your booking, you acknowledge the inherent risks associated with natural open water bodies and agree to maintain strict supervision of all members of your group during your stay.

No Parties
No Events
No Smoking/vaping`,
  },
  {
    question: "Anything else we should know?",
    answer:
      "Cancellation depends on where you booked. Airbnb: free cancellation under Airbnb’s terms for this listing. Houfy: cancel within the free cancellation window and your stay is refunded, but the credit card processing fee is not refunded.",
  },
];
