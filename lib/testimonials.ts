export type Testimonial = {
  id: string;
  name: string;
  quote: string;
  rating: 1 | 2 | 3 | 4 | 5;
  sourceUrl?: string;
};

// Add customer-approved quotes and their original ratings here.
export const testimonials: readonly Testimonial[] = [];
