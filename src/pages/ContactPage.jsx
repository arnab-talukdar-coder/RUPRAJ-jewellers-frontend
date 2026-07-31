import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, ShieldCheck, Sparkles } from 'lucide-react';
import './ContactPage.css';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setSubmitting(true);
    // Simulate API request
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      });
    }, 1200);
  };

  return (
    <div className="contact-page">
      <Helmet>
        <title>Contact Us | Rupraj Jewellers Barasat Kolkata</title>
        <meta name="description" content="Visit Rupraj Jewellers at Barasat, Kolkata. Call +91 7980791710 or email office.ruprajjewellers@gmail.com. Crafting timeless beauty since 2024." />
      </Helmet>

      {/* Hero Banner */}
      <section className="contact-hero">
        <div className="contact-hero-overlay"></div>
        <div className="contact-hero-content container">
          <span className="section-eyebrow">
            <span className="section-eyebrow-line"></span>
            Get In Touch
            <span className="section-eyebrow-line"></span>
          </span>
          <h1>Contact Us</h1>
          <p className="contact-hero-subtitle">
            Rupraj Jewellers — Crafting Timeless Beauty Since 2024
          </p>
        </div>
      </section>

      {/* Story & Introduction */}
      <section className="contact-intro container">
        <div className="intro-card premium-card">
          <h2>Rupraj Jewellers</h2>
          <p className="slogan-text">Crafting Timeless Beauty Since 2024</p>
          <div className="divider-line"></div>
          <p className="story-paragraph">
            Rupraj Jewellers started the journey in 2024. Through our exclusive collections, purity trust, and best
            possible customer service, we have satisfied more than 2000+ customers. Rupraj Jewellers is known for
            producing and maintaining fine and unique jewellery. We thoughtfully source our materials from leading
            designers and suppliers. Our strong relationships with them ensure only top-quality pieces make it through our doors.
          </p>
          <div className="intro-quick-links">
            <a href="/#our-story" className="intro-link">About Our Story</a>
            <span className="bullet-sep">•</span>
            <a href="/category/All" className="intro-link">Browse Latest Products</a>
            <span className="bullet-sep">•</span>
            <a href="/#categories" className="intro-link">Explore Categories</a>
          </div>
        </div>
      </section>

      {/* Two Column Layout: Details & Form */}
      <section className="contact-main-grid container">
        {/* Left Column: Contact Cards & Services */}
        <div className="contact-details-col">
          <div className="info-cards-grid">

            {/* Location Card */}
            <div className="info-card premium-card">
              <div className="info-icon-wrapper location-bg">
                <MapPin size={22} />
              </div>
              <div className="info-text">
                <h3>Our Shop Location</h3>
                <p>5/1, T St Rd, Champadali, Gupta Colony,</p>
                <p>Banamalipur, Barasat, West Bengal 700124</p>
              </div>
            </div>

            {/* Phone Card */}
            <div className="info-card premium-card">
              <div className="info-icon-wrapper phone-bg">
                <Phone size={22} />
              </div>
              <div className="info-text">
                <h3>Phone Number</h3>
                <p>You can contact us by calling:</p>
                <a href="tel:+917980791710" className="contact-highlight-link">+91 7980791710</a>
              </div>
            </div>

            {/* Email Card */}
            <div className="info-card premium-card">
              <div className="info-icon-wrapper email-bg">
                <Mail size={22} />
              </div>
              <div className="info-text">
                <h3>Email Address</h3>
                <p>You can mail us at:</p>
                <a href="mailto:office.ruprajjewellers@gmail.com" className="contact-highlight-link">office.ruprajjewellers@gmail.com</a>
              </div>
            </div>

            {/* Business Hours Card */}
            <div className="info-card premium-card">
              <div className="info-icon-wrapper hours-bg">
                <Clock size={22} />
              </div>
              <div className="info-text">
                <h3>Business Hours</h3>
                <p>Friday - Wednesday: 11:00 AM - 8:30 PM</p>
                <p className="closed-day">Thursday: Closed</p>
              </div>
            </div>

          </div>

          {/* Services Block */}
          <div className="services-card premium-card">
            <div className="services-header">
              <Sparkles size={20} className="services-sparkle" />
              <h3>Our Premium Services</h3>
            </div>
            <ul className="services-list">
              <li>
                <ShieldCheck size={18} className="svc-check" />
                <span><strong>Custom Jewelry Design:</strong> Bring your dream designs to life with our master craftsmen.</span>
              </li>
              <li>
                <ShieldCheck size={18} className="svc-check" />
                <span><strong>Jewelry Repair &amp; Maintenance:</strong> Restoring family heirlooms and detailing existing pieces.</span>
              </li>
              <li>
                <ShieldCheck size={18} className="svc-check" />
                <span><strong>Gold &amp; Diamond Jewelry:</strong> 100% BIS Hallmarked and IGI certified diamonds.</span>
              </li>
              <li>
                <ShieldCheck size={18} className="svc-check" />
                <span><strong>Wedding &amp; Bridal Collections:</strong> Custom bridal chokers, necklaces, and bangles for your big day.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Right Column: Contact Us Form */}
        <div className="contact-form-col">
          <div className="form-container-card premium-card">
            {submitted ? (
              <div className="form-success-state animate-fade-in">
                <div className="success-icon-wrapper">
                  <CheckCircle2 size={48} />
                </div>
                <h3>Message Sent Successfully!</h3>
                <p>Thank you for contacting Rupraj Jewellers. Our customer service representative will reach out to you shortly.</p>
                <button className="reset-btn" onClick={() => setSubmitted(false)}>Send Another Message</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="contact-form">
                <h3>Send Us a Message</h3>
                <p className="form-subtitle">Have a question or request? Fill out the form below.</p>

                <div className="form-group">
                  <label htmlFor="name">Full Name <span className="required">*</span></label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    className="form-input"
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="email">Email Address <span className="required">*</span></label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Enter your email"
                      className="form-input"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="phone">Phone Number</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Enter your phone number"
                      className="form-input"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="subject">Subject</label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Inquiry subject"
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="message">Message <span className="required">*</span></label>
                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Type your message here..."
                    className="form-textarea"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="form-submit-btn"
                  disabled={submitting}
                >
                  {submitting ? 'Sending...' : (
                    <>
                      Send Message <Send size={16} />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Embedded Store Map Section */}
      <section className="contact-map-section container">
        <div className="section-header text-center">
          <h2>Find Us</h2>
          <p className="section-subtitle">Visit our shops in Barasat, Kolkata for the finest jewelry experience</p>
        </div>

        <div className="map-iframe-container premium-card">
          <iframe
            title="Rupraj Jewellers Store Location Map"
            src="https://www.google.com/maps?q=Rupraj+Jewellers+Barasat&output=embed"
            width="100%"
            height="450"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="map-iframe"
          ></iframe>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
