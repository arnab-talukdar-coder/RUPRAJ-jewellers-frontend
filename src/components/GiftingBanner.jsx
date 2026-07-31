import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Gift, Gem, Sparkles, Link as LinkIcon } from 'lucide-react';
import './GiftingBanner.css';

const GiftingBanner = () => {
  const navigate = useNavigate();
  return (
    <section className="gifting-section">
      <div className="gifting-inner container">
        {/* Left: Text */}
        <div className="gifting-text">
          <div className="gifting-eyebrow">✦ Gifting Special</div>
          <h2 className="gifting-headline">
            Gifts That Say <span className="gifting-accent">Forever</span>
          </h2>
          <p className="gifting-sub">
            Make every moment unforgettable. Our curated gifting collections — from delicate chains to statement rings — are wrapped with love and delivered with care.
          </p>
          <ul className="gifting-features">
            <li>💝 Free gift wrapping on all orders</li>
            <li>📦 Same-day dispatch on select items</li>
            <li>📝 Personalised message card included</li>
          </ul>
          <button className="gifting-cta" onClick={() => navigate('/category/All')}>
            Shop Gifting Collection →
          </button>
        </div>

        {/* Right: Decorative cards */}
        <div className="gifting-visual">
          <div className="gift-card gift-card-main">
            <div className="gift-card-icon"><Gift size={48} color="#e4be5e" /></div>
            <div className="gift-card-label">Perfect Gift</div>
            <div className="gift-card-sub">For every occasion</div>
          </div>
          <div className="gift-card gift-card-float-1">
            <div className="realistic-icon"><Gem size={32} color="#e4be5e" strokeWidth={1.5} /></div>
            <span>Rings</span>
          </div>
          <div className="gift-card gift-card-float-2">
            <div className="realistic-icon"><LinkIcon size={32} color="#e4be5e" strokeWidth={1.5} /></div>
            <span>Chains</span>
          </div>
          <div className="gift-card gift-card-float-3">
            <div className="realistic-icon"><Sparkles size={32} color="#e4be5e" strokeWidth={1.5} /></div>
            <span>Earrings</span>
          </div>
          <div className="gifting-ornament">✦</div>
        </div>
      </div>
    </section>
  );
};

export default GiftingBanner;
