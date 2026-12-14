import { Star } from "lucide-react";
import type { Testimonial } from "@/lib/testimonials";

function ReviewList({ reviews }: { reviews: readonly Testimonial[] }) {
  return (
    <ul className="testimonial-grid">
      {reviews.map(({ id, name, quote, rating, sourceUrl }) => (
        <li key={id}>
          <figure className="testimonial-card">
            <div className="testimonial-stars" role="img" aria-label={`${rating} out of 5 stars`}>
              {Array.from({ length: 5 }, (_, index) => (
                <Star key={index} size={17} fill={index < rating ? "currentColor" : "none"} aria-hidden="true" />
              ))}
            </div>
            <blockquote><p>{quote}</p></blockquote>
            <figcaption>{sourceUrl ? <a href={sourceUrl}>{name}</a> : name}</figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}

export function Testimonials({ reviews }: { reviews: readonly Testimonial[] }) {
  if (!reviews.length) return null;
  const featured = reviews.slice(0, 3);
  const remaining = reviews.slice(3);

  return (
    <section className="testimonials" aria-labelledby="testimonials-heading">
      <div className="shell">
        <h2 id="testimonials-heading">What our customers say</h2>
        <ReviewList reviews={featured} />
        {remaining.length > 0 && (
          <details className="testimonials-more">
            <summary>Show {remaining.length} more {remaining.length === 1 ? "review" : "reviews"}</summary>
            <ReviewList reviews={remaining} />
          </details>
        )}
      </div>
    </section>
  );
}
