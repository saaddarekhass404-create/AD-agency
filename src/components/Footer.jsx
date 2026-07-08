import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer glass">
      <div className="container">
        <div className="footer-grid">
          
          <div className="footer-brand">
            <a href="#" className="logo" style={{ marginBottom: '1.5rem', display: 'inline-block' }}>
              <img src="/logo.png" alt="AD Logo" style={{ height: '50px' }} />
            </a>
            <p className="text-lg" style={{ fontSize: '1rem', marginBottom: '2rem' }}>
              Premium digital marketing agency delivering world-class results for ambitious brands.
            </p>
            <div className="social-links">
              <a href="#" className="social-link">FB</a>
              <a href="#" className="social-link">X</a>
              <a href="#" className="social-link">IG</a>
              <a href="#" className="social-link">IN</a>
            </div>
          </div>
          
          <div className="footer-links-group">
            <h4 className="footer-title">Quick Links</h4>
            <ul className="footer-links">
              <li><a href="#">Home</a></li>
              <li><a href="#about">About Us</a></li>
              <li><a href="#why-choose-us">Why Choose Us</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>
          
          <div className="footer-links-group">
            <h4 className="footer-title">Services</h4>
            <ul className="footer-links">
              <li><a href="#services">SEO Optimization</a></li>
              <li><a href="#services">Performance Marketing</a></li>
              <li><a href="#services">Web Development</a></li>
              <li><a href="#services">Brand Identity</a></li>
              <li><a href="#services">AI Automation</a></li>
            </ul>
          </div>
          
          <div className="footer-contact">
            <h4 className="footer-title">Contact Info</h4>
            <p className="footer-text">
              Pudumji Paradise, Bhawani Peth,<br/>Pune – 411042
            </p>
            <a href="tel:+918600478117" className="footer-text hover-blue">
              +91 8600478117
            </a>
            <a href="mailto:abubakardarekha.aa404@gmail.com" className="footer-text hover-blue">
              abubakardarekha.aa404@gmail.com
            </a>
            <a href="#contact" className="footer-cta text-gradient-blue">
              Start a Project <ArrowUpRight size={16} />
            </a>
          </div>
          
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} AD Digital Marketing Agency. All rights reserved.</p>
          <div className="footer-bottom-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
