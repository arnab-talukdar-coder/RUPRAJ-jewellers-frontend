import React, { useState } from 'react';
import { X, ShoppingBag, Minus, Plus, Trash2, ArrowRight, Package } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { getImageUrl } from '../api/apiClient';
import './CartDrawer.css';

const CartDrawer = ({ isOpen, onClose }) => {
    const { cart, updateCartItem, removeFromCart, getGoldRateForPurity } = useCart();
    const { user } = useAuth();
    const navigate = useNavigate();
    const [closing, setClosing] = useState(false);
    const [loadingId, setLoadingId] = useState(null);

    if (!isOpen) return null;

    const handleClose = () => {
        setClosing(true);
        setTimeout(() => { setClosing(false); onClose(); }, 300);
    };

    const items = cart?.items || [];

    const getPrice = (item) => {
        const p = item.product;
        if (!p) return 0;
        if (p.finalPrice) return p.finalPrice;
        if (p.basePrice) return p.basePrice;
        const metalPrice = (p.weight || 0) * ((getGoldRateForPurity(p.purity) || 0) / 10);
        const makingChargeAmount = p.makingChargeType === 'PERCENTAGE'
            ? (metalPrice * (p.makingCharges || 0)) / 100
            : (p.makingCharges || 0);
        return Math.round(metalPrice + makingChargeAmount);
    };

    const totalAmount = items.reduce((sum, item) => sum + getPrice(item) * item.quantity, 0);

    const handleQty = async (itemId, newQty) => {
        if (newQty < 1) {
            handleRemove(itemId);
            return;
        }
        setLoadingId(itemId);
        try { await updateCartItem(itemId, newQty); } catch (e) { /* handled in context */ }
        setLoadingId(null);
    };

    const handleRemove = async (itemId) => {
        setLoadingId(itemId);
        try { await removeFromCart(itemId); } catch (e) { /* handled in context */ }
        setLoadingId(null);
    };

    const handleCheckout = () => {
        onClose();
        navigate('/checkout');
    };

    return (
        <>
            <div className={`cart-overlay ${closing ? 'closing' : ''}`} onClick={handleClose} />
            <div className={`cart-drawer ${closing ? 'closing' : ''}`}>
                {/* Header */}
                <div className="cart-drawer-header">
                    <h2>
                        <ShoppingBag size={22} />
                        Shopping Bag
                        {items.length > 0 && <span className="cart-count-badge">{items.length}</span>}
                    </h2>
                    <button className="cart-close-btn" onClick={handleClose}><X size={20} /></button>
                </div>

                {/* Items */}
                {items.length === 0 ? (
                    <div className="cart-empty">
                        <Package size={64} />
                        <p>Your bag is empty</p>
                        <span>Add some beautiful jewellery to get started!</span>
                    </div>
                ) : (
                    <div className="cart-items-list">
                        {items.map(item => {
                            const price = getPrice(item);
                            const p = item.product || {};
                            const imgSrc = p.images?.length > 0 ? getImageUrl(p.images[0]) : null;
                            return (
                                <div key={item.id} className="cart-item-card">
                                    {imgSrc
                                        ? <img src={imgSrc} alt={p.name} className="cart-item-img" />
                                        : <div className="cart-item-img-placeholder"><Package size={28} /></div>
                                    }
                                    <div className="cart-item-info">
                                        <div className="cart-item-name">{p.name || 'Product'}</div>
                                        <div className="cart-item-meta">{p.metalType} · {p.purity} · {p.weight}g</div>
                                        <div className="cart-item-price">₹{(price * item.quantity).toLocaleString('en-IN')}</div>
                                        <div className="cart-qty-controls">
                                            <button
                                                className="cart-qty-btn"
                                                onClick={() => handleQty(item.id, item.quantity - 1)}
                                                disabled={loadingId === item.id}
                                            ><Minus size={14} /></button>
                                            <span className="cart-qty-value">{item.quantity}</span>
                                            <button
                                                className="cart-qty-btn"
                                                onClick={() => handleQty(item.id, item.quantity + 1)}
                                                disabled={loadingId === item.id}
                                            ><Plus size={14} /></button>
                                        </div>
                                    </div>
                                    <button
                                        className="cart-item-remove"
                                        onClick={() => handleRemove(item.id)}
                                        disabled={loadingId === item.id}
                                    ><Trash2 size={16} /></button>
                                </div>
                            );
                        })}
                    </div>
                )}

                {/* Footer */}
                {items.length > 0 && (
                    <div className="cart-drawer-footer">
                        <div className="cart-summary-row">
                            <span>Subtotal ({items.length} items)</span>
                            <strong>₹{totalAmount.toLocaleString('en-IN')}</strong>
                        </div>
                        <button className="cart-checkout-btn" onClick={handleCheckout}>
                            Proceed to Checkout <ArrowRight size={18} />
                        </button>
                        <button className="cart-continue-btn" onClick={handleClose}>
                            Continue Shopping
                        </button>
                    </div>
                )}
            </div>
        </>
    );
};

export default CartDrawer;
