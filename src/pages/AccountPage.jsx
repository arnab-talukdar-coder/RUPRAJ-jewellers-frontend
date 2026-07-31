import React, { useState, useEffect, useCallback } from 'react';
import { User, MapPin, Package, Plus, X, Save } from 'lucide-react';
import apiClient from '../api/apiClient';
import AddressFormModal from '../components/AddressFormModal';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { getImageUrl } from '../api/apiClient';
import './AccountPage.css';


/* ─── Main Account Page ────────────────────────────────── */
const AccountPage = () => {
    const { user } = useAuth();
    const { showToast } = useToast();
    const [activeTab, setActiveTab] = useState('profile');
    const [addresses, setAddresses] = useState([]);
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(false);
    const [addressModal, setAddressModal] = useState(false);
    const [editAddress, setEditAddress] = useState(null);

    const fetchAddresses = useCallback(async () => {
        try {
            const res = await apiClient.get('/addresses');
            setAddresses(Array.isArray(res.data) ? res.data : []);
        } catch (err) { console.warn('Addresses fetch failed:', err.message); }
    }, []);

    const fetchOrders = useCallback(async () => {
        try {
            const res = await apiClient.get('/orders/my-orders');
            const d = res.data;
            setOrders(Array.isArray(d) ? d : (d?.orders || []));
        } catch (err) { console.warn('Orders fetch failed:', err.message); }
    }, []);

    useEffect(() => {
        if (activeTab === 'addresses') fetchAddresses();
        if (activeTab === 'orders') fetchOrders();
    }, [activeTab, fetchAddresses, fetchOrders]);

    const handleSetDefault = async (id) => {
        try {
            await apiClient.patch(`/addresses/${id}/set-default`);
            showToast('Default address updated', 'success');
            fetchAddresses();
        } catch (err) { showToast('Failed to set default address', 'error'); }
    };

    const handleDeleteAddress = async (id) => {
        if (!window.confirm('Delete this address?')) return;
        try {
            await apiClient.delete(`/addresses/${id}`);
            showToast('Address deleted successfully', 'success');
            fetchAddresses();
        } catch (err) { showToast('Failed to delete address', 'error'); }
    };

    const tabs = [
        { id: 'profile', icon: <User size={18} />, label: 'Profile' },
        { id: 'addresses', icon: <MapPin size={18} />, label: 'Addresses' },
        { id: 'orders', icon: <Package size={18} />, label: 'My Orders' },
    ];

    return (
        <div className="account-page">
            {/* Address Modal */}
            {addressModal && (
                <AddressFormModal
                    address={editAddress}
                    onClose={() => { setAddressModal(false); setEditAddress(null); }}
                    onSaved={fetchAddresses}
                />
            )}

            {/* Sidebar */}
            <aside className="account-sidebar">
                <div className="account-user-card">
                    <div className="account-avatar">{user?.name?.charAt(0)}</div>
                    <div className="account-user-name">{user?.name}</div>
                    <div className="account-user-email">{user?.email}</div>
                </div>
                <nav className="account-nav">
                    {tabs.map(tab => (
                        <button key={tab.id} className={activeTab === tab.id ? 'active' : ''} onClick={() => setActiveTab(tab.id)}>
                            {tab.icon} {tab.label}
                        </button>
                    ))}
                </nav>
            </aside>

            {/* Main Content */}
            <main className="account-main">

                {/* ── Profile Tab ── */}
                {activeTab === 'profile' && (
                    <div>
                        <h2 className="account-section-title"><User size={22} /> My Profile</h2>
                        <div className="profile-info-grid">
                            <div className="profile-field">
                                <label>Full Name</label>
                                <div className="profile-field-value">{user?.name || '—'}</div>
                            </div>
                            <div className="profile-field">
                                <label>Email Address</label>
                                <div className="profile-field-value">{user?.email || '—'}</div>
                            </div>
                            <div className="profile-field">
                                <label>Role</label>
                                <div className="profile-field-value">{user?.role || 'USER'}</div>
                            </div>
                            <div className="profile-field">
                                <label>Account ID</label>
                                <div className="profile-field-value">#{user?.id}</div>
                            </div>
                        </div>
                    </div>
                )}

                {/* ── Addresses Tab ── */}
                {activeTab === 'addresses' && (
                    <div>
                        <div className="addresses-header">
                            <h2 className="account-section-title"><MapPin size={22} /> My Addresses</h2>
                            <button className="add-address-btn" onClick={() => { setEditAddress(null); setAddressModal(true); }}>
                                <Plus size={16} /> Add Address
                            </button>
                        </div>
                        {addresses.length === 0 ? (
                            <div className="account-empty">
                                <MapPin size={56} />
                                <p>No addresses saved yet. Add one for faster checkout.</p>
                            </div>
                        ) : (
                            <div className="addresses-grid">
                                {addresses.map(addr => (
                                    <div key={addr.id} className={`address-card ${addr.isDefault ? 'is-default' : ''}`}>
                                        {addr.isDefault && <span className="address-default-badge">Default</span>}
                                        <div className="address-card-street">{addr.street}</div>
                                        <div className="address-card-city">{addr.city}, {addr.postalCode}</div>
                                        <div className="address-card-state">{addr.state}</div>
                                        <div className="address-card-actions">
                                            <button onClick={() => { setEditAddress(addr); setAddressModal(true); }}>Edit</button>
                                            {!addr.isDefault && <button className="set-default-btn" onClick={() => handleSetDefault(addr.id)}>Set Default</button>}
                                            <button onClick={() => handleDeleteAddress(addr.id)}>Delete</button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}

                {/* ── Orders Tab ── */}
                {activeTab === 'orders' && (
                    <div>
                        <h2 className="account-section-title"><Package size={22} /> My Orders</h2>
                        {orders.length === 0 ? (
                            <div className="account-empty">
                                <Package size={56} />
                                <p>No orders yet. Start shopping to see your order history here.</p>
                            </div>
                        ) : (
                            <div className="orders-list">
                                {orders.map(order => (
                                    <div key={order.id} className="order-card">
                                        <div className="order-card-header">
                                            <span className="order-card-id">Order #{order.id}</span>
                                            <span className="order-card-date">{new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                                            <span className={`order-status-badge ${order.status?.toLowerCase()}`}>{order.status}</span>
                                        </div>
                                        <div className="order-card-body">
                                            <div className="order-items-list">
                                                {(order.items || []).map(item => (
                                                    <div key={item.id} className="order-item-row">
                                                        {item.product?.images?.length > 0
                                                            ? <img src={getImageUrl(item.product.images[0])} alt="" className="order-item-img" />
                                                            : <div className="order-item-img" />
                                                        }
                                                        <span className="order-item-name">{item.product?.name || 'Product'}</span>
                                                        <span className="order-item-qty">×{item.quantity}</span>
                                                        <span className="order-item-price">₹{item.priceAtTime?.toLocaleString('en-IN')}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                        <div className="order-card-footer">
                                            <span>Total:</span>
                                            <strong>₹{order.totalAmount?.toLocaleString('en-IN')}</strong>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}
            </main>
        </div>
    );
};

export default AccountPage;
