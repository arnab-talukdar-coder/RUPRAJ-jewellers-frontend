import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Award, Zap, HelpCircle, ChevronRight, Eye, RefreshCw, ZoomIn, Info } from 'lucide-react';
import './DiamondGuide.css';

const DiamondGuide = () => {
  // Tabs for the 4 C's
  const [activeC, setActiveC] = useState('cut');
  
  // Interactive Anatomy state
  const [hoveredAnatomy, setHoveredAnatomy] = useState(null);

  // Interactive Carat state
  const [selectedCarat, setSelectedCarat] = useState('1.00');

  const caratData = {
    '0.25': { weight: '0.25 ct', points: '25 points', diameter: '4.1 mm', scale: 0.63 },
    '0.33': { weight: '0.33 ct', points: '33 points', diameter: '4.4 mm', scale: 0.68 },
    '0.50': { weight: '0.50 ct', points: '50 points', diameter: '5.1 mm', scale: 0.78 },
    '0.60': { weight: '0.60 ct', points: '60 points', diameter: '5.4 mm', scale: 0.83 },
    '0.75': { weight: '0.75 ct', points: '75 points', diameter: '5.8 mm', scale: 0.89 },
    '1.00': { weight: '1.00 ct', points: '100 points', diameter: '6.5 mm', scale: 1.00 },
    '1.25': { weight: '1.25 ct', points: '125 points', diameter: '7.0 mm', scale: 1.08 },
    '1.50': { weight: '1.50 ct', points: '150 points', diameter: '7.4 mm', scale: 1.14 },
  };

  const anatomyDefinitions = {
    table: {
      title: 'Table',
      desc: 'The large, flat top facet on the very top of a diamond. It is the primary window through which light enters and exits the diamond, heavily influencing its brilliance.'
    },
    crown: {
      title: 'Crown',
      desc: 'The upper portion of the diamond located above the girdle. It consists of multiple facets that disperse light entering the stone into colorful flashes of fire.'
    },
    girdle: {
      title: 'Girdle',
      desc: 'The narrow rim separating the crown (top) from the pavilion (bottom). It serves as the diamond\'s setting edge. It is the maximum diameter of the stone.'
    },
    pavilion: {
      title: 'Pavilion',
      desc: 'The lower portion of the diamond below the girdle. It is designed to act as a mirror, reflecting light back up through the crown to the viewer\'s eyes.'
    },
    culet: {
      title: 'Culet',
      desc: 'The tiny facet at the very bottom tip of the pavilion. Traditionally cut to prevent the tip from chipping, many modern diamonds have a "none" or "point" culet.'
    },
    depth: {
      title: 'Total Depth',
      desc: 'The total height of the diamond measured from the table (top) to the culet (bottom). The ratio of depth to width determines how effectively the diamond reflects light.'
    },
    diameter: {
      title: 'Diameter',
      desc: 'The width of the diamond measured straight across the girdle. A key dimension that determines how large the diamond appears from the top-down view.'
    }
  };

  return (
    <div className="diamond-guide-page">
      <Helmet>
        <title>Diamond Education &amp; Buying Guide | Rupraj Jewellers</title>
        <meta name="description" content="Master the 4 C's of diamonds: Cut, Color, Clarity, and Carat. Learn how diamond anatomy and shapes affect brilliance and value." />
      </Helmet>

      {/* Hero Banner */}
      <section className="diamond-hero">
        <div className="diamond-hero-overlay"></div>
        <div className="diamond-hero-content container">
          <span className="section-eyebrow">
            <span className="section-eyebrow-line"></span>
            Diamond Education
            <span className="section-eyebrow-line"></span>
          </span>
          <h1>Diamond Buying Guide</h1>
          <p className="diamond-hero-subtitle">
            A comprehensive guide to understanding the 4 C's and selecting the perfect diamond shape for your style and budget.
          </p>
        </div>
      </section>

      {/* Intro Section */}
      <section className="diamond-intro container">
        <div className="intro-card premium-card">
          <div className="intro-badge">
            <Award size={20} />
            <span>Certified Standards</span>
          </div>
          <h2>The Journey to the Perfect Diamond</h2>
          <p>
            Buying a diamond is a landmark milestone. Whether for an engagement ring, a statement pendant, or a treasured gift, 
            it represents a significant emotional and financial investment. It is therefore crucial to be aware of the 
            <strong> 4 C's (Cut, Color, Clarity, and Carat)</strong> before purchasing, allowing you to balance quality, 
            beauty, and price to make an informed, wise decision.
          </p>
        </div>
      </section>

      {/* SECTION: Diamond Structure / Anatomy */}
      <section className="diamond-anatomy-section container">
        <div className="section-header text-center">
          <h2>Anatomy of a Diamond</h2>
          <p className="section-subtitle">
            Before diving into the 4 C's, let's explore the structure and body parts of a polished diamond.
          </p>
        </div>

        <div className="anatomy-interactive-grid">
          {/* SVG Diagram Column */}
          <div className="anatomy-visual-card premium-card">
            <div className="anatomy-svg-wrapper">
              <svg viewBox="0 0 400 300" className="diamond-anatomy-svg">
                {/* Background Grid Lines (Subtle) */}
                <line x1="200" y1="20" x2="200" y2="280" stroke="#f0ebe5" strokeDasharray="3 3" />
                <line x1="40" y1="120" x2="360" y2="120" stroke="#f0ebe5" strokeDasharray="3 3" />

                {/* 1. Table Outline / Highlight */}
                <line 
                  x1="130" y1="50" x2="270" y2="50" 
                  className={`anatomy-line-indicator ${hoveredAnatomy === 'table' ? 'highlight' : ''}`}
                  onMouseEnter={() => setHoveredAnatomy('table')}
                  onMouseLeave={() => setHoveredAnatomy(null)}
                />
                
                {/* 2. Girdle Outline / Highlight */}
                <line 
                  x1="60" y1="120" x2="340" y2="120" 
                  className={`anatomy-line-indicator ${hoveredAnatomy === 'girdle' ? 'highlight' : ''}`}
                  onMouseEnter={() => setHoveredAnatomy('girdle')}
                  onMouseLeave={() => setHoveredAnatomy(null)}
                />

                {/* Main Diamond Facet Outline */}
                <g 
                  className="diamond-wireframe" 
                  stroke="#3a3a3a" 
                  strokeWidth="2" 
                  fill="none"
                >
                  {/* Table top */}
                  <polygon points="130,50 270,50 340,120 60,120" fill="rgba(212, 160, 23, 0.02)" />
                  {/* Lower pavilion point (culet) */}
                  <polygon points="60,120 340,120 200,260" fill="rgba(212, 160, 23, 0.01)" />
                  
                  {/* Crown Facets */}
                  <line x1="130" y1="50" x2="60" y2="120" />
                  <line x1="270" y1="50" x2="340" y2="120" />
                  <line x1="170" y1="50" x2="140" y2="120" />
                  <line x1="230" y1="50" x2="260" y2="120" />
                  <line x1="170" y1="50" x2="200" y2="120" />
                  <line x1="230" y1="50" x2="200" y2="120" />
                  
                  {/* Pavilion Facets */}
                  <line x1="140" y1="120" x2="200" y2="260" />
                  <line x1="200" y1="120" x2="200" y2="260" />
                  <line x1="260" y1="120" x2="200" y2="260" />
                </g>

                {/* Anatomy Parts Hover Elements (Transparent overlays for easy hovering) */}
                <polygon 
                  points="130,42 270,42 270,58 130,58" 
                  className="hover-trigger" 
                  onMouseEnter={() => setHoveredAnatomy('table')} 
                  onMouseLeave={() => setHoveredAnatomy(null)} 
                />
                
                {/* Crown area */}
                <polygon 
                  points="130,52 270,52 336,118 64,118" 
                  className="hover-trigger" 
                  onMouseEnter={() => setHoveredAnatomy('crown')} 
                  onMouseLeave={() => setHoveredAnatomy(null)} 
                />

                {/* Girdle area line width */}
                <rect 
                  x="55" y="112" width="290" height="16" 
                  className="hover-trigger" 
                  onMouseEnter={() => setHoveredAnatomy('girdle')} 
                  onMouseLeave={() => setHoveredAnatomy(null)} 
                />

                {/* Pavilion area */}
                <polygon 
                  points="64,122 336,122 200,256" 
                  className="hover-trigger" 
                  onMouseEnter={() => setHoveredAnatomy('pavilion')} 
                  onMouseLeave={() => setHoveredAnatomy(null)} 
                />

                {/* Culet point */}
                <circle 
                  cx="200" cy="260" r="10" 
                  className="hover-trigger" 
                  onMouseEnter={() => setHoveredAnatomy('culet')} 
                  onMouseLeave={() => setHoveredAnatomy(null)} 
                />

                {/* Anatomy Markers / Dimension Lines */}
                {/* Total Depth (Vertical right indicator) */}
                <g className={`dimension-indicator ${hoveredAnatomy === 'depth' ? 'active' : ''}`}>
                  <line x1="365" y1="50" x2="365" y2="260" stroke="#888" strokeWidth="1" />
                  <line x1="360" y1="50" x2="370" y2="50" stroke="#888" strokeWidth="1" />
                  <line x1="360" y1="260" x2="370" y2="260" stroke="#888" strokeWidth="1" />
                  <text x="375" y="160" transform="rotate(90, 375, 160)" fill="#555" fontSize="11" textAnchor="middle">Total Depth</text>
                  <rect 
                    x="355" y="50" width="25" height="210" 
                    className="hover-trigger"
                    onMouseEnter={() => setHoveredAnatomy('depth')} 
                    onMouseLeave={() => setHoveredAnatomy(null)} 
                  />
                </g>

                {/* Diameter (Horizontal top indicator) */}
                <g className={`dimension-indicator ${hoveredAnatomy === 'diameter' ? 'active' : ''}`}>
                  <line x1="60" y1="25" x2="340" y2="25" stroke="#888" strokeWidth="1" />
                  <line x1="60" y1="20" x2="60" y2="30" stroke="#888" strokeWidth="1" />
                  <line x1="340" y1="20" x2="340" y2="30" stroke="#888" strokeWidth="1" />
                  <text x="200" y="16" fill="#555" fontSize="11" textAnchor="middle">Diameter (Width)</text>
                  <rect 
                    x="60" y="10" width="280" height="25" 
                    className="hover-trigger"
                    onMouseEnter={() => setHoveredAnatomy('diameter')} 
                    onMouseLeave={() => setHoveredAnatomy(null)} 
                  />
                </g>

                {/* Dynamic highlight styles on visual SVG */}
                {hoveredAnatomy === 'table' && (
                  <line x1="130" y1="50" x2="270" y2="50" stroke="var(--gold)" strokeWidth="4" />
                )}
                {hoveredAnatomy === 'crown' && (
                  <polygon points="130,50 270,50 340,120 60,120" fill="rgba(212, 160, 23, 0.15)" stroke="var(--gold)" strokeWidth="1" />
                )}
                {hoveredAnatomy === 'girdle' && (
                  <line x1="60" y1="120" x2="340" y2="120" stroke="var(--primary)" strokeWidth="4" />
                )}
                {hoveredAnatomy === 'pavilion' && (
                  <polygon points="60,120 340,120 200,260" fill="rgba(212, 160, 23, 0.12)" stroke="var(--gold)" strokeWidth="1" />
                )}
                {hoveredAnatomy === 'culet' && (
                  <circle cx="200" cy="260" r="6" fill="var(--primary)" />
                )}
              </svg>
            </div>
            <div className="anatomy-visual-tip">
              <Info size={14} /> Hover over labels or elements to discover anatomical features.
            </div>
          </div>

          {/* Definitions Sidebar Column */}
          <div className="anatomy-def-list">
            {Object.keys(anatomyDefinitions).map((key) => {
              const item = anatomyDefinitions[key];
              return (
                <div 
                  key={key}
                  className={`anatomy-def-item ${hoveredAnatomy === key ? 'active' : ''}`}
                  onMouseEnter={() => setHoveredAnatomy(key)}
                  onMouseLeave={() => setHoveredAnatomy(null)}
                >
                  <span className="anatomy-def-bullet"></span>
                  <div>
                    <h4>{item.title}</h4>
                    <p>{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION: The 4 C's Dashboard */}
      <section className="diamond-four-cs container">
        <div className="section-header text-center">
          <span className="section-eyebrow">
            <span className="section-eyebrow-line"></span>
            Evaluation Criteria
            <span className="section-eyebrow-line"></span>
          </span>
          <h2>Understanding the 4 C's</h2>
          <p className="section-subtitle">
            The four variables that determine the look, quality, rarity, and ultimate value of any diamond.
          </p>
        </div>

        {/* Dashboard C's Navigation */}
        <div className="cs-tabs-nav">
          {[
            { id: 'cut', label: '1. Cut', subtitle: 'Brilliance & Fire' },
            { id: 'color', label: '2. Color', subtitle: 'Whiteness Grade' },
            { id: 'clarity', label: '3. Clarity', subtitle: 'Internal Purity' },
            { id: 'carat', label: '4. Carat', subtitle: 'Weight & Size' },
          ].map((tab) => (
            <button 
              key={tab.id}
              className={`cs-tab-btn ${activeC === tab.id ? 'active' : ''}`}
              onClick={() => setActiveC(tab.id)}
            >
              <span className="cs-tab-label">{tab.label}</span>
              <span className="cs-tab-sub">{tab.subtitle}</span>
            </button>
          ))}
        </div>

        {/* Dashboard C's Content Wrapper */}
        <div className="cs-tab-content-panel premium-card">
          
          {/* 1. CUT TAB */}
          {activeC === 'cut' && (
            <div className="c-tab-grid animate-fade-in">
              <div className="c-info-column">
                <span className="c-badge cut-color">Brilliance &amp; Light</span>
                <h3>The Cut: Most Critical Factor</h3>
                <p>
                  Cut signifies a diamond's geometric proportions and how it has been cut, rather than its shape. 
                  A diamond cut is the most critical of the 4 C's because it dictates the diamond's overall 
                  sparkle, brilliance, and ability to reflect light.
                </p>
                <p>
                  When a diamond is perfectly proportioned, light enters through the flat table, reflects off the pavilion facets on both sides, 
                  and bounces straight back out through the top. This maximum reflection creates the dazzling fire and scintillation 
                  that defines a high-quality stone.
                </p>

                <div className="c-grades-list">
                  <h4>Cut Grading &amp; Rarity</h4>
                  <div className="cut-grade-item">
                    <strong>Ideal Cut</strong>
                    <p>Applies to round diamonds only. Reflects maximum light. Meant for those who demand maximum sparkle without compromise.</p>
                  </div>
                  <div className="cut-grade-item">
                    <strong>Premium Cut</strong>
                    <p>Slightly less strict angles. Offers nearly identical brilliance to Ideal, allowing purchase of a slightly larger stone for the cost.</p>
                  </div>
                  <div className="cut-grade-item">
                    <strong>Very Good / Good</strong>
                    <p>Reflects most light. Cutters often stretch proportions slightly to retain raw diamond crystal weight, resulting in a larger stone with minor compromises in total fire.</p>
                  </div>
                  <div className="cut-grade-item">
                    <strong>Fair &amp; Poor</strong>
                    <p>Light leaks out from the sides or bottom. Shows noticeably less brilliance. Best suited for tight budgets maximizing carat size.</p>
                  </div>
                </div>
              </div>

              {/* Visual Diagram Column */}
              <div className="c-visual-column">
                <h4 className="visual-title">How Cut Directs Light Flow</h4>
                
                <div className="cut-diagrams-box">
                  {/* Ideal Cut SVG */}
                  <div className="cut-diagram-item">
                    <svg viewBox="0 0 160 120" className="cut-svg">
                      <polygon points="35,25 125,25 150,55 80,105 10,55" fill="none" stroke="#ddd" strokeWidth="1" />
                      {/* Ideal light path (Reflected perfectly) */}
                      <path 
                        d="M 65,5 L 65,25 L 35,75 L 125,75 L 95,25 L 95,5" 
                        fill="none" 
                        className="light-ray-ideal" 
                      />
                      <path 
                        d="M 80,5 L 80,25 L 50,85 L 110,85 L 80,25 L 80,5" 
                        fill="none" 
                        className="light-ray-ideal delay-1" 
                      />
                    </svg>
                    <span>Ideal / Fine Cut</span>
                    <p className="diagram-caption">Perfect dimensions. Light reflects internally &amp; exits the top.</p>
                  </div>

                  {/* Shallow Cut SVG */}
                  <div className="cut-diagram-item">
                    <svg viewBox="0 0 160 120" className="cut-svg">
                      <polygon points="25,40 135,40 150,60 80,90 10,60" fill="none" stroke="#ddd" strokeWidth="1" />
                      {/* Shallow light path (Leaks through bottom) */}
                      <path 
                        d="M 65,5 L 65,40 L 40,75 L 60,115" 
                        fill="none" 
                        className="light-ray-leak" 
                      />
                      <path 
                        d="M 95,5 L 95,40 L 120,75 L 100,115" 
                        fill="none" 
                        className="light-ray-leak delay-1" 
                      />
                    </svg>
                    <span>Shallow Cut</span>
                    <p className="diagram-caption">Too flat. Light passes right through the pavilion bottom.</p>
                  </div>

                  {/* Deep Cut SVG */}
                  <div className="cut-diagram-item">
                    <svg viewBox="0 0 160 120" className="cut-svg">
                      <polygon points="45,15 115,15 150,50 80,115 10,50" fill="none" stroke="#ddd" strokeWidth="1" />
                      {/* Deep light path (Leaks through side) */}
                      <path 
                        d="M 65,5 L 65,15 L 35,75 L 140,85" 
                        fill="none" 
                        className="light-ray-leak" 
                      />
                      <path 
                        d="M 95,5 L 95,15 L 125,75 L 20,85" 
                        fill="none" 
                        className="light-ray-leak delay-1" 
                      />
                    </svg>
                    <span>Deep Cut</span>
                    <p className="diagram-caption">Too tall. Light reflects to the side facet and leaks sideways.</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 2. COLOR TAB */}
          {activeC === 'color' && (
            <div className="c-tab-grid animate-fade-in">
              <div className="c-info-column">
                <span className="c-badge color-color">Absence of Color</span>
                <h3>The Color: Rarity Scale</h3>
                <p>
                  The color of a diamond refers to its whiteness or absence of tint. The GIA color grading system runs 
                  alphabetically from **D (perfectly colorless)** to **Z (noticeable yellow/brown tint)**.
                </p>
                <p>
                  Naturally formed diamonds are composed of carbon. In nature, nitrogen or other elements often seep in 
                  during crystallization, causing a yellowish hue. Perfectly colorless diamonds are exceptionally rare and highly valued. 
                  To a layperson, diamonds graded D through I show virtually no color differences unless compared side-by-side.
                </p>

                <div className="color-groups-card">
                  <div className="cg-row">
                    <span className="cg-label d-f">D - F</span>
                    <div className="cg-desc">
                      <strong>Colourless</strong>
                      <p>Highly rare and premium. Displays maximum brilliance. Best set in platinum or white gold.</p>
                    </div>
                  </div>
                  <div className="cg-row">
                    <span className="cg-label g-j">G - J</span>
                    <div className="cg-desc">
                      <strong>Near Colourless</strong>
                      <p>Looks colorless to the naked eye. Excellent value. Highly recommended for daily-wear diamond jewellery.</p>
                    </div>
                  </div>
                  <div className="cg-row">
                    <span className="cg-label k-m">K - M</span>
                    <div className="cg-desc">
                      <strong>Faint Color</strong>
                      <p>Shows a slight yellowish tint. Complements yellow gold settings beautifully and is budget-friendly.</p>
                    </div>
                  </div>
                  <div className="cg-row">
                    <span className="cg-label n-z">N - Z</span>
                    <div className="cg-desc">
                      <strong>Light Color</strong>
                      <p>Obvious yellow or brown tint. Displays reduced sparkle and fire compared to white grades.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Color Visual Scale */}
              <div className="c-visual-column">
                <h4 className="visual-title">The Color Spectrum Scale</h4>
                <div className="color-spectrum-container">
                  <div className="spectrum-diamonds">
                    <div className="color-diamond-sample d">
                      <div className="diamond-gem-icon colourless">💎</div>
                      <span className="grade-badge">D</span>
                      <span className="grade-text">Colorless</span>
                    </div>
                    <div className="color-diamond-sample g">
                      <div className="diamond-gem-icon near-colourless">💎</div>
                      <span className="grade-badge">G</span>
                      <span className="grade-text">Near Colorless</span>
                    </div>
                    <div className="color-diamond-sample k">
                      <div className="diamond-gem-icon faint-tint">💎</div>
                      <span className="grade-badge">K</span>
                      <span className="grade-text">Faint Yellow</span>
                    </div>
                    <div className="color-diamond-sample z">
                      <div className="diamond-gem-icon yellow-tint">💎</div>
                      <span className="grade-badge">Z</span>
                      <span className="grade-text">Noticeable Yellow</span>
                    </div>
                  </div>
                  
                  <div className="color-gradient-bar"></div>
                  
                  <div className="color-fancy-note">
                    <span className="badge-exclusive">Fancy Colors</span>
                    <p>
                      Natural diamonds also occur in vivid hues like **pink, blue, red, green, and canary yellow**. 
                      These are categorized as "Fancy Colors" and graded under a separate scale focused purely on intensity of tone and rarity.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 3. CLARITY TAB */}
          {activeC === 'clarity' && (
            <div className="c-tab-grid animate-fade-in">
              <div className="c-info-column">
                <span className="c-badge clarity-color">Internal Characteristics</span>
                <h3>The Clarity: Nature's Fingerprints</h3>
                <p>
                  Diamond clarity refers to the presence of internal characteristics called **inclusions** and surface characteristics called **blemishes**. 
                  As diamonds form deep underground under intense heat and pressure, microscopic carbon deposits, tiny mineral crystals, or fissures 
                  become trapped within the stone.
                </p>
                <p>
                  Clarity is graded using a 10x magnification loupe. Inclusions act as obstacles to light traveling through the diamond, 
                  so fewer inclusions mean greater brilliance and a higher valuation.
                </p>

                <div className="clarity-scale-table">
                  <div className="clarity-row">
                    <strong>FL &amp; IF</strong>
                    <span>Flawless &amp; Internally Flawless</span>
                    <p>No internal/external inclusions under 10x magnification. Extremely rare.</p>
                  </div>
                  <div className="clarity-row">
                    <strong>VVS1 &amp; VVS2</strong>
                    <span>Very, Very Slightly Included</span>
                    <p>Minute inclusions extremely difficult for even a trained gemologist to find under 10x.</p>
                  </div>
                  <div className="clarity-row">
                    <strong>VS1 &amp; VS2</strong>
                    <span>Very Slightly Included</span>
                    <p>Minor inclusions seen with difficulty under 10x. Completely clean to the naked eye.</p>
                  </div>
                  <div className="clarity-row">
                    <strong>SI1 &amp; SI2</strong>
                    <span>Slightly Included</span>
                    <p>Inclusions are easily visible under 10x. Usually "eye-clean" in daily use.</p>
                  </div>
                  <div className="clarity-row warning-grade">
                    <strong>I1, I2, I3</strong>
                    <span>Included</span>
                    <p>Inclusions are visible to the naked human eye. Can affect diamond transparency and structure. Not recommended.</p>
                  </div>
                </div>
              </div>

              {/* Clarity Visual Lens */}
              <div className="c-visual-column">
                <h4 className="visual-title">10x Loupe Clarity View</h4>
                <div className="clarity-lens-grid">
                  <div className="lens-item">
                    <div className="lens-circle fl-lens">
                      <div className="diamond-facet-outline"></div>
                    </div>
                    <span>FL - IF</span>
                  </div>

                  <div className="lens-item">
                    <div className="lens-circle vvs-lens">
                      <div className="diamond-facet-outline"></div>
                      <span className="inclusion-dot pos-1"></span>
                    </div>
                    <span>VVS</span>
                  </div>

                  <div className="lens-item">
                    <div className="lens-circle vs-lens">
                      <div className="diamond-facet-outline"></div>
                      <span className="inclusion-dot pos-2"></span>
                      <span className="inclusion-dot pos-3"></span>
                    </div>
                    <span>VS</span>
                  </div>

                  <div className="lens-item">
                    <div className="lens-circle si-lens">
                      <div className="diamond-facet-outline"></div>
                      <span className="inclusion-dot pos-2"></span>
                      <span className="inclusion-dot pos-3"></span>
                      <span className="inclusion-feather pos-4"></span>
                    </div>
                    <span>SI</span>
                  </div>

                  <div className="lens-item">
                    <div className="lens-circle i-lens">
                      <div className="diamond-facet-outline"></div>
                      <span className="inclusion-dot pos-1"></span>
                      <span className="inclusion-dot pos-2"></span>
                      <span className="inclusion-dot pos-3"></span>
                      <span className="inclusion-feather pos-4"></span>
                      <span className="inclusion-crystal pos-5"></span>
                      <span className="inclusion-crystal pos-6"></span>
                    </div>
                    <span>I1 - I3</span>
                  </div>
                </div>
                <p className="lens-grid-caption">Representational view showing inclusion intensity under a 10x magnifier lens.</p>
              </div>
            </div>
          )}

          {/* 4. CARAT TAB */}
          {activeC === 'carat' && (
            <div className="c-tab-grid animate-fade-in">
              <div className="c-info-column">
                <span className="c-badge carat-color">Weight Variable</span>
                <h3>The Carat: Diamond Size</h3>
                <p>
                  Carat is the unit of measurement used specifically to determine the weight of a diamond. 
                  One carat is equal to **0.2 grams (or 200 milligrams)**.
                </p>
                <p>
                  Each carat is divided into 100 points or "cents". For example, a 0.50-carat diamond is known as a "50 pointer" or "50 cents". 
                  As larger diamonds are discovered far less frequently in nature, diamond value climbs exponentially rather than linearly with weight. 
                  A 1.00ct diamond will cost significantly more than two 0.50ct diamonds combined, assuming equal quality.
                </p>

                <div className="carat-buying-tip">
                  <Info size={16} />
                  <div>
                    <strong>Pro Buyer's Tip:</strong> Carat refers to weight, not visual face-up size. Two diamonds of identical carat weight can look different in size if one is cut deeper than the other. Always check the millimeter measurements!
                  </div>
                </div>
              </div>

              {/* Interactive Carat Scale */}
              <div className="c-visual-column">
                <h4 className="visual-title">Millimeter Diameter Size Chart</h4>
                
                <div className="carat-interactive-widget">
                  {/* Visual Diamond Size Representation */}
                  <div className="carat-preview-box">
                    <div className="preview-background-lines">
                      <div className="size-ruler"></div>
                    </div>
                    
                    {/* Diamond outline that resizes */}
                    <div 
                      className="dynamic-diamond-indicator" 
                      style={{ transform: `scale(${caratData[selectedCarat].scale})` }}
                    >
                      <svg viewBox="0 0 100 80" className="preview-diamond-svg">
                        <polygon points="20,15 80,15 95,35 50,75 5,35" fill="rgba(212,160,23,0.1)" stroke="var(--gold-dark)" strokeWidth="1.5" />
                        <line x1="20" y1="15" x2="35" y2="35" stroke="var(--gold)" strokeWidth="1" />
                        <line x1="80" y1="15" x2="65" y2="35" stroke="var(--gold)" strokeWidth="1" />
                        <line x1="50" y1="15" x2="50" y2="75" stroke="var(--gold-light)" strokeWidth="1" />
                        <line x1="35" y1="35" x2="50" y2="75" stroke="var(--gold)" strokeWidth="1" />
                        <line x1="65" y1="35" x2="50" y2="75" stroke="var(--gold)" strokeWidth="1" />
                      </svg>
                    </div>

                    <div className="preview-data-tag">
                      <span className="carat-wt">{caratData[selectedCarat].weight}</span>
                      <span className="carat-dia">~{caratData[selectedCarat].diameter} face diameter</span>
                    </div>
                  </div>

                  {/* Slider Buttons */}
                  <div className="carat-selector-buttons">
                    {Object.keys(caratData).map((wt) => (
                      <button 
                        key={wt}
                        className={`carat-pill ${selectedCarat === wt ? 'active' : ''}`}
                        onClick={() => setSelectedCarat(wt)}
                      >
                        {wt} ct
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>
      </section>

      {/* SECTION: Diamond Shapes */}
      <section className="diamond-shapes-section container">
        <div className="section-header text-center">
          <span className="section-eyebrow">
            <span className="section-eyebrow-line"></span>
            Silhouette Gallery
            <span className="section-eyebrow-line"></span>
          </span>
          <h2>Shapes of Diamonds</h2>
          <p className="section-subtitle">
            After learning the 4 C's, choose the contour and shape that matches your personality and setting style.
          </p>
        </div>

        <div className="shapes-grid">
          {/* 1. Round Brilliant */}
          <div className="shape-card premium-card">
            <div className="shape-svg-wrapper">
              <svg viewBox="0 0 100 100" className="shape-drawing-svg">
                <circle cx="50" cy="50" r="42" fill="none" stroke="currentColor" strokeWidth="1.5" />
                <polygon points="50,15 72,28 72,55 50,68 28,55 28,28" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.4" />
                <line x1="50" y1="8" x2="50" y2="92" stroke="currentColor" strokeWidth="1" opacity="0.3" />
                <line x1="8" y1="50" x2="92" y2="50" stroke="currentColor" strokeWidth="1" opacity="0.3" />
                <line x1="20" y1="20" x2="80" y2="80" stroke="currentColor" strokeWidth="1" opacity="0.3" />
                <line x1="80" y1="20" x2="20" y2="80" stroke="currentColor" strokeWidth="1" opacity="0.3" />
              </svg>
            </div>
            <h3>Round Brilliant</h3>
            <p>The most conventional and popular choice worldwide. Features an ideal 58 facets for maximum light reflection and brilliance.</p>
          </div>

          {/* 2. Marquise */}
          <div className="shape-card premium-card">
            <div className="shape-svg-wrapper">
              <svg viewBox="0 0 100 100" className="shape-drawing-svg">
                <path d="M 50,8 Q 78,50 50,92 Q 22,50 50,8 Z" fill="none" stroke="currentColor" strokeWidth="1.5" />
                <line x1="50" y1="8" x2="50" y2="92" stroke="currentColor" strokeWidth="1" opacity="0.3" />
                <line x1="30" y1="50" x2="70" y2="50" stroke="currentColor" strokeWidth="1" opacity="0.3" />
                <line x1="50" y1="30" x2="68" y2="50" stroke="currentColor" strokeWidth="1" opacity="0.3" />
                <line x1="50" y1="30" x2="32" y2="50" stroke="currentColor" strokeWidth="1" opacity="0.3" />
                <line x1="50" y1="70" x2="68" y2="50" stroke="currentColor" strokeWidth="1" opacity="0.3" />
                <line x1="50" y1="70" x2="32" y2="50" stroke="currentColor" strokeWidth="1" opacity="0.3" />
              </svg>
            </div>
            <h3>Marquise</h3>
            <p>An eye-like contour with pointed ends. Creates an elongated visual effect and provides an elegant, dramatic border edge in elaborate ornaments.</p>
          </div>

          {/* 3. Heart */}
          <div className="shape-card premium-card">
            <div className="shape-svg-wrapper">
              <svg viewBox="0 0 100 100" className="shape-drawing-svg">
                <path d="M 50,28 C 50,28 35,8 20,20 C 5,32 15,62 50,88 C 85,62 95,32 80,20 C 65,8 50,28 50,28 Z" fill="none" stroke="currentColor" strokeWidth="1.5" />
                <line x1="50" y1="28" x2="50" y2="88" stroke="currentColor" strokeWidth="1" opacity="0.3" />
                <line x1="28" y1="42" x2="72" y2="42" stroke="currentColor" strokeWidth="1" opacity="0.3" />
                <line x1="50" y1="55" x2="80" y2="42" stroke="currentColor" strokeWidth="1" opacity="0.3" />
                <line x1="50" y1="55" x2="20" y2="42" stroke="currentColor" strokeWidth="1" opacity="0.3" />
              </svg>
            </div>
            <h3>Heart Shape</h3>
            <p>Preferred by romantics as the ultimate expression of love. Highly technical to cut. Ideal for engagement rings and solitaire pendants.</p>
          </div>

          {/* 4. Princess */}
          <div className="shape-card premium-card">
            <div className="shape-svg-wrapper">
              <svg viewBox="0 0 100 100" className="shape-drawing-svg">
                <rect x="18" y="18" width="64" height="64" fill="none" stroke="currentColor" strokeWidth="1.5" />
                <line x1="18" y1="18" x2="82" y2="82" stroke="currentColor" strokeWidth="1" opacity="0.4" />
                <line x1="82" y1="18" x2="18" y2="82" stroke="currentColor" strokeWidth="1" opacity="0.4" />
                <line x1="50" y1="18" x2="50" y2="82" stroke="currentColor" strokeWidth="1" opacity="0.3" />
                <line x1="18" y1="50" x2="82" y2="50" stroke="currentColor" strokeWidth="1" opacity="0.3" />
              </svg>
            </div>
            <h3>Princess Cut</h3>
            <p>A classic square shape with clean lines and sharp corners. Highly sophisticated and modern, capturing spectacular fire.</p>
          </div>

          {/* 5. Cushion */}
          <div className="shape-card premium-card">
            <div className="shape-svg-wrapper">
              <svg viewBox="0 0 100 100" className="shape-drawing-svg">
                <rect x="18" y="18" width="64" height="64" rx="16" fill="none" stroke="currentColor" strokeWidth="1.5" />
                <line x1="18" y1="18" x2="82" y2="82" stroke="currentColor" strokeWidth="1" opacity="0.3" />
                <line x1="82" y1="18" x2="18" y2="82" stroke="currentColor" strokeWidth="1" opacity="0.3" />
                <line x1="50" y1="18" x2="50" y2="82" stroke="currentColor" strokeWidth="1" opacity="0.3" />
                <line x1="18" y1="50" x2="82" y2="50" stroke="currentColor" strokeWidth="1" opacity="0.3" />
              </svg>
            </div>
            <h3>Cushion Cut</h3>
            <p>Combines a square contour with pillow-soft rounded corners. Accentuates diamond volume, making the stone appear larger face-up.</p>
          </div>

          {/* 6. Oval */}
          <div className="shape-card premium-card">
            <div className="shape-svg-wrapper">
              <svg viewBox="0 0 100 100" className="shape-drawing-svg">
                <ellipse cx="50" cy="50" rx="30" ry="42" fill="none" stroke="currentColor" strokeWidth="1.5" />
                <line x1="50" y1="8" x2="50" y2="92" stroke="currentColor" strokeWidth="1" opacity="0.3" />
                <line x1="20" y1="50" x2="80" y2="50" stroke="currentColor" strokeWidth="1" opacity="0.3" />
                <ellipse cx="50" cy="50" rx="18" ry="25" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.2" />
              </svg>
            </div>
            <h3>Oval</h3>
            <p>Elongated oval shape. Creates a slimming, lengthening effect on fingers and displays brilliance similar to the round cut.</p>
          </div>

          {/* 7. Pear */}
          <div className="shape-card premium-card">
            <div className="shape-svg-wrapper">
              <svg viewBox="0 0 100 100" className="shape-drawing-svg">
                <path d="M 50,12 C 72,50 82,70 72,86 C 62,98 38,98 28,86 C 18,70 28,50 50,12 Z" fill="none" stroke="currentColor" strokeWidth="1.5" />
                <line x1="50" y1="12" x2="50" y2="92" stroke="currentColor" strokeWidth="1" opacity="0.3" />
                <line x1="28" y1="72" x2="72" y2="72" stroke="currentColor" strokeWidth="1" opacity="0.3" />
                <line x1="50" y1="45" x2="75" y2="70" stroke="currentColor" strokeWidth="1" opacity="0.3" />
                <line x1="50" y1="45" x2="25" y2="70" stroke="currentColor" strokeWidth="1" opacity="0.3" />
              </svg>
            </div>
            <h3>Pear Shape</h3>
            <p>Resembles a delicate teardrop or dew drop. Combines oval and marquise elements. Frequently used in fine drop earrings and pendants.</p>
          </div>

          {/* 8. Emerald Cut */}
          <div className="shape-card premium-card">
            <div className="shape-svg-wrapper">
              <svg viewBox="0 0 100 100" className="shape-drawing-svg">
                {/* Octagonal emerald cut outline */}
                <polygon points="26,18 74,18 84,28 84,72 74,82 26,82 16,72 16,28" fill="none" stroke="currentColor" strokeWidth="1.5" />
                {/* Inner step facets */}
                <polygon points="32,26 68,26 74,32 74,68 68,74 32,74 26,68 26,32" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.5" />
                <polygon points="38,34 62,34 66,38 66,62 62,66 38,66 34,62 34,38" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.3" />
                {/* Facet radial lines */}
                <line x1="16" y1="28" x2="34" y2="38" stroke="currentColor" strokeWidth="1" opacity="0.4" />
                <line x1="84" y1="28" x2="66" y2="38" stroke="currentColor" strokeWidth="1" opacity="0.4" />
                <line x1="84" y1="72" x2="66" y2="62" stroke="currentColor" strokeWidth="1" opacity="0.4" />
                <line x1="16" y1="72" x2="34" y2="62" stroke="currentColor" strokeWidth="1" opacity="0.4" />
              </svg>
            </div>
            <h3>Emerald Cut</h3>
            <p>A rectangular step-cut shape with parallel facets and cropped corners. Emphasizes diamond clarity and creates a "hall of mirrors" reflection. Very popular in men's rings.</p>
          </div>

          {/* 9. Trilliant */}
          <div className="shape-card premium-card">
            <div className="shape-svg-wrapper">
              <svg viewBox="0 0 100 100" className="shape-drawing-svg">
                <path d="M 50,12 Q 90,75 80,84 Q 50,76 20,84 Q 10,75 50,12 Z" fill="none" stroke="currentColor" strokeWidth="1.5" />
                <line x1="50" y1="12" x2="50" y2="76" stroke="currentColor" strokeWidth="1" opacity="0.3" />
                <line x1="50" y1="50" x2="80" y2="84" stroke="currentColor" strokeWidth="1" opacity="0.3" />
                <line x1="50" y1="50" x2="20" y2="84" stroke="currentColor" strokeWidth="1" opacity="0.3" />
              </svg>
            </div>
            <h3>Trilliant</h3>
            <p>A dramatic triangular cut with slightly curved borders. A modern, eye-catching option that reflects high fire and scintillation.</p>
          </div>
        </div>
      </section>

      {/* Interactive CTA Section */}
      <section className="diamond-cta container">
        <div className="cta-card">
          <div className="cta-content">
            <h2>Find Your Perfect Solitaire</h2>
            <p>Our diamond experts can help you select a stone certified by GIA, IGI, or HRD that fits your precise desires.</p>
            <div className="cta-actions">
              <a href="https://wa.me/917980791710" className="whatsapp-btn-guide">
                💬 Consult a Diamond Expert
              </a>
              <a href="/category/Diamonds" className="diamond-browse-btn">
                Browse Diamond Jewellery <ChevronRight size={16} />
              </a>
            </div>
          </div>
          <div className="cta-badge-ornament">💎</div>
        </div>
      </section>
    </div>
  );
};

export default DiamondGuide;
