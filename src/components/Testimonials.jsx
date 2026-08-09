import React, { useState } from 'react';
import { Star } from 'lucide-react';
import { useTestimonials } from '../context/TestimonialsContext';
import './Testimonials.css';

const StarRating = ({ rating }) => (
  <div className="star-row">
    {[1, 2, 3, 4, 5].map(i => (
      <Star
        key={i}
        size={14}
        fill={i <= rating ? '#d4a017' : 'none'}
        color={i <= rating ? '#d4a017' : '#ddd'}
      />
    ))}
  </div>
);

const Testimonials = () => {
  const { reviews } = useTestimonials();
  const [showAll, setShowAll] = useState(false);

  const displayed = showAll ? reviews : reviews.slice(0, 3);

  const avgRating = reviews.length > 0
    ? (reviews.reduce((acc, r) => acc + (Number(r.rating) || 5), 0) / reviews.length).toFixed(1)
    : '4.9';

  return (
    <section className="testimonials-section">
      <div className="container">
        <div className="testimonials-header">
          <div className="cat-header-eyebrow">
            <span className="eyebrow-line" />
            <span>Real Stories</span>
            <span className="eyebrow-line" />
          </div>
          <h2 className="testimonials-title">What Our Customers Say</h2>
          <p className="testimonials-sub">
            Trusted by 6 lakh+ happy customers across India
          </p>
          {/* Rating summary */}
          <div className="rating-summary">
            <div className="rating-big">{avgRating}</div>
            <div>
              <StarRating rating={Math.round(Number(avgRating))} />
              <div className="rating-count">Based on {reviews.length > 0 ? `${reviews.length} verified` : '500+'} reviews</div>
            </div>
          </div>
        </div>

        <div className="testimonials-grid">
          {displayed.map((review, i) => {
            const avatarChar = review.avatar || (review.name ? review.name.charAt(0).toUpperCase() : 'U');
            return (
              <div key={review.id || i} className="review-card">
                <div className="review-top">
                  <div className="review-avatar" data-letter={avatarChar}>
                    {avatarChar}
                  </div>
                  <div>
                    <div className="review-name">{review.name}</div>
                    <div className="review-city">📍 {review.city}</div>
                  </div>
                  {review.verified !== false && (
                    <div className="review-verified">✓ Verified</div>
                  )}
                </div>
                <StarRating rating={review.rating} />
                <p className="review-text">"{review.text}"</p>
                {review.product && (
                  <div className="review-product">
                    <span>Purchased:</span> {review.product}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {!showAll && reviews.length > 3 && (
          <div className="testimonials-more-row">
            <button className="testimonials-more-btn" onClick={() => setShowAll(true)}>
              Read More Reviews ({reviews.length - 3} more) ↓
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Testimonials;
