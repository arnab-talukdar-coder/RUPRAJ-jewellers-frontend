import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import './HeroCarousel.css';

const slides = [
  {
    id: 1,
    tag: 'New Collection',
    headline: 'Radiance In Every Detail',
    sub: 'Handcrafted gold & diamond jewellery for the moments that matter most.',
    cta: 'Shop Now',
    ctaLink: '/category/All',
    badge: '40% OFF',
    badgeSub: 'on select designs',
    bg: 'linear-gradient(135deg, #1a0000 0%, #3d0000 40%, #6b0000 100%)',
    accentColor: '#e4be5e',
    pattern: 'rings',
  },
  {
    id: 2,
    tag: 'Wedding Season',
    headline: 'Gifts That Say Forever',
    sub: 'Celebrate love with our exclusive bridal & gifting collections.',
    cta: 'Explore Bridal',
    ctaLink: '/category/All',
    badge: 'New Arrivals',
    badgeSub: 'bridal collection 2025',
    bg: 'linear-gradient(135deg, #200008 0%, #4a0012 40%, #7a0020 100%)',
    accentColor: '#d4a017',
    pattern: 'necklace',
  },
  {
    id: 3,
    tag: 'Everyday Elegance',
    headline: 'Light. Wear. Repeat.',
    sub: 'Lightweight daily-wear gold jewellery crafted for the modern woman.',
    cta: 'Shop Lightweight',
    ctaLink: '/category/All',
    badge: 'Under ₹15,000',
    badgeSub: 'everyday essentials',
    bg: 'linear-gradient(135deg, #1c0505 0%, #3b1010 40%, #5e1a1a 100%)',
    accentColor: '#e4be5e',
    pattern: 'earrings',
  },
];

const PATTERN_SVGS = {
  rings: (
    <svg viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg" className="slide-decor-svg">
      <circle cx="200" cy="200" r="130" stroke="rgba(255,255,255,0.07)" strokeWidth="40" />
      <circle cx="200" cy="200" r="80" stroke="rgba(255,255,255,0.05)" strokeWidth="20" />
      <circle cx="120" cy="80" r="50" stroke="rgba(255,255,255,0.05)" strokeWidth="15" />
      <circle cx="320" cy="320" r="60" stroke="rgba(255,255,255,0.04)" strokeWidth="20" />
    </svg>
  ),
  necklace: (
    <svg viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg" className="slide-decor-svg">
      <path d="M50,50 Q200,350 350,50" stroke="rgba(255,255,255,0.07)" strokeWidth="3" fill="none" />
      <path d="M80,80 Q200,320 320,80" stroke="rgba(255,255,255,0.05)" strokeWidth="2" fill="none" />
      <circle cx="200" cy="350" r="20" stroke="rgba(255,255,255,0.08)" strokeWidth="4" fill="none" />
      <diamond points="200,330 215,350 200,370 185,350" fill="rgba(255,255,255,0.06)" />
    </svg>
  ),
  earrings: (
    <svg viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg" className="slide-decor-svg">
      <ellipse cx="130" cy="150" rx="40" ry="60" stroke="rgba(255,255,255,0.07)" strokeWidth="8" />
      <ellipse cx="270" cy="150" rx="40" ry="60" stroke="rgba(255,255,255,0.07)" strokeWidth="8" />
      <circle cx="130" cy="220" r="18" stroke="rgba(255,255,255,0.06)" strokeWidth="5" />
      <circle cx="270" cy="220" r="18" stroke="rgba(255,255,255,0.06)" strokeWidth="5" />
    </svg>
  ),
};

const TRUST_BADGES = [
  { icon: '🏅', label: 'BIS Hallmarked' },
  { icon: '💎', label: 'IGI Certified' },
  { icon: '🚚', label: 'Free Delivery' },
  { icon: '↩️', label: '30-Day Returns' },
];

const HeroCarousel = () => {
  const navigate = useNavigate();
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);

  const goTo = useCallback((idx) => {
    if (animating) return;
    setAnimating(true);
    setCurrent(idx);
    setTimeout(() => setAnimating(false), 600);
  }, [animating]);

  const next = useCallback(() => goTo((current + 1) % slides.length), [current, goTo]);
  const prev = useCallback(() => goTo((current - 1 + slides.length) % slides.length), [current, goTo]);

  // Auto-advance every 5 seconds
  useEffect(() => {
    const t = setInterval(next, 5000);
    return () => clearInterval(t);
  }, [next]);

  const slide = slides[current];

  return (
    <section className="hero-carousel">
      {/* Slides */}
      <div className="carousel-track" style={{ background: slide.bg }}>
        {/* Decorative SVG pattern */}
        <div className="slide-decor">{PATTERN_SVGS[slide.pattern]}</div>

        {/* Floating gold orbs */}
        <div className="hero-orb hero-orb-1" style={{ background: slide.accentColor }} />
        <div className="hero-orb hero-orb-2" style={{ background: slide.accentColor }} />

        <div className="carousel-inner container">
          {/* Left: Text content */}
          <div className={`slide-content ${animating ? 'slide-enter' : 'slide-visible'}`}>
            <div className="slide-tag">
              <span className="slide-tag-dot" style={{ background: slide.accentColor }} />
              {slide.tag}
            </div>
            <h1 className="slide-headline">{slide.headline}</h1>
            <p className="slide-sub">{slide.sub}</p>

            <div className="slide-cta-row">
              <button
                className="slide-cta-primary"
                style={{ background: slide.accentColor }}
                onClick={() => navigate(slide.ctaLink)}
              >
                {slide.cta} →
              </button>
              <button className="slide-cta-outline" onClick={() => navigate('/category/All')}>
                View All
              </button>
            </div>

            {/* Trust badges */}
            <div className="slide-trust-row">
              {TRUST_BADGES.map((b, i) => (
                <div key={i} className="trust-badge">
                  <span>{b.icon}</span>
                  <span>{b.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Promo badge card */}
          <div className={`slide-visual ${animating ? 'slide-enter' : 'slide-visible'}`}>
            <div className="promo-card" style={{ borderColor: slide.accentColor }}>
              <div className="promo-card-inner">
                <div className="promo-sparkle" style={{ color: slide.accentColor }}>✦</div>
                <div className="promo-badge-label" style={{ color: slide.accentColor }}>
                  {slide.badge}
                </div>
                <div className="promo-badge-sub">{slide.badgeSub}</div>
                <div className="promo-card-divider" style={{ background: slide.accentColor }} />
                <div className="promo-card-logo">
                  <img src="/assets/logo.png" alt="Rupraj Jewellers" />
                  <span>Rupraj Jewellers</span>
                </div>
                <button
                  className="promo-card-cta"
                  style={{ background: slide.accentColor }}
                  onClick={() => navigate(slide.ctaLink)}
                >
                  Explore →
                </button>
              </div>
              {/* Corner ornaments */}
              <div className="promo-corner promo-corner-tl" style={{ borderColor: slide.accentColor }} />
              <div className="promo-corner promo-corner-br" style={{ borderColor: slide.accentColor }} />
            </div>

            {/* Floating jewellery stat cards */}
            <div className="stat-float stat-float-1">
              <span className="stat-num" style={{ color: slide.accentColor }}>2K+</span>
              <span className="stat-lbl">Happy Buyers</span>
            </div>
            <div className="stat-float stat-float-2">
              <span className="stat-num" style={{ color: slide.accentColor }}>1</span>
              <span className="stat-lbl">Store</span>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Arrows */}
      <button className="carousel-arrow carousel-arrow-prev" onClick={prev} aria-label="Previous slide">
        ‹
      </button>
      <button className="carousel-arrow carousel-arrow-next" onClick={next} aria-label="Next slide">
        ›
      </button>

      {/* Dots */}
      <div className="carousel-dots">
        {slides.map((s, i) => (
          <button
            key={i}
            className={`carousel-dot ${i === current ? 'active' : ''}`}
            onClick={() => goTo(i)}
            aria-label={`Go to slide ${i + 1}`}
            style={i === current ? { background: slide.accentColor, width: '28px' } : {}}
          />
        ))}
      </div>
    </section>
  );
};

export default HeroCarousel;
