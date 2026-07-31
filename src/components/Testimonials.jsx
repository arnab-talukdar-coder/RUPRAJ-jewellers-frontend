import React, { useState } from 'react';
import { Star } from 'lucide-react';
import './Testimonials.css';

const REVIEWS = [
  {
    name: 'Priya Sharma',
    city: 'Delhi',
    rating: 5,
    text: 'Absolutely stunning ring! The craftsmanship is exceptional and it arrived beautifully packaged. My husband loved the surprise. Will definitely shop again!',
    product: 'Diamond Solitaire Ring',
    avatar: 'P',
  },
  {
    name: 'Meera Pillai',
    city: 'Bengaluru',
    rating: 5,
    text: 'The gold chain I ordered is exactly as shown — perfect weight and shine. The BIS hallmark gives me full confidence in the quality. Highly recommend!',
    product: '22K Gold Chain',
    avatar: 'M',
  },
  {
    name: 'Anita Desai',
    city: 'Mumbai',
    rating: 5,
    text: 'Ordered for my daughter\'s wedding. The bangles were flawless and delivery was on time. The free gift wrap was a beautiful touch. 5 stars!',
    product: 'Gold Bangles Set',
    avatar: 'A',
  },
  {
    name: 'Rekha Iyer',
    city: 'Chennai',
    rating: 5,
    text: 'I was nervous buying jewellery online but Rupraj Jewellers made it so easy. The return policy gave me confidence and the earrings are gorgeous!',
    product: 'Diamond Drop Earrings',
    avatar: 'R',
  },
  {
    name: 'Sunita Gupta',
    city: 'Hyderabad',
    rating: 5,
    text: 'The exchange process was seamless. I upgraded my old gold to this beautiful new pendant and paid just the difference. Amazing service!',
    product: 'Gold Pendant',
    avatar: 'S',
  },
  {
    name: 'Kavitha Nair',
    city: 'Kochi',
    rating: 5,
    text: 'Bought a matching set for my anniversary — necklace and earrings. The quality is top-notch and my wife was thrilled. Excellent packaging too!',
    product: 'Gold Necklace Set',
    avatar: 'K',
  },
];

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
  const [showAll, setShowAll] = useState(false);
  const displayed = showAll ? REVIEWS : REVIEWS.slice(0, 3);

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
            <div className="rating-big">4.9</div>
            <div>
              <StarRating rating={5} />
              <div className="rating-count">Based on 500+ reviews</div>
            </div>
          </div>
        </div>

        <div className="testimonials-grid">
          {displayed.map((review, i) => (
            <div key={i} className="review-card">
              <div className="review-top">
                <div className="review-avatar" data-letter={review.avatar}>
                  {review.avatar}
                </div>
                <div>
                  <div className="review-name">{review.name}</div>
                  <div className="review-city">📍 {review.city}</div>
                </div>
                <div className="review-verified">✓ Verified</div>
              </div>
              <StarRating rating={review.rating} />
              <p className="review-text">"{review.text}"</p>
              <div className="review-product">
                <span>Purchased:</span> {review.product}
              </div>
            </div>
          ))}
        </div>

        {!showAll && (
          <div className="testimonials-more-row">
            <button className="testimonials-more-btn" onClick={() => setShowAll(true)}>
              Read More Reviews ↓
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Testimonials;
