import React, { createContext, useState, useEffect, useContext, useCallback } from 'react';
import apiClient from '../api/apiClient';
import { useAuth } from './AuthContext';

const CartContext = createContext();

// Karat purity multipliers relative to 24K (for fallback calculations)
const KARAT_MULTIPLIERS = {
  '24k': 1.0,
  '22k': 22 / 24,
  '18k': 18 / 24,
  '14k': 14 / 24,
  '9k':   9 / 24,
};

// Standard default rates (per 10g) in case backend API is connecting/seeding
const DEFAULT_GOLD_RATES = {
  '24k': 75000,
  '22k': 68750,
  '18k': 56250,
  '14k': 43750,
  '9k':  28125,
  'silver': 950,
};

export const CartProvider = ({ children }) => {
    const { user } = useAuth();
    const [cart, setCart] = useState(null);
    const [wishlist, setWishlist] = useState([]);
    const [goldRate, setGoldRate] = useState(68750); // Default: 22K rate
    const [goldRates, setGoldRates] = useState(DEFAULT_GOLD_RATES); // Default karat rates
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [isAuthOpen, setIsAuthOpen] = useState(false);

    // ─── Gold Rate ────────────────────────────────────────
    const fetchGoldRate = useCallback(async () => {
        try {
            const response = await apiClient.get('/gold-rate');
            const data = response.data;

            // New multi-karat response: { rate, rates: { '22k': ..., ... } }
            if (data?.rates && typeof data.rates === 'object' && Object.keys(data.rates).length > 0) {
                setGoldRates(prev => ({ ...prev, ...data.rates }));
            }

            // Legacy: top-level rate (22K)
            const rate = data?.rate ?? data?.goldRate ?? null;
            if (rate !== null && !isNaN(rate) && Number(rate) > 0) {
                setGoldRate(parseFloat(rate));
            }
        } catch (error) {
            // Backend might not be running — keep default gold rates
            console.warn('Gold rate unavailable, using fallback defaults:', error?.response?.status || error.message);
        }
    }, []);

    useEffect(() => {
        fetchGoldRate();
    }, [fetchGoldRate]);

    /**
     * Returns the gold rate per gram for the given karat purity string.
     * e.g. getGoldRateForPurity('18k') → returns the 18K rate per 10g (then /10 gives per gram)
     * Falls back to proportional calculation from 22K rate if specific karat is unavailable.
     * @param {string} purity - e.g. "22k", "18k", "9k"
     * @returns {number} rate per 10 grams
     */
    const getGoldRateForPurity = useCallback((purity) => {
        const key = (purity || '22k').toLowerCase().replace(/\s/g, '');
        if (goldRates[key] !== undefined && goldRates[key] > 0) {
            return goldRates[key];
        }
        // Proportional fallback from base rate
        const baseRate = goldRate || DEFAULT_GOLD_RATES['22k'];
        const multiplier = KARAT_MULTIPLIERS[key] ?? KARAT_MULTIPLIERS['22k'];
        const base22kMultiplier = KARAT_MULTIPLIERS['22k'];
        return Math.round((baseRate / base22kMultiplier) * multiplier);
    }, [goldRates, goldRate]);

    // ─── Cart ─────────────────────────────────────────────
    const fetchCart = useCallback(async () => {
        if (!user) return;
        try {
            const response = await apiClient.get('/cart');
            setCart(response.data ?? null);
        } catch (error) {
            console.warn('Failed to fetch cart:', error?.response?.status);
        }
    }, [user]);

    // ─── Wishlist ─────────────────────────────────────────
    const fetchWishlist = useCallback(async () => {
        if (!user) return;
        try {
            const response = await apiClient.get('/wishlist');
            const data = response.data;
            const list = Array.isArray(data?.data?.items) ? data.data.items
                       : Array.isArray(data?.items) ? data.items
                       : Array.isArray(data?.data) ? data.data
                       : Array.isArray(data) ? data
                       : [];
            setWishlist(list);
        } catch (error) {
            console.warn('Failed to fetch wishlist:', error?.response?.status);
        }
    }, [user]);

    useEffect(() => {
        if (user) {
            fetchCart();
            fetchWishlist();
        } else {
            setCart(null);
            setWishlist([]);
        }
    }, [user, fetchCart, fetchWishlist]);

    // ─── Cart Mutations ───────────────────────────────────
    const addToCart = async (productId, quantity = 1) => {
        if (!user) {
            setIsAuthOpen(true);
            return;
        }
        try {
            const response = await apiClient.post('/cart', { productId, quantity });
            await fetchCart();
            setIsCartOpen(true);
            return response.data;
        } catch (error) {
            if (error?.response?.status === 401) {
                setIsAuthOpen(true);
            }
            console.error('Add to cart failed:', error?.response?.data?.message || error.message);
            throw error;
        }
    };

    const updateCartItem = async (cartItemId, quantity) => {
        try {
            const response = await apiClient.put(`/cart/${cartItemId}`, { quantity });
            await fetchCart();
            return response.data;
        } catch (error) {
            console.error('Update cart failed:', error?.response?.data?.message || error.message);
            throw error;
        }
    };

    const removeFromCart = async (cartItemId) => {
        try {
            const response = await apiClient.delete(`/cart/${cartItemId}`);
            await fetchCart();
            return response.data;
        } catch (error) {
            console.error('Remove from cart failed:', error?.response?.data?.message || error.message);
            throw error;
        }
    };

    // ─── Wishlist Mutations ───────────────────────────────
    const addToWishlist = async (productId) => {
        if (!user) {
            setIsAuthOpen(true);
            return;
        }
        try {
            const response = await apiClient.post('/wishlist', { productId });
            await fetchWishlist();
            return response.data;
        } catch (error) {
            console.error('Add to wishlist failed:', error?.response?.data?.message || error.message);
            throw error;
        }
    };

    const removeFromWishlist = async (productId) => {
        if (!user) return;
        try {
            await apiClient.delete(`/wishlist/${productId}`);
            setWishlist(prev => prev.filter(w => (w.productId || w.product?.id || w.id) !== productId));
            await fetchWishlist();
        } catch (error) {
            console.error('Remove from wishlist failed:', error?.response?.data?.message || error.message);
            throw error;
        }
    };

    const isInWishlist = useCallback((productId) => {
        if (!wishlist || !productId) return false;
        return wishlist.some(w => String(w.productId || w.product?.id || w.id) === String(productId));
    }, [wishlist]);

    const toggleWishlist = async (productId) => {
        if (!user) {
            setIsAuthOpen(true);
            return false;
        }
        if (isInWishlist(productId)) {
            await removeFromWishlist(productId);
            return false;
        } else {
            await addToWishlist(productId);
            return true;
        }
    };

    return (
        <CartContext.Provider value={{
            cart, wishlist, goldRate, goldRates,
            isCartOpen, setIsCartOpen,
            isAuthOpen, setIsAuthOpen,
            fetchCart, fetchWishlist, fetchGoldRate,
            addToCart, updateCartItem, removeFromCart,
            addToWishlist, removeFromWishlist, isInWishlist, toggleWishlist,
            getGoldRateForPurity,
        }}>
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => useContext(CartContext);
