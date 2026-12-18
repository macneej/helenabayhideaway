export type Review = {
  name: string;
  initial: string;
  date: string;
  source: string;
  body: string;
  /** Star rating out of 5 (from live Airbnb imports). */
  rating?: number;
};

export const REVIEW_SUMMARY = {
  rating: 4.82,
  count: 28,
} as const;

export const REVIEWS: Review[] = [
  {
    "name": "Lucy",
    "initial": "L",
    "date": "Feb 2026",
    "source": "Airbnb",
    "body": "This is a secluded, peaceful getaway set amongst the wild greenery of the area. The house was very comfortable and the kitchen was well equipped for preparing and making pizza’s in their external homemade oven. We enjoyed exploring the property, creek and food forest, and having a dip in the outside woodfired tub with views to the ocean. Kay was a great host and very attentive to any needs we had when we reached out."
  },
  {
    "name": "Greg",
    "initial": "G",
    "date": "Feb 2026",
    "source": "Airbnb",
    "body": "We had a wonderful 2-week stay at this lovely nature retreat. The house is more spacious than any other 2 bedroom place we've ever stayed at and is equipped with everything you could need. The hosts are extremely kind and generous; communication was easy and prompt.\nThe best part is the location: remote (be prepared to stock up on groceries and gas before heading there) but so peaceful. Surrounded by lush forest with cicadas and lots of birds chirping plus the creek on the property for endless play for children. The beach is beautiful and an easy 1km walk. We especially loved hearing the kiwi at night. The coastline in the area is stunning and you'll have the roads and beaches mostly to yourself - no tourist crowds here."
  },
  {
    "name": "Poonam",
    "initial": "P",
    "date": "Jan 2026",
    "source": "Airbnb",
    "body": "A beautiful weekend reconnecting with nature. Beautiful surroundings, clean house and generous hosts."
  },
  {
    "name": "Ibin",
    "initial": "I",
    "date": "Jan 2026",
    "source": "Airbnb",
    "body": "We had an absolutely wonderful stay at this Airbnb last weekend. It was spacious and comfortable, and the best part was that we could bring our dog, Nanook, along with us! Having a private stream running through the property was a delightful bonus. We easily spent half a day just relaxing by the stream-it felt like our own little peaceful retreat.\nThe host Kay was incredibly kind and the communication was smooth and friendly throughout our stay. Plus, the location is fantastic: it’s close to beautiful beaches like Helena Bay and a couple of others, making it easy to explore the coast.\nOverall, we’d highly recommend this place if you’re looking for a dog-friendly escape with a bit of everything - nature, relaxation, and lovely hosts!"
  },
  {
    "name": "Karla",
    "initial": "K",
    "date": "Dec 2025",
    "source": "Airbnb",
    "body": "A fabulous stay at a beautiful private location. Excellent hosts, who went to every effort to help us have a lovely stay. We appreciated the wine, bread, honey and of course the special spa treatment and getting the fire ready in the pizza oven.\nHighly recommend. Thanks Kay and James"
  },
  {
    "name": "Susan",
    "initial": "S",
    "date": "Sep 2025",
    "source": "Airbnb",
    "rating": 4,
    "body": "lovely spot and peaceful\ngreat host.. very helpful"
  },
  {
    "name": "Joanne",
    "initial": "J",
    "date": "Aug 2025",
    "source": "Airbnb",
    "body": "We had such a wonderful stay at Kay's place. Kay and her husband were so welcoming, and so attentive whilst also giving us space and privacy.\nWhen we arrived, Kay and her husband met us and showed us around the property. The log burner was on ready for our arrival, keeping the space nice and warm. Kay also left us some bread and homemade honey which was so delicious and enjoyable! The spa bath was also lit so it was heated and ready for us to use, and they relit it for us the next day too!\nThe pizza oven was also stacked ready for us as well. Such considerate hosts.\nKay was extremely responsive if we needed anything.\nThe property is beautiful, set amongst stunning bush with a stream, a lake and a dipping spot. The hammock was perfect for chilling out in and reading, and there are board games for those rainy afternoons!\nThe best bit though was enjoying a hot spa at night, watching the stars and listening to the ruru and the kiwi. It was so magical."
  },
  {
    "name": "Kristen",
    "initial": "K",
    "date": "Jul 2025",
    "source": "Airbnb",
    "body": "Excellent stay - and perfect place to ride out a storm! Used the pizza oven and the fire heated spa. Gorgeous setting, private and gorgeous bush. Recommend!!"
  },
  {
    "name": "Nicola",
    "initial": "N",
    "date": "Mar 2025",
    "source": "Airbnb",
    "body": "Kay's place was perfect for a couple of night's getaway. She was a very quick communicator and everything was as expected. She kindly left us freshly baked bread, as well as honey and apples from her property. The beds were very comfy and the whole place was well stocked and much more spacious than we expected. Kay's husband James sorted the pizza over for us and we cooked homemade pizzas. The property is private and secluded but just up a driveway from the road. Would highly recommend both the hosts and the property. Would happily stay again or suggest it to friends and family."
  },
  {
    "name": "Ryan",
    "initial": "R",
    "date": "Feb 2025",
    "source": "Airbnb",
    "body": "Beautiful tranquil surroundings, host was waiting for us on arrival—kindly made bread and had honey / tea/milk available for use. We had just arrived from overseas, and this was a great place to relax for myself / wife/2 kids. Nearby cafe had great food with a view. Stop in Whangarei for groceries if you’re sticking around for a few days."
  },
  {
    "name": "Prue",
    "initial": "P",
    "date": "Feb 2025",
    "source": "Airbnb",
    "body": "Kay is a very welcoming host. The house is very well presented and comfortable. The cupboards are generously stocked with pantry items. The surroundings are very attractive."
  },
  {
    "name": "Rachel",
    "initial": "R",
    "date": "Jan 2025",
    "source": "Airbnb",
    "body": "Such a special place to stay, with wonderful hosts.\nWe had booked really last minute and couldn’t have had a better experience. The Bach and all the little extras were wonderful - we did everything from rope swinging to pizza making, not to mention red hot chilli eating!\nA fab location to explore the surrounding area from, very comfortable beds and a really well equipped kitchen to cook up a storm in. Ticked all our boxes!!"
  },
  {
    "name": "Urs",
    "initial": "U",
    "date": "Jan 2025",
    "source": "Airbnb",
    "body": "The other reviews are spot on - Wonderful place Kay has. The dipping spot was delightful and we swam with New Zealand eels (friendly). The property is large and full of surprises. Loved the food garden too. Kay lets you recharge your electric car for free so that was nice too. Kitchen is very well stocked with oil, spices, great pots/pans,…. Mimiwhangatata beach (15km away on a dirt road) is definitely one of the nicest beaches in New Zealand, white sand, good swimming and snorkeling. The 4km hike there is just gorgeous. The local beach (Mimiha) is one 12 minute walk away (also very nice) though Russel Rd has a lot of cars so probably best to drive. Nearest dairy is in oakura (14km away) so shop before you come. We really enjoyed our stay and hope to come again."
  },
  {
    "name": "Megan",
    "initial": "M",
    "date": "Jan 2025",
    "source": "Airbnb",
    "body": "We had a lovely stay at Kay's home. Beautiful surrounding. So many edible plants growing on their property. They were kind enough to help us in using their pizza oven - such a cool experience. Kay also had all the ingredients on hand to make the dough. I’ve never stayed at such a well-stocked AirBnB. Not to mention the fresh bread and honey they gave us when we arrived. They really go above and beyond and we’re so happy we stayed at their AirBnB"
  },
  {
    "name": "Jayne",
    "initial": "J",
    "date": "Dec 2024",
    "source": "Airbnb",
    "body": "Lovely welcome and a bonus of freshly baked bread and home grown honey. Pizza oven is a great l addition especially when the weather isn't playing its part. Being able to wander around the property ,ie the stream and dipping spot with the dog is an added bonus.\nThe accommodation has everything you need and very clean and comfortable. Will definitely stay again."
  },
  {
    "name": "Lydia",
    "initial": "L",
    "date": "Dec 2024",
    "source": "Airbnb",
    "body": "Wonderful relaxing stay for the whole family. Spacious and peaceful up in the bush. Kay was super helpful and we really enjoyed our experience with the pizza oven! Thank you"
  },
  {
    "name": "Kahukore",
    "initial": "K",
    "date": "Sep 2024",
    "source": "Airbnb",
    "body": "The place is beautiful!! From the surroundings to the house itself. However, the bathroom was dirty. Both the bath and sink looked like they hadn’t been scrubbed for some time. I had to scrub the bath before putting my babies in.\nIt was also quite dusty throughout the house.\nIf the cleaning could be improved, I would stay again."
  },
  {
    "name": "Awhi",
    "initial": "A",
    "date": "Apr 2024",
    "source": "Airbnb",
    "body": "Photo's don't really do justice for this property, we were pleasantly surprised at how stunning this place is. It has beautiful views, very immaculately kept, comfy beds, beautiful linen, amazing shower, and an awesome property to explore. We loved listening to Kiwi sing during the night too. Kay and James kindly came at our request to help us ready their pizza oven too. There is a folder with clear advice on how to best settle in to their property and the surrounding amenities, a great stack of books to read and some games for kids to play. We loved our stay."
  },
  {
    "name": "Helen",
    "initial": "H",
    "date": "Apr 2024",
    "source": "Airbnb",
    "body": "This place was simply delighful. Calm, serene environment with rural, rustic charm. Plenty of space inside, lovely comfy bed and cosy with the fireplace and open plan kitchen. Absolutely loved the meander down to the stream, our autumn dip was blissfully refreshing. The owners have done an amazing job on this piece of land with hidden glades and food trees popping up out of everywhere. We appreciated the get away to somewhere non fussy and very welcoming."
  },
  {
    "name": "Ruth",
    "initial": "R",
    "date": "Mar 2024",
    "source": "Airbnb",
    "body": "We loved our stay here! Sitting on the deck surrounded by nature, watching / listening to the birds flying by was just the peaceful retreat we needed, only wish we could've stayed longer. The house was really comfortable and well equipped, Kay was so helpful - the homemade fresh bread, honey and fruits were a lovely (and much appreciated!) touch and we found the welcome pack with info about the house, local wildlife and nearby beaches/attractions really useful. Would 100% recommend Kay's place to other nature lovers looking for a peaceful and beautiful place to stay, if we didn't live the other side of the world we would be back really soon!"
  },
  {
    "name": "Lauren",
    "initial": "L",
    "date": "Feb 2024",
    "source": "Airbnb",
    "body": "Kay’s place is a hidden gem in a beautiful tropical paradise. We enjoyed exploring the backyard down to the dipping spot and swing. There are some beautiful beaches to visit close by and Kay’s recommendations helped us find the perfect paradise. Kay and James are excellent hosts and I absolutely loved the homemade bread and honey on arrival. Such a treat!! We felt right at home and didn’t want to leave! I can’t wait to visit again with the whole family. Thank you Kay & James!"
  },
  {
    "name": "Jolynn",
    "initial": "J",
    "date": "Feb 2024",
    "source": "Airbnb",
    "body": "Our family had a wonderful stay at Kate's Airbnb! From the moment we arrived, we were greeted with a delightful surprise of fresh fruits & vegetables, along with a bottle of wine—Such a thoughtful touch.\nThe house itself was modern with comfortable beds, ample space, perfect for our family of 4. The outdoor dog space allowed our two small dogs to roam and play freely.\nThe house is nestled in a serene bush area & the tranquil setting was a true escape. We enjoyed exploring the nearby dipping pool & stream on the property, where the kids had a blast swinging over the water.\nOne of the highlights of our stay was the outdoor pizza oven, which we used to make several delicious homemade pizzas.\nThe house is only a 2 min drive to the beach.\nWe highly recommend Kate's Airbnb for anyone seeking a peaceful and rejuvenating family getaway. Thank you, Kate, for providing such a memorable experience!"
  },
  {
    "name": "Alan",
    "initial": "A",
    "date": "Feb 2024",
    "source": "Airbnb",
    "body": "Kay was a fantastic host and was proactive in reaching out to me and allowing for a late check in. His property is gorgeous, next to several idyllic beaches, and he left some delicious homemade bread and honey. Everything was spotless. It’s very private and while far from amenities the natural surroundings were welcome."
  },
  {
    "name": "Ross",
    "initial": "R",
    "date": "Jan 2024",
    "source": "Airbnb",
    "body": "It’s a shame we only had 1 night! The place was perfect for our 1y/o and there was a secure area for our dog to play. The homemade bread, honey and welcome on arrival was a nice touch. There’s a walk down to the stream and lake located on site as well. Located nice and close to Helena bay and Ōakura beaches."
  },
  {
    "name": "Valerie",
    "initial": "V",
    "date": "Jan 2024",
    "source": "Airbnb",
    "body": "Its a good place to go for a peaceful weekend. Kay is a lovely person. Its clean and gave me the relaxation i needed"
  },
  {
    "name": "Matthew",
    "initial": "M",
    "date": "Jan 2024",
    "source": "Airbnb",
    "body": "Very quiet and peaceful. Very comfortable beds."
  },
  {
    "name": "Orlando",
    "initial": "O",
    "date": "Dec 2023",
    "source": "Airbnb",
    "body": "The photos don't really do justice to the beautiful and secluded space, surrounded by nature, private and spacious. Hammock, deck and full kitchen and bath. Lots of fruit trees and beautiful surrounds. Very close to amazing beaches and a nice vibe of being a bit away from the beach up in the bush. Cute little stream at the base of the property with amazing gardens.\nIt does have concrete floors so I would recommend some internal soft footware if you have soft feet like me. Great kitchen, big bedrooms and nice bathroom.\nGreat place to spend a few days and definitely make the trip out to Mimiwhangata, one of the most incredible places in NZ and only 20 mins drive!!"
  },
  {
    "name": "Isaura",
    "initial": "I",
    "date": "Feb 2026",
    "source": "Airbnb",
    "body": "The property is located in a beautiful area. Privacy was an issue during our stay. We found very intruding the host entering the place unexpectedly.\n\nResponse from Kay: Hi Isaura, Thank you for your review and for noting the beautiful location. I’m sorry if you felt your privacy was impacted — however, this was after the standard 11 AM check-out time. On that day, we had a back-to-back booking, so I entered briefly to collect sheets and stayed outside while handling the laundry and did not enter your private spaces again."
  }
];

/** Homepage teaser quotes (exact wording from live home). */
export const HOME_REVIEW_TEASERS = [
  REVIEWS.find((r) => r.name === "Lucy")!.body,
  REVIEWS.find((r) => r.name === "Greg")!.body,
  REVIEWS.find((r) => r.name === "Poonam")!.body,
  REVIEWS.find((r) => r.name === "Ibin")!.body,
  REVIEWS.find((r) => r.name === "Karla")!.body,
  REVIEWS.find((r) => r.name === "Susan")!.body,
] as const;
