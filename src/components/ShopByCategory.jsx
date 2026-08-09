import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Search, X, Sparkles, Layers } from 'lucide-react';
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
  'necklace': '/images/categories/necklace_real.png',
  'pola necklace': '/images/categories/necklace_real.png',
  'nosepin': '/images/categories/nosepin_1780431834973.png',
  'pendents': '/images/categories/necklace_1780431819461.png',
  'bangles': '/images/categories/bracelet_1780431758755.png',
  'mangalsutra': '/images/categories/necklace_real.png',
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
  const [modalSearch, setModalSearch] = useState('');
  const [activeParentTab, setActiveParentTab] = useState('ALL');

  // Prevent background scroll when modal is open + add ESC listener
  useEffect(() => {
    if (showAllModal) {
      document.body.style.overflow = 'hidden';
      const handleKeyDown = (e) => {
        if (e.key === 'Escape') setShowAllModal(false);
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => {
        document.body.style.overflow = '';
        window.removeEventListener('keydown', handleKeyDown);
      };
    } else {
      document.body.style.overflow = '';
    }
  }, [showAllModal]);

  // Helper to resolve an image for any category node
  const getCategoryImg = useCallback((catName = '', catId = null) => {
    const lower = catName.toLowerCase();
    for (const [key, path] of Object.entries(STATIC_CATEGORY_IMAGES)) {
      if (lower.includes(key) || key.includes(lower)) return path;
    }
    if (catId && categoryImages[catId]) return categoryImages[catId];
    if (lower.includes('ring')) return STATIC_CATEGORY_IMAGES['ladies ring'];
    if (lower.includes('ear') || lower.includes('top')) return STATIC_CATEGORY_IMAGES['earrings'];
    if (lower.includes('bangle') || lower.includes('bala') || lower.includes('churi') || lower.includes('kara')) return STATIC_CATEGORY_IMAGES['bracelets'];
    if (lower.includes('chain') || lower.includes('locket') || lower.includes('pendent') || lower.includes('losket')) return STATIC_CATEGORY_IMAGES['pendents'];
    if (lower.includes('necklace') || lower.includes('choker') || lower.includes('sitahar') || lower.includes('mangal')) return STATIC_CATEGORY_IMAGES['necklace'];
    if (lower.includes('nose')) return STATIC_CATEGORY_IMAGES['nosepin'];
    return FALLBACK_IMAGES[0];
  }, [categoryImages]);

  // Get product-type subcategories (Earrings, Bangles, Pendants, etc.)
  // These are level-1 children, deduplicated by name
  const productTypeCategories = useMemo(() => {
    const subcats = allCategories.filter(c => c.level === 1);
    const seen = new Set();
    return subcats.filter(c => {
      const key = c.name.toLowerCase();
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }, [allCategories]);

  // Fetch product images for level-1 categories
  const fetchCategoryImages = useCallback(async () => {
    if (productTypeCategories.length === 0) return;
    const imageMap = {};
    
    await Promise.allSettled(
      productTypeCategories.slice(0, MAX_VISIBLE).map(async (cat) => {
        const catNameKey = cat.name.toLowerCase();
        
        if (STATIC_CATEGORY_IMAGES[catNameKey]) {
          imageMap[cat.id] = STATIC_CATEGORY_IMAGES[catNameKey];
          return;
        }

        try {
          const res = await apiClient.get(`/products?categoryId=${cat.id}&limit=1&_nocache=${Date.now()}`);
          const data = res?.data;
          const list = Array.isArray(data) ? data
            : Array.isArray(data?.products) ? data.products
            : Array.isArray(data?.data) ? data.data
            : [];
          
          if (list.length > 0 && list[0].images?.length > 0) {
            imageMap[cat.id] = getImageUrl(list[0].images[0]);
          } else {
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

  // Filtered category tree for modal based on search & tab selections
  const filteredCategorySections = useMemo(() => {
    if (!categoryTree || categoryTree.length === 0) return [];
    
    const query = modalSearch.trim().toLowerCase();

    return categoryTree
      .filter((parent) => activeParentTab === 'ALL' || String(parent.id) === String(activeParentTab))
      .map((parent) => {
        const matchingChildren = (parent.children || []).filter((child) => {
          if (!query) return true;
          const childNameMatch = child.name.toLowerCase().includes(query);
          const subMatch = child.children?.some(sub => sub.name.toLowerCase().includes(query));
          return childNameMatch || subMatch;
        }).map((child) => {
          if (!query) return child;
          const filteredSub = (child.children || []).filter(sub => 
            sub.name.toLowerCase().includes(query) || child.name.toLowerCase().includes(query)
          );
          return { ...child, children: filteredSub };
        });

        return { ...parent, children: matchingChildren };
      })
      .filter((parent) => parent.children && parent.children.length > 0);
  }, [categoryTree, modalSearch, activeParentTab]);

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
            const imgSrc = categoryImages[cat.id] || getCategoryImg(cat.name, cat.id);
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
              onClick={() => {
                setModalSearch('');
                setActiveParentTab('ALL');
                setShowAllModal(true);
              }}
            >
              <div className="sbc-view-all-inner">
                <span className="sbc-view-all-count">{totalCategories}+</span>
                <span className="sbc-view-all-label">Categories to choose from</span>
                <button className="sbc-view-all-btn">
                  View All <ArrowRight size={16} />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Explore All Categories Modal */}
      {showAllModal && createPortal(
        <div className="sbc-modal-overlay" onClick={() => setShowAllModal(false)}>
          <div className="sbc-modal-content" onClick={(e) => e.stopPropagation()}>
            {/* Modal Top Banner & Header */}
            <div className="sbc-modal-header">
              <div className="sbc-modal-title-group">
                <div className="sbc-modal-eyebrow">
                  <Sparkles size={14} className="sparkle-icon" />
                  <span>Rupraj Jewellers Catalogue</span>
                </div>
                <h3>Explore All Categories</h3>
                <p className="sbc-modal-subtitle">Browse through our complete catalogue of exquisite designs</p>
              </div>
              <button 
                className="sbc-modal-close" 
                onClick={() => setShowAllModal(false)}
                title="Close (Esc)"
              >
                <X size={20} />
              </button>
            </div>

            {/* Filter Controls: Search & Tabs */}
            <div className="sbc-modal-toolbar">
              <div className="sbc-modal-search-box">
                <Search size={18} className="sbc-search-icon" />
                <input
                  type="text"
                  placeholder="Search categories (e.g. Choker, Jhumka, Bangle, Ring...)"
                  value={modalSearch}
                  onChange={(e) => setModalSearch(e.target.value)}
                  autoFocus
                />
                {modalSearch && (
                  <button className="sbc-search-clear" onClick={() => setModalSearch('')}>
                    &times;
                  </button>
                )}
              </div>

              {categoryTree?.length > 1 && (
                <div className="sbc-modal-tabs">
                  <button
                    className={`sbc-tab-btn ${activeParentTab === 'ALL' ? 'active' : ''}`}
                    onClick={() => setActiveParentTab('ALL')}
                  >
                    <Layers size={14} />
                    <span>All Collections</span>
                  </button>
                  {categoryTree.map((parent) => (
                    <button
                      key={parent.id}
                      className={`sbc-tab-btn ${activeParentTab === parent.id ? 'active' : ''}`}
                      onClick={() => setActiveParentTab(parent.id)}
                    >
                      {parent.name}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Modal Catalogue Body */}
            <div className="sbc-modal-body">
              {filteredCategorySections.length === 0 ? (
                <div className="sbc-modal-empty">
                  <div className="sbc-empty-icon">🔍</div>
                  <h4>No matching categories found</h4>
                  <p>Try searching for "Necklace", "Earrings", "Rings" or clear your search query.</p>
                  <button className="sbc-reset-btn" onClick={() => { setModalSearch(''); setActiveParentTab('ALL'); }}>
                    Clear Search Filter
                  </button>
                </div>
              ) : (
                filteredCategorySections.map((parent) => (
                  <div key={parent.id} className="sbc-modal-section">
                    <div className="sbc-section-header">
                      <span className="section-dot" />
                      <h4 className="sbc-modal-section-title">{parent.name} Collection</h4>
                      <span className="section-badge">{parent.children?.length || 0} Categories</span>
                    </div>
                    <div className="sbc-modal-grid">
                      {parent.children?.map((child) => (
                        <div key={child.id} className="sbc-modal-card">
                          <div 
                            className="sbc-modal-card-top"
                            onClick={() => {
                              navigate(`/category/${encodeURIComponent(child.name)}`);
                              setShowAllModal(false);
                            }}
                          >
                            <span className="sbc-card-icon">✦</span>
                            <div className="sbc-card-info">
                              <span className="sbc-card-title">{formatCategoryName(child.name)}</span>
                              <span className="sbc-card-subcount">
                                {child.children?.length ? `${child.children.length} types` : 'Explore collection'}
                              </span>
                            </div>
                            <div className="sbc-card-arrow" title="View Category">
                              <ArrowRight size={16} />
                            </div>
                          </div>

                          <div className="sbc-modal-card-links">
                            {child.children && child.children.length > 0 ? (
                              child.children.map((sub) => (
                                <button
                                  key={sub.id}
                                  className="sbc-modal-sub-chip"
                                  onClick={() => {
                                    navigate(`/category/${encodeURIComponent(sub.name)}`);
                                    setShowAllModal(false);
                                  }}
                                >
                                  <span className="chip-bullet">•</span>
                                  <span>{formatCategoryName(sub.name)}</span>
                                </button>
                              ))
                            ) : (
                              <button
                                className="sbc-modal-sub-chip primary-chip"
                                onClick={() => {
                                  navigate(`/category/${encodeURIComponent(child.name)}`);
                                  setShowAllModal(false);
                                }}
                              >
                                <span>Explore {formatCategoryName(child.name)}</span>
                                <ArrowRight size={12} />
                              </button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>,
        document.body
      )}
    </section>
  );
};

export default ShopByCategory;
