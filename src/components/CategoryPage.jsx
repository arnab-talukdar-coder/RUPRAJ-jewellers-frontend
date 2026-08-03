import React, { useMemo, useState, useEffect } from "react";
import { useParams, useNavigate, useLocation, Link } from "react-router-dom";
import { useQuery } from '@tanstack/react-query';
import { Helmet } from 'react-helmet-async';
import apiClient, { getImageUrl } from "../api/apiClient";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { useCategories } from "../context/CategoryContext";
import "./CategoryPage.css";

const CategoryPage = () => {
  const { categoryName } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { getGoldRateForPurity, addToCart, setIsCartOpen, setIsAuthOpen } = useCart();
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

  const currentCategory = useMemo(() => {
    if (!categoryName) return null;
    const raw = decodeURIComponent(categoryName).trim().toLowerCase();
    
    // 1. Exact match
    let found = allCategories.find(c => c.name?.trim().toLowerCase() === raw);
    if (found) return found;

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
    found = allCategories.find(c => {
      const cNorm = c.name?.trim().toLowerCase();
      return targetAliases.includes(cNorm);
    });
    if (found) return found;

    // 3. Substring matching fallback
    return allCategories.find(c => {
      const cNorm = c.name?.trim().toLowerCase();
      return cNorm && (cNorm.includes(raw) || raw.includes(cNorm));
    }) || null;
  }, [allCategories, categoryName]);

  const activeCategory = currentCategory?.name || categoryName || "Jewellery";

  const fetchCategoryProducts = async ({ queryKey }) => {
    const [, catName, catId, currentPage] = queryKey;
    let url = `/products?page=${currentPage}&limit=12`;
    
    const decoded = catName ? decodeURIComponent(catName).trim().toLowerCase() : '';

    if (decoded === 'all') {
      // Fetch all products, don't append query filters
    } else if (decoded === 'new arrivals') {
      url += `&tag=new_arrival`;
    } else if (decoded === 'bestsellers' || decoded === 'best sellers') {
      url += `&tag=bestseller`;
    } else if (decoded === 'gifting' || decoded === 'gifts') {
      url += `&tag=gifting`;
    } else if (catId) {
      url += `&categoryId=${catId}`;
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
    queryKey: ['categoryProducts', categoryName, currentCategory?.id, page],
    queryFn: fetchCategoryProducts,
    enabled: !loadingCategories, // Wait for categories to load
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
                    src={product.images && product.images.length > 0 ? getImageUrl(product.images[0]) : '/assets/placeholder.png'}
                    alt={product.name}
                    loading="lazy"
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
                          console.warn('Add to cart failed');
                        }
                      }}
                    >
                      Add to Bag
                    </button>

                    <button
                      className="wishlist-btn"
                      onClick={(e) => e.stopPropagation()}
                    >
                      ❤️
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
