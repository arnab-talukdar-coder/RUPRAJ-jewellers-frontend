import React from 'react';
import { Heart, ShoppingCart, Trash2, Package } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { getImageUrl } from '../api/apiClient';
import './WishlistPage.css';

const WishlistPage = () => {
    const { wishlist, removeFromWishlist, addToCart, getGoldRateForPurity } = useCart();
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
        try { await addToCart(productId); } catch (e) { /* context handles */ }
    };

    const handleRemove = async (productId) => {
        try { await removeFromWishlist(productId); } catch (e) { /* context handles */ }
    };

    return (
        <div className="wishlist-page">
            <div className="wishlist-header">
                <h1>My Wishlist</h1>
                <p>{wishlist.length} {wishlist.length === 1 ? 'item' : 'items'} saved</p>
            </div>

            {wishlist.length === 0 ? (
                <div className="wishlist-empty">
                    <Heart size={72} />
                    <h3>Your wishlist is empty</h3>
                    <p>Save your favourite pieces to revisit them later.</p>
                    <button className="wishlist-empty-btn" onClick={() => navigate('/')}>
                        Explore Jewellery
                    </button>
                </div>
            ) : (
                <div className="wishlist-grid">
                    {wishlist.map(item => {
                        const product = item.product || item;
                        const productId = item.productId || product.id;
                        const price = getPrice(product);
                        const imgSrc = product.images?.length > 0 ? getImageUrl(product.images[0]) : null;

                        return (
                            <div key={item.id || productId} className="wishlist-card">
                                {imgSrc
                                    ? <img src={imgSrc} alt={product.name} className="wishlist-card-img" onClick={() => navigate(`/product/${productId}`)} />
                                    : <div className="wishlist-card-img-placeholder" onClick={() => navigate(`/product/${productId}`)}><Package size={40} /></div>
                                }
                                <div className="wishlist-card-body">
                                    <div className="wishlist-card-name">{product.name || 'Product'}</div>
                                    <div className="wishlist-card-price">₹{price.toLocaleString('en-IN')}</div>
                                    <div className="wishlist-card-meta">{product.metalType} · {product.purity} · {product.weight}g</div>
                                    <div className="wishlist-card-actions">
                                        <button
                                            className="wishlist-add-cart-btn"
                                            onClick={() => handleAddToCart(productId)}
                                            disabled={product.stock <= 0}
                                        >
                                            <ShoppingCart size={16} />
                                            {product.stock <= 0 ? 'Out of Stock' : 'Add to Cart'}
                                        </button>
                                        <button className="wishlist-remove-btn" onClick={() => handleRemove(productId)}>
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
