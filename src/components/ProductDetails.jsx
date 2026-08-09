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
  Ruler,
  X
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
  const [showSizeGuide, setShowSizeGuide] = useState(false);
  const [sizeGuideTab, setSizeGuideTab] = useState('rings');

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
            <div className="sku-badge">✦ RUPRAJ EXCLUSIVE &bull; SKU: {product.id}</div>
            <h1 className="title-display">{product.name}</h1>
            <div className="price-container">
              <div className="price-main-wrapper">
                <span className="currency">₹</span>
                <span className="amount">{(grandTotal * quantity).toLocaleString('en-IN')}</span>
              </div>
              <div className="tax-hint">Price includes 3% GST (₹{(gstAmount * quantity).toLocaleString('en-IN')})</div>
            </div>
          </div>

          <div className="summary-ratings">
            <div className="stars">
              {[1, 2, 3, 4, 5].map(n => <Star key={n} size={16} fill={n <= 4 ? "#d4af37" : "none"} stroke="#d4af37" />)}
            </div>
            <span className="count">4.0 ({reviews.length} Verified Reviews)</span>
          </div>

          <div className="specs-preview">
            <div className="pill"><span>Metal:</span> {product.metalType} ({product.purity})</div>
            <div className="pill"><span>Net Weight:</span> {product.weight}g</div>
            <div className="pill badge-gold"><span>✦</span> BIS Hallmarked</div>
          </div>

          <div className="action-cluster">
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
            <button 
              className={`u-link ${showSizeGuide ? 'active' : ''}`} 
              onClick={() => setShowSizeGuide(!showSizeGuide)}
            >
              <Ruler size={17} className="sg-ruler-icon" /> Size Guide {showSizeGuide ? '▲' : '▼'}
            </button>
          </div>

          {/* INLINE SIZE GUIDE SECTION */}
          {showSizeGuide && (
            <div className="sg-inline-card">
              <div className="sg-inline-header">
                <div className="sg-title-wrap">
                  <Ruler size={18} className="sg-icon" />
                  <h4>Size Chart</h4>
                </div>
                <div className="sg-inline-tabs">
                  <button 
                    className={`sg-tab ${sizeGuideTab === 'rings' ? 'active' : ''}`}
                    onClick={() => setSizeGuideTab('rings')}
                  >
                    Rings
                  </button>
                  <button 
                    className={`sg-tab ${sizeGuideTab === 'bangles' ? 'active' : ''}`}
                    onClick={() => setSizeGuideTab('bangles')}
                  >
                    Bangles
                  </button>
                  <button 
                    className={`sg-tab ${sizeGuideTab === 'necklaces' ? 'active' : ''}`}
                    onClick={() => setSizeGuideTab('necklaces')}
                  >
                    Necklaces
                  </button>
                </div>
              </div>

              <div className="sg-inline-body">
                {sizeGuideTab === 'rings' && (
                  <div className="sg-table-wrap">
                    <p className="sg-intro">Measure inner diameter of a ring or string around finger.</p>
                    <table className="sg-table">
                      <thead>
                        <tr>
                          <th>Indian Size</th>
                          <th>Diameter (mm)</th>
                          <th>Circumference</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr><td>Size 10</td><td>15.7 mm</td><td>49.3 mm</td></tr>
                        <tr><td>Size 12</td><td>16.5 mm</td><td>51.8 mm</td></tr>
                        <tr><td>Size 14</td><td>17.3 mm</td><td>54.4 mm</td></tr>
                        <tr><td>Size 16</td><td>18.1 mm</td><td>56.9 mm</td></tr>
                        <tr><td>Size 18</td><td>18.9 mm</td><td>59.5 mm</td></tr>
                        <tr><td>Size 20</td><td>19.8 mm</td><td>62.2 mm</td></tr>
                      </tbody>
                    </table>
                  </div>
                )}

                {sizeGuideTab === 'bangles' && (
                  <div className="sg-table-wrap">
                    <p className="sg-intro">Inner diameter measurements for standard bangle sizes.</p>
                    <table className="sg-table">
                      <thead>
                        <tr>
                          <th>Bangle Size</th>
                          <th>Diameter (Inches)</th>
                          <th>Diameter (mm)</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr><td>2-2 (XS)</td><td>2.12"</td><td>54.0 mm</td></tr>
                        <tr><td>2-4 (S)</td><td>2.25"</td><td>57.2 mm</td></tr>
                        <tr><td>2-6 (M)</td><td>2.37"</td><td>60.3 mm</td></tr>
                        <tr><td>2-8 (L)</td><td>2.50"</td><td>63.5 mm</td></tr>
                        <tr><td>2-10 (XL)</td><td>2.62"</td><td>66.7 mm</td></tr>
                      </tbody>
                    </table>
                  </div>
                )}

                {sizeGuideTab === 'necklaces' && (
                  <div className="sg-table-wrap">
                    <p className="sg-intro">Standard necklace length and placement guide.</p>
                    <table className="sg-table">
                      <thead>
                        <tr>
                          <th>Style</th>
                          <th>Length (Inches)</th>
                          <th>Placement</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr><td>Choker</td><td>14" - 16"</td><td>High on neck</td></tr>
                        <tr><td>Princess</td><td>18"</td><td>Collarbone</td></tr>
                        <tr><td>Matinee</td><td>20" - 24"</td><td>Above bust</td></tr>
                        <tr><td>Opera</td><td>28" - 32"</td><td>Below bust</td></tr>
                        <tr><td>Sitahar</td><td>36"+</td><td>Waist line</td></tr>
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          )}

          <div className="trust-ribbon-bar">
            <div className="t-item"><Truck size={18} /> Free Delivery</div>
            <div className="t-item"><RotateCcw size={18} /> 7-Day Returns</div>
            <div className="t-item"><ShieldCheck size={18} /> BIS Certified</div>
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
              <div className="p-line gold-value"><span><strong>GOLD Value ( {product.weight}g x ₹{(getGoldRateForPurity(product.purity) / 10)?.toLocaleString('en-IN')}/g )</strong></span> <span>₹{Math.round(product.weight * (getGoldRateForPurity(product.purity) / 10)).toLocaleString('en-IN')}</span></div>
              <div className="p-line making-charge"><span>Making Charges{product.makingChargeType === 'PERCENTAGE' ? ` (${product.makingCharges}%)` : ''}</span> <span>₹{(product.makingChargeType === 'PERCENTAGE' ? Math.round(product.weight * (getGoldRateForPurity(product.purity) / 10) * product.makingCharges / 100) : product.makingCharges)?.toLocaleString('en-IN')}</span></div>
              <div className="p-line subtotal"><span>Subtotal</span> <span>₹{currentPrice.toLocaleString('en-IN')}</span></div>
              <div className="p-line tax"><span>GST (3%)</span> <span>₹{gstAmount.toLocaleString('en-IN')}</span></div>
              <div className="p-line total"><span><strong>Total Price</strong></span> <span>₹{grandTotal.toLocaleString('en-IN')}</span></div>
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