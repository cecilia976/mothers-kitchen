import { Star } from 'lucide-react';
import { customerReviews } from '../../data/mockData';
import '../CustomerPages.css';

export default function Reviews() {
  return (
    <section className="customer-page reviews-page">
      <header className="customer-page-heading">
        <span className="customer-eyebrow">Customer reviews</span>
        <h1>What Our Customers Say</h1>
        <p>Real experiences from our guests.</p>
      </header>
      <div className="customer-reviews-grid">
        {customerReviews.map(review => (
          <article key={review.id} className="customer-review-card">
            <div className="customer-review-stars" aria-label={`${review.rating} out of 5 stars`}>
              {[...Array(5)].map((_, index) => (
                <Star
                  key={index}
                  size={17}
                  fill={index < review.rating ? 'currentColor' : 'none'}
                />
              ))}
            </div>
            <p className="customer-review-quote">“{review.comment}”</p>
            <div className="customer-review-author">
              <span className="customer-review-avatar" aria-hidden="true">{review.name[0]}</span>
              <div>
                <strong>{review.name}</strong>
                <span>{new Date(review.date).toLocaleDateString()}</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
