import React from 'react';
import { Heart, ShoppingBag, Trash2, Package, Sparkles, ArrowRight } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { getImageUrl } from '../api/apiClient';
import './WishlistPage.css';

const FALLBACK_IMAGES = [
    'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?w=600&q=80',
    'https://images.unsplash.com/photo-1628886237095-2ea8ed4ed05f?w=600&q=80',
    'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600&q=80',
    'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&q=80',
];

const parseImages = (imgs) => {
    if (!imgs) return [];
    if (Array.isArray(imgs)) return imgs;
    if (typeof imgs === 'string') {
        try {
            const parsed = JSON.parse(imgs);
            if (Array.isArray(parsed)) return parsed;
            return [imgs];
        } catch {
            return [imgs];
        }
    }
    return [];
};

const WishlistPage = () => {
    const { wishlist, removeFromWishlist, addToCart, getGoldRateForPurity, setIsCartOpen } = useCart();
    const navigate = useNavigate();

    const getPrice = (product) => {
        if (!product) return 0;
        if (product.finalPrice) return product.finalPrice;
        if (product.basePrice) return product.basePrice;
        const metalPrice = (product.weight || 0) * ((getGoldRateForPurity(product.purity) || 0) / 10);
        const makingChargeAmount = product.makingChargeType === 'PERCENTAGE'
            ? (metalPrice * (product.makingCharges || 0)) / 100
            : (product.makingCharges || 0);
        return Math.round(metalPrice + makingChargeAmount);
    };

    const handleAddToCart = async (productId) => {
        try {
            await addToCart(productId);
            setIsCartOpen(true);
        } catch (e) {
            console.error('Failed to add to cart:', e);
        }
    };

    const handleRemove = async (productId) => {
        try {
            await removeFromWishlist(productId);
        } catch (e) {
            console.error('Failed to remove from wishlist:', e);
        }
    };

    const items = Array.isArray(wishlist) ? wishlist : [];

    return (
        <div className="wishlist-page">
            <div className="wishlist-header">
                <div className="wishlist-eyebrow">
                    <Sparkles size={14} />
                    <span>Personal Collection</span>
                    <Sparkles size={14} />
                </div>
                <h1>My Wishlist</h1>
                <p className="wishlist-count">{items.length} {items.length === 1 ? 'favourite design' : 'favourite designs'} saved</p>
            </div>

            {items.length === 0 ? (
                <div className="wishlist-empty">
                    <div className="wishlist-empty-icon">
                        <Heart size={42} />
                    </div>
                    <h2>Your wishlist is empty</h2>
                    <p>Save your favourite handcrafted gold & diamond pieces to revisit them anytime.</p>
                    <Link to="/" className="shop-now-btn">
                        Explore Collections <ArrowRight size={16} />
                    </Link>
                </div>
            ) : (
                <div className="wishlist-grid">
                    {items.map((item, idx) => {
                        const product = item.product || item;
                        const productId = item.productId || product.id;
                        const price = getPrice(product);
                        const imageList = parseImages(product.images);
                        const imgSrc = imageList.length > 0
                            ? getImageUrl(imageList[0])
                            : FALLBACK_IMAGES[idx % FALLBACK_IMAGES.length];

                        return (
                            <div key={item.id || productId} className="wishlist-card">
                                <div className="wishlist-card-img-wrap" onClick={() => navigate(`/product/${productId}`)}>
                                    <img
                                        src={imgSrc}
                                        alt={product.name || 'Jewellery'}
                                        className="wishlist-card-img"
                                        onError={(e) => {
                                            e.target.src = FALLBACK_IMAGES[idx % FALLBACK_IMAGES.length];
                                        }}
                                    />
                                    {product.purity && (
                                        <span className="wishlist-purity-badge">{product.purity.toUpperCase()}</span>
                                    )}
                                </div>
                                <div className="wishlist-card-body">
                                    <h3 className="wishlist-card-name" onClick={() => navigate(`/product/${productId}`)}>
                                        {product.name || 'Handcrafted Jewellery'}
                                    </h3>
                                    <div className="wishlist-card-price">₹{price.toLocaleString('en-IN')}</div>
                                    <div className="wishlist-card-meta">
                                        {[product.metalType, product.purity, product.weight ? `${product.weight}g` : '']
                                            .filter(Boolean)
                                            .join(' · ')}
                                    </div>
                                    <div className="wishlist-card-actions">
                                        <button
                                            className="wishlist-add-cart-btn"
                                            onClick={() => handleAddToCart(productId)}
                                            disabled={product.stock <= 0}
                                        >
                                            <ShoppingBag size={16} />
                                            {product.stock <= 0 ? 'Out of Stock' : 'Add to Bag'}
                                        </button>
                                        <button
                                            className="wishlist-remove-btn"
                                            onClick={() => handleRemove(productId)}
                                            title="Remove from Wishlist"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
};

export default WishlistPage;
