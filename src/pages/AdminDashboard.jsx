import React, { useState, useEffect, useRef } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import {
    LayoutDashboard, ShoppingBag, List, Package, TrendingUp,
    Plus, Edit, Trash2, CheckCircle, Clock, X, Save, Upload,
    ImageIcon, RefreshCw, AlertCircle, ChevronRight, Star, MessageSquare
} from 'lucide-react';
import apiClient from '../api/apiClient';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { useCategories, flattenCategories } from '../context/CategoryContext';
import { useTestimonials } from '../context/TestimonialsContext';
import { getImageUrl } from '../api/apiClient';
import './AdminDashboard.css';

/* ─── Confirmation Dialog ───────────────────────────────────── */
const ConfirmDialog = ({ message, onConfirm, onCancel }) => (
    <div className="confirm-overlay">
        <div className="confirm-box">
            <AlertCircle size={40} color="#c20000" />
            <p>{message}</p>
            <div className="confirm-actions">
                <button className="btn-cancel" onClick={onCancel}>Cancel</button>
                <button className="btn-danger" onClick={onConfirm}>Delete</button>
            </div>
        </div>
    </div>
);

/* ─── Category Modal (Add / Edit) ───────────────────────────── */
const CategoryModal = ({ category, allCats, onClose, onSaved }) => {
    const [form, setForm] = useState({
        name: category?.name || '',
        description: category?.description || '',
        parentId: category?.parentId ?? ''
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    // Filter out the category itself (and its descendants) from parent options to prevent circular ref
    const parentOptions = allCats.filter(c => c.id !== category?.id);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            const payload = {
                name: form.name,
                description: form.description || undefined,
                parentId: form.parentId ? parseInt(form.parentId, 10) : null
            };
            if (category) {
                await apiClient.put(`/categories/${category.id}`, payload);
            } else {
                await apiClient.post('/categories', payload);
            }
            if (onSaved) await onSaved();
            onClose();
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to save category');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-box" onClick={e => e.stopPropagation()}>
                <div className="modal-header">
                    <h3>{category ? 'Edit Category' : 'Add New Category'}</h3>
                    <button className="modal-close" onClick={onClose}><X size={20} /></button>
                </div>
                {error && <div className="modal-error">{error}</div>}
                <form onSubmit={handleSubmit} className="modal-form">
                    <div className="form-group">
                        <label>Category Name *</label>
                        <input
                            type="text"
                            value={form.name}
                            onChange={e => setForm({ ...form, name: e.target.value })}
                            placeholder="e.g. Gold Rings"
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label>Parent Category <span className="label-hint">(leave blank for top-level)</span></label>
                        <select
                            value={form.parentId}
                            onChange={e => setForm({ ...form, parentId: e.target.value })}
                        >
                            <option value="">— None (Top-Level) —</option>
                            {parentOptions.map(c => (
                                <option key={c.id} value={c.id}>{c.name}</option>
                            ))}
                        </select>
                    </div>
                    <div className="form-group">
                        <label>Description</label>
                        <textarea
                            value={form.description}
                            onChange={e => setForm({ ...form, description: e.target.value })}
                            placeholder="Brief description of this category"
                            rows={3}
                        />
                    </div>
                    <div className="modal-footer">
                        <button type="button" className="btn-secondary" onClick={onClose}>Cancel</button>
                        <button type="submit" className="btn-primary" disabled={loading}>
                            <Save size={16} /> {loading ? 'Saving...' : 'Save Category'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

/* ─── Product Modal (Add / Edit) ───────────────────────────── */
const ProductModal = ({ product, categories, onClose, onSaved }) => {
    const queryClient = useQueryClient();
    const [form, setForm] = useState({
        name: product?.name || '',
        description: product?.description || '',
        purity: product?.purity || '22k',
        metalType: product?.metalType || 'Gold',
        metalColor: product?.metalColor || 'Yellow Gold',
        weight: product?.weight || '',
        makingCharges: product?.makingCharges || '',
        makingChargeType: product?.makingChargeType || 'FLAT',
        basePrice: product?.basePrice || '',
        goldRate: product?.goldRate || '',
        stock: product?.stock || '',
        categoryId: product?.categoryId || '',
        diamondWeight: product?.diamondWeight || '',
        diamondColor: product?.diamondColor || '',
        diamondClarity: product?.diamondClarity || '',
        tags: product?.tags || [],
    });
    const [images, setImages] = useState([]);
    const [previews, setPreviews] = useState(product?.images?.map(img => getImageUrl(img)) || []);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const fileRef = useRef();

    const handleChange = (e) => {
        const { name, value } = e.target;
        if (name === 'metalType') {
            let defaultPurity = '22k';
            if (value === 'Silver') defaultPurity = '925';
            else if (value === 'Platinum') defaultPurity = '950';
            setForm({ ...form, [name]: value, purity: defaultPurity });
        } else {
            setForm({ ...form, [name]: value });
        }
    };

    const handleImages = (e) => {
        const files = Array.from(e.target.files).slice(0, 5);
        setImages(files);
        setPreviews(files.map(f => URL.createObjectURL(f)));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            const fd = new FormData();
            Object.entries(form).forEach(([k, v]) => { 
                if (k === 'tags') {
                    fd.append(k, JSON.stringify(v));
                } else if (v !== '') {
                    fd.append(k, v);
                }
            });
            images.forEach(img => fd.append('images', img));

            if (product) {
                await apiClient.put(`/products/${product.id}`, fd, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });
            } else {
                await apiClient.post('/products', fd, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });
            }
            queryClient.invalidateQueries();
            if (onSaved) await onSaved();
            onClose();
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to save product');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-box modal-box-wide" onClick={e => e.stopPropagation()}>
                <div className="modal-header">
                    <h3>{product ? 'Edit Product' : 'Add New Product'}</h3>
                    <button className="modal-close" onClick={onClose}><X size={20} /></button>
                </div>
                {error && <div className="modal-error">{error}</div>}
                <form onSubmit={handleSubmit} className="modal-form">
                    <div className="form-grid-2">
                        <div className="form-group">
                            <label>Product Name *</label>
                            <input name="name" value={form.name} onChange={handleChange} placeholder="e.g. Royal Ruby Pendant" required />
                        </div>
                        <div className="form-group">
                            <label>Category *</label>
                            <select name="categoryId" value={form.categoryId} onChange={handleChange} required>
                                <option value="">Select Category</option>
                                {categories.map(c => (
                                    <option key={c.id} value={c.id}>
                                        {'\u00A0'.repeat(c.level * 4)}
                                        {c.level > 0 ? '└ ' : ''}
                                        {c.name}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div className="form-group">
                            <label>Metal Type</label>
                            <select name="metalType" value={form.metalType} onChange={handleChange}>
                                <option>Gold</option>
                                <option>Silver</option>
                                <option>Platinum</option>
                            </select>
                        </div>
                        <div className="form-group">
                            <label>Metal Color</label>
                            <select name="metalColor" value={form.metalColor} onChange={handleChange}>
                                <option>Yellow Gold</option>
                                <option>White Gold</option>
                                <option>Rose Gold</option>
                                <option>Silver</option>
                            </select>
                        </div>
                        <div className="form-group">
                            <label>Purity</label>
                            <select name="purity" value={form.purity} onChange={handleChange}>
                                {form.metalType === 'Silver' ? (
                                    <>
                                        <option value="999">999 (Fine Silver, 99.9% pure)</option>
                                        <option value="925">925 (Sterling Silver, 92.5% pure)</option>
                                        <option value="800">800 (80.0% pure)</option>
                                    </>
                                ) : form.metalType === 'Platinum' ? (
                                    <>
                                        <option value="950">950 (95.0% pure)</option>
                                        <option value="900">900 (90.0% pure)</option>
                                        <option value="850">850 (85.0% pure)</option>
                                    </>
                                ) : (
                                    <>
                                        <option value="9k">9K</option>
                                        <option value="14k">14K</option>
                                        <option value="18k">18K</option>
                                        <option value="22k">22K</option>
                                        <option value="24k">24K</option>
                                    </>
                                )}
                            </select>
                        </div>
                        <div className="form-group">
                            <label>Weight (grams) *</label>
                            <input name="weight" type="number" step="0.01" value={form.weight} onChange={handleChange} placeholder="e.g. 4.5" required />
                        </div>
                        <div className="form-group">
                            <label>Making Charges *</label>
                            <div style={{ display: 'flex', gap: '10px' }}>
                                <input name="makingCharges" type="number" step="0.01" value={form.makingCharges} onChange={handleChange} placeholder="Value" required style={{ flex: 1 }} />
                                <select name="makingChargeType" value={form.makingChargeType} onChange={handleChange} style={{ width: '100px' }}>
                                    <option value="FLAT">₹ Flat</option>
                                    <option value="PERCENTAGE">%</option>
                                </select>
                            </div>
                        </div>
                        <div className="form-group">
                            <label>Stock *</label>
                            <input name="stock" type="number" value={form.stock} onChange={handleChange} placeholder="e.g. 10" required />
                        </div>
                        <div className="form-group">
                            <label>Base Price (₹) <span className="label-hint">optional – overrides gold calc</span></label>
                            <input name="basePrice" type="number" value={form.basePrice} onChange={handleChange} placeholder="Leave empty to auto-calculate" />
                        </div>
                        <div className="form-group">
                            <label>Gold Rate Override <span className="label-hint">optional</span></label>
                            <input name="goldRate" type="number" value={form.goldRate} onChange={handleChange} placeholder="Uses live rate if empty" />
                        </div>
                    </div>
                    
                    <div className="form-group" style={{ gridColumn: '1 / -1', marginTop: '15px' }}>
                        <label>Product Tags (Multi-select)</label>
                        <div className="tags-container" style={{ display: 'flex', gap: '15px', flexWrap: 'wrap', marginTop: '10px' }}>
                            {['bestseller', 'trending', 'wedding', 'engagement', 'anniversary', 'gifting', 'festival', 'daily_wear', 'new_arrival'].map(tag => (
                                <label key={tag} style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', background: '#f5f5f5', padding: '8px 12px', borderRadius: '20px', fontSize: '0.9rem' }}>
                                    <input 
                                        type="checkbox" 
                                        checked={form.tags.includes(tag)}
                                        onChange={(e) => {
                                            if (e.target.checked) {
                                                setForm({ ...form, tags: [...form.tags, tag] });
                                            } else {
                                                setForm({ ...form, tags: form.tags.filter(t => t !== tag) });
                                            }
                                        }}
                                    />
                                    {tag.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                                </label>
                            ))}
                        </div>
                    </div>

                    <div className="form-group" style={{ gridColumn: '1 / -1', marginTop: '15px' }}>
                        <label>Description</label>
                        <textarea name="description" value={form.description} onChange={handleChange} rows={2} placeholder="Product description..." />
                    </div>

                    <div className="form-section-title">Diamond Details <span className="label-hint">(optional)</span></div>
                    <div className="form-grid-3">
                        <div className="form-group">
                            <label>Diamond Weight (carats)</label>
                            <input name="diamondWeight" type="number" step="0.01" value={form.diamondWeight} onChange={handleChange} placeholder="e.g. 0.25" />
                        </div>
                        <div className="form-group">
                            <label>Diamond Color</label>
                            <input name="diamondColor" value={form.diamondColor} onChange={handleChange} placeholder="e.g. G" />
                        </div>
                        <div className="form-group">
                            <label>Diamond Clarity</label>
                            <input name="diamondClarity" value={form.diamondClarity} onChange={handleChange} placeholder="e.g. VS1" />
                        </div>
                    </div>

                    <div className="form-group">
                        <label>Product Images (up to 5)</label>
                        <div className="image-upload-area" onClick={() => fileRef.current.click()}>
                            <Upload size={32} color="#c20000" />
                            <p>Click to upload images (JPG, PNG)</p>
                            <span>{images.length > 0 ? `${images.length} file(s) selected` : 'No files chosen'}</span>
                            <input ref={fileRef} type="file" multiple accept="image/*" onChange={handleImages} style={{ display: 'none' }} />
                        </div>
                        {previews.length > 0 && (
                            <div className="image-previews">
                                {previews.map((src, i) => (
                                    <img key={i} src={src} alt="" className="img-preview" />
                                ))}
                            </div>
                        )}
                    </div>

                    <div className="modal-footer">
                        <button type="button" className="btn-secondary" onClick={onClose}>Cancel</button>
                        <button type="submit" className="btn-primary" disabled={loading}>
                            <Save size={16} /> {loading ? 'Saving...' : (product ? 'Update Product' : 'Add Product')}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

/* ─── Review Modal (Add / Edit) ───────────────────────────── */
const ReviewModal = ({ review, onClose, onSaved }) => {
    const { addReview, updateReview } = useTestimonials();
    const [form, setForm] = useState({
        name: review?.name || '',
        city: review?.city || '',
        rating: review?.rating || 5,
        product: review?.product || '',
        text: review?.text || '',
        verified: review?.verified !== undefined ? review.verified : true,
    });
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            if (review) {
                await updateReview(review.id, form);
            } else {
                await addReview(form);
            }
            onSaved(review ? 'updated' : 'added');
            onClose();
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-box" onClick={e => e.stopPropagation()}>
                <div className="modal-header">
                    <h3>{review ? 'Edit Review' : 'Add New Review'}</h3>
                    <button className="modal-close" onClick={onClose}><X size={20} /></button>
                </div>
                <form onSubmit={handleSubmit} className="modal-form">
                    <div className="form-group">
                        <label>Customer Name *</label>
                        <input
                            type="text"
                            value={form.name}
                            onChange={e => setForm({ ...form, name: e.target.value })}
                            placeholder="e.g. Priya Sharma"
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label>City / Location *</label>
                        <input
                            type="text"
                            value={form.city}
                            onChange={e => setForm({ ...form, city: e.target.value })}
                            placeholder="e.g. Delhi"
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label>Rating (1 to 5 Stars) *</label>
                        <div style={{ display: 'flex', gap: '8px', alignItems: 'center', margin: '6px 0' }}>
                            {[1, 2, 3, 4, 5].map(star => (
                                <button
                                    key={star}
                                    type="button"
                                    onClick={() => setForm({ ...form, rating: star })}
                                    style={{
                                        background: 'none',
                                        border: 'none',
                                        cursor: 'pointer',
                                        padding: '2px',
                                        display: 'flex'
                                    }}
                                >
                                    <Star
                                        size={24}
                                        fill={star <= form.rating ? '#d4a017' : 'none'}
                                        color={star <= form.rating ? '#d4a017' : '#ccc'}
                                    />
                                </button>
                            ))}
                            <span style={{ marginLeft: '8px', fontWeight: 'bold', color: '#555', fontSize: '14px' }}>
                                {form.rating} / 5 Stars
                            </span>
                        </div>
                    </div>
                    <div className="form-group">
                        <label>Purchased Product *</label>
                        <input
                            type="text"
                            value={form.product}
                            onChange={e => setForm({ ...form, product: e.target.value })}
                            placeholder="e.g. Diamond Solitaire Ring"
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label>Review Text *</label>
                        <textarea
                            value={form.text}
                            onChange={e => setForm({ ...form, text: e.target.value })}
                            placeholder="Enter customer review text here..."
                            rows={4}
                            required
                        />
                    </div>
                    <div className="form-group" style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '4px' }}>
                        <input
                            type="checkbox"
                            id="verified"
                            checked={form.verified}
                            onChange={e => setForm({ ...form, verified: e.target.checked })}
                            style={{ width: '18px', height: '18px', cursor: 'pointer' }}
                        />
                        <label htmlFor="verified" style={{ margin: 0, cursor: 'pointer', fontSize: '14px', fontWeight: '500' }}>
                            Mark as Verified Buyer
                        </label>
                    </div>

                    <div className="modal-actions" style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '20px' }}>
                        <button type="button" className="btn-cancel" onClick={onClose}>Cancel</button>
                        <button type="submit" className="add-btn" disabled={loading}>
                            {loading ? 'Saving...' : (review ? 'Update Review' : 'Add Review')}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

/* ─── Main AdminDashboard ───────────────────────────────────── */
const AdminDashboard = () => {
    const [activeTab, setActiveTab] = useState('dashboard');
    const [products, setProducts] = useState([]);
    const [orders, setOrders] = useState([]);
    const { goldRate, goldRates, fetchGoldRate } = useCart();
    const { showToast } = useToast();
    const { user } = useAuth();
    const { categoryTree, allCategories, fetchCategories } = useCategories();
    const queryClient = useQueryClient();
    const [loading, setLoading] = useState(false);
    const [stats, setStats] = useState({ products: 0, categories: 0, orders: 0 });

    // Multi-karat & metal rate editor state
    const KARAT_LABELS = [
        { key: '24k', label: '24 Karat (Pure Gold)', color: '#FFD700' },
        { key: '22k', label: '22 Karat (Standard Gold)', color: '#FFC107' },
        { key: '18k', label: '18 Karat Gold', color: '#FF9800' },
        { key: '14k', label: '14 Karat Gold', color: '#FF7043' },
        { key: '9k',  label: '9 Karat Gold', color: '#BDBDBD' },
        { key: 'silver', label: 'Silver (Fine 999 / 10g)', color: '#C0C0C0' },
    ];
    const [rateInputs, setRateInputs] = useState({});
    const [savingRates, setSavingRates] = useState(false);

    // Sync rateInputs when goldRates context updates
    useEffect(() => {
        if (goldRates && Object.keys(goldRates).length > 0) {
            setRateInputs({ ...goldRates });
        }
    }, [goldRates]);


    // Flat list of all categories (for dropdowns)
    const flatCats = allCategories;

    // Modals
    const [catModal, setCatModal] = useState(false);
    const [editCat, setEditCat] = useState(null);
    const [productModal, setProductModal] = useState(false);
    const [editProduct, setEditProduct] = useState(null);
    const [reviewModal, setReviewModal] = useState(false);
    const [editReview, setEditReview] = useState(null);
    const [confirm, setConfirm] = useState(null); // { type, id }

    const { reviews, deleteReview } = useTestimonials();

    useEffect(() => {
        fetchProducts();
        fetchOrders();
    }, []);

    const handleBulkUpdateRates = async () => {
        setSavingRates(true);
        try {
            const rates = {};
            for (const item of KARAT_LABELS) {
                const k = item.key;
                const v = rateInputs[k];
                if (v !== undefined && v !== '' && v !== null) {
                    const parsed = parseFloat(v);
                    if (isNaN(parsed) || parsed <= 0) {
                        showToast(`Invalid rate for ${k.toUpperCase()}`, 'error');
                        setSavingRates(false);
                        return;
                    }
                    rates[k] = parsed;
                }
            }
            if (Object.keys(rates).length === 0) {
                showToast('Please enter at least one valid rate to update', 'error');
                setSavingRates(false);
                return;
            }

            try {
                await apiClient.put('/gold-rate', { rates });
            } catch (err) {
                // If live backend hasn't been redeployed yet with silver schema, fall back to updating gold karats
                if (rates.silver !== undefined && Object.keys(rates).length > 1) {
                    const goldOnlyRates = { ...rates };
                    delete goldOnlyRates.silver;
                    await apiClient.put('/gold-rate', { rates: goldOnlyRates });
                    showToast('Gold rates updated successfully! (Deploy updated backend to api.enmmey.com to enable Silver rates on live server)', 'info');
                    await fetchGoldRate();
                    return;
                }
                throw err;
            }

            await fetchGoldRate();
            showToast('All karat and silver rates updated successfully!', 'success');
        } catch (err) {
            const errorMsg = err.response?.data?.message || 'Failed to update gold rates';
            showToast(errorMsg, 'error');
        } finally {
            setSavingRates(false);
        }
    };

    const handleUpdateGoldRate = handleBulkUpdateRates; // alias for quick action


    const fetchProducts = async () => {
        setLoading(true);
        try {
            const res = await apiClient.get('/products?limit=100');
            const d = res.data;
            const list = Array.isArray(d) ? d : (d?.products || d?.data || []);
            setProducts(Array.isArray(list) ? list : []);
            setStats(s => ({ ...s, products: d?.meta?.total ?? list.length ?? 0 }));
        } catch (err) { console.error(err); } finally { setLoading(false); }
    };

    // Sync stats.categories whenever allCategories changes
    useEffect(() => {
        setStats(s => ({ ...s, categories: allCategories.length }));
    }, [allCategories]);

    const fetchOrders = async () => {
        try {
            const res = await apiClient.get('/orders');
            const d = res.data;
            const list = Array.isArray(d) ? d : (d?.orders || []);
            setOrders(list);
            setStats(s => ({ ...s, orders: list.length }));
        } catch (err) { console.error(err); }
    };

    const handleUpdateOrderStatus = async (orderId, newStatus) => {
        try {
            await apiClient.patch(`/orders/${orderId}/status`, { status: newStatus });
            showToast('Order status updated successfully', 'success');
            fetchOrders();
        } catch (err) {
            showToast('Failed to update order status', 'error');
        }
    };

    const handleDeleteProduct = async (id) => {
        try {
            await apiClient.delete(`/products/${id}`);
            queryClient.invalidateQueries();
            showToast('Product deleted successfully', 'success');
            fetchProducts();
        } catch (err) {
            const errorMsg = err.response?.data?.message || 'Failed to delete product';
            showToast(errorMsg, 'error');
        }
        setConfirm(null);
    };

    const handleDeleteCategory = async (id) => {
        try {
            await apiClient.delete(`/categories/${id}`);
            queryClient.invalidateQueries();
            showToast('Category deleted successfully', 'success');
            fetchCategories();
        } catch (err) {
            const errorMsg = err.response?.data?.message || 'Failed to delete category';
            showToast(errorMsg, 'error');
        }
        setConfirm(null);
    };

    const handleDeleteReview = async (id) => {
        try {
            await deleteReview(id);
            showToast('Review deleted successfully', 'success');
        } catch (err) {
            showToast('Failed to delete review', 'error');
        }
        setConfirm(null);
    };

    const navItems = [
        { id: 'dashboard', icon: <LayoutDashboard size={20} />, label: 'Dashboard' },
        { id: 'products', icon: <Package size={20} />, label: 'Products' },
        { id: 'categories', icon: <List size={20} />, label: 'Categories' },
        { id: 'orders', icon: <ShoppingBag size={20} />, label: 'Orders' },
        { id: 'reviews', icon: <Star size={20} />, label: 'Reviews' },
        { id: 'settings', icon: <TrendingUp size={20} />, label: 'Gold Rate' },
    ];

    return (
        <div className="admin-dashboard container">
            {/* Confirm Dialog */}
            {confirm && (
                <ConfirmDialog
                    message={`Are you sure you want to delete this ${confirm.type}? This action cannot be undone.`}
                    onConfirm={() => {
                        if (confirm.type === 'product') handleDeleteProduct(confirm.id);
                        else if (confirm.type === 'category') handleDeleteCategory(confirm.id);
                        else if (confirm.type === 'review') handleDeleteReview(confirm.id);
                    }}
                    onCancel={() => setConfirm(null)}
                />
            )}

            {/* Category Modal */}
            {catModal && (
                <CategoryModal
                    category={editCat}
                    allCats={flatCats}
                    onClose={() => { setCatModal(false); setEditCat(null); }}
                    onSaved={async () => {
                        showToast(`Category ${editCat ? 'updated' : 'added'} successfully!`, 'success');
                        await fetchCategories();
                    }}
                />
            )}

            {/* Product Modal */}
            {productModal && (
                <ProductModal
                    product={editProduct}
                    categories={flatCats}
                    onClose={() => { setProductModal(false); setEditProduct(null); }}
                    onSaved={async () => {
                        showToast(`Product ${editProduct ? 'updated' : 'added'} successfully!`, 'success');
                        await fetchProducts();
                    }}
                />
            )}

            {/* Review Modal */}
            {reviewModal && (
                <ReviewModal
                    review={editReview}
                    onClose={() => { setReviewModal(false); setEditReview(null); }}
                    onSaved={(action) => {
                        showToast(`Review ${action} successfully!`, 'success');
                    }}
                />
            )}

            {/* Sidebar */}
            <aside className="admin-sidebar">
                <div className="sidebar-header">
                    <LayoutDashboard size={24} />
                    <span>Admin Panel</span>
                </div>
                <div className="sidebar-user">
                    <div className="user-avatar">{user?.name?.charAt(0)}</div>
                    <div>
                        <div className="user-name">{user?.name}</div>
                        <div className="user-role">Administrator</div>
                    </div>
                </div>
                <nav className="sidebar-nav">
                    {navItems.map(item => (
                        <button
                            key={item.id}
                            className={activeTab === item.id ? 'active' : ''}
                            onClick={() => setActiveTab(item.id)}
                        >
                            {item.icon} {item.label}
                            {activeTab === item.id && <ChevronRight size={16} style={{ marginLeft: 'auto' }} />}
                        </button>
                    ))}
                </nav>
            </aside>

            {/* Main Content */}
            <main className="admin-main">

                {/* ── Dashboard Overview ── */}
                {activeTab === 'dashboard' && (
                    <div className="admin-section">
                        <div className="section-header">
                            <h2>Dashboard Overview</h2>
                            <button className="refresh-btn" onClick={() => { fetchProducts(); fetchCategories(); fetchOrders(); }}>
                                <RefreshCw size={16} /> Refresh
                            </button>
                        </div>
                        <div className="stats-grid">
                            <div className="stat-card" onClick={() => setActiveTab('products')}>
                                <div className="stat-icon products"><Package size={28} /></div>
                                <div className="stat-info">
                                    <span className="stat-value">{stats.products}</span>
                                    <span className="stat-label">Total Products</span>
                                </div>
                            </div>
                            <div className="stat-card" onClick={() => setActiveTab('categories')}>
                                <div className="stat-icon categories"><List size={28} /></div>
                                <div className="stat-info">
                                    <span className="stat-value">{stats.categories}</span>
                                    <span className="stat-label">Categories</span>
                                </div>
                            </div>
                            <div className="stat-card" onClick={() => setActiveTab('orders')}>
                                <div className="stat-icon orders"><ShoppingBag size={28} /></div>
                                <div className="stat-info">
                                    <span className="stat-value">{stats.orders}</span>
                                    <span className="stat-label">Total Orders</span>
                                </div>
                            </div>
                            <div className="stat-card" onClick={() => setActiveTab('reviews')}>
                                <div className="stat-icon categories" style={{ background: 'rgba(212, 160, 23, 0.15)', color: '#d4a017' }}>
                                    <Star size={28} />
                                </div>
                                <div className="stat-info">
                                    <span className="stat-value">{reviews.length}</span>
                                    <span className="stat-label">Customer Reviews</span>
                                </div>
                            </div>
                        </div>

                        <div className="quick-actions">
                            <h3>Quick Actions</h3>
                            <div className="quick-grid">
                                <button className="quick-card" onClick={() => setProductModal(true)}>
                                    <Plus size={24} /> Add Product
                                </button>
                                <button className="quick-card" onClick={() => setCatModal(true)}>
                                    <Plus size={24} /> Add Category
                                </button>
                                <button className="quick-card" onClick={() => { setEditReview(null); setReviewModal(true); }}>
                                    <Plus size={24} /> Add Review
                                </button>
                                <button className="quick-card" onClick={() => setActiveTab('orders')}>
                                    <ShoppingBag size={24} /> View Orders
                                </button>
                                <button className="quick-card" onClick={() => setActiveTab('settings')}>
                                    <TrendingUp size={24} /> Update Gold Rate
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {/* ── Products ── */}
                {activeTab === 'products' && (
                    <div className="admin-section">
                        <div className="section-header">
                            <h2>Manage Products <span className="count-badge">{products.length}</span></h2>
                            <button className="add-btn" onClick={() => { setEditProduct(null); setProductModal(true); }}>
                                <Plus size={18} /> Add Product
                            </button>
                        </div>
                        {loading ? (
                            <div className="loading-msg">Loading products...</div>
                        ) : (
                            <div className="admin-table-container">
                                <table className="admin-table">
                                    <thead>
                                        <tr>
                                            <th>Image</th>
                                            <th>Name</th>
                                            <th>Category</th>
                                            <th>Metal</th>
                                            <th>Weight</th>
                                            <th>Stock</th>
                                            <th>Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {products.length === 0 ? (
                                            <tr><td colSpan={7} className="empty-row">No products found. Add your first product!</td></tr>
                                        ) : products.map(product => (
                                            <tr key={product.id}>
                                                <td>
                                                    {product.images?.length > 0
                                                        ? <img src={getImageUrl(product.images[0])} alt="" className="table-img" onError={(e) => { e.target.onerror = null; e.target.src = '/assets/placeholder.svg'; }} />
                                                        : <div className="table-img-placeholder"><ImageIcon size={20} /></div>
                                                    }
                                                </td>
                                                <td><strong>{product.name}</strong></td>
                                                <td>{product.category?.name || '—'}</td>
                                                <td>{product.metalType} {product.purity}</td>
                                                <td>{product.weight}g</td>
                                                <td>
                                                    <span className={`stock-badge ${product.stock === 0 ? 'out' : product.stock <= 5 ? 'low' : 'ok'}`}>
                                                        {product.stock}
                                                    </span>
                                                </td>
                                                <td className="action-col">
                                                    <button className="icon-btn edit" onClick={() => { setEditProduct(product); setProductModal(true); }} title="Edit">
                                                        <Edit size={15} />
                                                    </button>
                                                    <button className="icon-btn delete" onClick={() => setConfirm({ type: 'product', id: product.id })} title="Delete">
                                                        <Trash2 size={15} />
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                )}

                {/* ── Categories ── */}
                {activeTab === 'categories' && (
                    <div className="admin-section">
                        <div className="section-header">
                            <h2>Manage Categories <span className="count-badge">{flatCats.length}</span></h2>
                            <button className="add-btn" onClick={() => { setEditCat(null); setCatModal(true); }}>
                                <Plus size={18} /> Add Category
                            </button>
                        </div>
                        <div className="admin-table-container">
                            <table className="admin-table">
                                <thead>
                                    <tr>
                                        <th>#</th>
                                        <th>Name</th>
                                        <th>Parent</th>
                                        <th>Description</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {flatCats.length === 0 ? (
                                        <tr><td colSpan={5} className="empty-row">No categories yet. Add one!</td></tr>
                                    ) : flatCats.map(cat => {
                                        const depth = cat.parentId
                                            ? (flatCats.find(p => p.id === cat.parentId)?.parentId ? 2 : 1)
                                            : 0;
                                        const parentName = cat.parentId
                                            ? flatCats.find(p => p.id === cat.parentId)?.name || '—'
                                            : '—';
                                        return (
                                            <tr key={cat.id}>
                                                <td>#{cat.id}</td>
                                                <td style={{ paddingLeft: `${depth * 18 + 8}px` }}>
                                                    {depth > 0 && <span style={{ color: '#c20000', marginRight: 4 }}>{depth === 1 ? '└' : '  └'}</span>}
                                                    <strong>{cat.name}</strong>
                                                </td>
                                                <td>{parentName}</td>
                                                <td>{cat.description || '—'}</td>
                                                <td className="action-col">
                                                    <button className="icon-btn edit" onClick={() => { setEditCat(cat); setCatModal(true); }} title="Edit">
                                                        <Edit size={15} />
                                                    </button>
                                                    <button className="icon-btn delete" onClick={() => setConfirm({ type: 'category', id: cat.id })} title="Delete">
                                                        <Trash2 size={15} />
                                                    </button>
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {/* ── Orders ── */}
                {activeTab === 'orders' && (
                    <div className="admin-section">
                        <div className="section-header">
                            <h2>Customer Orders <span className="count-badge">{orders.length}</span></h2>
                        </div>
                        <div className="admin-table-container">
                            <table className="admin-table">
                                <thead>
                                    <tr>
                                        <th>Order ID</th>
                                        <th>Customer</th>
                                        <th>Total</th>
                                        <th>Status</th>
                                        <th>Payment</th>
                                        <th>Date</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {orders.length === 0 ? (
                                        <tr><td colSpan={6} className="empty-row">No orders yet.</td></tr>
                                    ) : orders.map(order => (
                                        <tr key={order.id}>
                                            <td><strong>#{order.id}</strong></td>
                                            <td>{order.user?.name || '—'}</td>
                                            <td>₹ {order.totalAmount?.toLocaleString('en-IN')}</td>
                                            <td>
                                                <select 
                                                    value={order.status} 
                                                    onChange={(e) => handleUpdateOrderStatus(order.id, e.target.value)}
                                                    className={`status-select ${order.status?.toLowerCase()}`}
                                                    style={{ padding: '4px 8px', borderRadius: '4px', border: '1px solid #ccc', fontSize: '12px', fontWeight: 'bold' }}
                                                >
                                                    <option value="PENDING">PENDING</option>
                                                    <option value="PROCESSING">PROCESSING</option>
                                                    <option value="SHIPPED">SHIPPED</option>
                                                    <option value="DELIVERED">DELIVERED</option>
                                                    <option value="CANCELLED">CANCELLED</option>
                                                </select>
                                            </td>
                                            <td>
                                                {order.razorpayPaymentId
                                                    ? <span className="paid"><CheckCircle size={14} /> Paid</span>
                                                    : <span className="unpaid"><Clock size={14} /> Offline / Manual</span>
                                                }
                                            </td>
                                            <td>{new Date(order.createdAt).toLocaleDateString('en-IN')}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {/* ── Reviews ── */}
                {activeTab === 'reviews' && (
                    <div className="admin-section">
                        <div className="section-header">
                            <h2>Manage Customer Reviews <span className="count-badge">{reviews.length}</span></h2>
                            <button className="add-btn" onClick={() => { setEditReview(null); setReviewModal(true); }}>
                                <Plus size={18} /> Add Review
                            </button>
                        </div>
                        <div className="admin-table-container">
                            <table className="admin-table">
                                <thead>
                                    <tr>
                                        <th>Customer</th>
                                        <th>City</th>
                                        <th>Rating</th>
                                        <th>Purchased Product</th>
                                        <th>Review Content</th>
                                        <th>Status</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {reviews.length === 0 ? (
                                        <tr><td colSpan={7} className="empty-row">No reviews yet. Click "Add Review" above!</td></tr>
                                    ) : reviews.map(rev => (
                                        <tr key={rev.id}>
                                            <td>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                                    <div style={{
                                                        width: '32px',
                                                        height: '32px',
                                                        borderRadius: '50%',
                                                        background: 'linear-gradient(135deg, #c20000, #800000)',
                                                        color: '#fff',
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        justifyContent: 'center',
                                                        fontSize: '13px',
                                                        fontWeight: 'bold',
                                                        flexShrink: 0
                                                    }}>
                                                        {rev.avatar || (rev.name ? rev.name.charAt(0).toUpperCase() : 'U')}
                                                    </div>
                                                    <strong>{rev.name}</strong>
                                                </div>
                                            </td>
                                            <td>📍 {rev.city}</td>
                                            <td>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#d4a017' }}>
                                                    <Star size={15} fill="#d4a017" />
                                                    <span><strong>{rev.rating}</strong>/5</span>
                                                </div>
                                            </td>
                                            <td>{rev.product || '—'}</td>
                                            <td style={{ maxWidth: '280px', whiteSpace: 'normal' }}>
                                                <p style={{ margin: 0, fontSize: '13px', color: '#444', lineClamp: 2, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                                                    "{rev.text}"
                                                </p>
                                            </td>
                                            <td>
                                                {rev.verified !== false ? (
                                                    <span style={{ color: '#2e7d32', fontWeight: 'bold', fontSize: '12px', background: '#e8f5e9', padding: '3px 8px', borderRadius: '12px' }}>✓ Verified</span>
                                                ) : (
                                                    <span style={{ color: '#666', fontSize: '12px', background: '#f0f0f0', padding: '3px 8px', borderRadius: '12px' }}>Standard</span>
                                                )}
                                            </td>
                                            <td className="action-col">
                                                <button className="icon-btn edit" onClick={() => { setEditReview(rev); setReviewModal(true); }} title="Edit">
                                                    <Edit size={15} />
                                                </button>
                                                <button className="icon-btn delete" onClick={() => setConfirm({ type: 'review', id: rev.id })} title="Delete">
                                                    <Trash2 size={15} />
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {/* ── Gold Rate Settings ── */}
                {activeTab === 'settings' && (
                    <div className="admin-section">
                        <div className="section-header">
                            <h2>Gold Rate Settings</h2>
                            <span className="settings-subtitle">Manage live rates for all karat purities</span>
                        </div>

                        {/* Current 22K highlight banner */}
                        <div className="gold-rate-hero">
                            <div className="gold-rate-hero-icon">✦</div>
                            <div>
                                <div className="gold-rate-hero-label">Live 22K Gold Rate</div>
                                <div className="gold-rate-hero-value">₹ {goldRate?.toLocaleString('en-IN') || '---'} <span>/ 10g</span></div>
                            </div>
                            <div className="gold-rate-hero-badge">22K Standard</div>
                        </div>

                        {/* Karat Cards Grid */}
                        <div className="karat-rates-grid">
                            {KARAT_LABELS.map(({ key, label, color }) => (
                                <div className="karat-rate-card" key={key} style={{ '--karat-color': color }}>
                                    <div className="karat-rate-card-header">
                                        <div className="karat-badge" style={{ background: color }}>
                                            {key.toUpperCase()}
                                        </div>
                                        <div className="karat-label">{label}</div>
                                    </div>
                                    <div className="karat-rate-current">
                                        Current: ₹ {(goldRates[key] || 0).toLocaleString('en-IN')} / 10g
                                    </div>
                                    <div className="form-group karat-input-group">
                                        <label>New Rate (₹ per 10g)</label>
                                        <input
                                            type="number"
                                            value={rateInputs[key] || ''}
                                            onChange={(e) => setRateInputs(prev => ({ ...prev, [key]: e.target.value }))}
                                            placeholder={`Enter ${key.toUpperCase()} rate`}
                                            min="1"
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="karat-save-row">
                            <button
                                className="update-btn karat-save-btn"
                                onClick={handleBulkUpdateRates}
                                disabled={savingRates}
                            >
                                <Save size={16} />
                                {savingRates ? 'Saving All Rates...' : 'Save All Karat Rates'}
                            </button>
                            <p className="settings-hint">
                                All product prices across the site are calculated using these per-karat rates.
                            </p>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
};

export default AdminDashboard;
