import React, { useState } from 'react';
import { Mail, Phone, User, X, Send, MapPin } from 'lucide-react';
import './Footer.css';
import Logo from "../../assets/company logo.png";

const Footer = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Thank you for contacting us! We will get back to you soon.');
    setIsModalOpen(false);
    setFormData({ name: '', email: '', phone: '' });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <>
      <footer className="footer">
        {/* Decorative Elements */}
        <div className="footer-decorative-line"></div>
        <div className="footer-blur-left"></div>
        <div className="footer-blur-right"></div>

        <div className="footer-container">
          {/* Top Section */}
          <div className="footer-top">
            {/* Brand Section */}
            <div className="footer-brand">
              <div className="brand-logo">
                <div className="logo-icon">B</div>
                <span className="brand-name">The Blue Office</span>
              </div>
              <p className="brand-tagline">
                Empowering businesses with innovative workspace solutions. Your success is our mission.
              </p>
              <div className="footer-contact-info">
                <div className="footer-contact-item">
                  <Phone className="icon" />
                  <a href="tel:+14145672109">(414) 567 - 2109</a>
                </div>
                <div className="footer-contact-item">
                  <MapPin className="icon" />
                  <span>123 Main Street, City, State 12345</span>
                </div>
              </div>
            </div>

            {/* Links Sections */}
            <div className="footer-links">
              <div className="link-column">
                <h4>Solutions</h4>
                <ul>
                  <li><a href="#">Virtual Office</a></li>
                  <li><a href="#">Flex Office</a></li>
                  <li><a href="#">Fixed Office</a></li>
                </ul>
              </div>

              <div className="link-column">
                <h4>Company</h4>
                <ul>
                  <li><a href="#">About Us</a></li>
                  <li><a href="#">Careers</a></li>
                  <li><a href="#">Press</a></li>
                </ul>
              </div>

              <div className="link-column">
                <h4>Resources</h4>
                <ul>
                  <li><a href="#">Blog</a></li>
                  <li><a href="#">Help Center</a></li>
                  <li><a href="#">Community</a></li>
                </ul>
              </div>
            </div>

            {/* Company Info Section */}
            <div className="company-info-wrapper">
              <div className="company-info">
                {/* Add your logo image here */}
                <img 
                  src={Logo}
                  alt="Revox Logo" 
                  className="company-logo"
                />
                <div className="company-name">Revox</div>
                <p className="company-description">
                  Innovative software engineering solutions tailored to transform your business vision into reality.
                </p>
                <div className="company-details">
                  <div className="company-details-item">
                    <Phone className="icon" />
                    <a href="tel:0778298462">0778298462</a>
                  </div>
                  <div className="company-details-item">
                    <MapPin className="icon" />
                    <span>62/Australia</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="footer-bottom">
            <div className="copyright">
              © 2024 The Blue Office. All rights reserved.
            </div>

            {/* Social Links */}
            <div className="social-links">
              <a href="#" className="social-icon" aria-label="LinkedIn">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
              </a>
              <a href="#" className="social-icon" aria-label="Facebook">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/>
                </svg>
              </a>
              <a href="#" className="social-icon" aria-label="Instagram">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
            </div>

            {/* Legal Links */}
            <div className="footer-links-bottom">
              <a href="#">Privacy</a>
              <a href="#">Terms</a>
              <a href="#">Cookies</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Contact Modal */}
      {isModalOpen && (
        <div 
          className="modal-overlay"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsModalOpen(false);
          }}
        >
          <div className="modal-content">
            {/* Modal Header */}
            <div className="modal-header">
              <div>
                <h3 className="modal-title">Get in Touch</h3>
                <p className="modal-subtitle">We'll respond within 24 hours</p>
              </div>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="modal-close-button"
              >
                <X className="icon" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="modal-body">
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <div className="input-wrapper">
                  <User className="input-icon" />
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="John Doe"
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Email Address</label>
                <div className="input-wrapper">
                  <Mail className="input-icon" />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Phone Number</label>
                <div className="input-wrapper">
                  <Phone className="input-icon" />
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="+45 12 34 56 78"
                  />
                </div>
              </div>

              <button
                onClick={handleSubmit}
                className="submit-button"
              >
                <Send className="icon" />
                Send Message
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Footer;