import React from 'react';
import { useNavigate } from 'react-router-dom';
import './VisitStore.css';

const VisitStore = () => {
  const navigate = useNavigate();
  return (
    <section className="visit-store-section">
      {/* Background image via Unsplash CDN */}
      <img
        src="/assets/store.png"
        alt="Rupraj Jewellers Store"
        className="visit-store-bg"
        loading="lazy"
      />
      <div className="visit-store-overlay" />
      <div className="visit-store-content container">
        <div className="visit-store-badge">📍 Our Store</div>
        <h2 className="visit-store-headline">Experience Jewellery In Person</h2>
        <p className="visit-store-sub">
          Visit our exclusive showroom in Barasat, West Bengal. Touch, feel, and try our exquisite collections — with personalised styling assistance.
        </p>
        <div className="visit-store-stats">
          <div className="vs-stat">
            <div className="vs-stat-num">1</div>
            <div className="vs-stat-lbl">Exclusive Showroom</div>
          </div>
          <div className="vs-stat-divider" />
          <div className="vs-stat">
            <div className="vs-stat-num">Barasat</div>
            <div className="vs-stat-lbl">Chapadally</div>
          </div>
        </div>
        <div className="visit-store-actions">
          <button className="vs-btn-primary" onClick={() => navigate('/category/All')}>
            Shop Online Instead
          </button>
          <a href="tel:+917980791710" className="vs-btn-outline">
            📞 Call Us
          </a>
        </div>
      </div>
    </section>
  );
};

export default VisitStore;
