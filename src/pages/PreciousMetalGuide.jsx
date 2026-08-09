import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Shield, Coins, Gem, Info, Award, HelpCircle, ArrowRight, Zap, CheckCircle2, AlertTriangle } from 'lucide-react';
import './PreciousMetalGuide.css';

const PreciousMetalGuide = () => {
  const [activeTab, setActiveTab] = useState('gold');

  return (
    <div className="precious-metal-guide-page">
      <Helmet>
        <title>Precious Metal Guide | Rupraj Jewellers</title>
        <meta name="description" content="Learn everything about buying gold & silver jewellery, understanding purity (karats), colors, hallmarking, and bullions investment." />
      </Helmet>

      {/* Hero Banner */}
      <section className="guide-hero">
        <div className="guide-hero-overlay"></div>
        <div className="guide-hero-content container">
          <span className="section-eyebrow">
            <span className="section-eyebrow-line"></span>
            Education &amp; Care
            <span className="section-eyebrow-line"></span>
          </span>
          <h1>Precious Metal Guide</h1>
          <p className="guide-hero-subtitle">
            An essential guide to understanding gold, silver, and smart bullion investments.
          </p>
        </div>
      </section>

      {/* Intro Section */}
      <section className="guide-intro container">
        <div className="intro-card premium-card">
          <div className="intro-icon-wrapper">
            <Gem className="intro-icon" size={32} />
          </div>
          <div className="intro-text">
            <h2>What is a Precious Metal?</h2>
            <p>
              Precious metal refers to rare, naturally occurring metallic chemical elements of high economic value. 
              These metals exhibit high luster, are ductile, and are highly resistant to corrosion. This explains 
              their widespread use in fine jewellery. Not only for adornment, these precious metals even make for 
              excellent gifting options and are considered to be safe, reliable investments worldwide. 
              The best-known and most popular precious metals are <strong>gold</strong> and <strong>silver</strong>.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Tabs Navigation */}
      <section className="guide-navigation container">
        <div className="guide-tabs">
          <button 
            className={`guide-tab-btn ${activeTab === 'gold' ? 'active' : ''}`}
            onClick={() => setActiveTab('gold')}
          >
            <span className="tab-icon-wrapper">🟡</span>
            <span className="tab-text-container">
              <span className="tab-title">Gold Jewellery</span>
              <span className="tab-desc">Purity, price, colors &amp; certification</span>
            </span>
          </button>

          <button 
            className={`guide-tab-btn ${activeTab === 'silver' ? 'active' : ''}`}
            onClick={() => setActiveTab('silver')}
          >
            <span className="tab-icon-wrapper">⚪</span>
            <span className="tab-text-container">
              <span className="tab-title">Silver &amp; Silverware</span>
              <span className="tab-desc">Sterling silver, quality checks</span>
            </span>
          </button>

          <button 
            className={`guide-tab-btn ${activeTab === 'bullions' ? 'active' : ''}`}
            onClick={() => setActiveTab('bullions')}
          >
            <span className="tab-icon-wrapper">🪙</span>
            <span className="tab-text-container">
              <span className="tab-title">Gold &amp; Silver Bullions</span>
              <span className="tab-desc">Biscuits, coins &amp; smart investments</span>
            </span>
          </button>
        </div>
      </section>

      {/* Tab Content Display */}
      <main className="guide-content-wrapper container">
        {/* GOLD TAB */}
        {activeTab === 'gold' && (
          <div className="tab-content animate-fade-in">
            <div className="section-intro">
              <div className="section-intro-text">
                <h2>Buying Gold Jewellery</h2>
                <p>
                  Someone rightly said that <em>“all that glitters is gold”</em>. Gold is the king of all precious metals 
                  and the most coveted for its use in fine jewellery. For us, buying gold jewellery is a mark of celebration, 
                  prosperity, and opulence. It involves a great deal of trust in the source of purchase. Here is what you 
                  need to remember when buying gold jewellery.
                </p>
              </div>
            </div>

            <div className="gold-guide-grid">
              {/* Purity card */}
              <div className="guide-card premium-card">
                <div className="card-header-icon gold-accent">
                  <Award size={24} />
                </div>
                <h3>Purity &amp; Karatage</h3>
                <p>
                  While 24 Karat gold is the purest, pure gold on its own is too soft and malleable to be crafted into durable jewellery. 
                  Therefore, it is mixed with other metal alloys to give it strength, structural integrity, and durability.
                </p>
                <div className="karat-scale-container">
                  <div className="karat-bar k18">
                    <span className="karat-label">18K (75.0% Gold)</span>
                    <span className="karat-usage">Best for Diamond Jewellery</span>
                  </div>
                  <div className="karat-bar k22">
                    <span className="karat-label">22K (91.6% Gold)</span>
                    <span className="karat-usage">Standard for Gold Jewellery</span>
                  </div>
                  <div className="karat-bar k24">
                    <span className="karat-label">24K (99.9% Gold)</span>
                    <span className="karat-usage">Purest (Bullions &amp; Coins)</span>
                  </div>
                </div>
                <div className="brand-note">
                  <span className="badge-info">Note</span> At Rupraj Jewellers, we use 18K for diamond jewellery and 22K to 23K for gold jewellery.
                </div>
              </div>

              {/* Price card */}
              <div className="guide-card premium-card">
                <div className="card-header-icon gold-accent">
                  <Coins size={24} />
                </div>
                <h3>Pricing Structure</h3>
                <p>
                  The price of gold jewellery is determined by several factors:
                </p>
                <ul className="guide-list">
                  <li><strong>Total Weight:</strong> The actual gold content weight in grams.</li>
                  <li><strong>Prevailing Live Value:</strong> The gold market rate which is monitored 24/7 and fluctuates daily.</li>
                  <li><strong>Purity (Karatage):</strong> Higher purity yields a higher base rate.</li>
                  <li><strong>Craftsmanship/Making Charges:</strong> The skill, labor, and complexity involved in making the piece.</li>
                </ul>
              </div>

              {/* Colour card */}
              <div className="guide-card premium-card">
                <div className="card-header-icon gold-accent">
                  <Gem size={24} />
                </div>
                <h3>Gold Colors &amp; Tones</h3>
                <p>
                  Apart from traditional yellow gold, gold can be mixed with different alloys to create distinct and beautiful colors:
                </p>
                <div className="color-swatches-grid">
                  <div className="swatch-item">
                    <div className="swatch yellow-gold"></div>
                    <div className="swatch-info">
                      <h4>Yellow Gold</h4>
                      <p>Natural gold mixed with copper and silver.</p>
                    </div>
                  </div>
                  <div className="swatch-item">
                    <div className="swatch white-gold"></div>
                    <div className="swatch-info">
                      <h4>White Gold</h4>
                      <p>Mixed with white metals like palladium or silver, finished with rhodium plating.</p>
                    </div>
                  </div>
                  <div className="swatch-item">
                    <div className="swatch rose-gold"></div>
                    <div className="swatch-info">
                      <h4>Rose Gold</h4>
                      <p>Including copper in the alloy mix results in a warm, pinkish rose gold.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Identification card */}
              <div className="guide-card premium-card">
                <div className="card-header-icon gold-accent">
                  <Shield size={24} />
                </div>
                <h3>Hallmark Identification</h3>
                <p>
                  In India and other countries, it is mandatory that every gold jewellery bears a stamp indicative of its caratage. 
                  The Government of India has identified BIS (Bureau of Indian Standards) as the sole agency.
                </p>
                <div className="cert-feature">
                  <CheckCircle2 className="cert-check-icon" size={20} />
                  <span>The BIS hallmarking system confirms with international standards.</span>
                </div>
                <div className="cert-feature">
                  <CheckCircle2 className="cert-check-icon" size={20} />
                  <span>All Rupraj Jewellers gold is hallmarked and certified by BIS.</span>
                </div>
                <p className="cert-warning">
                  Buying gold involves a significant investment. Ensure that you buy from only trusted, reputed jewellers with well-established credentials.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* SILVER TAB */}
        {activeTab === 'silver' && (
          <div className="tab-content animate-fade-in">
            <div className="section-intro">
              <div className="section-intro-text">
                <h2>Buying Silver Jewellery &amp; Silverware</h2>
                <p>
                  Silver jewellery is an elegant and accessible way to expand your collection. It is highly affordable, 
                  versatile, and timeless. Just like gold, silver in its purest form is too soft and malleable to make durable pieces. 
                  Understanding the alloys and checking for quality is key.
                </p>
              </div>
            </div>

            <div className="silver-guide-grid">
              {/* Sterling Silver */}
              <div className="guide-card premium-card">
                <div className="card-header-icon silver-accent">
                  <Award size={24} />
                </div>
                <h3>What is Sterling Silver?</h3>
                <p>
                  Good quality silver jewellery uses **Sterling Silver**, which is the closest to pure silver you will find in jewellery.
                </p>
                <div className="silver-composition-box">
                  <div className="composition-bar pure-silver">
                    <span>92.5% Pure Silver</span>
                  </div>
                  <div className="composition-bar copper-alloy">
                    <span>7.5% Copper Alloy (for strength)</span>
                  </div>
                </div>
                <p className="composition-desc">
                  Copper is the most effective alloy mix because it adds high durability and strength without affecting the beautiful luster of silver. 
                  Genuine sterling silver jewellery always bears the **925** stamp or the **BIS hallmark**.
                </p>
              </div>

              {/* Shopping Tips */}
              <div className="guide-card premium-card">
                <div className="card-header-icon silver-accent">
                  <Info size={24} />
                </div>
                <h3>Essential Buying Tips</h3>
                <ul className="guide-list">
                  <li><strong>Inspect Carefully:</strong> Check the piece closely for any visible blemishes, uneven surface patterns, or structural imperfections.</li>
                  <li><strong>Beware of Fakes:</strong> Avoid cheap "silver-tone" or "silver-plated" costume jewellery, which has a basic base metal core with a thin silver wash that wears off rapidly.</li>
                  <li><strong>Trust the Source:</strong> Always buy from branded, trusted jewellers who provide proper authentication.</li>
                </ul>
              </div>

              {/* Silverware */}
              <div className="guide-card premium-card silver-highlight-card">
                <div className="card-header-icon silver-accent">
                  <Shield size={24} />
                </div>
                <h3>Silverware &amp; Utensils</h3>
                <p>
                  Silverware (such as plates, bowls, and decorative items) utilizes silver purities ranging from **90% to 99%** depending on the specific item type and use.
                </p>
                <div className="warning-note">
                  <AlertTriangle className="warning-icon" size={20} />
                  <div>
                    <strong>Verification Check:</strong> Because making charges and silver weights differ, it is imperative that the jeweller you purchase from is reliable and authentic in declaring the exact weight and purity.
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* BULLIONS TAB */}
        {activeTab === 'bullions' && (
          <div className="tab-content animate-fade-in">
            <div className="section-intro">
              <div className="section-intro-text">
                <h2>Gold &amp; Silver Bullions</h2>
                <p>
                  Gold and silver bullions serve as a strong pillar in any savvy investor's portfolio. They offer a great hedge 
                  against inflation and stock market volatility, can be liquidated instantly anywhere in the world, and attract 
                  little to no making charges compared to crafted jewellery. Over the last few decades, bullion prices have 
                  consistently trended upwards, making them a safe and high-yielding return vehicle.
                </p>
              </div>
            </div>

            <div className="bullion-options-grid">
              {/* Swiss Gold Biscuits */}
              <div className="bullion-item-card premium-card">
                <div className="bullion-icon gold">
                  <span>🪙</span>
                </div>
                <div className="bullion-details">
                  <div className="bullion-header">
                    <h3>Swiss Gold Biscuits</h3>
                    <span className="bullion-badge gold-bg">Investment Grade</span>
                  </div>
                  <p>
                    These gold biscuits are minted bars of pure gold and represent a highly sound, secure investment. 
                    They carry absolutely zero making charges, ensuring you pay only for the metal's weight.
                  </p>
                </div>
              </div>

              {/* Gold Coins */}
              <div className="bullion-item-card premium-card">
                <div className="bullion-icon gold">
                  <span>🟡</span>
                </div>
                <div className="bullion-details">
                  <div className="bullion-header">
                    <h3>Gold Coins</h3>
                    <span className="bullion-badge gold-bg">Perfect Gifting</span>
                  </div>
                  <p>
                    Minted with high precision and often featuring religious symbols or beautiful motifs. They are popular 
                    for gifting during auspicious festivals, marriages, or purely for personal savings.
                  </p>
                </div>
              </div>

              {/* Vedhani */}
              <div className="bullion-item-card premium-card special-vedhani">
                <div className="bullion-icon special-gold">
                  <span>💍</span>
                </div>
                <div className="bullion-details">
                  <div className="bullion-header">
                    <h3>Vedhani Gold Rings</h3>
                    <span className="bullion-badge exclusive-bg">Rupraj Exclusive</span>
                  </div>
                  <p>
                    Vedhani is a unique 23.5K gold ring crafted with zero making charges. It acts as a wear-and-store 
                    investment, giving you the best of both worlds. Adorn it daily while hoarding gold. 
                    <strong> Vedhani is exclusively offered at Rupraj Jewellers.</strong>
                  </p>
                </div>
              </div>

              {/* Silver Chips */}
              <div className="bullion-item-card premium-card">
                <div className="bullion-icon silver">
                  <span>⬜</span>
                </div>
                <div className="bullion-details">
                  <div className="bullion-header">
                    <h3>Silver Chips</h3>
                    <span className="bullion-badge silver-bg">Bulk Savings</span>
                  </div>
                  <p>
                    Silver Chips are 99.9% pure bars of silver. They are highly popular for bulk purchasing, 
                    creating an excellent inflation-hedged foundation for beginner investors.
                  </p>
                </div>
              </div>

              {/* Silver Coins */}
              <div className="bullion-item-card premium-card">
                <div className="bullion-icon silver">
                  <span>⚪</span>
                </div>
                <div className="bullion-details">
                  <div className="bullion-header">
                    <h3>Silver Coins</h3>
                    <span className="bullion-badge silver-bg">Festive Gifting</span>
                  </div>
                  <p>
                    Featuring fine religious etchings and artistic designs. These coins are the most sought-after choice 
                    during major Indian festivals like Diwali and Dhanteras, or for corporate gifting.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Interactive CTA Section */}
      <section className="guide-cta container">
        <div className="cta-card">
          <div className="cta-content">
            <h2>Need Expert Assistance?</h2>
            <p>Our experienced sales executives and gemologists are available to guide you through your purchase.</p>
            <div className="cta-actions">
              <a href="https://wa.me/917980791710" className="whatsapp-btn-guide">
                💬 Chat with our Expert
              </a>
              <a href="/gold-rate" className="gold-rate-btn-guide">
                View Live Gold Rates <ArrowRight size={16} />
              </a>
            </div>
          </div>
          <div className="cta-badge-ornament">✦</div>
        </div>
      </section>
    </div>
  );
};

export default PreciousMetalGuide;
