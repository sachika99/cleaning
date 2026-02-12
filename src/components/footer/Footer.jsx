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
        <div className="footer-decorative-line"></div>
        <div className="footer-blur-left"></div>
        <div className="footer-blur-right"></div>

        <div className="footer-container">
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

            {/* Links */}
            <div className="footer-links">

              <div className="link-column">
                <h4>Solutions</h4>
                <ul>
                  <li><a href="/">Virtual Office</a></li>
                  <li><a href="/">Flex Office</a></li>
                  <li><a href="/">Fixed Office</a></li>
                </ul>
              </div>

              <div className="link-column">
                <h4>Company</h4>
                <ul>
                  <li><a href="/">About Us</a></li>
                  <li><a href="/">Careers</a></li>
                  <li><a href="/">Press</a></li>
                </ul>
              </div>

              <div className="link-column">
                <h4>Resources</h4>
                <ul>
                  <li><a href="/">Blog</a></li>
                  <li><a href="/">Help Center</a></li>
                  <li><a href="/">Community</a></li>
                </ul>
              </div>

            </div>

            {/* Company Info */}
            <div className="company-info-wrapper">
              <div className="company-info">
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

          {/* Bottom */}
          <div className="footer-bottom">

            <div className="copyright">
              © 2024 The Blue Office. All rights reserved.
            </div>

            {/* Social Links */}
            <div className="social-links">
              <a href="https://linkedin.com" className="social-icon" aria-label="LinkedIn">
                LinkedIn
              </a>
              <a href="https://facebook.com" className="social-icon" aria-label="Facebook">
                Facebook
              </a>
              <a href="https://instagram.com" className="social-icon" aria-label="Instagram">
                Instagram
              </a>
            </div>

            {/* Legal Links */}
            <div className="footer-links-bottom">
              <a href="/">Privacy</a>
              <a href="/">Terms</a>
              <a href="/">Cookies</a>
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

            <div className="modal-header">
              <div>
                <h3 className="modal-title">Get in Touch</h3>
                <p className="modal-subtitle">We'll respond within 24 hours</p>
              </div>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="modal-close-button"
                type="button"
              >
                <X className="icon" />
              </button>
            </div>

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
                type="button"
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
