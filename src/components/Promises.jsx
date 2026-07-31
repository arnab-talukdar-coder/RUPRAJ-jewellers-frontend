import React from 'react';
import { ShieldCheck, Truck, RotateCcw, Award, Gem, Users } from 'lucide-react';
import './Promises.css';

const TICKER_ITEMS = [
  '🏅 BIS Hallmarked Gold',
  '💎 IGI Certified Diamonds',
  '🚚 Free Insured Shipping',
  '↩️ 30-Day Returns',
  '🔄 Lifetime Exchange',
  '🛡️ 1 Year Warranty',
  '📞 24x7 Customer Support',
];

const promises = [
  { icon: <Gem size={28} />, title: 'IGI Certified Diamonds', desc: 'Every diamond is IGI certified for purity and cut excellence.', color: '#2d2d2d' },
  { icon: <RotateCcw size={28} />, title: 'Lifetime Exchange', desc: 'Hassle-free exchange at our exclusive Barasat showroom.', color: '#c20000' },
  { icon: <RotateCcw size={28} />, title: '30 Days Return*', desc: 'Full refund within 30 days. No questions asked policy.', color: '#d4a017' },
  { icon: <Award size={28} />, title: 'BIS Hallmarked', desc: 'Purity guaranteed with 100% BIS Hallmarked gold jewellery.', color: '#b8860b' },
  { icon: <Truck size={28} />, title: 'Free Insured Shipping', desc: 'Insured door-step delivery on all orders.', color: '#c20000' },
  { icon: <ShieldCheck size={28} />, title: '1 Year Warranty', desc: 'Comprehensive warranty on manufacturing defects.', color: '#2d2d2d' },
];

const Promises = () => {
  return (
    <>
      {/* ── Scrolling Ticker Bar ── */}
      <div className="promises-ticker">
        <div className="ticker-track">
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
            <span key={i} className="ticker-item">
              {item}
              <span className="ticker-sep">·</span>
            </span>
          ))}
        </div>
      </div>

      {/* ── Promise Cards ── */}
      <section className="promises-section container">
        <div className="promises-header center">
          <div className="cat-header-eyebrow">
            <span className="eyebrow-line" />
            <span>Our Commitment</span>
            <span className="eyebrow-line" />
          </div>
          <h2 className="promises-title">The Rupraj Promise</h2>
          <p className="promises-subtitle">Experience the gold standard of trust and quality</p>
        </div>

        <div className="promises-grid">
          {promises.map((promise, index) => (
            <div key={index} className="promise-card">
              <div className="promise-icon-wrapper" style={{ '--accent': promise.color }}>
                {promise.icon}
              </div>
              <h3 className="promise-name">{promise.title}</h3>
              <p className="promise-desc">{promise.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export default Promises;
