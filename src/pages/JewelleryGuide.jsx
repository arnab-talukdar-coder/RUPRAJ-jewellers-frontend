import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Info, Sparkles, Heart, CheckCircle2, Star, ArrowRight, UserCheck } from 'lucide-react';
import './JewelleryGuide.css';

const JewelleryGuide = () => {
  const [activeCategory, setActiveCategory] = useState('rings');
  const [selectedVeins, setSelectedVeins] = useState(null);

  // Vein & skin tone matching data
  const toneResults = {
    cool: {
      title: 'Cool Skin Tone',
      veins: 'Blue or Purple',
      undertone: 'Pink, red, or rosy undertones',
      metals: 'White Gold, Platinum, and Sterling Silver',
      gemstones: 'Diamonds, Pearls, Sapphire (Blue), Ruby (Red), Amethyst (Purple), and Magenta stones.',
      colors: 'Cool hues complement your skin beautifully.',
      gradientClass: 'tone-cool-card'
    },
    warm: {
      title: 'Warm Skin Tone',
      veins: 'Green',
      undertone: 'Yellow, gold, or golden-apricot undertones',
      metals: 'Yellow Gold and Rose Gold',
      gemstones: 'Earthy tones, Citrine (Yellow), Emerald (Green), Fire Opal (Orange), Peach Moonstone, and Turquoise.',
      colors: 'Golden, rich, and warm hues look radiant on you.',
      gradientClass: 'tone-warm-card'
    },
    neutral: {
      title: 'Neutral Skin Tone',
      veins: 'Blue-Green or Mixed',
      undertone: 'Mixed pink, yellow, or olive undertones',
      metals: 'Yellow Gold, Platinum, and White Gold (Highly versatile!)',
      gemstones: 'White/Clear Stones, Jade (Green), Rose Quartz (Pink), Brown Quartz, and Soft Grey stones.',
      colors: 'You look great in almost everything! Try to avoid excessive bright yellow or dark blue.',
      gradientClass: 'tone-neutral-card'
    }
  };

  return (
    <div className="jewellery-guide-page">
      <Helmet>
        <title>Jewellery Style &amp; Buying Guide | Rupraj Jewellers</title>
        <meta name="description" content="Discover how to choose the right rings, earrings, bracelets, and pendants. Find the perfect metal match for your skin tone." />
      </Helmet>

      {/* Hero Banner */}
      <section className="jewellery-hero">
        <div className="jewellery-hero-overlay"></div>
        <div className="jewellery-hero-content container">
          <span className="section-eyebrow">
            <span className="section-eyebrow-line"></span>
            Know Your Style
            <span className="section-eyebrow-line"></span>
          </span>
          <h1>Know Your Jewellery</h1>
          <p className="jewellery-hero-subtitle">
            An expert guide on selecting rings, earrings, bracelets, and pendants, including choosing metals that complement your unique features.
          </p>
        </div>
      </section>

      {/* Intro Section */}
      <section className="jewellery-intro container">
        <div className="intro-card premium-card">
          <div className="intro-badge">
            <Sparkles size={18} />
            <span>Expert Curation</span>
          </div>
          <h2>Crafting Your Signature Look</h2>
          <p>
            Fine jewellery is more than an accessory—it is an extension of your personality, an heirloom, and a style statement. 
            Understanding the types of pieces and how they align with your lifestyle, facial features, and skin tone makes 
            purchasing jewellery an art. Follow our comprehensive guide to select pieces you will cherish forever.
          </p>
        </div>
      </section>

      {/* Category Tab Selection */}
      <section className="jewellery-navigation container">
        <div className="jewellery-tabs">
          <button 
            className={`jewellery-tab-btn ${activeCategory === 'rings' ? 'active' : ''}`}
            onClick={() => setActiveCategory('rings')}
          >
            <span className="tab-icon">💍</span>
            <span className="tab-label">Ring Guide</span>
          </button>
          <button 
            className={`jewellery-tab-btn ${activeCategory === 'earrings' ? 'active' : ''}`}
            onClick={() => setActiveCategory('earrings')}
          >
            <span className="tab-icon">✨</span>
            <span className="tab-label">Earring Guide</span>
          </button>
          <button 
            className={`jewellery-tab-btn ${activeCategory === 'bracelets' ? 'active' : ''}`}
            onClick={() => setActiveCategory('bracelets')}
          >
            <span className="tab-icon">🔗</span>
            <span className="tab-label">Bracelet Guide</span>
          </button>
          <button 
            className={`jewellery-tab-btn ${activeCategory === 'pendants' ? 'active' : ''}`}
            onClick={() => setActiveCategory('pendants')}
          >
            <span className="tab-icon">💎</span>
            <span className="tab-label">Pendant Guide</span>
          </button>
        </div>
      </section>

      {/* Tab Contents Panel */}
      <main className="jewellery-content-container container">
        
        {/* 1. RING GUIDE */}
        {activeCategory === 'rings' && (
          <div className="tab-view-content animate-fade-in">
            <div className="guide-heading-block">
              <h2>Ring Guide</h2>
              <p>
                Finger rings are the most commonly worn pieces of jewellery, holding deep significance beyond simple decoration. 
                Rings reflect commitment, commemoration, and personal styling. Choosing the right design requires balancing size, 
                comfort, and allocated budget.
              </p>
            </div>

            <div className="items-detail-grid">
              <div className="detail-card premium-card">
                <div className="detail-card-badge">Ceremonial</div>
                <h3>Engagement Rings</h3>
                <p>
                  A symbol of love and commitment presented during a marriage proposal. Often chosen by the couple together, 
                  allowing the bride to select her preferred gemstone, setting type (prong, bezel, halo), and comfortable band width.
                </p>
              </div>

              <div className="detail-card premium-card">
                <div className="detail-card-badge">Commitment</div>
                <h3>Wedding Rings</h3>
                <p>
                  Exchanged during the wedding ceremony. Worn daily on the left ring finger, they can be styled as plain classic metal bands 
                  or studded with diamonds. Inscriptions or dates are engraved inside for personal personalization.
                </p>
              </div>

              <div className="detail-card premium-card">
                <div className="detail-card-badge">Romantic</div>
                <h3>Eternity Rings</h3>
                <p>
                  Features a continuous line of identical diamonds or gemstones encasing the entire band. 
                  Representing everlasting love, half-eternity rings (gemstones on the top face only) are also popular as anniversary gifts.
                </p>
              </div>

              <div className="detail-card premium-card">
                <div className="detail-card-badge">Fashion</div>
                <h3>Cocktail Rings</h3>
                <p>
                  Large, dramatic statement rings set with vibrant, oversized precious or semi-precious gemstones. Designed to draw attention 
                  and act as conversation starters during parties, dinners, or festive occasions.
                </p>
              </div>

              <div className="detail-card premium-card special-highlight">
                <div className="detail-card-badge exclusive">Unique Contour</div>
                <h3>Wishbone Rings</h3>
                <p>
                  Named after its distinct chevron/V-shape resembling a chicken wishbone. The unique V-pointing design is visually 
                  flattering, elongating the hand. Multiple wishbone rings can be stacked together to create a nested crown effect.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* 2. EARRING GUIDE */}
        {activeCategory === 'earrings' && (
          <div className="tab-view-content animate-fade-in">
            <div className="guide-heading-block">
              <h2>Earring Guide</h2>
              <p>
                Earrings frame your face, brightening your expression instantly. From minimalist daily studs to dramatic shoulder-sweeping 
                danglers, selecting the appropriate earring type depends heavily on your facial features, hairstyles, and comfort.
              </p>
            </div>

            <div className="items-detail-grid">
              <div className="detail-card premium-card">
                <div className="detail-icon-box">💎</div>
                <h3>Stud Earrings</h3>
                <p>
                  Worn close to the ear lobe, secured behind by push-on friction clips or threaded screw backs. Studs are clean, 
                  comfortable, and act as the perfect setting for large, expensive diamonds or solitaires.
                </p>
              </div>

              <div className="detail-card premium-card">
                <div className="detail-icon-box">✨</div>
                <h3>Drop Earrings</h3>
                <p>
                  Earrings that fall slightly below the ear lobe. Drops usually hang from thin wire hooks or posts, dropping down 
                  with a decorative element or pearl. Highly versatile and popular across all age groups.
                </p>
              </div>

              <div className="detail-card premium-card">
                <div className="detail-icon-box">🌟</div>
                <h3>Charm Drops</h3>
                <p>
                  A trendy offshoot of drop earrings featuring dangling shapes, symbols (stars, hearts, keys), and color accents 
                  hanging from delicate hooks or short gold chains. Great for playful, casual looks.
                </p>
              </div>

              <div className="detail-card premium-card">
                <div className="detail-icon-box">💫</div>
                <h3>Danglers</h3>
                <p>
                  Dramatic earrings that hang and swing freely below the lobe, extending from 1cm to shoulder-brushing lengths. 
                  Dangling diamonds catch the light with every move, making them ideal statements for formal evenings.
                </p>
              </div>

              <div className="detail-card premium-card">
                <div className="detail-icon-box">⭕</div>
                <h3>Hoop Earrings</h3>
                <p>
                  Circular or semi-circular rings running through the ear piercing. Ranging from small gold hoops to oversized thin hoops, 
                  they are locked via saddle or latch backings. Classic hoops complement both structured and boho styling.
                </p>
              </div>

              <div className="detail-card premium-card">
                <div className="detail-icon-box">🤗</div>
                <h3>Huggies</h3>
                <p>
                  Miniature hoop earrings that fit snugly, encircling or "hugging" the lobe closely. Huggies open on a hinge 
                  and click shut, making them incredibly comfortable, secure, and popular for active lifestyles.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* 3. BRACELET GUIDE (includes interactive skin tone widget) */}
        {activeCategory === 'bracelets' && (
          <div className="tab-view-content animate-fade-in">
            <div className="guide-heading-block">
              <h2>Bracelet &amp; Bangle Guide</h2>
              <p>
                Bracelets and bangles are the easiest pieces of jewellery to wear. Because they require no piercings and offer forgiving sizing, 
                they represent an easy way to express your style. Discover your optimal sizing, skin tone matching, and bracelet types below.
              </p>
            </div>

            {/* Sizing Information card */}
            <div className="bracelet-sizing-info premium-card">
              <div className="sizing-icon">📏</div>
              <div className="sizing-details">
                <h3>Wrist Sizing &amp; Fitting</h3>
                <p>
                  When selecting a wrist accessory, proper fitting ensures it drapes elegantly without slipping off. 
                  The standard bracelet length for women is <strong>7 inches</strong>, while standard bangles measure 
                  <strong> 7 inches</strong> with a <strong>2.5-inch inner diameter</strong>. 
                </p>
                <ul>
                  <li><strong>Slender Wrists:</strong> Highlight with chunky statement cuffs, stacked thin chains, or dense charm clusters.</li>
                  <li><strong>Wider Wrists:</strong> Wired styles, flexible links, and delicate single bands create a slenderizing visual layout.</li>
                </ul>
              </div>
            </div>

            {/* INTERACTIVE SKIN TONE CALCULATOR */}
            <div className="skin-tone-widget premium-card">
              <div className="widget-header">
                <UserCheck className="widget-icon" size={24} />
                <div>
                  <h3>Interactive Skin Tone &amp; Metal Matcher</h3>
                  <p>Discover which gold shade and gemstone colors complement your natural skin undertones.</p>
                </div>
              </div>

              <div className="vein-selection-box">
                <span className="selection-label">Select the color of the veins on your wrist:</span>
                <div className="vein-buttons">
                  <button 
                    className={`vein-btn blue-veins ${selectedVeins === 'cool' ? 'active' : ''}`}
                    onClick={() => setSelectedVeins('cool')}
                  >
                    <span className="vein-swatch blue"></span>
                    Blue or Purple
                  </button>
                  
                  <button 
                    className={`vein-btn green-veins ${selectedVeins === 'warm' ? 'active' : ''}`}
                    onClick={() => setSelectedVeins('warm')}
                  >
                    <span className="vein-swatch green"></span>
                    Green
                  </button>

                  <button 
                    className={`vein-btn mixed-veins ${selectedVeins === 'neutral' ? 'active' : ''}`}
                    onClick={() => setSelectedVeins('neutral')}
                  >
                    <span className="vein-swatch mixed"></span>
                    Blue-Green / Mixed
                  </button>
                </div>
              </div>

              {/* Dynamic matching results display */}
              {selectedVeins ? (
                <div className={`tone-result-card ${toneResults[selectedVeins].gradientClass} animate-fade-in`}>
                  <div className="tone-result-header">
                    <h4>✦ You have a {toneResults[selectedVeins].title}</h4>
                    <span className="tone-details-badge">Veins: {toneResults[selectedVeins].veins}</span>
                  </div>
                  <div className="tone-result-details">
                    <p><strong>Undertones:</strong> {toneResults[selectedVeins].undertone}</p>
                    <p><strong>Best Metals:</strong> {toneResults[selectedVeins].metals}</p>
                    <p><strong>Best Gemstones:</strong> {toneResults[selectedVeins].gemstones}</p>
                    <p><strong>Styling Tip:</strong> {toneResults[selectedVeins].colors}</p>
                  </div>
                </div>
              ) : (
                <div className="tone-result-placeholder">
                  <Info size={16} />
                  <span>Choose your vein color above to view your personalized metal and gemstone recommendations.</span>
                </div>
              )}
            </div>

            {/* Bracelet categories grid */}
            <div className="bracelet-types-title text-center">
              <h3>Bracelet Styles</h3>
            </div>
            
            <div className="items-detail-grid">
              <div className="detail-card premium-card">
                <div className="detail-icon-box">🎾</div>
                <h3>Tennis Bracelets</h3>
                <p>
                  A thin, flexible line of diamonds set symmetrically in a repeating chain. Named after tennis icon Chris Evert's 
                  on-court incident in 1987, it remains the ultimate symbol of sporty elegance.
                </p>
              </div>

              <div className="detail-card premium-card">
                <div className="detail-icon-box">🍀</div>
                <h3>Charm Bracelets</h3>
                <p>
                  A link bracelet adorned with personal charms, pendants, or lockets representing life milestones. 
                  Modern Italian charm bracelets display individual panels soldered flat on top of the link.
                </p>
              </div>

              <div className="detail-card premium-card">
                <div className="detail-icon-box">⭕</div>
                <h3>Bangle Bracelets</h3>
                <p>
                  Rigid, solid bands representing structured elegance. They can be slipped over the hand or feature a clasp. 
                  Crafted smooth, textured, or set with diamonds. They look excellent when stacked.
                </p>
              </div>

              <div className="detail-card premium-card">
                <div className="detail-icon-box">🔗</div>
                <h3>Link Bracelets</h3>
                <p>
                  Created by joining together repeating metal links or elaborate findings. They can incorporate gemstones 
                  between connections, adjusting comfortably to follow the contours of your wrist.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* 4. PENDANT GUIDE */}
        {activeCategory === 'pendants' && (
          <div className="tab-view-content animate-fade-in">
            <div className="guide-heading-block">
              <h2>Pendant Guide</h2>
              <p>
                A pendant is a decorative ornament that hangs from a chain, different from a necklace which refers to a decorated chain. 
                Pendants act as visual focal points, accentuating collarbones and accessorizing necklines.
              </p>
            </div>

            <div className="items-detail-grid">
              <div className="detail-card premium-card">
                <div className="detail-icon-box">💎</div>
                <h3>Diamond Solitaire Pendants</h3>
                <p>
                  A classic wardrobe staple. Showcases a single magnificent diamond—often round brilliant, oval, or pear-shaped—hanging 
                  prominently from a delicate chain, letting the gemstone's fire shine.
                </p>
              </div>

              <div className="detail-card premium-card">
                <div className="detail-icon-box">🔺</div>
                <h3>Three-Stone Pendants</h3>
                <p>
                  Features three brilliant diamonds arranged vertically or in a pyramid configuration (two base diamonds supporting a top stone). 
                  Symbolizes a couple's past, present, and future.
                </p>
              </div>

              <div className="detail-card premium-card">
                <div className="detail-icon-box">❤️</div>
                <h3>Heart Pendants</h3>
                <p>
                  An iconic romantic pendant design. The heart contours can be filled with cluster diamonds, feature a single floating 
                  solitaire inside, or be crafted from solid, polished gold.
                </p>
              </div>

              <div className="detail-card premium-card">
                <div className="detail-icon-box">✝️</div>
                <h3>Cross Pendants</h3>
                <p>
                  A timeless traditional design displaying religious symbolism. Commonly set with rows of matching round brilliant 
                  cut diamonds in shared prong settings on a gold or platinum cross frame.
                </p>
              </div>

              <div className="detail-card premium-card">
                <div className="detail-icon-box">🅰️</div>
                <h3>Letter &amp; Initial Pendants</h3>
                <p>
                  Personalized alphabet initials or numbers studded with micro-diamonds. A great customized option that is highly popular 
                  for daily self-wear or as customized gifting options for loved ones.
                </p>
              </div>

              <div className="detail-card premium-card special-highlight">
                <div className="detail-card-badge exclusive">Macho &amp; Bold</div>
                <h3>Men's Pendants</h3>
                <p>
                  Features bold, chunkier contemporary designs reflecting strength, wealth, and presence. Includes heavy gold shields, 
                  diamond-studded dog tags, and abstract links. Perfect for elevating classic styles.
                </p>
              </div>
            </div>
          </div>
        )}

      </main>

      {/* Interactive CTA Section */}
      <section className="jewellery-cta container">
        <div className="cta-card">
          <div className="cta-content">
            <h2>Looking for Style Advice?</h2>
            <p>Our virtual styling team is ready to recommend custom combinations suited for your face cut and occasion.</p>
            <div className="cta-actions">
              <a href="https://wa.me/911800000000" className="whatsapp-btn-guide">
                💬 Chat with a Virtual Stylist
              </a>
              <a href="/category/All" className="gold-rate-btn-guide">
                Browse Entire Catalog <ArrowRight size={16} />
              </a>
            </div>
          </div>
          <div className="cta-badge-ornament">✦</div>
        </div>
      </section>
    </div>
  );
};

export default JewelleryGuide;
