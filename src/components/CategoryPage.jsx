import React, { useMemo, useState, useEffect } from "react";
import { useParams, useNavigate, useLocation, Link } from "react-router-dom";
import { useQuery } from '@tanstack/react-query';
import { Helmet } from 'react-helmet-async';
import { Heart } from 'lucide-react';
import apiClient, { getImageUrl } from "../api/apiClient";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { useCategories } from "../context/CategoryContext";
import "./CategoryPage.css";

const CategoryPage = () => {
  const { categoryName } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { getGoldRateForPurity, addToCart, isInWishlist, toggleWishlist, setIsCartOpen, setIsAuthOpen } = useCart();
  const { user } = useAuth();
  const { allCategories, loading: loadingCategories } = useCategories();
  // Get maxPrice from query params
  const queryParams = new URLSearchParams(location.search);
  const maxPrice = parseInt(queryParams.get("maxPrice")) || Infinity;
  
  const [page, setPage] = useState(1);
  
  // Reset page when category changes
  useEffect(() => {
    setPage(1);
  }, [categoryName]);

  const matchingCategories = useMemo(() => {
    if (!categoryName) return [];
    const raw = decodeURIComponent(categoryName).trim().toLowerCase();

    // Reserved pseudo-categories that should never fall back to substring matching
    const reservedNames = [
      'all', 'jewellery', 'jewelry', 'new arrivals', 'new arrival',
      'bestsellers', 'best sellers', 'bestseller', 'trending',
      'gifting', 'gifts', 'gift', 'wedding', 'engagement',
      'anniversary', 'festivals', 'festival', 'festive',
      'daily wear', 'daily'
    ];

    if (reservedNames.includes(raw)) {
      return [];
    }

    // 1. All exact name matches across metals (e.g. Gold "Baby ring", Silver "baby ring")
    let matches = allCategories.filter(c => c.name?.trim().toLowerCase() === raw);
    if (matches.length > 0) return matches;

    // 2. Singular / Plural / Spelling Variations
    const aliases = {
      'bangles': ['bengle', 'bangle', 'bangles', 'chur', 'bala'],
      'bengle': ['bangles', 'bangle'],
      'bangle': ['bengle', 'bangles'],
      'rings': ['finger ring', 'gents ring', 'ladies ring', 'ring', 'rings'],
      'ring': ['finger ring', 'gents ring', 'ladies ring', 'ring'],
      'earrings': ['earring', 'earrings'],
      'earring': ['earrings', 'earring'],
      'pendants': ['pendent', 'pendant', 'pendants'],
      'pendent': ['pendants', 'pendant'],
      'pendant': ['pendants', 'pendent'],
      'chains': ['chain', 'chains'],
      'chain': ['chains', 'chain'],
      'gifting': ['gifts', 'gift', 'gifting'],
      'gifts': ['gifting', 'gift', 'gifts'],
      'gold coins': ['gold coin', 'coin', 'gold coins'],
      'diamond': ['diamond', 'diamonds'],
    };

    const targetAliases = aliases[raw] || [];
    if (targetAliases.length > 0) {
      matches = allCategories.filter(c => {
        const cNorm = c.name?.trim().toLowerCase();
        return targetAliases.includes(cNorm);
      });
      if (matches.length > 0) return matches;
    }

    // 3. Substring matching fallback (only for search terms > 2 chars)
    if (raw.length <= 2) return [];

    return allCategories.filter(c => {
      const cNorm = c.name?.trim().toLowerCase();
      return cNorm && (cNorm.includes(raw) || raw.includes(cNorm));
    });
  }, [allCategories, categoryName]);

  const currentCategory = matchingCategories[0] || null;
  const catIdsArray = matchingCategories.map(c => c.id);

  const formatTitle = (name) => {
    if (!name) return 'All Jewellery';
    const lower = name.trim().toLowerCase();
    if (lower === 'all') return 'All Jewellery';
    if (lower === 'new arrivals' || lower === 'new arrival') return 'New Arrivals';
    if (lower === 'bestsellers' || lower === 'bestseller') return 'Bestsellers';
    if (lower === 'gifting' || lower === 'gifts') return 'Gifting Collection';
    return name;
  };

  const activeCategory = currentCategory?.name ? currentCategory.name : formatTitle(categoryName);

  const fetchCategoryProducts = async ({ queryKey }) => {
    const [, catName, catIds, currentPage] = queryKey;
    let url = `/products?page=${currentPage}&limit=12`;
    
    const decoded = catName ? decodeURIComponent(catName).trim().toLowerCase() : '';

    const tagMap = {
      'new arrivals': 'new_arrival',
      'new arrival': 'new_arrival',
      'bestsellers': 'bestseller',
      'best sellers': 'bestseller',
      'bestseller': 'bestseller',
      'trending': 'trending',
      'gifting': 'gifting',
      'gifts': 'gifting',
      'gift': 'gifting',
      'wedding': 'wedding',
      'engagement': 'engagement',
      'anniversary': 'anniversary',
      'festivals': 'festival',
      'festival': 'festival',
      'festive': 'festival',
      'daily wear': 'daily_wear',
      'daily': 'daily_wear',
    };

    if (decoded === 'all') {
      // Fetch all products, don't append query filters
    } else if (tagMap[decoded]) {
      const targetTag = tagMap[decoded];
      const tagRes = await apiClient.get(`/products?page=${currentPage}&limit=12&tag=${targetTag}`);
      const tagData = tagRes?.data;
      let list = Array.isArray(tagData) ? tagData
                 : Array.isArray(tagData?.products) ? tagData.products
                 : Array.isArray(tagData?.data) ? tagData.data
                 : [];
      if (list.length === 0) {
        const searchRes = await apiClient.get(`/products?page=${currentPage}&limit=12&search=${encodeURIComponent(catName)}`);
        const searchData = searchRes?.data;
        const searchList = Array.isArray(searchData) ? searchData
                         : Array.isArray(searchData?.products) ? searchData.products
                         : Array.isArray(searchData?.data) ? searchData.data
                         : [];
        if (searchList.length > 0) list = searchList;
      }
      return {
        list,
        total: tagData?.meta?.total ?? list.length,
        totalPages: tagData?.meta?.totalPages ?? 1
      };
    } else if (Array.isArray(catIds) && catIds.length > 0) {
      for (const id of catIds) {
        try {
          const testRes = await apiClient.get(`/products?page=${currentPage}&limit=12&categoryId=${id}`);
          const testData = testRes?.data;
          const testList = Array.isArray(testData) ? testData
                         : Array.isArray(testData?.products) ? testData.products
                         : Array.isArray(testData?.data) ? testData.data
                         : [];
          if (testList.length > 0) {
            return {
              list: testList,
              total: testData?.meta?.total ?? testList.length,
              totalPages: testData?.meta?.totalPages ?? 1
            };
          }
        } catch (e) {
          console.error('Category query failed for id', id, e);
        }
      }
      url += `&categoryId=${catIds[0]}`;
    } else if (catName) {
      url += `&search=${encodeURIComponent(catName)}`;
    }

    const productsRes = await apiClient.get(url);
    const data = productsRes?.data;
    const list = Array.isArray(data) ? data
               : Array.isArray(data?.products) ? data.products
               : Array.isArray(data?.data) ? data.data
               : [];

    return {
      list,
      total: data?.meta?.total ?? list.length,
      totalPages: data?.meta?.totalPages ?? 1
    };
  };

  const { data, isLoading: loadingProducts } = useQuery({
    queryKey: ['categoryProducts', categoryName, catIdsArray, page],
    queryFn: fetchCategoryProducts,
    enabled: !loadingCategories, // Wait for categories to load
    staleTime: 0,
    refetchOnMount: 'always',
  });

  const products = data?.list || [];
  const designCount = data?.total || 0;

  const calculatePrice = (product) => {
    if (!product) return 0;
    if (product.basePrice) return product.basePrice;
    const rate = getGoldRateForPurity(product.purity);
    const metalPrice = (product.weight || 0) * ((rate || 0) / 10);
    const makingChargeAmount = product.makingChargeType === 'PERCENTAGE'
      ? (metalPrice * (product.makingCharges || 0)) / 100
      : (product.makingCharges || 0);
    return Math.round(metalPrice + makingChargeAmount) || 0;
  };

  const renderSkeletons = () => (
    <div className="category-products-grid">
      {[1, 2, 3, 4, 5, 6].map(i => (
        <div key={i} className="category-product-card skeleton" style={{ height: '380px', background: '#f5f5f5', borderRadius: '14px', animation: 'pulse 1.5s infinite' }}></div>
      ))}
    </div>
  );

  return (
    <div className="category-page-container">
      <Helmet>
        <title>{activeCategory} | Rupraj Jewellers</title>
        <meta name="description" content={`Shop the latest ${activeCategory} collection at Rupraj Jewellers. Premium gold, silver, and diamond designs curated for you.`} />
      </Helmet>

      {/* Top Header */}
      <div className="category-page-top">
        <div className="cat-breadcrumb">
          <Link to="/" style={{ textDecoration: 'none', color: 'inherit' }}>Home</Link> {" > "} <span>{activeCategory}</span>
          {maxPrice !== Infinity && <span> {" > "} Under ₹{maxPrice.toLocaleString()}</span>}
        </div>

        <div className="cat-header-title">
          <h2>
            {activeCategory}
            {maxPrice !== Infinity && <span style={{ fontSize: '1.2rem', color: '#666', fontWeight: 400, marginLeft: '10px' }}>(Under ₹{maxPrice.toLocaleString()})</span>}
          </h2>
          <span className="cat-design-count">{designCount} Designs</span>
        </div>
      </div>

      {/* Subcategories / Filters */}
      {currentCategory?.children?.length > 0 && (
        <div className="cat-filters-row">
          {currentCategory.children.map((sub) => (
            <button 
              key={sub.id} 
              className="cat-filter-pill"
              onClick={() => navigate(`/category/${encodeURIComponent(sub.name)}`)}
            >
              {sub.name}
            </button>
          ))}
        </div>
      )}

      {/* Products Grid */}
      {loadingProducts || loadingCategories ? renderSkeletons() : (
        <div className="category-products-grid">
          {products.length > 0 ? products.filter(p => calculatePrice(p) <= maxPrice).map((product) => {
            const price = calculatePrice(product);
            const inWishlist = isInWishlist(product.id);
            return (
              <div
                key={product.id}
                className="category-product-card"
                onClick={() => navigate(`/product/${product.id}`)}
              >
                <div className="cat-product-img-wrapper">
                  {product.stock <= 0 && <div className="cat-product-badge out-of-stock">OUT OF STOCK</div>}
                  {product.stock > 0 && product.stock <= 5 && <div className="cat-product-badge low-stock">ONLY {product.stock} LEFT</div>}

                  <img
                    src={product.images && product.images.length > 0 ? getImageUrl(product.images[0]) : '/assets/placeholder.svg'}
                    alt={product.name}
                    loading="lazy"
                    onError={(e) => { e.target.onerror = null; e.target.src = '/assets/placeholder.svg'; }}
                  />

                  <button
                    className="cat-scan-btn"
                    onClick={(e) => e.stopPropagation()}
                  >
                    🔍
                  </button>

                  <div className="cat-img-dots">
                    {product.images?.slice(0, 3).map((_, i) => (
                      <span key={i} className={`dot ${i === 0 ? 'active' : ''}`}></span>
                    ))}
                  </div>
                </div>

                <div className="cat-product-details">
                  <div className="cat-product-price">
                    ₹{price.toLocaleString("en-IN")}
                  </div>

                  <h4 className="cat-product-title">
                    {product.name}
                  </h4>

                  <div className="cat-product-actions">
                    <button
                      className="add-to-cart-btn"
                      disabled={product.stock <= 0}
                      onClick={async (e) => {
                        e.stopPropagation();
                        if (!user) {
                          setIsAuthOpen(true);
                          return;
                        }
                        try {
                          await addToCart(product.id);
                          setIsCartOpen(true);
                        } catch (err) {
                          if (err?.response?.status === 401) {
                            setIsAuthOpen(true);
                          }
                        }
                      }}
                    >
                      Add to Bag
                    </button>

                    <button
                      className={`wishlist-btn ${inWishlist ? 'wishlisted' : ''}`}
                      onClick={async (e) => {
                        e.stopPropagation();
                        if (!user) {
                          setIsAuthOpen(true);
                          return;
                        }
                        try {
                          await toggleWishlist(product.id);
                        } catch (err) {
                          console.warn('Wishlist toggle failed', err);
                        }
                      }}
                      title={inWishlist ? "Remove from Wishlist" : "Add to Wishlist"}
                    >
                      <Heart size={18} fill={inWishlist ? '#c20000' : 'none'} color={inWishlist ? '#c20000' : '#666'} />
                    </button>
                  </div>
                </div>
              </div>
            );
          }) : (
            <div className="no-products-msg">
               <h3>No designs found in this category yet.</h3>
               <p>Check back soon for our latest collections!</p>
            </div>
          )}
        </div>
      )}

      {/* Pagination Controls */}
      {data?.totalPages > 1 && (
        <div className="cat-pagination">
          <button 
            className="cat-page-btn"
            disabled={page === 1} 
            onClick={() => {
              setPage(p => p - 1);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            ← Previous
          </button>
          <span className="cat-page-info">Page {page} of {data.totalPages}</span>
          <button 
            className="cat-page-btn"
            disabled={page === data.totalPages} 
            onClick={() => {
              setPage(p => p + 1);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            Next →
          </button>
        </div>
      )}

    </div>
  );
};

export default CategoryPage;
