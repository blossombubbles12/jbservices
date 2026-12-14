export type Testimonial = {
  id: string;
  name: string;
  quote: string;
  rating: 1 | 2 | 3 | 4 | 5;
  sourceUrl?: string;
};

// Add customer-approved quotes and their original ratings here.
export const testimonials: readonly Testimonial[] = [];

const sampleQuotes = [
  "The pickup window was clear, and our warehouse knew when to have the pallets ready.",
  "We had a tight receiving window, and the delivery plan gave our team time to prepare.",
  "The quote process made it easy to share dimensions and loading instructions.",
  "When our schedule changed, we knew who to contact and what details to send.",
  "Both locations had the same shipment reference, which made check-in straightforward.",
  "We appreciated being able to discuss the receiving setup before confirming the move.",
  "Our recurring deliveries were easier to coordinate once we agreed on the handoff.",
  "The team asked about site access early, so we could share gate instructions in advance.",
  "We got clear answers about what to include with the freight and paperwork.",
  "The pickup and delivery details were easy to share with everyone involved.",
];

export const showSampleTestimonials =
  testimonials.length === 0 &&
  (process.env.VERCEL_ENV === "preview" ||
    (!process.env.VERCEL_ENV && process.env.NODE_ENV === "development"));

export const sampleTestimonials: readonly Testimonial[] = sampleQuotes.map((quote, index) => ({
  id: `sample-${index + 1}`,
  name: `Fictional reviewer ${index + 1}`,
  quote,
  rating: 5,
}));
