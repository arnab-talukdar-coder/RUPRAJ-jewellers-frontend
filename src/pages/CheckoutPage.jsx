import React, { useState, useEffect } from 'react';
import { MapPin, ShoppingBag, Lock, CheckCircle, Package, CreditCard, Banknote, Download, Plus } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import apiClient, { getImageUrl } from '../api/apiClient';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import AddressFormModal from '../components/AddressFormModal';
import './CheckoutPage.css';

const CheckoutPage = () => {
    const { cart, getGoldRateForPurity, fetchCart } = useCart();
    const { user } = useAuth();
    const { showToast } = useToast();
    const navigate = useNavigate();

    const [addresses, setAddresses] = useState([]);
    const [selectedAddressId, setSelectedAddressId] = useState(null);
    const [placing, setPlacing] = useState(false);
    const [orderSuccess, setOrderSuccess] = useState(null);
    const [showAddressModal, setShowAddressModal] = useState(false);
    const [paymentMethod, setPaymentMethod] = useState('WHATSAPP');

    const items = cart?.items || [];

    const fetchAddresses = async () => {
        try {
            const res = await apiClient.get('/addresses');
            const list = Array.isArray(res.data) ? res.data : [];
            setAddresses(list);
            
            // Only set default if nothing is selected yet
            if (!selectedAddressId) {
                const def = list.find(a => a.isDefault);
                if (def) setSelectedAddressId(def.id);
                else if (list.length > 0) setSelectedAddressId(list[0].id);
            }
        } catch (err) { console.warn('Failed to load addresses'); }
    };

    useEffect(() => {
        fetchAddresses();
    }, []);

    const handleAddressSaved = (newAddr) => {
        fetchAddresses();
        if (newAddr?.id) {
            setSelectedAddressId(newAddr.id);
        }
    };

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

    const subtotal = items.reduce((s, i) => s + getPrice(i) * i.quantity, 0);
    const gst = Math.round(subtotal * 0.03);
    const total = subtotal + gst;

    const downloadReceiptImage = (order) => {
        if (!order) return;
        
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        
        const orderItems = order.items || [];
        const width = 600;
        const itemHeight = 55;
        const height = 240 + 180 + 40 + (orderItems.length * itemHeight) + 150 + 80;
        
        canvas.width = width;
        canvas.height = height;
        
        // Background
        ctx.fillStyle = '#fffbf5';
        ctx.fillRect(0, 0, width, height);
        
        // Borders
        ctx.strokeStyle = '#e8d9b0';
        ctx.lineWidth = 4;
        ctx.strokeRect(10, 10, width - 20, height - 20);
        ctx.lineWidth = 1;
        ctx.strokeRect(16, 16, width - 32, height - 32);
        
        // Header
        ctx.textAlign = 'center';
        ctx.fillStyle = '#c20000';
        ctx.font = 'bold 28px Georgia, serif';
        ctx.fillText('RUPRAJ JEWELLERS', width / 2, 60);
        
        ctx.fillStyle = '#666';
        ctx.font = 'bold 11px system-ui, sans-serif';
        ctx.fillText('PURCHASE ORDER REQUEST', width / 2, 85);
        
        ctx.strokeStyle = '#c20000';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(180, 100);
        ctx.lineTo(420, 100);
        ctx.stroke();
        
        // Meta
        ctx.textAlign = 'left';
        ctx.fillStyle = '#333';
        ctx.font = '13px system-ui, sans-serif';
        ctx.fillText(`Order ID: #${order.id}`, 40, 140);
        
        const dateStr = new Date(order.createdAt || Date.now()).toLocaleDateString('en-IN', {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
        ctx.fillText(`Date: ${dateStr}`, 40, 160);
        
        ctx.fillText('Status:', 40, 180);
        ctx.fillStyle = '#ff9900';
        ctx.font = 'bold 13px system-ui, sans-serif';
        ctx.fillText('PENDING CONFIRMATION', 90, 180);
        
        // Customer / Address info
        ctx.fillStyle = '#1a1a1a';
        ctx.font = 'bold 14px system-ui, sans-serif';
        ctx.fillText('Customer Details', 40, 220);
        ctx.fillStyle = '#444';
        ctx.font = '13px system-ui, sans-serif';
        ctx.fillText(`Name: ${user?.name || 'N/A'}`, 40, 240);
        ctx.fillText(`Email: ${user?.email || 'N/A'}`, 40, 260);
        
        ctx.fillStyle = '#1a1a1a';
        ctx.font = 'bold 14px system-ui, sans-serif';
        ctx.fillText('Shipping Address', 320, 220);
        
        ctx.fillStyle = '#444';
        ctx.font = '13px system-ui, sans-serif';
        const addressObj = order.address || addresses.find(a => a.id === selectedAddressId) || {};
        const streetStr = addressObj.street || 'N/A';
        const cityStatePin = addressObj.city 
            ? `${addressObj.city}, ${addressObj.state || ''} - ${addressObj.postalCode || ''}`
            : 'N/A';
        ctx.fillText(streetStr, 320, 240);
        ctx.fillText(cityStatePin, 320, 260);
        
        // Separator
        ctx.strokeStyle = '#e8e0e0';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(40, 290);
        ctx.lineTo(width - 40, 290);
        ctx.stroke();
        
        // Table Headers
        ctx.fillStyle = '#1a1a1a';
        ctx.font = 'bold 13px system-ui, sans-serif';
        ctx.fillText('Item Description', 40, 320);
        ctx.textAlign = 'right';
        ctx.fillText('Qty', 360, 320);
        ctx.fillText('Weight', 440, 320);
        ctx.fillText('Subtotal', 560, 320);
        
        ctx.strokeStyle = '#e8d9b0';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(40, 330);
        ctx.lineTo(width - 40, 330);
        ctx.stroke();
        
        // Draw Items
        let currentY = 360;
        ctx.font = '13px system-ui, sans-serif';
        
        orderItems.forEach((item) => {
            const p = item.product || {};
            const price = item.priceAtTime || getPrice(item) || 0;
            const sub = price * item.quantity;
            
            ctx.textAlign = 'left';
            ctx.fillStyle = '#1a1a1a';
            ctx.font = 'bold 13px system-ui, sans-serif';
            let pName = p.name || 'N/A';
            if (pName.length > 30) pName = pName.substring(0, 28) + '...';
            ctx.fillText(pName, 40, currentY);
            
            ctx.font = '11px system-ui, sans-serif';
            ctx.fillStyle = '#666';
            ctx.fillText(`${p.metalType || 'Gold'} | ${p.purity || '22k'}`, 40, currentY + 16);
            
            ctx.textAlign = 'right';
            ctx.font = '13px system-ui, sans-serif';
            ctx.fillStyle = '#333';
            ctx.fillText(item.quantity.toString(), 360, currentY + 5);
            ctx.fillText(`${p.weight || 0}g`, 440, currentY + 5);
            ctx.fillText(`₹${sub.toLocaleString('en-IN')}`, 560, currentY + 5);
            
            currentY += itemHeight;
        });
        
        ctx.strokeStyle = '#e8e0e0';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(40, currentY - 10);
        ctx.lineTo(width - 40, currentY - 10);
        ctx.stroke();
        
        // Financials
        const totalAmount = order.totalAmount || total || 0;
        const subtotalAmt = Math.round(totalAmount / 1.03);
        const gstAmt = totalAmount - subtotalAmt;
        
        currentY += 15;
        ctx.textAlign = 'left';
        ctx.fillStyle = '#555';
        ctx.fillText('Subtotal:', 340, currentY);
        ctx.textAlign = 'right';
        ctx.fillText(`₹${subtotalAmt.toLocaleString('en-IN')}`, 560, currentY);
        
        currentY += 25;
        ctx.textAlign = 'left';
        ctx.fillText('GST (3%):', 340, currentY);
        ctx.textAlign = 'right';
        ctx.fillText(`₹${gstAmt.toLocaleString('en-IN')}`, 560, currentY);
        
        currentY += 25;
        ctx.textAlign = 'left';
        ctx.fillText('Shipping:', 340, currentY);
        ctx.textAlign = 'right';
        ctx.fillText('FREE', 560, currentY);
        
        currentY += 15;
        ctx.fillStyle = '#fff0d7';
        ctx.fillRect(320, currentY - 15, 240, 36);
        ctx.strokeStyle = '#e8d9b0';
        ctx.strokeRect(320, currentY - 15, 240, 36);
        
        ctx.textAlign = 'left';
        ctx.fillStyle = '#c20000';
        ctx.font = 'bold 15px system-ui, sans-serif';
        ctx.fillText('Total Amount:', 335, currentY + 8);
        ctx.textAlign = 'right';
        ctx.fillText(`₹${totalAmount.toLocaleString('en-IN')}`, 550, currentY + 8);
        
        currentY += 60;
        ctx.textAlign = 'center';
        ctx.fillStyle = '#777';
        ctx.font = 'italic 11px system-ui, sans-serif';
        ctx.fillText('✦ Live Gold Rates Applied at the time of purchase ✦', width / 2, currentY);
        ctx.fillText('Please attach this downloaded receipt image in your WhatsApp chat.', width / 2, currentY + 18);
        
        try {
            const dataUrl = canvas.toDataURL('image/png');
            const link = document.createElement('a');
            link.href = dataUrl;
            link.download = `Purchase_Order_RJ_${order.id}.png`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        } catch (err) {
            console.error('Failed to export canvas image:', err);
        }
    };

    const handlePlaceOrder = async () => {
        setPlacing(true);
        try {
            const payload = {
                addressId: selectedAddressId,
                paymentMethod: paymentMethod
            };
            const res = await apiClient.post('/orders', payload);
            const data = res.data;
            const orderObj = data?.order || data;

            // If paymentMethod is WHATSAPP, trigger the WhatsApp redirection
            if (paymentMethod === 'WHATSAPP') {
                const selectedAddress = addresses.find(a => a.id === selectedAddressId);
                const addressStr = selectedAddress 
                    ? `${selectedAddress.street}, ${selectedAddress.city}, ${selectedAddress.state} - ${selectedAddress.postalCode}`
                    : 'N/A';
                
                let itemsText = '';
                items.forEach((item, index) => {
                    const p = item.product || {};
                    const price = getPrice(item);
                    const productLink = `${window.location.origin}/product/${p.id}`;
                    const imgUrl = p.images?.length > 0 ? getImageUrl(p.images[0]) : null;

                    itemsText += `*Item #${index + 1}: ${p.name}*\n`;
                    itemsText += `• Metal: ${p.metalType || 'Gold'} (${p.purity || '22k'})\n`;
                    itemsText += `• Weight: ${p.weight || 0}g\n`;
                    itemsText += `• Qty: ${item.quantity}\n`;
                    itemsText += `• Price: ₹${price.toLocaleString('en-IN')} each\n`;
                    itemsText += `• Subtotal: ₹${(price * item.quantity).toLocaleString('en-IN')}\n`;
                    if (imgUrl) itemsText += `• Image: ${imgUrl}\n`;
                    itemsText += `• View Product: ${productLink}\n\n`;
                });

                const whatsappMessage = `🛒 *NEW PURCHASE ORDER REQUEST*\n` +
                    `---------------------------------------\n` +
                    `*Order ID:* #${orderObj.id}\n` +
                    `*Status:* PENDING CONFIRMATION\n\n` +
                    `*Customer Details:*\n` +
                    `• *Name:* ${user?.name || 'N/A'}\n` +
                    `• *Email:* ${user?.email || 'N/A'}\n\n` +
                    `*Shipping Address:*\n` +
                    `${addressStr}\n\n` +
                    `*Order Items:*\n` +
                    `${itemsText}` +
                    `*Financial Summary:*\n` +
                    `• *Subtotal:* ₹${subtotal.toLocaleString('en-IN')}\n` +
                    `• *GST (3%):* ₹${gst.toLocaleString('en-IN')}\n` +
                    `• *Shipping:* FREE\n` +
                    `• *Total Amount:* ₹${total.toLocaleString('en-IN')}\n` +
                    `---------------------------------------\n` +
                    `This is an official purchase order request submitted from the website.\n` +
                    `Please review and confirm this order request. Thank you!`;

                const encodedMessage = encodeURIComponent(whatsappMessage);
                const whatsappNumber = "917980791710";
                const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
                
                try {
                    window.open(whatsappUrl, '_blank');
                } catch (e) {
                    console.warn('Popup blocker blocked WhatsApp redirect');
                }

                // Automatically generate and download the purchase order receipt image
                downloadReceiptImage(orderObj);
            }

            setOrderSuccess(orderObj);
            fetchCart(); // Clear cart state
        } catch (err) {
            showToast(err.response?.data?.message || 'Failed to place order. Please try again.', 'error');
        } finally {
            setPlacing(false);
        }
    };

    // Success state
    if (orderSuccess) {
        return (
            <div className="checkout-page">
                <div className="checkout-success">
                    <div className="success-icon"><CheckCircle size={40} /></div>
                    <h2>Order Placed Successfully!</h2>
                    <p>Your order #{orderSuccess.id} has been placed. We'll notify you with updates.</p>
                    
                    {paymentMethod === 'WHATSAPP' && (
                        <div style={{ margin: '20px auto', padding: '25px 20px', border: '1.5px dashed #25D366', borderRadius: '16px', background: '#f9fff9', maxWidth: '500px' }}>
                            <p style={{ marginBottom: '10px', color: '#2c3e50', fontSize: '1.05rem', fontWeight: 'bold' }}>
                                📑 WhatsApp Order Confirmation
                            </p>
                            <p style={{ marginBottom: '20px', color: '#555', fontSize: '0.9rem', lineHeight: '1.4' }}>
                                1. Click **Download Receipt Image** to save the order details to your device.<br />
                                2. Click **Open WhatsApp** to start the chat, and attach the downloaded receipt image to confirm your order.
                            </p>
                            
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                <button 
                                    className="checkout-success-btn" 
                                    style={{ background: '#b8860b', borderColor: '#b8860b', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', margin: '0 auto', width: '100%', padding: '12px 24px', fontSize: '0.95rem', fontWeight: 'bold', borderRadius: '25px', transition: 'all 0.2s' }}
                                    onClick={() => downloadReceiptImage(orderSuccess)}
                                >
                                    <Download size={18} /> Download Receipt Image
                                </button>
                                
                                <button 
                                    className="checkout-success-btn" 
                                    style={{ background: '#25D366', borderColor: '#25D366', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', margin: '0 auto', width: '100%', padding: '12px 24px', fontSize: '0.95rem', fontWeight: 'bold', borderRadius: '25px', transition: 'all 0.2s' }}
                                    onClick={() => {
                                        const selectedAddress = orderSuccess.address;
                                        const addressStr = selectedAddress 
                                            ? `${selectedAddress.street}, ${selectedAddress.city}, ${selectedAddress.state} - ${selectedAddress.postalCode}`
                                            : 'N/A';
                                        
                                        let itemsText = '';
                                        (orderSuccess.items || []).forEach((item, index) => {
                                            const p = item.product || {};
                                            const price = item.priceAtTime;
                                            const productLink = `${window.location.origin}/product/${p.id}`;
                                            const imgUrl = p.images?.length > 0 ? getImageUrl(p.images[0]) : null;

                                            itemsText += `*Item #${index + 1}: ${p.name}*\n`;
                                            itemsText += `• Metal: ${p.metalType || 'Gold'} (${p.purity || '22k'})\n`;
                                            itemsText += `• Weight: ${p.weight || 0}g\n`;
                                            itemsText += `• Qty: ${item.quantity}\n`;
                                            itemsText += `• Price: ₹${price.toLocaleString('en-IN')} each\n`;
                                            itemsText += `• Subtotal: ₹${(price * item.quantity).toLocaleString('en-IN')}\n`;
                                            if (imgUrl) itemsText += `• Image: ${imgUrl}\n`;
                                            itemsText += `• View Product: ${productLink}\n\n`;
                                        });

                                        const orderSubtotal = orderSuccess.totalAmount / 1.03;
                                        const orderGst = orderSuccess.totalAmount - orderSubtotal;

                                        const whatsappMessage = `🛒 *NEW PURCHASE ORDER REQUEST*\n` +
                                            `---------------------------------------\n` +
                                            `*Order ID:* #${orderSuccess.id}\n` +
                                            `*Status:* PENDING CONFIRMATION\n\n` +
                                            `*Customer Details:*\n` +
                                            `• *Name:* ${user?.name || 'N/A'}\n` +
                                            `• *Email:* ${user?.email || 'N/A'}\n\n` +
                                            `*Shipping Address:*\n` +
                                            `${addressStr}\n\n` +
                                            `*Order Items:*\n` +
                                            `${itemsText}` +
                                            `*Financial Summary:*\n` +
                                            `• *Subtotal:* ₹${Math.round(orderSubtotal).toLocaleString('en-IN')}\n` +
                                            `• *GST (3%):* ₹${Math.round(orderGst).toLocaleString('en-IN')}\n` +
                                            `• *Shipping:* FREE\n` +
                                            `• *Total Amount:* ₹${orderSuccess.totalAmount.toLocaleString('en-IN')}\n` +
                                            `---------------------------------------\n` +
                                            `This is an official purchase order request submitted from the website.\n` +
                                            `I have attached the order receipt image above. Please review and confirm. Thank you!`;

                                        const encodedMessage = encodeURIComponent(whatsappMessage);
                                        const whatsappNumber = "917980791710";
                                        window.open(`https://wa.me/${whatsappNumber}?text=${encodedMessage}`, '_blank');
                                    }}
                                >
                                    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                                        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.513 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.504-5.714-1.465L0 24zm6.59-4.846c1.6.95 3.198 1.451 4.797 1.453 5.435 0 9.856-4.417 9.859-9.856.002-2.633-1.021-5.109-2.883-6.972C16.56 1.816 14.09 .791 11.458.791c-5.437 0-9.858 4.418-9.862 9.858-.001 1.764.484 3.486 1.405 5.011l-1.033 3.766 3.861-1.012zm11.233-7.531c-.321-.161-1.9-.937-2.191-1.042-.292-.106-.505-.157-.717.162-.213.318-.82.103-1.003-.318-.184-.421-.383-.873-.584-1.326l-.28-.62c-.287-.63-.122-1.077.27-1.468.21-.21.419-.481.628-.721.21-.24.28-.41.42-.69.14-.28.07-.52-.035-.73-.105-.21-.82-1.972-1.123-2.705-.295-.714-.593-.617-.82-.628-.21-.01-.45-.011-.69-.011-.24 0-.63.09-.96.45-.33.36-1.26 1.23-1.26 3.002 0 1.77 1.29 3.48 1.47 3.72.18.24 2.54 3.88 6.16 5.45.86.37 1.53.59 2.06.76.87.27 1.66.23 2.28.14.69-.1 2.19-.9 2.5-1.76.31-.86.31-1.59.21-1.76-.1-.17-.32-.27-.64-.43z"/>
                                    </svg>
                                    Open WhatsApp
                                </button>
                            </div>
                        </div>
                    )}
                    <button className="checkout-success-btn" onClick={() => navigate('/account')}>
                        View My Orders
                    </button>
                </div>
            </div>
        );
    }

    // Empty cart
    if (items.length === 0) {
        return (
            <div className="checkout-page">
                <h1>Checkout</h1>
                <div className="checkout-empty">
                    <ShoppingBag size={64} />
                    <h3>Your cart is empty</h3>
                    <p>Add items to your cart before checking out.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="checkout-page">
            {showAddressModal && (
                <AddressFormModal 
                    onClose={() => setShowAddressModal(false)} 
                    onSaved={handleAddressSaved} 
                />
            )}
            <h1>Checkout</h1>
            <div className="checkout-layout">
                {/* Left */}
                <div className="checkout-left">
                    {/* Shipping Address */}
                    <div className="checkout-section">
                        <div className="section-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                            <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px', margin: 0 }}>
                                <MapPin size={20} color="#c20000" /> Shipping Address
                            </h3>
                            <button 
                                type="button" 
                                className="add-new-address-btn" 
                                onClick={() => setShowAddressModal(true)}
                            >
                                <Plus size={16} /> Add New Address
                            </button>
                        </div>
                        {addresses.length === 0 ? (
                            <div className="empty-address-cta-card" onClick={() => setShowAddressModal(true)}>
                                <div className="empty-addr-icon-wrapper">
                                    <MapPin size={32} color="#c20000" />
                                </div>
                                <h4>No Shipping Address Found</h4>
                                <p>Please add a shipping address to deliver your order</p>
                                <button type="button" className="btn-add-address-cta" onClick={(e) => { e.stopPropagation(); setShowAddressModal(true); }}>
                                    <Plus size={18} /> Add New Address
                                </button>
                            </div>
                        ) : (
                            <div className="checkout-addresses">
                                {addresses.map(addr => (
                                    <div
                                        key={addr.id}
                                        className={`checkout-address-option ${selectedAddressId === addr.id ? 'selected' : ''}`}
                                        onClick={() => setSelectedAddressId(addr.id)}
                                    >
                                        <input type="radio" name="address" checked={selectedAddressId === addr.id} onChange={() => setSelectedAddressId(addr.id)} />
                                        <div className="checkout-address-info">
                                            <div className="street">
                                                {addr.street}
                                                {addr.isDefault && <span className="default-tag">Default</span>}
                                            </div>
                                            <div className="city">{addr.city}, {addr.postalCode}</div>
                                            <div className="state">{addr.state}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Order Items */}
                    <div className="checkout-section">
                        <h3><Package size={20} /> Order Items ({items.length})</h3>
                        <div className="checkout-items">
                            {items.map(item => {
                                const p = item.product || {};
                                const price = getPrice(item);
                                const imgSrc = p.images?.length > 0 ? getImageUrl(p.images[0]) : null;
                                return (
                                    <div key={item.id} className="checkout-item">
                                        {imgSrc ? <img src={imgSrc} alt={p.name} className="checkout-item-img" /> : <div className="checkout-item-img" />}
                                        <div className="checkout-item-info">
                                            <div className="checkout-item-name">{p.name || 'Product'}</div>
                                            <div className="checkout-item-meta">{p.metalType} · {p.purity} · Qty: {item.quantity}</div>
                                        </div>
                                        <div className="checkout-item-price">₹{(price * item.quantity).toLocaleString('en-IN')}</div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Payment Method */}
                    <div className="checkout-section">
                        <h3><CreditCard size={20} /> Payment Method</h3>
                        <div className="payment-options">
                            {/* <div 
                                className={`payment-option ${paymentMethod === 'ONLINE' ? 'selected' : ''}`}
                                onClick={() => setPaymentMethod('ONLINE')}
                            >
                                <input type="radio" name="payment" checked={paymentMethod === 'ONLINE'} onChange={() => setPaymentMethod('ONLINE')} />
                                <div className="payment-option-info">
                                    <div className="payment-name"><CreditCard size={18} /> Online Payment</div>
                                    <div className="payment-desc">Pay securely via UPI, Card, or Netbanking</div>
                                </div>
                            </div>
                            <div 
                                className={`payment-option ${paymentMethod === 'COD' ? 'selected' : ''}`}
                                onClick={() => setPaymentMethod('COD')}
                            >
                                <input type="radio" name="payment" checked={paymentMethod === 'COD'} onChange={() => setPaymentMethod('COD')} />
                                <div className="payment-option-info">
                                    <div className="payment-name"><Banknote size={18} /> Cash on Delivery (COD)</div>
                                    <div className="payment-desc">Pay at your doorstep when you receive the product</div>
                                </div>
                            </div> */}
                            <div 
                                className={`payment-option ${paymentMethod === 'WHATSAPP' ? 'selected' : ''}`}
                                onClick={() => setPaymentMethod('WHATSAPP')}
                            >
                                <input type="radio" name="payment" checked={paymentMethod === 'WHATSAPP'} onChange={() => setPaymentMethod('WHATSAPP')} />
                                <div className="payment-option-info">
                                    <div className="payment-name" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" style={{ color: '#25D366' }}>
                                            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.513 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.504-5.714-1.465L0 24zm6.59-4.846c1.6.95 3.198 1.451 4.797 1.453 5.435 0 9.856-4.417 9.859-9.856.002-2.633-1.021-5.109-2.883-6.972C16.56 1.816 14.09 .791 11.458.791c-5.437 0-9.858 4.418-9.862 9.858-.001 1.764.484 3.486 1.405 5.011l-1.033 3.766 3.861-1.012zm11.233-7.531c-.321-.161-1.9-.937-2.191-1.042-.292-.106-.505-.157-.717.162-.213.318-.82.103-1.003-.318-.184-.421-.383-.873-.584-1.326l-.28-.62c-.287-.63-.122-1.077.27-1.468.21-.21.419-.481.628-.721.21-.24.28-.41.42-.69.14-.28.07-.52-.035-.73-.105-.21-.82-1.972-1.123-2.705-.295-.714-.593-.617-.82-.628-.21-.01-.45-.011-.69-.011-.24 0-.63.09-.96.45-.33.36-1.26 1.23-1.26 3.002 0 1.77 1.29 3.48 1.47 3.72.18.24 2.54 3.88 6.16 5.45.86.37 1.53.59 2.06.76.87.27 1.66.23 2.28.14.69-.1 2.19-.9 2.5-1.76.31-.86.31-1.59.21-1.76-.1-.17-.32-.27-.64-.43z"/>
                                        </svg>
                                        Order via WhatsApp
                                    </div>
                                    <div className="payment-desc">Instantly send order details to our WhatsApp number</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right - Summary */}
                <div className="checkout-summary">
                    <h3>Order Summary</h3>
                    <div className="summary-row">
                        <span>Subtotal ({items.length} items)</span>
                        <strong>₹{subtotal.toLocaleString('en-IN')}</strong>
                    </div>
                    <div className="summary-row">
                        <span>GST (3%)</span>
                        <strong>₹{gst.toLocaleString('en-IN')}</strong>
                    </div>
                    <div className="summary-row">
                        <span>Shipping</span>
                        <strong style={{ color: '#2e7d32' }}>FREE</strong>
                    </div>
                    <div className="checkout-payment-box">
                        {paymentMethod === 'WHATSAPP'
                            ? "Your order will be created and you will be redirected to WhatsApp to share the details with the store owner."
                            : "The shop owner will be notified of your order and will contact you manually for next actions."
                        }
                    </div>

                    <div className="checkout-summary-row summary-total">
                        <span>Total (incl. GST)</span>
                        <span>₹{total.toLocaleString('en-IN')}</span>
                    </div>

                    <button 
                        className="btn-primary checkout-btn-main"
                        onClick={handlePlaceOrder}
                        disabled={placing || !selectedAddressId}
                        style={paymentMethod === 'WHATSAPP' ? { background: '#25D366', borderColor: '#25D366' } : {}}
                    >
                        {placing ? 'Processing...' : (paymentMethod === 'WHATSAPP' ? 'Order on WhatsApp' : 'Confirm Order')}
                    </button>
                    <div className="checkout-secure-note">
                        <Lock size={14} /> 100% Secure Transaction
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CheckoutPage;
