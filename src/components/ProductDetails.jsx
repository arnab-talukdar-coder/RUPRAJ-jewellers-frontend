import React, { useState, useEffect } from "react";
import { useQuery } from '@tanstack/react-query';
import { Helmet } from 'react-helmet-async';
import { useParams } from "react-router-dom";
import apiClient, { getImageUrl } from "../api/apiClient";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import {
  MapPin,
  Droplets,
  Flower2,
  Archive,
  Sparkles,
  ShoppingCart,
  Heart,
  Share2,
  CheckCircle2,
  ShieldCheck,
  Award,
  Lock,
  Gem,
  Star,
  Send,
  ChevronLeft,
  ChevronRight,
  Info,
  Gift,
  Truck,
  RotateCcw,
  Ruler
} from "lucide-react";
import "./ProductDetails.css";

const ProductDetails = () => {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState("details");
  const { getGoldRateForPurity, addToCart, isInWishlist, toggleWishlist, wishlist, setIsCartOpen, setIsAuthOpen } = useCart();
  const { user } = useAuth();
  const { showToast } = useToast();
  const [activeImg, setActiveImg] = useState(0);
  const [quantity, setQuantity] = useState(1);

  const wishlisted = isInWishlist(id);

  const fetchProductDetails = async () => {
    const response = await apiClient.get(`/products/${id}`);
    const data = response?.data;
    const prod = data?.product ?? data ?? null;
    if (!prod) throw new Error("Product not found");
    return prod;
  };

  const { data: product, isLoading: loading } = useQuery({
    queryKey: ['product', id],
    queryFn: fetchProductDetails,
  });

  const fetchProductReviews = async () => {
    const response = await apiClient.get(`/reviews/product/${id}`);
    const data = response?.data;
    return Array.isArray(data) ? data : (Array.isArray(data?.reviews) ? data.reviews : []);
  };

  const { data: reviews = [] } = useQuery({
    queryKey: ['reviews', id],
    queryFn: fetchProductReviews,
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  const calculatePrice = (p) => {
    if (!p) return 0;
    if (p.basePrice) return p.basePrice;
    const rate = getGoldRateForPurity(p.purity);
    const metalPrice = (p.weight || 0) * ((rate || 0) / 10);
    const makingChargeAmount = p.makingChargeType === 'PERCENTAGE'
      ? (metalPrice * (p.makingCharges || 0)) / 100
      : (p.makingCharges || 0);
    const total = metalPrice + makingChargeAmount;
    return Math.round(total) || 0;
  };

  const handleAddToCart = async () => {
    if (!user) return setIsAuthOpen(true);
    try {
      await addToCart(product.id, quantity);
      showToast(`${quantity} item(s) added to cart!`, 'success');
      setIsCartOpen(true);
    } catch (e) {
      if (e?.response?.status === 401) {
        setIsAuthOpen(true);
      } else {
        showToast('Failed to add to cart', 'error');
      }
    }
  };

  if (loading) return <div className="loading-screen">Preparing your jewellery...</div>;
  if (!product) return <div className="error-screen">Product not found.</div>;

  const currentPrice = calculatePrice(product);
  const gstAmount = Math.round(currentPrice * 0.03);
  const grandTotal = currentPrice + gstAmount;

  return (
    <div className="product-page">
      <Helmet>
        <title>{product.name} | Rupraj Jewellers</title>
      </Helmet>

      {/* TOP SECTION: GALLERY & INFO */}
      <div className="product-main-grid">
        <div className="product-gallery">
          {product.images && product.images.length > 1 && (
            <div className="vertical-thumbnails">
              {product.images.map((img, idx) => (
                <div
                  key={idx}
                  className={`thumb-node ${activeImg === idx ? 'active' : ''}`}
                  onClick={() => setActiveImg(idx)}
                >
                  <img src={getImageUrl(img)} alt="" onError={(e) => { e.target.onerror = null; e.target.src = '/assets/placeholder.svg'; }} />
                </div>
              ))}
            </div>
          )}
          <div className="main-display">
            <img src={getImageUrl(product.images?.[activeImg] || product.images?.[0])} alt={product.name} onError={(e) => { e.target.onerror = null; e.target.src = '/assets/placeholder.svg'; }} />
            <div className="image-zoom-overlay">Hover to Zoom</div>
          </div>
        </div>

        <div className="product-info-panel">
          <div className="info-header">
            <span className="sku-badge">Product SKU: {product.id}</span>
            <h1 className="title-display">{product.name}</h1>
            <div className="price-container">
              <span className="currency">₹</span>
              <span className="amount">{(grandTotal * quantity).toLocaleString('en-IN')}</span>
              <div className="tax-hint">Price includes 3% GST (₹{(gstAmount * quantity).toLocaleString('en-IN')})</div>
            </div>
          </div>

          <div className="summary-ratings">
            <div className="stars">
              {[1, 2, 3, 4, 5].map(n => <Star key={n} size={16} fill={n <= 4 ? "#c20000" : "none"} stroke="#c20000" />)}
            </div>
            <span className="count">4.0 ({reviews.length} Verified Reviews)</span>
          </div>

          <div className="specs-preview">
            <div className="pill"><span>Metal:</span> {product.metalType} ({product.purity})</div>
            <div className="pill"><span>Weight:</span> {product.weight}g</div>
          </div>

          <div className="action-cluster">
            {/* <div className="qty-box">
              <button onClick={() => setQuantity(q => Math.max(1, q - 1))}>-</button>
              <input type="number" value={quantity} readOnly />
              <button onClick={() => setQuantity(q => q + 1)}>+</button>
            </div> */}

            <button className="add-to-bag-btn" onClick={handleAddToCart}>
              <ShoppingCart size={20} /> Add to Shopping Bag
            </button>

            <div className="icon-actions">
              <button className={`circ-btn ${wishlisted ? 'active' : ''}`} onClick={() => toggleWishlist(product.id)}>
                <Heart size={20} fill={wishlisted ? "#c20000" : "none"} color={wishlisted ? "#c20000" : "currentColor"} />
              </button>
              <button className="circ-btn" onClick={() => navigator.clipboard.writeText(window.location.href)}>
                <Share2 size={20} />
              </button>
            </div>
          </div>

          <div className="utility-bar">
            <button className="u-link"><Ruler size={16} /> Size Guide</button>
            <button className="u-link"><Gift size={16} /> Gift Packaging</button>
          </div>

          <div className="trust-ribbon-bar">
            <div className="t-item"><Truck size={18} /> Free Delivery</div>
            <div className="t-item"><RotateCcw size={18} /> 14-Day Returns</div>
            <div className="t-item"><ShieldCheck size={18} /> BIS Certified</div>
          </div>

          <div className="pincode-section">
            <div className="p-label"><MapPin size={16} /> Delivery Availability</div>
            <div className="p-input">
              <input type="text" placeholder="Pincode" />
              <button>Check</button>
            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM SECTION: TABS */}
      <div className="luxury-tabs-overhaul">
        <div className="tabs-nav-bar">
          <button className={activeTab === 'details' ? 'active' : ''} onClick={() => setActiveTab('details')}>Product Details</button>
          <button className={activeTab === 'price' ? 'active' : ''} onClick={() => setActiveTab('price')}>Price Breakup</button>
          <button className={activeTab === 'reviews' ? 'active' : ''} onClick={() => setActiveTab('reviews')}>Verified Reviews</button>
        </div>

        <div className="tabs-body">
          {activeTab === 'details' && (
            <div className="details-view">
              <div className="v-col">
                <h4>Metal Details</h4>
                <div className="v-row"><span>Metal Type</span> <span>{product.metalType}</span></div>
                <div className="v-row"><span>Metal Purity</span> <span>{product.purity}</span></div>
                <div className="v-row"><span>Metal Weight</span> <span>{product.weight}g</span></div>
                <div className="v-row"><span>Metal Color</span> <span>{product.metalColor || 'Yellow Gold'}</span></div>
              </div>
              <div className="v-col description">
                <h4>Craftsmanship</h4>
                <p>{product.description || "A masterpiece of heritage and craftsmanship, this piece from Rupraj Jewellers is designed to celebrate the timeless beauty of pure gold and artisanal excellence. Every curve is polished to perfection to ensure you shine at every occasion."}</p>
              </div>
            </div>
          )}

          {activeTab === 'price' && (
            <div className="price-view">
              <div className="p-line gold-value"><span><strong>GOLD Value ( {product.weight} x {getGoldRateForPurity(product.purity) / 10} )</strong></span> <span>₹{Math.round(product.weight * (getGoldRateForPurity(product.purity) / 10)).toLocaleString('en-IN')}</span></div>
              <div className="p-line making-charge"><span>Making Charges{product.makingChargeType === 'PERCENTAGE' ? ` (${product.makingCharges}%)` : ''}</span> <span>₹{(product.makingChargeType === 'PERCENTAGE' ? Math.round(product.weight * (getGoldRateForPurity(product.purity) / 10) * product.makingCharges / 100) : product.makingCharges)?.toLocaleString('en-IN')}</span></div>
              <div className="p-line subtotal"><span>Subtotal</span> <span>₹{currentPrice.toLocaleString('en-IN')}</span></div>
              <div className="p-line tax"><span>GST (3%)</span> <span>₹{gstAmount.toLocaleString('en-IN')}</span></div>
              <div className="p-line total"><span><strong>Total</strong></span> <span>₹{grandTotal.toLocaleString('en-IN')}</span></div>
            </div>
          )}

          {activeTab === 'reviews' && (
            <div className="reviews-view">
              {reviews.length > 0 ? (
                reviews.map((r, i) => (
                  <div key={i} className="r-card">
                    <div className="r-meta">
                      <strong>{r.user?.name}</strong>
                      <span>{'★'.repeat(r.rating)}{'☆'.repeat(5 - r.rating)}</span>
                    </div>
                    <p>{r.comment}</p>
                  </div>
                ))
              ) : (
                <div className="empty-state">No reviews yet. Be the first to share your experience!</div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;