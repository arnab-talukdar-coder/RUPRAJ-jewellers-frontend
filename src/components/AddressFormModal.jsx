import React, { useState } from 'react';
import { Save, X } from 'lucide-react';
import apiClient from '../api/apiClient';
import './AddressFormModal.css';

const AddressFormModal = ({ address, onClose, onSaved }) => {
    const [form, setForm] = useState({
        street: address?.street || '',
        city: address?.city || '',
        state: address?.state || '',
        postalCode: address?.postalCode || '',
        isDefault: address?.isDefault || false,
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            let savedAddress;
            if (address) {
                const res = await apiClient.put(`/addresses/${address.id}`, form);
                savedAddress = res.data;
            } else {
                const res = await apiClient.post('/addresses', form);
                savedAddress = res.data;
            }
            onSaved(savedAddress);
            onClose();
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to save address');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="address-form-overlay" onClick={onClose}>
            <div className="address-form-box" onClick={e => e.stopPropagation()}>
                <div className="modal-header">
                    <h3>{address ? 'Edit Address' : 'Add New Address'}</h3>
                    <button className="modal-close-btn" onClick={onClose}><X size={20} /></button>
                </div>
                
                {error && <div className="modal-error">{error}</div>}
                
                <form className="address-form" onSubmit={handleSubmit}>
                    <div className="form-field">
                        <label>Street Address *</label>
                        <input value={form.street} onChange={e => setForm({...form, street: e.target.value})} placeholder="123 MG Road" required />
                    </div>
                    <div className="form-row">
                        <div className="form-field">
                            <label>City *</label>
                            <input value={form.city} onChange={e => setForm({...form, city: e.target.value})} placeholder="Mumbai" required />
                        </div>
                        <div className="form-field">
                            <label>State *</label>
                            <input value={form.state} onChange={e => setForm({...form, state: e.target.value})} placeholder="Maharashtra" required />
                        </div>
                    </div>
                    <div className="form-row">
                        <div className="form-field">
                            <label>Postal Code *</label>
                            <input value={form.postalCode} onChange={e => setForm({...form, postalCode: e.target.value})} placeholder="400001" required />
                        </div>
                        <div className="form-field" style={{ justifyContent: 'center' }}>
                            <label style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer', textTransform: 'none', letterSpacing: '0' }}>
                                <input type="checkbox" checked={form.isDefault} onChange={e => setForm({...form, isDefault: e.target.checked})} style={{ width: 'auto' }} />
                                Set as default address
                            </label>
                        </div>
                    </div>
                    <div className="address-form-actions">
                        <button type="button" className="btn-secondary" onClick={onClose}>Cancel</button>
                        <button type="submit" className="btn-primary-form" disabled={loading}>
                            <Save size={18} /> {loading ? 'Saving...' : 'Save Address'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddressFormModal;
