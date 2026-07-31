import React from "react";
import "./ShopByBudget.css";

const Sparkle = ({ className }) => (
  <div className={`budget-sparkle ${className}`}>
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" />
    </svg>
  </div>
);

const ShopByBudget = () => {
  return (
    <section className="shop-by-budget-section">
      {/* SVG ClipPaths for unique luxury organic shapes */}
      <svg width="0" height="0" style={{ position: 'absolute' }}>
        <defs>
          <clipPath id="luxe-shape-1" clipPathUnits="objectBoundingBox">
            <path d="M0.5,0 C0.8,0 1,0.2 1,0.5 C1,0.8 0.8,1 0.5,1 C0.2,1 0,0.8 0,0.5 C0,0.2 0.2,0 0.5,0 Z" />
          </clipPath>
          <clipPath id="luxe-shape-2" clipPathUnits="objectBoundingBox">
            <path d="M0.5,0 C0.9,0.1 1,0.4 0.9,0.7 C0.8,0.9 0.5,1 0.3,0.9 C0.1,0.8 0,0.5 0.1,0.2 C0.2,0 0.4,-0.1 0.5,0 Z" />
          </clipPath>
          <clipPath id="luxe-shape-3" clipPathUnits="objectBoundingBox">
            <path d="M0.5,0.05 C0.8,0 1,0.2 0.95,0.5 C0.9,0.8 0.7,1 0.4,0.95 C0.1,0.9 0,0.7 0.05,0.4 C0.1,0.1 0.3,0.05 0.5,0.05 Z" />
          </clipPath>
        </defs>
      </svg>

      <div className="budget-bg-glow"></div>

      <div className="budget-container container">
        <div className="budget-content-grid">

          {/* --- LEFT: Header & Navigation --- */}
          <div className="budget-text-content">
            <div className="cat-header-eyebrow">
              <span className="eyebrow-line" />
              <span>Curated For You</span>
            </div>
            <h2 className="budget-main-title">
              Shop By <br />
              <span className="text-primary-italic">Budget</span>
            </h2>
            <p className="budget-description">
              Luxury that fits your lifestyle. Explore our handpicked collections categorized by value, without compromising on craftsmanship.
            </p>
            <div className="budget-nav-hints">
              <a href="/category/All?maxPrice=15000">
                <div className="hint-item"><span className="hint-dot"></span> Under 15K</div></a>
              <a href="/category/All?maxPrice=30000">
                <div className="hint-item"><span className="hint-dot"></span> Under 30K</div></a>
              <a href="/category/All?maxPrice=60000">
                <div className="hint-item"><span className="hint-dot"></span> Under 60K</div></a>
            </div>
          </div>

          {/* --- RIGHT: Visual Cards Cluster --- */}
          <div className="budget-visual-cluster">

            {/* Card 1: 15K */}
            <a href="/category/All?maxPrice=15000" className="budget-card card-small">
              <div className="card-shape shape-luxe-1">
                <img src="/assets/budget-15k-v2.png" alt="Under 15K" />
                <div className="card-info-glass">
                  <span className="info-label">Under</span>
                  <span className="info-value">₹15,000</span>
                </div>
              </div>
              <Sparkle className="card-sparkle-1" />
            </a>

            {/* Card 2: 30K */}
            <a href="/category/All?maxPrice=30000" className="budget-card card-medium">
              <div className="card-shape shape-luxe-2">
                <img src="/assets/budget-30k-v2.png" alt="Under 30K" />
                <div className="card-info-glass">
                  <span className="info-label">Under</span>
                  <span className="info-value">₹30,000</span>
                </div>
              </div>
              <Sparkle className="card-sparkle-2" />
            </a>

            {/* Card 3: 60K */}
            <a href="/category/All?maxPrice=60000" className="budget-card card-large">
              <div className="card-shape shape-luxe-3">
                <img src="/assets/budget-60k-v2.png" alt="Under 60K" />
                <div className="card-info-glass">
                  <span className="info-label">Under</span>
                  <span className="info-value">₹60,000</span>
                </div>
              </div>
              <Sparkle className="card-sparkle-3" />
            </a>

          </div>

        </div>
      </div>
    </section>
  );
};

export default ShopByBudget;
