import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import apiClient, { getImageUrl } from '../api/apiClient';
import { useCategories } from '../context/CategoryContext';
import './ShopByCategory.css';

const FALLBACK_IMAGES = [
  'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?w=600&q=80',
  'https://images.unsplash.com/photo-1628886237095-2ea8ed4ed05f?w=600&q=80',
  'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600&q=80',
  'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&q=80',
  'https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?w=600&q=80',
  'https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=600&q=80',
  'https://images.unsplash.com/photo-1573408301185-9519f94816b6?w=600&q=80',
  'https://images.unsplash.com/photo-1589128777073-263566ae5e4d?w=600&q=80',
];

const MAX_VISIBLE = 7; // Show 7 categories + 1 "View All" card = 8 grid items

const STATIC_CATEGORY_IMAGES = {
  'bracelets': '/images/categories/bracelet_1780431758755.png',
  'earrings': '/images/categories/earrings_1780431771823.png',
  'gents ring': '/images/categories/gents_ring_1780431784352.png',
  'ladies ring': '/images/categories/ladies_ring_1780431806722.png',
  'finger ring': '/images/categories/ladies_ring_1780431806722.png',
  'necklace': '/images/categories/necklace_1780431819461.png',
  'nosepin': '/images/categories/nosepin_1780431834973.png',
  'pendents': '/images/categories/necklace_1780431819461.png', // Fallback to necklace for pendants
  'bangles': '/images/categories/bracelet_1780431758755.png', // Fallback to bracelet for bangles
  'mangalsutra': '/images/categories/necklace_1780431819461.png',
  'chains': '/images/categories/necklace_1780431819461.png'
};

const formatCategoryName = (name = '') => {
  if (!name) return '';
  const norm = name.trim();
  const lower = norm.toLowerCase();
  
  if (lower === 'bengle') return 'Bangle';
  if (lower === 'finger ring') return 'Finger Ring';
  if (lower.startsWith('chur + churi')) return 'Chur & Churi';
  if (lower === 'losket') return 'Locket';
  if (lower === 'pendent') return 'Pendant';
  if (lower === 'pola necklace') return 'Pola Necklace';
  if (lower.startsWith('pearl + cristal') || lower.startsWith('pearl + crystal')) return 'Pearl & Crystal';
  if (lower === 'punjabi kara') return 'Punjabi Kara';
  
  return norm.replace(/\b\w/g, (char) => char.toUpperCase());
};

const ShopByCategory = () => {
  const navigate = useNavigate();
  const { categoryTree, allCategories } = useCategories();
  const [categoryImages, setCategoryImages] = useState({});
  const [showAllModal, setShowAllModal] = useState(false);

  // Get product-type subcategories (Earrings, Bangles, Pendants, etc.)
  // These are level-1 children, deduplicated by name
  const productTypeCategories = React.useMemo(() => {
    const subcats = allCategories.filter(c => c.level === 1);
    // Deduplicate by name (e.g. "Earrings" may appear under Gold and Silver)
    const seen = new Set();
    return subcats.filter(c => {
      const key = c.name.toLowerCase();
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }, [allCategories]);

  // Fetch the first product image for each subcategory to use as thumbnail
  const fetchCategoryImages = useCallback(async () => {
    if (productTypeCategories.length === 0) return;
    const imageMap = {};
    
    await Promise.allSettled(
      productTypeCategories.slice(0, MAX_VISIBLE).map(async (cat) => {
        const catNameKey = cat.name.toLowerCase();
        
        // 1. Check if we have a perfect static high-quality image generated for this category
        if (STATIC_CATEGORY_IMAGES[catNameKey]) {
          imageMap[cat.id] = STATIC_CATEGORY_IMAGES[catNameKey];
          return;
        }

        // 2. Otherwise fetch from API
        try {
          // Bypassing the 30-min live API cache with a timestamp
          const res = await apiClient.get(`/products?categoryId=${cat.id}&limit=1&_nocache=${Date.now()}`);
          const data = res?.data;
          const list = Array.isArray(data) ? data
            : Array.isArray(data?.products) ? data.products
            : Array.isArray(data?.data) ? data.data
            : [];
          
          if (list.length > 0 && list[0].images?.length > 0) {
            imageMap[cat.id] = getImageUrl(list[0].images[0]);
          } else {
            // Fallback to searching by category name if no products found by ID
            const searchRes = await apiClient.get(`/products?search=${encodeURIComponent(cat.name)}&limit=1&_nocache=${Date.now()}`);
            const searchData = searchRes?.data;
            const searchList = Array.isArray(searchData) ? searchData
              : Array.isArray(searchData?.products) ? searchData.products
              : Array.isArray(searchData?.data) ? searchData.data
              : [];
            if (searchList.length > 0 && searchList[0].images?.length > 0) {
              imageMap[cat.id] = getImageUrl(searchList[0].images[0]);
            }
          }
        } catch { /* ignore */ }
      })
    );
    setCategoryImages(imageMap);
  }, [productTypeCategories]);

  useEffect(() => {
    fetchCategoryImages();
  }, [fetchCategoryImages]);

  const visibleCategories = productTypeCategories.slice(0, MAX_VISIBLE);
  const totalCategories = productTypeCategories.length;

  return (
    <section className="sbc-section" id="categories">
      <div className="container">
        {/* Section Header */}
        <div className="sbc-header">
          <div className="cat-header-eyebrow">
            <span className="eyebrow-line" />
            <span>Curated For You</span>
            <span className="eyebrow-line" />
          </div>
          <h2 className="sbc-title">Shop by Categories</h2>
          <p className="sbc-subtitle">
            Explore our handcrafted collections — gold, diamond & silver jewellery for every occasion
          </p>
        </div>

        {/* Category Grid */}
        <div className="sbc-category-grid">
          {visibleCategories.map((cat, idx) => {
            const imgSrc = categoryImages[cat.id] || FALLBACK_IMAGES[idx % FALLBACK_IMAGES.length];
            return (
              <div
                key={cat.id}
                className="sbc-cat-card"
                onClick={() => navigate(`/category/${encodeURIComponent(cat.name)}`)}
              >
                <div className="sbc-cat-img-wrap">
                  <img
                    src={imgSrc}
                    alt={cat.name}
                    className="sbc-cat-img"
                    loading="lazy"
                    onError={(e) => { e.target.src = FALLBACK_IMAGES[idx % FALLBACK_IMAGES.length]; }}
                  />
                  <div className="sbc-cat-img-overlay" />
                </div>
                <p className="sbc-cat-name">{formatCategoryName(cat.name).toUpperCase()}</p>
              </div>
            );
          })}

          {/* View All Card */}
          {totalCategories > 0 && (
            <div
              className="sbc-cat-card sbc-view-all-card"
              onClick={() => setShowAllModal(true)}
            >
              <div className="sbc-view-all-inner">
                <span className="sbc-view-all-count">{totalCategories}+</span>
                <span className="sbc-view-all-label">Categories to choose from</span>
                <button className="sbc-view-all-btn">
                  View All <ArrowRight size={16} />
                </button>
              </div>
              <p className="sbc-cat-name">VIEW ALL</p>
            </div>
          )}
        </div>
      </div>

      {/* Explore All Categories Modal */}
      {showAllModal && (
        <div className="sbc-modal-overlay" onClick={() => setShowAllModal(false)}>
          <div className="sbc-modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="sbc-modal-header">
              <h3>Explore Our Collections</h3>
              <button className="sbc-modal-close" onClick={() => setShowAllModal(false)}>&times;</button>
            </div>
            <div className="sbc-modal-body">
              {categoryTree.map((parent) => (
                <div key={parent.id} className="sbc-modal-section">
                  <h4 className="sbc-modal-section-title">{parent.name} Collection</h4>
                  <div className="sbc-modal-grid">
                    {parent.children?.map((child) => (
                      <div key={child.id} className="sbc-modal-card">
                        <div 
                          className="sbc-modal-card-header"
                          onClick={() => {
                            navigate(`/category/${encodeURIComponent(child.name)}`);
                            setShowAllModal(false);
                          }}
                        >
                          <span className="tile-icon">✦</span>
                          <span className="tile-name">{formatCategoryName(child.name)}</span>
                          <span className="arrow-right">→</span>
                        </div>
                        {child.children && child.children.length > 0 && (
                          <div className="sbc-modal-card-links">
                            {child.children.map((sub) => (
                              <button
                                key={sub.id}
                                className="sbc-modal-sub-link"
                                onClick={() => {
                                  navigate(`/category/${encodeURIComponent(sub.name)}`);
                                  setShowAllModal(false);
                                }}
                              >
                                {formatCategoryName(sub.name)}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default ShopByCategory;
