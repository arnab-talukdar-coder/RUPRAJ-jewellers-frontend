import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import './CategoryModal.css';

const categoriesImgMap = {
    "Ring": "/assets/cat-ring.png",
    "Chains": "/assets/cat-chain.png",
    "Earrings": "/assets/cat-earrings.png",
    "Bangles & Bracelets": "/assets/cat-bangles.png",
    "Lockets & Pendants": "/assets/col-2.png",
    "Necklace": "/assets/cat-chain.png",
    "Sitahar": "/assets/col-1.png",
    "Mantasha": "/assets/cat-bangles.png",
    "Wristlets": "/assets/cat-bangles.png",
    "Nose Pin & Noth": "/assets/col-2.png",
    "Sakha": "/assets/cat-bangles.png",
    "Pola": "/assets/cat-bangles.png",
    "Noa": "/assets/cat-ring.png",
    "Tickli": "/assets/col-2.png",
    "Baby Bangle": "/assets/cat-bangles.png",
    "Choker": "/assets/cat-chain.png",
    "Lohori": "/assets/col-1.png",
    "Crown": "/assets/col-2.png"
};

const CategoryModal = ({ activeCategory, onClose }) => {
    // Prevent body scroll when modal is open
    useEffect(() => {
        if (activeCategory) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'auto';
        }
        return () => {
            document.body.style.overflow = 'auto';
        };
    }, [activeCategory]);

    if (!activeCategory) return null;

    return createPortal(
        <div className="category-modal-overlay">
            <div className="category-modal-content">
                <div className="category-modal-top">
                    <div className="cat-breadcrumb">Home {'>'} <span>{activeCategory}</span></div>
                    <div className="cat-header-title">
                        <h2>{activeCategory}</h2>
                        <span className="cat-design-count">396 Designs</span>
                    </div>
                    <button className="category-modal-close-btn" onClick={onClose}>✕</button>
                </div>

                <div className="cat-filters-row">
                    {['Studs', 'Hoops', '18 KT', 'Diamond Jewellery', 'Drops', 'Available in stores'].map(f => (
                        <button key={f} className="cat-filter-pill">{f}</button>
                    ))}
                </div>

                <div className="category-products-grid">
                    {[...Array(30)].map((_, index) => {
                        const price = (Math.floor(Math.random() * 65) + 12) * 1000 + Math.floor(Math.random() * 999);
                        const catImg = categoriesImgMap[activeCategory] || "/assets/cat-ring.png";

                        return (
                            <div key={index} className="category-product-card">
                                <div className="cat-product-img-wrapper">
                                    <div className="cat-product-badge">NEW ARRIVAL ✨</div>
                                    <img src={catImg} alt={`${activeCategory} ${index + 1}`} />
                                    <button className="cat-scan-btn">
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h4v4H4zM16 4h4v4h-4zM4 16h4v4H4zM12 12v.01M16 16v.01M16 20v.01M20 16v.01M20 20v.01" strokeLinecap="round" strokeLinejoin="round" /></svg>
                                    </button>
                                    <div className="cat-img-dots">
                                        <span className="dot active"></span>
                                        <span className="dot"></span>
                                        <span className="dot"></span>
                                    </div>
                                </div>
                                <div className="cat-product-details">
                                    <div className="cat-product-price">₹{price.toLocaleString('en-IN')}</div>
                                    <h4 className="cat-product-title">Premium {activeCategory} Design {index + 1}</h4>
                                    <div className="cat-product-actions">
                                        <button className="add-to-cart-btn">Add to Bag</button>
                                        <button className="wishlist-btn">
                                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#f73646" strokeWidth="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" /></svg>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                <div className="cat-floating-actions">
                    <button className="cat-float-btn">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 6h16M4 12h10M4 18h4" strokeLinecap="round" strokeLinejoin="round" /></svg>
                        Sort
                    </button>
                    <div className="cat-float-divider"></div>
                    <button className="cat-float-btn">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="10" cy="8" r="2" /><circle cx="14" cy="16" r="2" /><path d="M4 8h4M12 8h8M4 16h8M16 16h4" strokeLinecap="round" strokeLinejoin="round" /></svg>
                        Filters
                    </button>
                </div>
            </div>
        </div>,
        document.body
    );
};

export default CategoryModal;
