import React from "react";
import { useNavigate } from "react-router-dom";
import { useCategories } from "../context/CategoryContext";
import "./FeaturedCategories.css";

/* ── Premium category icon/color map ── */
const getCategoryMeta = (name = "") => {
  const n = name.toLowerCase();
  if (n.includes("gold"))    return { icon: "✦", gradient: "linear-gradient(135deg, #c9960c, #e8b923)", tag: "22K Pure", emoji: "💛" };
  if (n.includes("silver"))  return { icon: "✧", gradient: "linear-gradient(135deg, #6e7f8d, #a8b8c8)", tag: "925 Sterling", emoji: "🩶" };
  if (n.includes("diamond")) return { icon: "◈", gradient: "linear-gradient(135deg, #2d2d2d, #525252)", tag: "IGI Certified", emoji: "💎" };
  if (n.includes("ring"))    return { icon: "O", gradient: "linear-gradient(135deg, #c20000, #8b0000)", tag: "Trending", emoji: "💍" };
  if (n.includes("earring")) return { icon: "✿", gradient: "linear-gradient(135deg, #7b2d8b, #a84cc0)", tag: "New Designs", emoji: "✨" };
  if (n.includes("bangle") || n.includes("bala")) return { icon: "◯", gradient: "linear-gradient(135deg, #1a7a4a, #25b56d)", tag: "Bestseller", emoji: "🟢" };
  if (n.includes("necklace") || n.includes("chain")) return { icon: "⌀", gradient: "linear-gradient(135deg, #b8860b, #d4a017)", tag: "Curated", emoji: "📿" };
  if (n.includes("pendant")) return { icon: "♦", gradient: "linear-gradient(135deg, #00508c, #0077cc)", tag: "Exclusive", emoji: "💙" };
  return { icon: "✦", gradient: "linear-gradient(135deg, #c20000, #8b0000)", tag: "Premium", emoji: "⭐" };
};

const getCategoryImage = (name = "") => {
  const n = name.toLowerCase();
  if (n.includes("ring"))    return "/assets/cat-ring.png";
  if (n.includes("chain") || n.includes("necklace")) return "/assets/cat-chain.png";
  if (n.includes("earring")) return "/assets/cat-earrings.png";
  if (n.includes("bangle") || n.includes("bala"))    return "/assets/cat-bangles.png";
  if (n.includes("pendant")) return "/assets/col-2.png";
  return "/assets/col-1.png";
};

const FeaturedCategories = () => {
  const navigate = useNavigate();
  const { categoryTree } = useCategories();

  return (
    <section className="shop-category-section">
      <div className="container">
        {/* ── Section Header ── */}
        <div className="category-header">
          <div className="cat-header-eyebrow">
            <span className="eyebrow-line" />
            <span>Our Collections</span>
            <span className="eyebrow-line" />
          </div>
          <h2 className="category-title">Shop by Category</h2>
          <p className="category-subtitle">
            Handcrafted jewellery across Gold, Silver &amp; Diamond — curated for every occasion
          </p>
        </div>

        {/* ── Category Cards ── */}
        <div className="category-grid">
          {categoryTree.map((category) => {
            const meta = getCategoryMeta(category.name);
            const imgSrc = getCategoryImage(category.name);
            return (
              <div
                key={category.id}
                className="category-card"
                onClick={() => navigate(`/category/${encodeURIComponent(category.name)}`)}
              >
                {/* Tag Badge */}
                <div className="cat-tag-badge" style={{ background: meta.gradient }}>
                  {meta.tag}
                </div>

                {/* Image */}
                <div className="category-img-container">
                  <img src={imgSrc} alt={category.name} loading="lazy" />
                  <div className="cat-img-overlay" style={{ background: meta.gradient }} />
                </div>

                {/* Info */}
                <div className="category-info">
                  <div className="cat-icon-circle" style={{ background: meta.gradient }}>
                    <img src="/assets/logo.png" alt="" className="cat-icon-logo" />
                  </div>
                  <div className="cat-text-group">
                    <h3 className="category-name">{category.name}</h3>
                    {category.children?.length > 0 && (
                      <p className="cat-sub-count">
                        {category.children.length} Sub-collections
                      </p>
                    )}
                  </div>
                  <div className="cat-arrow-btn" style={{ background: meta.gradient }}>
                    →
                  </div>
                </div>
              </div>
            );
          })}

          {/* Loading placeholders */}
          {categoryTree.length === 0 &&
            [1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="category-card skeleton-card">
                <div className="skeleton-img" />
                <div className="skeleton-info">
                  <div className="skeleton-line" />
                  <div className="skeleton-line short" />
                </div>
              </div>
            ))
          }
        </div>

        {/* ── View All CTA ── */}
        <div className="category-action">
          <button className="view-all-btn" onClick={() => navigate("/category/All")}>
            <span>View All Collections</span>
            <span className="view-all-arrow">→</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedCategories;
