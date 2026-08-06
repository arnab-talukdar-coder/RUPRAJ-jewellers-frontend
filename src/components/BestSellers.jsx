import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import apiClient, { getImageUrl } from '../api/apiClient';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { ShoppingBag, Heart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './BestSellers.css';

// Static fallback products shown when the backend is offline
const FALLBACK_PRODUCTS = [
    { id: 'f1', name: 'Royal Ruby Pendant', basePrice: 145000, stock: 5, images: [], badge: 'New', purity: '22k' },
    { id: 'f2', name: 'Eternal Diamond Ring', basePrice: 210000, stock: 3, images: [], badge: 'Bestseller', purity: '18k' },
    { id: 'f3', name: 'Golden Heritage Bangles', basePrice: 350000, stock: 8, images: [], purity: '22k' },
    { id: 'f4', name: 'Sapphire Drop Earrings', basePrice: 85000, stock: 2, images: [], badge: 'Limited', purity: '14k' },
    { id: 'f5', name: 'Classic Gold Chain', basePrice: 65000, stock: 12, images: [], purity: '22k' },
    { id: 'f6', name: 'Platinum Wedding Band', basePrice: 95000, stock: 4, images: [], purity: '18k' },
    { id: 'f7', name: 'Kundan Choker Set', basePrice: 520000, stock: 1, images: [], badge: 'Exclusive', purity: '22k' },
    { id: 'f8', name: 'Diamond Stud Earrings', basePrice: 110000, stock: 6, images: [], purity: '18k' },
];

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

const BestSellers = () => {
    const { getGoldRateForPurity, addToCart, wishlist, addToWishlist, isInWishlist, toggleWishlist, setIsCartOpen, setIsAuthOpen } = useCart();
    const { user } = useAuth();
    const navigate = useNavigate();

    const fetchTrendingProducts = async () => {
        // Query products tagged with 'trending' first
        let response = await apiClient.get('/products?tag=trending&limit=8');
        let data = response?.data;
        let list = Array.isArray(data) ? data
                   : Array.isArray(data?.products) ? data.products
                   : Array.isArray(data?.data) ? data.data
                   : [];

        // Fallback to 'bestseller' tag if no trending items
        if (list.length === 0) {
            response = await apiClient.get('/products?tag=bestseller&limit=8');
            data = response?.data;
            list = Array.isArray(data) ? data
                       : Array.isArray(data?.products) ? data.products
                       : Array.isArray(data?.data) ? data.data
                       : [];
        }

        // Fallback to recent products if no tagged products found
        if (list.length === 0) {
            response = await apiClient.get('/products?limit=8');
            data = response?.data;
            list = Array.isArray(data) ? data
                       : Array.isArray(data?.products) ? data.products
                       : Array.isArray(data?.data) ? data.data
                       : [];
        }
        if (list.length === 0) throw new Error("No products found");
        return list;
    };

    const { data: products, isLoading: loading, isError } = useQuery({
        queryKey: ['trendingProducts'],
        queryFn: fetchTrendingProducts,
        staleTime: 0,
        refetchOnMount: 'always',
        retry: 1,
    });

    const useFallback = isError || (!loading && (!products || products.length === 0));

    const calculatePrice = (product) => {
        if (product.basePrice) return product.basePrice;
        const rate = getGoldRateForPurity(product.purity);
        const metalPrice = (product.weight || 0) * ((rate || 0) / 10);
        const makingChargeAmount = product.makingChargeType === 'PERCENTAGE'
            ? (metalPrice * (product.makingCharges || 0)) / 100
            : (product.makingCharges || 0);
        return Math.round(metalPrice + makingChargeAmount) || 0;
    };

    const getImage = (product, fallbackIdx) => {
        if (product.images?.length > 0) return getImageUrl(product.images[0]);
        return FALLBACK_IMAGES[fallbackIdx % FALLBACK_IMAGES.length];
    };

    const displayProducts = useFallback ? FALLBACK_PRODUCTS : products;

    if (loading) return (
        <section className="bestsellers-section container">
            <div className="section-header center">
                <h2 className="section-title">Trending Now</h2>
                <p className="section-subtitle">Discover our most loved pieces by the community</p>
            </div>
            <div className="products-grid">
                {[1,2,3,4,5,6,7,8].map(i => <div key={i} className="product-card skeleton-card" />)}
            </div>
        </section>
    );

    return (
        <section className="bestsellers-section container">
            <div className="section-header center">
                <h2 className="section-title">Trending Now</h2>
                <p className="section-subtitle">Discover our most loved pieces by the community</p>
            </div>

            <div className="products-grid">
                {displayProducts.map((product, idx) => {
                    const inWishlist = isInWishlist(product.id);
                    return (
                        <div 
                            key={product.id} 
                            className="product-card"
                            onClick={() => navigate(`/product/${product.id}`)}
                        >
                            <div className="product-image-container">
                                {product.badge && <span className="product-badge">{product.badge}</span>}
                                {!product.badge && product.stock <= 5 && product.stock > 0 && (
                                    <span className="product-badge low-stock">Only {product.stock} left</span>
                                )}
                                {product.stock === 0 && (
                                    <span className="product-badge out-of-stock">Out of Stock</span>
                                )}
                                {product.purity && (
                                    <span className="product-purity-badge">{product.purity.toUpperCase()}</span>
                                )}
                                <button
                                    className={`product-wishlist-btn ${inWishlist ? 'wishlisted' : ''}`}
                                    onClick={async (e) => {
                                        e.stopPropagation();
                                        if (useFallback) return;
                                        if (!user) { setIsAuthOpen(true); return; }
                                        try { await toggleWishlist(product.id); } catch {}
                                    }}
                                >
                                    <Heart size={16} fill={inWishlist ? '#c20000' : 'none'} color={inWishlist ? '#c20000' : '#333'} />
                                </button>
                                <img
                                    src={getImage(product, idx)}
                                    alt={product.name}
                                    className="product-image"
                                    loading="lazy"
                                    onError={e => { e.target.src = FALLBACK_IMAGES[idx % FALLBACK_IMAGES.length]; }}
                                />
                                <button
                                    className="quick-add"
                                    onClick={async (e) => {
                                        e.stopPropagation();
                                        if (useFallback) return;
                                        if (!user) {
                                            setIsAuthOpen(true);
                                            return;
                                        }
                                        try {
                                            await addToCart(product.id);
                                            setIsCartOpen(true);
                                        } catch (err) {
                                            console.warn('Quick add failed');
                                        }
                                    }}
                                    disabled={product.stock === 0 || useFallback}
                                >
                                    <ShoppingBag size={18} /> Add to Cart
                                </button>
                            </div>
                            <div className="product-details">
                                <h4 className="product-name">{product.name}</h4>
                                <p className="product-price">₹ {calculatePrice(product).toLocaleString('en-IN')}</p>
                            </div>
                        </div>
                    );
                })}
            </div>
        </section>
    );
};

export default BestSellers;
