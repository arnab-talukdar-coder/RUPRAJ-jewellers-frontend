import React, { useState, useRef, useCallback } from 'react';
import { Search, Heart, ShoppingBag, User, Menu, X, Store, Scan, LogOut, LayoutDashboard, ChevronDown, ChevronRight, Gem, Sparkles, Award } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useCategories } from '../context/CategoryContext';
import AuthModal from './AuthModal';
import CartDrawer from './CartDrawer';
import './Header.css';

/* ── Category name display formatter ── */
const formatCategoryName = (name = '') => {
    if (!name) return '';
    const norm = name.trim();
    const lower = norm.toLowerCase();
    
    if (lower === 'bengle') return 'Bangle';
    if (lower === 'finger ring') return 'Finger Ring';
    if (lower.startsWith('chur + churi')) return 'Chur & Churi';
    if (lower === 'losket') return 'Locket';
    if (lower === 'pendent') return 'Pendant';
    if (lower === 'pola necklace') return 'Pola Necklace';
    if (lower.startsWith('pearl + cristal') || lower.startsWith('pearl + crystal')) return 'Pearl & Crystal';
    if (lower === 'punjabi kara') return 'Punjabi Kara';
    
    return norm.replace(/\b\w/g, (char) => char.toUpperCase());
};

/* ── Category icon/color mapping for premium tile display ── */
const getCategoryMeta = (name = '') => {
    const n = name.toLowerCase();
    if (n.includes('ring')) return { icon: '💍', color: '#FFF5F5', accent: '#D91414', label: 'Ring' };
    if (n.includes('chain')) return { icon: '📿', color: '#FFFDF0', accent: '#B8860B', label: 'Chain' };
    if (n.includes('earring')) return { icon: '✨', color: '#FAF2FF', accent: '#8B1FA3', label: 'Earrings' };
    if (n.includes('bangle') || n.includes('bengle') || n.includes('bala') || n.includes('chur') || n.includes('noa') || n.includes('sankha') || n.includes('mantasa') || n.includes('kara')) {
        return { icon: '🪬', color: '#F0FFF6', accent: '#0D8A4F', label: 'Bangles' };
    }
    if (n.includes('necklace') || n.includes('choker') || n.includes('sithahar') || n.includes('lohori') || n.includes('mangal')) {
        return { icon: '👑', color: '#FFF6F0', accent: '#C25E00', label: 'Necklace' };
    }
    if (n.includes('pendant') || n.includes('pendent') || n.includes('losket') || n.includes('locket')) {
        return { icon: '💎', color: '#F0F7FF', accent: '#0066CC', label: 'Pendant' };
    }
    if (n.includes('nose') || n.includes('nosepin')) return { icon: '🔮', color: '#FBF0FF', accent: '#6A1A8B', label: 'Nose Pin' };
    if (n.includes('pola')) return { icon: '🏮', color: '#FFF0F3', accent: '#C2002B', label: 'Pola' };
    if (n.includes('pearl') || n.includes('cristal') || n.includes('crystal')) return { icon: '🌸', color: '#FAF0FE', accent: '#800080', label: 'Pearls' };
    if (n.includes('coin')) return { icon: '🪙', color: '#FFFBF0', accent: '#D4AF37', label: 'Coins' };
    if (n.includes('diamond')) return { icon: '💎', color: '#F5F7FA', accent: '#1A2A3A', label: 'Diamond' };
    return { icon: '✦', color: '#FAFAFA', accent: '#777777', label: 'Jewelry' };
};

const getParentMeta = (name = '') => {
    const n = name.toLowerCase();
    if (n.includes('gold')) return { gradient: 'linear-gradient(135deg, #b8860b, #d4a017)', textColor: '#fff', badge: '22K Pure' };
    if (n.includes('silver')) return { gradient: 'linear-gradient(135deg, #708090, #a8b8c8)', textColor: '#fff', badge: '925 Sterling' };
    if (n.includes('diamond')) return { gradient: 'linear-gradient(135deg, #2d2d2d, #555)', textColor: '#fff', badge: 'IGI Certified' };
    return { gradient: 'linear-gradient(135deg, #c20000, #8b0000)', textColor: '#fff', badge: 'Premium' };
};

const Header = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [megaOpen, setMegaOpen] = useState(false);
    const [activeTab, setActiveTab] = useState(0);
    const [subSearch, setSubSearch] = useState('');
    const [openMobileCategory, setOpenMobileCategory] = useState(null);
    const { user, logout, isAdmin } = useAuth();
    const { goldRate, goldRates, getGoldRateForPurity, cart, wishlist, isCartOpen, setIsCartOpen, isAuthOpen, setIsAuthOpen } = useCart();
    const { categoryTree } = useCategories();
    const [isTouch, setIsTouch] = useState(false);
    const navigate = useNavigate();
    const megaLeaveTimer = useRef(null);

    React.useEffect(() => {
        const handleTouchStart = () => {
            setIsTouch(true);
        };
        window.addEventListener('touchstart', handleTouchStart, { passive: true });
        return () => window.removeEventListener('touchstart', handleTouchStart);
    }, []);

    React.useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    React.useEffect(() => {
        const handleOutsideClick = (e) => {
            if (megaOpen && !e.target.closest('.header-categories')) {
                setMegaOpen(false);
            }
        };
        document.addEventListener('click', handleOutsideClick);
        return () => document.removeEventListener('click', handleOutsideClick);
    }, [megaOpen]);

    const handleMegaEnter = useCallback(() => {
        if (isTouch) return;
        clearTimeout(megaLeaveTimer.current);
        setMegaOpen(true);
    }, [isTouch]);

    const handleMegaLeave = useCallback(() => {
        if (isTouch) return;
        megaLeaveTimer.current = setTimeout(() => {
            setMegaOpen(false);
        }, 200); // slightly increased to 200ms for safer transitions
    }, [isTouch]);

    const activeCategory = categoryTree[activeTab] || categoryTree[0];

    // Reset subSearch on active tab change
    React.useEffect(() => {
        setSubSearch('');
    }, [activeTab]);

    const filteredSubCategories = React.useMemo(() => {
        if (!activeCategory?.children) return [];
        if (!subSearch.trim()) return activeCategory.children;
        const q = subSearch.toLowerCase().trim();
        return activeCategory.children.filter(sub => 
            sub.name.toLowerCase().includes(q) || 
            sub.children?.some(c => c.name.toLowerCase().includes(q))
        );
    }, [activeCategory, subSearch]);

    return (
        <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
            <div className="header-main container">
                {/* Mobile menu toggle */}
                <button className="mobile-toggle" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                    {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>

                {/* Logo */}
                <div className="logo-container">
                    <Link to="/" className="logo-link" onClick={() => setMobileMenuOpen(false)}>
                        <div className="logo-wrapper">
                            <img src="/assets/logo.png" alt="Rupraj Jewellers Logo" className="logo-image" />
                        </div>
                        <div className="brand-text">
                            <span className="brand-name">Rupraj</span>
                            <span className="brand-sub">Jewellers</span>
                        </div>
                    </Link>
                </div>

                {/* Search Bar */}
                <div className="search-container">
                    <div className="search-box">
                        <Search className="search-icon" size={20} />
                        <input type="text" placeholder="Shop for Rings, Chains, Earrings..." className="search-input" />
                        <Scan className="scan-icon" size={20} />
                    </div>
                </div>

                {/* Actions */}
                <div className="header-actions">
                    {/* Interactive multi-karat gold rate dropdown */}
                    <div className="gold-price-widget">
                        <div className="gold-price-trigger" onClick={() => navigate('/gold-rate')} style={{ cursor: 'pointer' }}>
                            <span className="price-label">Gold Price (10g)</span>
                            <div className="price-badge">
                                <span className="karat">22 K</span>
                                <span className="price-value">₹ {(goldRate || getGoldRateForPurity('22k')).toLocaleString('en-IN')}</span>
                            </div>
                        </div>
                        {/* Dropdown panel */}
                        <div className="gold-rates-dropdown">
                            <div className="gold-rates-dropdown-header">
                                <span>✦</span> Live Metal Rates (per 10g)
                            </div>
                            <div className="gold-rates-list">
                                {[
                                    { k: '24k', label: '24K Gold' },
                                    { k: '22k', label: '22K Gold' },
                                    { k: '18k', label: '18K Gold' },
                                    { k: '14k', label: '14K Gold' },
                                    { k: '9k',  label: '9K Gold' },
                                    { k: 'silver', label: 'Silver (10g)' }
                                ].map(({ k, label }) => (
                                    <div key={k} className="gold-rate-row">
                                        <span className="gr-karat">{label}</span>
                                        <span className="gr-value">₹ {(goldRates[k] || (k === 'silver' ? 950 : getGoldRateForPurity(k))).toLocaleString('en-IN')}</span>
                                    </div>
                                ))}
                            </div>
                            <div className="gold-rates-footer">Prices update in real-time</div>
                        </div>
                    </div>

                    <button className="action-btn" aria-label="Store"><Store size={22} /></button>
                    <button className="action-btn" aria-label="Wishlist" onClick={() => user ? navigate('/wishlist') : setIsAuthOpen(true)}>
                        <Heart size={22} />
                        {wishlist?.length > 0 && <span className="badge">{wishlist.length}</span>}
                    </button>
                    <button className="action-btn cart-btn" aria-label="Cart" onClick={() => user ? setIsCartOpen(true) : setIsAuthOpen(true)}>
                        <ShoppingBag size={22} />
                        <span className="badge">{cart?.items?.length || 0}</span>
                    </button>

                    <div className="auth-section">
                        {user ? (
                            <div className="user-profile-actions logged-in">
                                {isAdmin && (
                                    <Link to="/admin" className="action-btn admin-link-btn desktop-only" title="Admin Dashboard">
                                        <LayoutDashboard size={18} />
                                        <span className="login-text">Admin</span>
                                    </Link>
                                )}
                                <div className="user-chip" onClick={() => navigate('/account')}>
                                    <div className="user-chip-avatar">{user.name?.charAt(0)}</div>
                                    <span className="login-text desktop-only">{user.name?.split(' ')[0]}</span>
                                </div>
                                <button className="action-btn logout-icon-btn desktop-only" onClick={logout} title="Logout">
                                    <LogOut size={18} />
                                </button>
                            </div>
                        ) : (
                            <button className="action-btn login-btn desktop-only logged-out" aria-label="Account" onClick={() => setIsAuthOpen(true)}>
                                <User size={22} />
                                <span className="login-text">Login</span>
                            </button>
                        )}
                    </div>
                </div>
            </div>

            <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />
            <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />

            {/* ── Navigation Bar ── */}
            <div className={`header-categories ${mobileMenuOpen ? 'mobile-open' : ''}`}>
                <nav className="categories-nav container">
                    <Link to="/" className="category-link">
                        Home
                    </Link>
                    {/* ── Shop By Category Megamenu Trigger ── */}
                    <div
                        className="category-item has-dropdown shop-all-dropdown"
                        onMouseEnter={handleMegaEnter}
                        onMouseLeave={handleMegaLeave}
                    >
                        <Link 
                            to="/category/All" 
                            className="category-link shop-all-link"
                            onClick={(e) => {
                                e.preventDefault();
                                setMegaOpen(prev => !prev);
                            }}
                        >
                            Shop By Category <ChevronDown size={14} style={{ marginLeft: 5, transition: 'transform 0.3s', transform: megaOpen ? 'rotate(180deg)' : 'rotate(0)' }} />
                        </Link>
                    </div>

                    {/* ── Quick Nav Links ── */}
                    <Link to="/category/New Arrivals" className="category-link quick-link">
                        <span className="quick-link-dot" />New Arrivals
                    </Link>
                    <Link to="/category/Gifts" className="category-link quick-link">
                        Gifting
                    </Link>
                    <Link to="/category/Rings" className="category-link quick-link">
                        Rings
                    </Link>
                    <Link to="/category/Earrings" className="category-link quick-link">
                        Earrings
                    </Link>
                    <Link to="/category/Chains" className="category-link quick-link">
                        Chains
                    </Link>
                    <Link to="/category/Pendants" className="category-link quick-link">
                        Pendants
                    </Link>
                    <Link to="/category/Bangles" className="category-link quick-link">
                        Bangles
                    </Link>
                    <Link to="/category/Gold%20Coins" className="category-link quick-link">
                        Gold Coins
                    </Link>
                    <Link to="/category/Diamond" className="category-link quick-link">
                        Diamond
                    </Link>
                </nav>

                {/* ══════════════════════════════════════════
                    PREMIUM TABBED MEGAMENU (Repositioned outside overflow container)
                ══════════════════════════════════════════ */}
                <div 
                    className={`megamenu-container premium-mega ${megaOpen ? 'mega-visible' : ''}`}
                    onMouseEnter={handleMegaEnter}
                    onMouseLeave={handleMegaLeave}
                >
                    <div className="premium-mega-inner">

                        {/* LEFT: Category Tabs */}
                        <div className="mega-tabs-sidebar">
                            <div className="mega-sidebar-label">
                                <Gem size={14} />
                                <span>Collections</span>
                            </div>
                            {categoryTree.map((cat, idx) => {
                                const meta = getParentMeta(cat.name);
                                return (
                                    <button
                                        key={cat.id}
                                        className={`mega-tab-btn ${activeTab === idx ? 'active' : ''}`}
                                        onMouseEnter={() => setActiveTab(idx)}
                                        onClick={() => { navigate(`/category/${encodeURIComponent(cat.name)}`); setMegaOpen(false); }}
                                        style={activeTab === idx ? { background: meta.gradient, color: meta.textColor } : {}}
                                    >
                                        <span className="mega-tab-name">{cat.name}</span>
                                        {activeTab === idx && <ChevronRight size={14} className="mega-tab-arrow" />}
                                        {cat.children?.length > 0 && (
                                            <span className="mega-tab-count">{cat.children.length}</span>
                                        )}
                                    </button>
                                );
                            })}

                            {/* Sidebar promo */}
                            <div className="mega-sidebar-promo">
                                <Award size={18} />
                                <div>
                                    <div className="promo-title">BIS Hallmarked</div>
                                    <div className="promo-sub">100% Certified Purity</div>
                                </div>
                            </div>
                        </div>

                        {/* RIGHT: Subcategory Panel */}
                        {activeCategory && (
                            <div className="mega-panel" key={activeTab}>
                                {/* Panel Header */}
                                <div className="mega-panel-header">
                                    <div className="mega-panel-title-group">
                                        <div className="mega-panel-title-row">
                                            <Link
                                                to={`/category/${encodeURIComponent(activeCategory.name)}`}
                                                className="mega-panel-title"
                                                onClick={() => setMegaOpen(false)}
                                            >
                                                {activeCategory.name} Collection
                                            </Link>
                                            <span className="mega-panel-count-badge">
                                                {activeCategory.children?.length || 0} Subcategories
                                            </span>
                                        </div>
                                        <p className="mega-panel-subtitle">
                                            {activeCategory.description || `Explore our handcrafted ${activeCategory.name} jewellery designs`}
                                        </p>
                                    </div>
                                    
                                    <div className="mega-panel-actions">
                                        <div className="mega-panel-search-box">
                                            <Search size={14} className="panel-search-icon" />
                                            <input
                                                type="text"
                                                placeholder={`Filter ${activeCategory.name}...`}
                                                value={subSearch}
                                                onChange={(e) => setSubSearch(e.target.value)}
                                                className="panel-search-input"
                                            />
                                            {subSearch && (
                                                <button className="panel-search-clear" onClick={() => setSubSearch('')}>&times;</button>
                                            )}
                                        </div>
                                        <Link
                                            to={`/category/${encodeURIComponent(activeCategory.name)}`}
                                            className="mega-view-all-btn"
                                            onClick={() => setMegaOpen(false)}
                                        >
                                            View All {activeCategory.name} →
                                        </Link>
                                    </div>
                                </div>

                                {/* Subcategory Tiles Grid */}
                                {filteredSubCategories.length > 0 ? (
                                    <div className="mega-tiles-grid">
                                        {filteredSubCategories.map(sub => {
                                            const meta = getCategoryMeta(sub.name);
                                            const displayName = formatCategoryName(sub.name);
                                            return (
                                                <div
                                                    key={sub.id}
                                                    className="mega-tile"
                                                    onClick={() => {
                                                        navigate(`/category/${encodeURIComponent(sub.name)}`);
                                                        setMegaOpen(false);
                                                    }}
                                                    style={{ '--tile-accent': meta.accent, '--tile-bg': meta.color }}
                                                >
                                                    <div className="mega-tile-header">
                                                        <div className="mega-tile-icon" style={{ background: meta.color, color: meta.accent }}>
                                                            <span className="mega-tile-emoji">{meta.icon}</span>
                                                        </div>
                                                        <ChevronRight size={14} className="mega-tile-arrow" />
                                                    </div>
                                                    <div className="mega-tile-body">
                                                        <span className="mega-tile-name" title={displayName}>{displayName}</span>
                                                        <span className="mega-tile-sub-count">
                                                            {sub.children?.length > 0 ? `${sub.children.length} types` : 'Explore designs'}
                                                        </span>
                                                    </div>

                                                    {/* Sub-subcategories / Level 3 chips */}
                                                    {sub.children?.length > 0 && (
                                                        <div className="mega-tile-chips">
                                                            {sub.children.slice(0, 3).map(childSub => (
                                                                <button
                                                                    key={childSub.id}
                                                                    className="mega-chip"
                                                                    onClick={(e) => {
                                                                        e.stopPropagation();
                                                                        navigate(`/category/${encodeURIComponent(childSub.name)}`);
                                                                        setMegaOpen(false);
                                                                    }}
                                                                >
                                                                    {formatCategoryName(childSub.name)}
                                                                </button>
                                                            ))}
                                                            {sub.children.length > 3 && (
                                                                <span className="mega-chip-more">+{sub.children.length - 3}</span>
                                                            )}
                                                        </div>
                                                    )}
                                                </div>
                                            );
                                        })}
                                    </div>
                                ) : (
                                    <div className="mega-empty">
                                        <p>No subcategories found matching "{subSearch}"</p>
                                        <button className="mega-empty-clear" onClick={() => setSubSearch('')}>Clear Filter</button>
                                    </div>
                                )}
                            </div>
                        )}

                        {/* RIGHT SIDE: Promotional Banner */}
                        <div className="mega-promo-banner" style={{ background: getParentMeta(activeCategory?.name || '').gradient }}>
                            <div className="promo-banner-content">
                                <div className="promo-banner-eyebrow">
                                    <Sparkles size={12} /> New Collection
                                </div>
                                <h3>Rupraj<br />Signature<br />Series</h3>
                                <p>Handcrafted by master artisans for timeless elegance</p>
                                <Link to="/category/New Arrivals" className="promo-banner-btn" onClick={() => setMegaOpen(false)}>
                                    Explore Now
                                </Link>
                            </div>
                            <div className="promo-banner-ornament">✦</div>
                        </div>
                    </div>
                </div>

                {/* ── MOBILE ACCORDION MENU ── */}
                {mobileMenuOpen && (
                    <div className="mobile-menu-panel">
                        <div className="mobile-menu-heading">Browse Collections</div>
                        {categoryTree.map((cat) => (
                            <div key={cat.id} className="mobile-cat-group">
                                <div
                                    className="mobile-cat-row"
                                    onClick={() => setOpenMobileCategory(openMobileCategory === cat.id ? null : cat.id)}
                                >
                                    <Link
                                        to={`/category/${encodeURIComponent(cat.name)}`}
                                        className="mobile-cat-link"
                                        onClick={() => setMobileMenuOpen(false)}
                                    >
                                        {cat.name}
                                    </Link>
                                    {cat.children?.length > 0 && (
                                        <ChevronDown
                                            size={16}
                                            className={`mobile-chevron ${openMobileCategory === cat.id ? 'open' : ''}`}
                                        />
                                    )}
                                </div>
                                {openMobileCategory === cat.id && cat.children?.length > 0 && (
                                    <div className="mobile-sub-panel">
                                        {cat.children.map(sub => {
                                            const meta = getCategoryMeta(sub.name);
                                            return (
                                                <Link
                                                    key={sub.id}
                                                    to={`/category/${encodeURIComponent(sub.name)}`}
                                                    className="mobile-sub-item"
                                                    onClick={() => setMobileMenuOpen(false)}
                                                >
                                                    <span className="mobile-sub-icon">{meta.icon}</span>
                                                    <span>{formatCategoryName(sub.name)}</span>
                                                </Link>
                                            );
                                        })}
                                    </div>
                                )}
                            </div>
                        ))}
                        <div className="mobile-quick-links">
                            <Link to="/" onClick={() => setMobileMenuOpen(false)}>Home</Link>
                            <Link to="/category/All" onClick={() => setMobileMenuOpen(false)}>All Categories</Link>
                            <Link to="/category/New Arrivals" onClick={() => setMobileMenuOpen(false)}>New Arrivals</Link>
                            {/* <Link to="/category/Best Sellers" onClick={() => setMobileMenuOpen(false)}>Best Sellers</Link> */}
                            <Link to="/category/Gifts" onClick={() => setMobileMenuOpen(false)}>Gifting</Link>
                            <Link to="/category/Rings" onClick={() => setMobileMenuOpen(false)}>Rings</Link>
                            <Link to="/category/Earrings" onClick={() => setMobileMenuOpen(false)}>Earrings</Link>
                            <Link to="/category/Chains" onClick={() => setMobileMenuOpen(false)}>Chains</Link>
                            <Link to="/category/Pendants" onClick={() => setMobileMenuOpen(false)}>Pendants</Link>
                            <Link to="/category/Bangles" onClick={() => setMobileMenuOpen(false)}>Bangles</Link>
                            <Link to="/category/Gold%20Coins" onClick={() => setMobileMenuOpen(false)}>Gold Coins</Link>
                            <Link to="/category/Diamond" onClick={() => setMobileMenuOpen(false)}>Diamond</Link>
                        </div>

                        {/* Mobile User/Auth Links */}
                        <div className="mobile-auth-links">
                            <button className="mobile-auth-link" onClick={() => {
                                setMobileMenuOpen(false);
                                user ? setIsCartOpen(true) : setIsAuthOpen(true);
                            }}>
                                <ShoppingBag size={18} /> Cart ({cart?.items?.length || 0})
                            </button>
                            <button className="mobile-auth-link" onClick={() => setMobileMenuOpen(false)}>
                                <Store size={18} /> Store Locations
                            </button>
                            {user ? (
                                <>
                                    <Link to="/account" className="mobile-auth-link" onClick={() => setMobileMenuOpen(false)}>
                                        <User size={18} /> My Account
                                    </Link>
                                    <Link to="/wishlist" className="mobile-auth-link" onClick={() => setMobileMenuOpen(false)}>
                                        <Heart size={18} /> Wishlist
                                    </Link>
                                    {isAdmin && (
                                        <Link to="/admin" className="mobile-auth-link" onClick={() => setMobileMenuOpen(false)}>
                                            <LayoutDashboard size={18} /> Admin Dashboard
                                        </Link>
                                    )}
                                    <button className="mobile-auth-btn" onClick={() => { logout(); setMobileMenuOpen(false); }}>
                                        <LogOut size={18} /> Logout
                                    </button>
                                </>
                            ) : (
                                <button className="mobile-auth-btn" onClick={() => { setIsAuthOpen(true); setMobileMenuOpen(false); }}>
                                    <User size={18} /> Login / Register
                                </button>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </header>
    );
};

export default Header;
