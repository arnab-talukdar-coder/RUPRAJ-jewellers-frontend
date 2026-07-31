import React from 'react';
import { Link } from 'react-router-dom';
import { useCategories } from '../context/CategoryContext';
import './Footer.css';
import { Facebook, Instagram, Twitter, Youtube } from 'lucide-react';

const Footer = () => {
    const { categoryTree } = useCategories();
    return (
        <footer className="site-footer">
            <div className="footer-top container">
                <div className="footer-brand">
                    <div className="footer-logo">
                        <img src="/assets/logo.png" alt="Rupraj Jewellers Logo" className="footer-logo-img" />
                        <div className="footer-logo-text">
                            <h2>Rupraj</h2>
                            <span>Jewellers</span>
                        </div>
                    </div>
                    <div className="footer-gold-divider" />
                    <p className="brand-desc">
                        Crafting timeless elegance and preserving heritage through masterful jewellery design. BIS Hallmarked. IGI Certified.
                    </p>
                    <div className="social-links">
                        <a href="https://www.facebook.com/profile.php?id=61556521071538" aria-label="Facebook"><Facebook size={18} /></a>
                        <a href="https://www.instagram.com/ruprajjewellers/" aria-label="Instagram"><Instagram size={18} /></a>
                        {/* <a href="#" aria-label="Twitter"><Twitter size={18} /></a> */}
                        <a href="https://www.youtube.com/@RuprajJewellers" aria-label="Youtube"><Youtube size={18} /></a>
                    </div>
                </div>

                <div className="footer-links">
                    <div className="link-group">
                        <h3>Shop</h3>
                        <ul>
                            {categoryTree.slice(0, 5).map(cat => (
                                <li key={cat.id}>
                                    <Link to={`/category/${encodeURIComponent(cat.name)}`}>{cat.name}</Link>
                                </li>
                            ))}
                            <li><Link to="/category/All">View All</Link></li>
                        </ul>
                    </div>



                    <div className="link-group">
                        <h3>Support</h3>
                        <ul>
                            <li><Link to="/contact">Contact Us</Link></li>
                            <li><Link to="/precious-metal-guide">Precious Metal Guide</Link></li>
                            <li><Link to="/diamond-guide">Diamond Guide</Link></li>
                            <li><Link to="/jewellery-guide">Jewellery Guide</Link></li>
                        </ul>
                    </div>
                </div>
            </div>

            <div className="footer-bottom container">
                <p>&copy; {new Date().getFullYear()} Rupraj Jewellers. All rights reserved. Made with <span>♥</span></p>
                <div className="footer-bottom-right">
                    <div className="legal-links">
                        <a href="#">Privacy Policy</a>
                        <a href="#">Terms of Service</a>
                    </div>
                    <div className="payment-methods">
                        <span>💳</span>
                        <span>🏦</span>
                        <span>📱</span>
                        <span>💵</span>
                    </div>
                </div>
            </div>

            <div className="footer-cert-bar">
                BIS Hallmarked &nbsp;·&nbsp; IGI Certified Diamonds &nbsp;·&nbsp; 925 Sterling Silver &nbsp;·&nbsp; 100% Authentic
            </div>
        </footer>
    );
};

export default Footer;
