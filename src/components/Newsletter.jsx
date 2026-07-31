import React from 'react';
import './Newsletter.css';

const Newsletter = () => {
    return (
        <section className="newsletter-section">
            <div className="container">
                <div className="newsletter-card">
                    <div className="newsletter-content">
                        <span className="newsletter-eyebrow">Stay Connected</span>
                        <h2 className="newsletter-title">Join The Inner Circle</h2>
                        <p className="newsletter-desc">
                            Subscribe to receive exclusive offers, early access to new collections, and jewellery care tips.
                        </p>
                        <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
                            <input 
                                type="email" 
                                placeholder="Enter your email address" 
                                className="newsletter-input"
                                required
                            />
                            <button type="submit" className="newsletter-btn">
                                Subscribe
                            </button>
                        </form>
                        <p className="newsletter-privacy">
                            By subscribing, you agree to our <a href="#">Privacy Policy</a>.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Newsletter;
