import React from 'react';
import { useNavigate } from 'react-router-dom';
import './CollectionShowcase.css';

const CollectionShowcase = () => {
  const navigate = useNavigate();

  return (
    <section className="col-showcase-section">
      <div className="container">
        
        <div className="col-showcase-header">
          <div className="cat-header-eyebrow">
            <span className="eyebrow-line" />
            <span>Exclusive</span>
            <span className="eyebrow-line" />
          </div>
          <h2 className="col-showcase-title">Editorial Collections</h2>
        </div>

        <div className="col-showcase-grid">
          {/* Panel 1 */}
          <div className="col-panel col-panel-dark">
            <div className="col-panel-bg">
              {/* Using Unsplash for premium editorial look */}
              <img src="https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800&q=80" alt="Aspire Collection" loading="lazy" />
              <div className="col-panel-overlay"></div>
            </div>
            <div className="col-panel-content">
              <span className="col-panel-tag">New Arrival</span>
              <h3 className="col-panel-name">The <span className="italic">Aspire</span> Collection</h3>
              <p className="col-panel-desc">
                Bold, modern, and unapologetically brilliant. Discover pieces designed for the trailblazers.
              </p>
              <button className="col-panel-cta" onClick={() => navigate('/category/All')}>
                Explore Aspire →
              </button>
            </div>
          </div>

          {/* Panel 2 */}
          <div className="col-panel col-panel-light">
            <div className="col-panel-bg">
              <img src="https://images.unsplash.com/photo-1599643477877-530eb83abc8e?w=800&q=80" alt="Heritage Collection" loading="lazy" />
              <div className="col-panel-overlay"></div>
            </div>
            <div className="col-panel-content">
              <span className="col-panel-tag" style={{ color: '#c20000', borderColor: '#c20000' }}>Signature</span>
              <h3 className="col-panel-name">The <span className="italic">Heritage</span> Collection</h3>
              <p className="col-panel-desc">
                Timeless temple jewellery motifs reimagined in 22K gold for the modern bride.
              </p>
              <button className="col-panel-cta" style={{ background: '#c20000', color: 'white' }} onClick={() => navigate('/category/All')}>
                Explore Heritage →
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default CollectionShowcase;
