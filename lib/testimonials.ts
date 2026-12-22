export type Testimonial = {
  id: string;
  name: string;
  quote: string;
  rating: 1 | 2 | 3 | 4 | 5;
  sourceUrl?: string;
};

export const testimonials: readonly Testimonial[] = [
  {
    id: "dave-miller",
    name: "Dave Miller",
    rating: 5,
    quote: "Had a pallet of warehouse shelving moved across state lines with JB Trucking Services and everything showed up right on schedule. The driver actually called me an hour ahead of drop-off, which saved me a ton of waiting around. Will definitely use them again.",
  },
  {
    id: "priya-nair",
    name: "Priya Nair",
    rating: 5,
    quote: "Tracking with JB Trucking Services was super straightforward—I just plugged in my JB number and got accurate updates the whole way. No hidden fees on the final invoice either, which is honestly rare in freight.",
  },
  {
    id: "carlos-mendez",
    name: "Carlos Mendez",
    rating: 4,
    quote: "Good communication from dispatch at JB Trucking Services when weather slowed things down on I-40. Delivery ended up a day later than originally quoted, which wasn't ideal, but the cargo arrived in great shape with zero damage.",
  },
  {
    id: "heather-kowalski",
    name: "Heather Kowalski",
    rating: 5,
    quote: "We switched over to JB Trucking Services for our regional retail restocks about six months ago. Drivers are polite, paperwork is always in order, and they haven't missed a dock appointment yet.",
  },
  {
    id: "greg-thompson",
    name: "Greg Thompson",
    rating: 5,
    quote: "First time shipping heavy equipment and I had a lot of questions. The rep at JB Trucking Services walked me through the bill of lading without rushing me. Pickup was on time and the rate beat two other quotes I got.",
  },
  {
    id: "tomoko-sato",
    name: "Tomoko Sato",
    rating: 4,
    quote: "Solid service overall from JB Trucking Services. The online tracker could update a little more frequently during overnight legs, but whenever I emailed support for an ETA they got back to me within twenty minutes.",
  },
  {
    id: "ben-okafor",
    name: "Ben Okafor",
    rating: 5,
    quote: "Used JB Trucking Services for a last-minute LTL load after another carrier canceled on us. They had a truck out the next morning and got it delivered before the weekend. Lifesavers.",
  },
  {
    id: "rachelle-gomez",
    name: "Rachelle Gomez",
    rating: 4,
    quote: "Fair pricing and dependable drivers at JB Trucking Services. One small hiccup with the delivery window changing the morning of, so I had to reshuffle my crew, but otherwise no complaints. Everything was wrapped and handled carefully.",
  },
];
